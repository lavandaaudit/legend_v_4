#!/usr/bin/env python3
"""Крок 1 пайплайна карти Києва: витягує з OSM-вивантаження (Geofabrik Ukraine .osm.pbf)
все потрібне в прямокутнику карти і складає у проміжний pickle.

Використання: python3 -I extract_osm.py <in.osm.pbf> <out.pickle> <lon0> <lat0> <lon1> <lat1>

Що береться:
  * вузли прямокутника (id/lon/lat) — для геометрії ліній і полігонів;
  * лінії з тегами, хоч один вузол яких у прямокутнику (дороги, залізниці, будинки, landuse…);
  * відношення type=boundary|multipolygon з потрібними тегами;
  * «цікаві» підписані вузли (place, метро, АЗС, пам'ятки…).
"""
import pickle, sys, time
from array import array
import numpy as np
import osmium

src, dst = sys.argv[1], sys.argv[2]
LON0, LAT0, LON1, LAT1 = map(float, sys.argv[3:7])
T0 = time.time()
MARGIN = 0.03          # запас навколо прямокутника карти (≈ 2-3 км)

WAY_KEYS = {"highway", "railway", "waterway", "building", "landuse", "leisure", "natural", "boundary",
            "aeroway", "place", "area:highway", "man_made", "power", "bridge", "tunnel", "route", "amenity",
            "tourism", "historic", "public_transport", "natural:"}
REL_TAGS_REQ = {"boundary", "natural", "landuse", "leisure", "waterway", "building", "aeroway", "place", "man_made",
                "highway", "amenity", "tourism", "power"}
# вузли з такими тегами не потрібні (сміття)
NODE_SKIP = {("highway", "crossing"), ("highway", "traffic_signals"), ("highway", "turning_loop"),
             ("highway", "turning_circle"), ("highway", "street_lamp"), ("highway", "bus_stop"),
             ("highway", "traffic_signals;crossing"), ("barrier", "bollard"), ("barrier", "gate"),
             ("barrier", "kerb"), ("barrier", "lift_gate"), ("barrier", "chain"), ("barrier", "cycle_barrier"),
             ("barrier", "block"), ("traffic_calming", "island"), ("traffic_calming", "table"),
             ("traffic_calming", "bump"), ("traffic_calming", "hump"), ("amenity", "bicycle_parking"),
             ("amenity", "parking_space"), ("amenity", "waste_basket"), ("amenity", "bench"),
             ("amenity", "post_box"), ("amenity", "atm"), ("amenity", "vending_machine"),
             ("amenity", "telephone"), ("amenity", "recycling"), ("amenity", "waste_disposal"),
             ("amenity", "hunting_stand"), ("amenity", "drinking_water"), ("amenity", "fountain"),
             ("amenity", "shelter"), ("entrance", "yes"), ("entrance", "main"), ("entrance", "staircase"),
             ("entrance", "service"), ("entrance", "home"), ("entrance", "emergency_exit"),
             ("entrance", "exit"), ("entrance", "private"), ("advertising", "*"), ("information", "guidepost"),
             ("information", "board"), ("information", "map"), ("information", "route_marker")}
NODE_KEYS_SKIP = {"addr:housenumber", "addr:street", "addr:city", "addr:postcode", "contact:phone", "phone",
                  "opening_hours", "website", "contact:website", "email", "contact:email", "facebook", "instagram",
                  "wheelchair", "ref:vatin", "ref:UA:EDRPOU", "hours", "payment:", "cash_in", "outdoor_seating",
                  "smoking", "internet_access", "level", "indoor", "wikidata", "wikipedia", "wikimedia_commons",
                  "description", "note", "fixme", "check_date", "source", "attribution", "survey:date", "name:ru",
                  "name:en", "name:uk", "old_name", "short_name", "official_name", "alt_name", "int_name",
                  "name:be", "name:pl", "name:de", "name:fr", "name:es", "name:it", "name:ja", "name:zh",
                  "name:ar", "name:he", "name:tr", "name:ro", "name:cs", "name:sr", "name:hi", "name:pt",
                  "name:fi", "name:sv", "name:da", "name:nl", "name:el", "name:hu", "name:ko", "name:lt",
                  "name:lv", "name:et", "name:bg", "name:ca", "name:nn", "name:nb", "name:is", "name:ga",
                  "name:hr", "name:sk", "name:sl", "name:mk", "name:bs", "name:th", "name:vi", "name:id",
                  "name:la", "name:eu", "name:af", "name:sw", "name:tl", "name:ta", "name:bn", "name:ur",
                  "name:fa", "name:az", "name:ka", "name:hy", "name:kk", "name:uz", "name:tg", "name:ky",
                  "name:tk", "name:mn", "name:bo", "name:my", "name:km", "name:si", "name:ne", "name:pa",
                  "name:gu", "name:kn", "name:ml", "name:te", "name:mr", "name:sq", "name:sr-Latn", "name:ru-Latn",
                  "name:uk-Latn", "name:be-tarask", "prefix", "ref", "ref:road", "old_ref", "nat_ref", "int_ref",
                  "network", "operator", "brand", "brand:wikidata", "brand:wikipedia", "cuisine", "diet:"}

nid = array("q"); nlon = array("d"); nlat = array("d")
ids = None
ways = []
rels = []
nodes_poi = []
kept_ways = set()
rel_ways = set()
state = {"finalized": False, "late_nodes": 0, "nodes_all": 0, "ways_all": 0, "rels_all": 0}


def finalize_nodes():
    global ids
    if ids is not None:
        return
    a = np.frombuffer(nid, dtype=np.int64)
    order = np.argsort(a, kind="stable")
    ids = a[order].copy()
    nlon[:] = array("d", np.frombuffer(nlon, dtype=np.float64)[order].tobytes())
    nlat[:] = array("d", np.frombuffer(nlat, dtype=np.float64)[order].tobytes())
    state["finalized"] = True


class H(osmium.SimpleHandler):
    def node(self, n):
        if state["finalized"]:
            state["late_nodes"] += 1
        state["nodes_all"] += 1
        lon, lat = n.location.lon, n.location.lat
        # координати тримаємо з запасом від краю карти: лінії, що перетинають край, не обриваються
        if LON0 - MARGIN <= lon <= LON1 + MARGIN and LAT0 - MARGIN <= lat <= LAT1 + MARGIN:
            if state["finalized"]:
                return
            nid.append(n.id); nlon.append(lon); nlat.append(lat)
        if not n.tags:
            return
        tg = {t.k: t.v for t in n.tags}
        if not (LON0 <= lon <= LON1 and LAT0 <= lat <= LAT1):
            return
        if "highway" in tg and tg["highway"] in ("crossing", "traffic_signals", "turning_loop", "turning_circle",
                                                   "street_lamp", "bus_stop", "traffic_signals;crossing"):
            return
        if "entrance" in tg and len(tg) <= 3:
            return
        keys = [k for k in tg if k not in NODE_KEYS_SKIP and not k.startswith(("payment:", "diet:", "contact:", "name:", "addr:"))]
        if not keys:
            return
        if keys == ["source"] or keys == ["ref"]:
            return
        nodes_poi.append((n.id, lon, lat, tg))

    def way(self, w):
        state["ways_all"] += 1
        if not state["finalized"]:
            finalize_nodes()
        # лінії без тегів теж потрібні: межі районів і сіл складаються саме з таких ліній
        nodes = w.nodes
        n = len(nodes)
        if not n:
            return
        refs = np.fromiter((r.ref for r in nodes), dtype=np.int64, count=n)
        # пошук по кожному вузлові окремо: діапазон id лінії може бути широким, і тоді
        # перебір усіх вузлів діапазону (np.isin по мільйонах) сповільнює прохід у сотні разів
        pos = np.searchsorted(ids, refs)
        pos[pos >= len(ids)] = 0
        if not (ids[pos] == refs).any():
            return
        tg = {t.k: t.v for t in w.tags}
        wid = w.id
        kept_ways.add(wid)
        ways.append((wid, tg, refs))

    def relation(self, r):
        state["rels_all"] += 1
        if not w_ok(r):
            return
        tg = {t.k: t.v for t in r.tags}
        typ = tg.get("type")
        if typ not in ("boundary", "multipolygon", "route"):
            return
        if typ == "route" and tg.get("route") not in ("subway", "train", "light_rail", "tram"):
            return
        if typ != "route" and not (REL_TAGS_REQ & tg.keys()):
            return
        mem = [(m.type, m.ref, m.role) for m in r.members]
        wrefs = set(m.ref for m in r.members if m.type == "w")
        if typ != "route" and not (wrefs & kept_ways):
            # вузли-члени можуть бути в прямокутнику навіть без ліній (рідко) — перевіримо і їх
            nrefs = [m.ref for m in r.members if m.type == "n"]
            if not nrefs:
                return
            arr = np.fromiter(nrefs, dtype=np.int64, count=len(nrefs))
            lo = int(np.searchsorted(ids, arr.min())); hi = int(np.searchsorted(ids, arr.max(), side="right"))
            if lo == hi or not np.isin(ids[lo:hi], arr).any():
                return
        rels.append((r.id, tg, mem))


def w_ok(r):
    return True


h = H()
h.apply_file(src)
finalize_nodes()
print("nodes all", state["nodes_all"], "in bbox", len(nid), "late", state["late_nodes"],
      "| ways all", state["ways_all"], "kept", len(ways), "| rels all", state["rels_all"], "kept", len(rels),
      "| poi nodes", len(nodes_poi), "| t", round(time.time() - T0, 1), "s")
# лінії-члени відношень, які не мають тегів (внутрішні кільця меж) — їх треба дочитати другим проходом
missing = rel_ways - kept_ways
print("member ways without tags needed:", len(missing))


class H2(osmium.SimpleHandler):
    def way(self, w):
        if w.id in missing:
            ways.append((w.id, {t.k: t.v for t in w.tags}, np.fromiter(w.nodes, dtype=np.int64, count=len(w.nodes))))


if missing:
    h2 = H2(); h2.apply_file(src, idx="")
    print("second pass done: ways now", len(ways), "| t", round(time.time() - T0, 1), "s")

with open(dst, "wb") as f:
    pickle.dump({"bbox": (LON0, LAT0, LON1, LAT1), "nid": np.frombuffer(nid, dtype=np.int64).copy(),
                 "nlon": np.frombuffer(nlon, dtype=np.float64).copy(),
                 "nlat": np.frombuffer(nlat, dtype=np.float64).copy(),
                 "ways": ways, "rels": rels, "pois": nodes_poi}, f, protocol=4)
print("saved", dst, "| t", round(time.time() - T0, 1), "s")
