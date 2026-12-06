#!/usr/bin/env python3
"""Крок 2 пайплайна карти Києва: розбирає OSM-дані (pickle з extract_osm.py) на готові до
растеризації шари — лінії (дороги, залізниця, водойми), площини (парки, вода, забудова…),
контури будинків, межі адміністративних одиниць і точкові об'єкти.
Координати одразу переводяться в тайли ігрової карти.

Використання: python3 -I kyiv_features.py <kyiv.pickle> <work/geo>

Результат: work/geo/features.pkl + друк статистики."""
import pickle, sys, math, time, collections
import numpy as np

T0 = time.time()


def log(*a):
    print(*a, '| t', round(time.time() - T0, 1), 's', flush=True)


SRC, OUT = sys.argv[1], sys.argv[2]

# ---- прямокутник карти і проекція -------------------------------------------------------------
LON0, LAT0, LON1, LAT1 = 30.15, 50.08, 31.49, 50.655
PHI = math.radians((LAT0 + LAT1) / 2)
# метрів на градус широти і довготи (довжина дуги меридіана/паралелі на широті PHI)
MLAT = 111132.954 - 559.822 * math.cos(2 * PHI) + 1.175 * math.cos(4 * PHI)
MLON = 111412.84 * math.cos(PHI) - 93.5 * math.cos(3 * PHI) + 0.118 * math.cos(5 * PHI)
S = 40.0                              # тайлів на кілометр → 25 м/тайл
KX = MLON * S / 1000.0                # тайлів на градус довготи
KY = MLAT * S / 1000.0                # тайлів на градус широти
W = int(round((LON1 - LON0) * KX))
H = int(round((LAT1 - LAT0) * KY))
log('map', W, 'x', H, 'tiles; m/deg lat', round(MLAT, 1), 'lon', round(MLON, 1),
    'tile m', round((LON1 - LON0) * MLON / W, 2), round((LAT1 - LAT0) * MLAT / H, 2))

log('loading pickle …')
D = pickle.load(open(SRC, 'rb'))
nid, nlon, nlat = D['nid'], D['nlon'], D['nlat']
NW = len(nid)
log('nodes', NW, 'ways', len(D['ways']), 'rels', len(D['rels']), 'pois', len(D['pois']))

CX, CY = (30.5227 - LON0) * KX, (LAT1 - 50.4501) * KY      # Хрещатик/Майдан


def to_px(lon, lat):
    return np.stack([(lon - LON0) * KX, (LAT1 - lat) * KY], axis=1).astype(np.float32)


def ring_px(refs):
    """id вузлів → координати в тайлах"""
    pos = np.searchsorted(nid, refs)
    pos[pos >= NW] = 0
    ok = nid[pos] == refs
    return to_px(nlon[pos][ok], nlat[pos][ok])


WT = {}
for wid, tg, refs in D['ways']:
    WT[wid] = (tg, refs)

# ---- класифікація ----------------------------------------------------------------------------
# 0 → 1 тайл; 1 → 1 або 2 тайли залежно від відстані до центра (широкі вулиці спальних районів);
# 2-3 → як у таблиці
ROAD_W = {'motorway': 3, 'motorway_link': 2, 'trunk': 3, 'trunk_link': 2,
          'primary': 3, 'primary_link': 2, 'secondary': 2, 'secondary_link': 2, 'tertiary': 2, 'tertiary_link': 2,
          'unclassified': 1, 'road': 1, 'residential': 1, 'living_street': 1, 'busway': 1, 'service': 0, 'pedestrian': 1}

GREEN = {  # значення тега → (шар, щільність дерев)
    'wood': ('park', 2), 'forest': ('park', 2), 'scrub': ('park', 2), 'orchard': ('park', 2),
    'plantation': ('park', 2), 'plant_nursery': ('park', 2), 'allotments': ('park', 1),
    'meadow': ('park', 0), 'grass': ('park', 0), 'grassland': ('park', 0), 'village_green': ('park', 0),
    'heath': ('park', 0), 'moor': ('park', 0), 'wetland': ('park', 0), 'garden': ('park', 1),
    'park': ('park', 1), 'nature_reserve': ('park', 1), 'recreation_ground': ('park', 1),
    'cemetery': ('park', 1), 'greenfield': ('park', 0), 'greenery': ('park', 1),
    'playground': ('park', 0), 'pitch': ('park', 0), 'track': ('park', 0), 'stadium': ('park', 0),
    'golf_course': ('park', 0), 'zoo': ('park', 1), 'protected_area': ('park', 1), 'national_park': ('park', 1),
}
FLAT = {  # значення тега → (шар, щільність дерев)
    'farmland': ('field', 0), 'vineyard': ('field', 0),
    'farmyard': ('dirt', 0), 'brownfield': ('dirt', 0), 'construction': ('dirt', 0), 'landfill': ('dirt', 0), 'quarry': ('dirt', 0),
    'industrial': ('concrete', 0), 'railway': ('concrete', 0), 'port': ('concrete', 0), 'garages': ('pave', 0),
    'parking': ('pave', 0), 'bicycle_parking': ('pave', 0), 'taxi': ('pave', 0), 'bus_station': ('pave', 0),
    'fuel': ('pave', 0), 'car_wash': ('pave', 0), 'driving_school': ('pave', 0),
    'marketplace': ('plaza', 0), 'square': ('plaza', 0), 'apron': ('concrete', 0), 'reservoir': ('water', 0),
    'basin': ('water', 0), 'pond': ('water', 0), 'riverbank': ('water', 0), 'dock': ('water', 0),
    'water': ('water', 0), 'beach': ('sand', 0), 'slipway': ('pave', 0),
}
AREA_TAGS = ('landuse', 'natural', 'leisure', 'waterway', 'aeroway', 'amenity', 'place', 'area:highway')


def area_class(tg):
    """площина з тегами → (шар, щільність дерев) або None"""
    for k in ('natural', 'landuse', 'leisure', 'waterway', 'aeroway', 'amenity', 'place', 'area:highway'):
        v = tg.get(k)
        if v is None or k == 'aeroway':
            continue
        if v in GREEN:
            return GREEN[v]
        if v in FLAT:
            return FLAT[v]
    hw = tg.get('area:highway') or (tg.get('highway') if tg.get('area') == 'yes' else None)
    if hw in ('pedestrian', 'footway', 'living_street', 'steps'):
        return ('plaza', 0)
    if tg.get('man_made') == 'pier':
        return ('pave', 0)
    return None


def assemble(ids):
    """зшиває лінії-члени в кільця (по спільних кінцевих вузлах).
    Повертає (замкнені кільця, незамкнені ланцюги): величезні мультиполігони (водосховище,
    обласні ліси) виходять за межі вивантаження, і їхні дуги доводиться замикати хордою"""
    segs = []
    for wid in ids:
        t = WT.get(wid)
        if t is not None and len(t[1]) >= 2:
            segs.append(t[1].tolist())
    rings, open_chains = [], []
    while segs:
        cur = segs.pop()
        changed = True
        while cur[0] != cur[-1] and changed:
            changed = False
            for k in range(len(segs)):
                s = segs[k]
                if s[0] == cur[-1]:
                    cur = cur + s[1:]
                elif s[-1] == cur[-1]:
                    cur = cur + s[::-1][1:]
                elif s[-1] == cur[0]:
                    cur = s[:-1] + cur
                elif s[0] == cur[0]:
                    cur = s[::-1][:-1] + cur
                else:
                    continue
                segs.pop(k)
                changed = True
                break
        arr = np.array(cur, dtype=np.int64)
        if len(cur) >= 4 and cur[0] == cur[-1]:
            rings.append(arr)
        elif len(cur) >= 4:
            open_chains.append(arr)
    return rings, open_chains


def point_in(pt, ring):
    x, y = float(pt[0]), float(pt[1])
    xs, ys = ring[:, 0], ring[:, 1]
    c = False
    for i in range(len(xs) - 1):
        if (ys[i] > y) != (ys[i + 1] > y):
            xi = xs[i] + (y - ys[i]) * (xs[i + 1] - xs[i]) / (ys[i + 1] - ys[i])
            if xi > x:
                c = not c
    return c


def nesting(rings):
    """кільця → [(зовнішнє, [дірки])]: кільце лежить всередині найменшого більшого, що його містить"""
    out = []
    rings = sorted(rings, key=lambda r: -float(np.ptp(r[:, 0]) * np.ptp(r[:, 1])))
    for r in rings:
        x, y = r[:, 0], r[:, 1]
        inside = None
        best = 1e18
        for o in out:
            ox, oy = o[0][:, 0], o[0][:, 1]
            if x.min() >= ox.min() and x.max() <= ox.max() and y.min() >= oy.min() and y.max() <= oy.max():
                a = float(np.ptp(ox) * np.ptp(oy))
                if a < best and point_in(r[0], o[0]):
                    best, inside = a, o
        if inside is not None:
            inside[1].append(r)
        else:
            out.append([r, []])
    return out


lines = []            # (kind, width_class, pts, bridge, tunnel, tags)
areas = []            # (layer, veg, outer, holes)
bldgs = []            # (outer, holes, tags)
admin = []            # (outer, holes, tags)
pois = D['pois']
member_ways = set()   # лінії, що вже увійшли до відношень (щоб не порахувати двічі)

# ---- відношення: мультиполігони і межі ---------------------------------------------------------
stats = collections.Counter()
for rid, tg, mem in D['rels']:
    typ = tg.get('type')
    if typ == 'route':
        continue
    wids = [m[1] for m in mem if m[0] == 'w']
    rings, chains = assemble(wids)
    unclosed = 0
    if 'building' not in tg and not (tg.get('boundary') is not None or tg.get('admin_level')):
        # для площин: незамкнені дуги замикаємо хордою (її кінці — за межами карти)
        for ch in chains:
            if len(ch) >= 3:
                rings.append(np.append(ch, ch[0]))
                unclosed += 1
    pxr = []
    for r in rings:
        if len(r) >= 4:
            px = ring_px(r)
            if len(px) >= 4:
                pxr.append(px)
    if not pxr:
        continue
    if unclosed:
        stats['rel_closed_by_chord'] += 1
    nest = nesting(pxr)
    if 'building' in tg and typ == 'multipolygon':
        for o, holes in nest:
            bldgs.append((o, holes, tg))
            stats['bldg_rel'] += 1
    elif tg.get('boundary') is not None or tg.get('admin_level'):
        for o, holes in nest:
            admin.append((o, holes, tg))
            stats['admin_' + str(tg.get('admin_level'))] += 1
    else:
        cls = area_class(tg)
        if not cls:
            continue
        for o, holes in nest:
            areas.append((cls[0], cls[1], o, holes))
            stats['area_' + cls[0]] += 1
    member_ways.update(wids)
log('relations:', dict(stats), '| areas', len(areas), 'bldgs', len(bldgs), 'admin', len(admin))

# ---- лінії і замкнені лінії -------------------------------------------------------------------
for wid, tg, refs in D['ways']:
    n = len(refs)
    if n < 2 or wid in member_ways:
        continue
    hw = tg.get('highway')
    rw = tg.get('railway')
    ww = tg.get('waterway')
    closed = refs[0] == refs[-1]
    # --- будівлі ---
    if 'building' in tg and closed and n >= 4:
        px = ring_px(refs)
        if len(px) >= 4:
            bldgs.append((px, [], tg))
            stats['bldg_way'] += 1
        continue
    # --- дороги ---
    if hw in ROAD_W and tg.get('area') != 'yes':
        px = ring_px(refs)
        if len(px) >= 2:
            w = ROAD_W[hw]
            if w == 1:
                far = math.hypot(float(px[:, 0].mean()) - CX, float(px[:, 1].mean()) - CY) > 4.5 * S
                w = 2 if far else 1
            br = tg.get('bridge') not in (None, 'no')
            tu = tg.get('tunnel') not in (None, 'no')
            if tu and br:                       # «міст» у тунелі — просто проїзна дорога
                br = False
            lines.append(('road', w, px, br, tu, tg))
            stats['road_' + hw] += 1
        continue
    # --- пішохідні доріжки (у парках стануть стежками) ---
    if hw in ('footway', 'path', 'cycleway', 'bridleway', 'track'):
        if tg.get('footway') in ('sidewalk', 'crossing', 'link', 'traffic_island') or tg.get('informal') == 'yes':
            continue
        px = ring_px(refs)
        if len(px) >= 2:
            lines.append(('foot', 0, px, False, False, tg))
        continue
    # --- залізниця ---
    if rw in ('rail', 'light_rail', 'narrow_gauge', 'funicular'):
        px = ring_px(refs)
        if len(px) >= 2:
            lines.append(('rail', 0, px, tg.get('bridge') not in (None, 'no'), False, tg))
            stats['rail_' + rw] += 1
        continue
    # --- водні лінії ---
    if ww in ('river', 'canal', 'stream', 'drain', 'dam', 'ditch'):
        try:
            widm = float(tg.get('width') or 0)
        except ValueError:
            widm = 0
        if ww == 'river':
            wdt = 3 if widm >= 100 else (2 if widm >= 15 else 1)
        elif ww == 'canal':
            wdt = 2 if widm >= 20 else 1
        elif ww == 'dam':
            wdt = 2
        else:
            wdt = 1 if widm >= 6 else 0
        if not wdt:
            continue
        px = ring_px(refs)
        if len(px) >= 2:
            lines.append(('water', wdt, px, False, False, tg))
        continue
    if tg.get('man_made') == 'pier' and n >= 2 and not closed:
        px = ring_px(refs)
        if len(px) >= 2:
            lines.append(('pier', 1, px, False, False, tg))
        continue
    if tg.get('aeroway') in ('runway', 'taxiway') and n >= 2:
        px = ring_px(refs)
        if len(px) >= 2:
            lines.append(('aero', 4 if tg['aeroway'] == 'runway' else 2, px, False, False, tg))
        continue
    # --- площини ---
    if closed and n >= 4 and (any(k in tg for k in AREA_TAGS) or tg.get('area') == 'yes' or tg.get('man_made') == 'pier'):
        cls = area_class(tg)
        if cls:
            px = ring_px(refs)
            if len(px) >= 4:
                areas.append((cls[0], cls[1], px, []))
                stats['area_' + cls[0]] += 1
log('TOTAL lines', len(lines), 'areas', len(areas), 'bldgs', len(bldgs), 'admin', len(admin))

pickle.dump({'W': W, 'H': H, 'S': S, 'KX': KX, 'KY': KY, 'MLAT': MLAT, 'MLON': MLON,
             'bbox': (LON0, LAT0, LON1, LAT1),
             'lines': lines, 'areas': areas, 'bldgs': bldgs, 'admin': admin, 'pois': pois},
            open(OUT + '/features.pkl', 'wb'), protocol=4)
log('saved', OUT + '/features.pkl')

# ---- статистика для налаштування наступних кроків --------------------------------------------
print('\nhighway classes:', dict(sorted((k[5:], v) for k, v in stats.items() if k.startswith('road_'))))
print('areas by layer:', dict(sorted((k[5:], v) for k, v in stats.items() if k.startswith('area_'))))
bt = collections.Counter()
lv = 0
for o, h, tg in bldgs:
    bt[tg.get('building')] += 1
    if 'building:levels' in tg:
        lv += 1
print('\nbuildings:', sum(bt.values()), 'with levels:', lv)
print('building=*:', bt.most_common(45))
print('\nadmin boundaries:')
for o, h, tg in admin:
    if tg.get('admin_level') in ('4', '6', '8', '10') or tg.get('name') in ('Київ',):
        print('  ', tg.get('admin_level'), tg.get('boundary'), tg.get('place'), tg.get('name'), '| bbox x', round(float(o[:, 0].min())), round(float(o[:, 0].max())),
              'y', round(float(o[:, 1].min())), round(float(o[:, 1].max())), '| holes', len(h))
print('\nplace nodes:')
pc = collections.Counter()
for pid, lon, lat, tg in pois:
    if tg.get('place'):
        pc[tg['place']] += 1
print('  ', dict(pc))
for pid, lon, lat, tg in pois:
    pl = tg.get('place')
    if pl in ('city', 'town', 'suburb', 'quarter', 'neighbourhood', 'village'):
        print('  ', pl, '|', tg.get('name'), '|', round(lon, 4), round(lat, 4), '| pop', tg.get('population'))
