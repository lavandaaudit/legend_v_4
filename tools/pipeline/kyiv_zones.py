#!/usr/bin/env python3
"""Крок 5 пайплайна карти Києва: зони та райони.

  * райони (0..9) — 10 справжніх полігонів районів Києва з OSM (admin_level=10);
  * зони міста — «вододіл» (watershed) від осередків: вузлів place=quarter/suburb/neighbourhood
    з OSM, прив'язаних до ігрових зон; межі зон проходять великими дорогами, залізницею і лісами;
  * зони області — забудований кластер навколо вузла place=town/village (щільність будинків OSM)
    + околиці, обмежені полігоном населеного пункту і межами вододілу;
  * вода: Дніпро (12) / водосховище й Десна (16), острови (9);
  * особливі зони: Хрещатик (3), Майдан (4), Лавра (6), Батьківщина-Мати (7), нацпарк (48),
    Броварські ліси (17), Трипільська гора (21), аеропорт Бориспіль (68).

Всі вікна задані в координатах lon/lat (Карта може збільшуватися — тайли пересуваються).

Використання: python3 -I kyiv_zones.py <work/geo>
Результат: work/geo/zones.npz (zone, rai, urban, dens, lab, city)"""
import pickle, sys, time, collections
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
from shapely.geometry import Polygon
from shapely.validation import make_valid
from skimage.segmentation import watershed

T0 = time.time()


def log(*a):
    print(*a, '| t', round(time.time() - T0, 1), 's', flush=True)


def nm(s):
    """нормалізована назва: без апострофів, зі звичайними дефісами, у нижньому регістрі"""
    if not s:
        return ''
    s = s.lower()          # спершу нижній регістр: великі «І»/«Ї»/«Є» інакше не проходять заміни
    for a, b in (('’', "'"), ('ʼ', "'"), ('`', "'"), ('—', '-'), ('–', '-'), ('ґ', 'г'), ('і', 'i'), ('ї', 'i'), ('є', 'е')):
        s = s.replace(a, b)
    return ' '.join(s.replace("'", '').split())


OUT = sys.argv[1]
F = pickle.load(open(OUT + '/features.pkl', 'rb'))
R = np.load(OUT + '/raster.npz')
W, H = F['W'], F['H']
ter, water, veg = R['ter'], R['water'], R['veg']
KX, KY = F['KX'], F['KY']
LON0, LAT1 = F['bbox'][0], F['bbox'][3]
GRASS, PARK, FIELD, RAIL, WATER, ROAD = 0, 1, 2, 11, 12, 13
NZ = 69
log('map', W, H)


def px(lon, lat):
    return (lon - LON0) * KX, (LAT1 - lat) * KY


def box(lon0, lon1, lat0, lat1):
    """прямокутник у тайлах за географічними координатами (включно)"""
    x0, y0 = px(lon0, lat1)
    x1, y1 = px(lon1, lat0)
    return max(0, int(x0)), min(W, int(x1) + 1), max(0, int(y0)), min(H, int(y1) + 1)


def parts(outer, holes):
    """полігон → список простих полігонів без самоперетинів (shapely make_valid)"""
    try:
        p = Polygon(outer, [h for h in holes if len(h) >= 3])
        if not p.is_valid:
            p = make_valid(p)
    except Exception as e:
        log('bad polygon', e)
        return []
    out = []

    def walk(g):
        if g.geom_type == 'Polygon':
            out.append(g)
        elif hasattr(g, 'geoms'):
            for q in g.geoms:
                walk(q)
    walk(p)
    return out


def mask_polys(polys):
    im = Image.new('L', (W, H), 0)
    d = ImageDraw.Draw(im)
    for p in polys:
        d.polygon(np.asarray(p.exterior.coords).ravel().tolist(), fill=1)
        for h in p.interiors:
            d.polygon(np.asarray(h.coords).ravel().tolist(), fill=0)
    return np.array(im, dtype=bool)


def snap(x, y, ok, r=10):
    """найближчий «прохідний» тайл до точки (або None)"""
    xi, yi = min(W - 1, max(0, int(round(x)))), min(H - 1, max(0, int(round(y))))
    if ok[yi, xi]:
        return xi, yi
    y0, y1, x0, x1 = max(0, yi - r), min(H, yi + r + 1), max(0, xi - r), min(W, xi + r + 1)
    ys, xs = np.nonzero(ok[y0:y1, x0:x1])
    if not len(xs):
        return None
    j = int(np.argmin((xs + x0 - x) ** 2 + (ys + y0 - y) ** 2))
    return int(xs[j]) + x0, int(ys[j]) + y0


# ------------------------------------------------------------------ 1. РАЙОНИ
RAION = {'оболонський район': 0, 'подільський район': 1, 'шевченківський район': 2, 'святошинський район': 3,
         "соломянський район": 4, 'печерський район': 5, 'голосіївський район': 6, 'деснянський район': 7,
         'дніпровський район': 8, 'дарницький район': 9}
rai = np.full((H, W), 255, np.uint8)
city = np.zeros((H, W), bool)
seen = set()
for o, h, tg in F['admin']:
    k = nm(tg.get('name'))
    if tg.get('admin_level') == '10' and k in RAION and k not in seen:
        seen.add(k)
        m = mask_polys(parts(o, h))
        rai[m] = RAION[k]
        city |= m
        log('raion', k, 'km2', round(m.sum() * 625 / 1e6, 1))
for o, h, tg in F['admin']:
    if tg.get('admin_level') == '4' and tg.get('name') == 'Київ':
        m = mask_polys(parts(o, h))
        log('city relation km2', round(m.sum() * 625 / 1e6, 1), '| raions union km2', round(city.sum() * 625 / 1e6, 1),
            '| only city', round((m & ~city).sum() * 625 / 1e6, 2), '| only raions', round((city & ~m).sum() * 625 / 1e6, 2))
        only = m & ~city
        lbl, n = ndimage.label(only)
        if n:
            sz = ndimage.sum(only, lbl, index=np.arange(1, n + 1))
            keep = np.zeros(n + 1, bool)
            keep[1:] = sz >= 80          # дрібні розбіжності на межах ігноруємо, великі клапті додаємо
            add = keep[lbl]
            if add.any():
                _, idx = ndimage.distance_transform_edt(rai == 255, return_indices=True)
                rai[add] = rai[idx[0][add], idx[1][add]]
                city |= add
                log('added city patches', int(keep[1:].sum()), '| tiles', int(add.sum()))
log('city km2', round(city.sum() * 625 / 1e6, 1))

# ------------------------------------------------------------------ 2. ЩІЛЬНІСТЬ ЗАБУДОВИ
im = Image.new('L', (W, H), 0)
d = ImageDraw.Draw(im)
for o, h, tg in F['bldgs']:
    if len(o) >= 3:
        d.polygon(o.ravel().tolist(), fill=1)
        for hh in h:
            if len(hh) >= 3:
                d.polygon(hh.ravel().tolist(), fill=0)
bmask = np.array(im, dtype=bool)
dens = ndimage.gaussian_filter(bmask.astype(np.float32), 6.0)
log('building footprint tiles', int(bmask.sum()), '| density ready')
core_raw = dens > 0.015
core_raw = ndimage.binary_closing(core_raw, iterations=2)
core_raw = ndimage.binary_dilation(core_raw, iterations=3)
urban = ndimage.binary_dilation(dens > 0.02, iterations=6)
del im, bmask
clab, NCL = ndimage.label(core_raw)
log('built-up clusters', NCL)

# ------------------------------------------------------------------ 3. ОСЕРДКИ ЗОН
# міські осередки: назва вузла place=quarter/suburb/neighbourhood → зона
SEED = {
    'оболонь': 0, 'мінський масив': 0, 'приорка': 0, 'кінь-грусть': 0, 'плоске': 0, 'вітряні гори': 0,
    'кристерова гірка': 0, 'вишгородський масив': 0,
    'пуща-водиця': 47,
    'сирець': 37, 'виноградар': 37, 'берковець': 37, 'мостицький масив': 37,
    'поділ': 1, 'куренівка': 1, 'почайна': 1, 'замковище': 1, 'западинка': 1, 'коноплянка': 1, 'глибочиця': 1,
    'старий київ': 2, 'гончарі-кожумяки': 2, 'кудрявець': 2, 'афанасівський яр': 2, 'лукянівка': 2, 'татарка': 2,
    'щекавиця': 2, 'юрковиця': 2, 'богуславщина': 2,
    'печерськ': 5, 'липки': 5, 'клов': 5, 'урядовий квартал': 5, 'царське село': 5, 'черепанова гора': 5,
    'хрести': 5, 'берестове': 5, 'аскольдова могила': 5, 'соколиний ріг': 5, 'звіринець': 5,
    'видубичі': 5, 'теличка': 5,
    'саперна слобідка': 31, 'саперне поле': 31,
    'лівобережний масив': 8, 'русанівка': 8, 'микільська слобідка': 8, 'русанівські сади': 8,
    'дарниця': 10, 'дарницький масив': 10, 'березняки': 10, 'стара дарниця': 10, 'рембаза': 10, 'нова дарниця': 10,
    'шлакоблок': 10, 'дврз': 10, 'куликове': 10,
    "соломянка": 11, 'залізничний масив': 11, 'євбаз': 11, 'пост-волинський': 11,
    'село трощина': 14, 'воскресенка': 14, 'райдужний масив': 14, 'кибальчич': 14,
    'вигурівщина-троєщина': 15, 'вигурівщина': 15,
    'харківський масив': 19, 'червоний хутір': 19,
    'шулявка': 28, 'політехнічний інститут': 28, 'чоколівка': 28, 'караваєві дачі': 28, 'новокараваєві дачі': 28,
    'казенні дачі': 28,
    'святошин': 29, 'нівки': 29, 'відрадний': 29, 'жовтневе': 29, 'перемога': 29,
    'академмістечко': 30, 'біличі': 30, 'новобіличі': 30, 'село біличі': 30, 'сахалін': 30,
    'борщагівка': 54, 'південна борщагівка': 54, 'михайлівська борщагівка': 54,
    'олександрівська слобідка': 36, 'протасів яр': 36, 'паньківщина': 36,
    'жуляни': 56,
    'деміївка': 32, 'забайківя': 32, 'ямки': 32, 'ширма': 32, 'монтажник': 32,
    'теремки': 33, 'теремки-i': 33, 'теремки-ii': 33, 'теремки-iii': 33, 'совки': 33,
    'голосіїв': 35, 'багринова гора': 35, 'добрий шлях': 35, 'китаїв': 35, 'корчувате': 35, 'самбурки': 35,
    'чорна гора': 35, 'бусова гора': 35, 'цимбалів яр': 35, 'віта-литовська': 35,
    'феофанія': 41, 'пирогів': 41, 'мишоловка': 41, 'селище академічне': 41, 'яровці': 41,
    'лісовий масив': 38, 'північно-броварський масив': 38,
    'позняки': 39, 'осокорки': 39, 'село позняки': 39, 'село осокорки': 39,
    'бортничі': 40,
}
# населені пункти області: назва → (зона, радіус околиць від краю забудови, тайлів)
SETTLE = {
    'ірпінь': (13, 40), 'пухівка': (18, 30), 'рожни': (20, 30), 'трипілля': (27, 26), 'мощун': (22, 30),
    'гостомель': (42, 30), 'васильків': (44, 40), 'ворзель': (50, 26), 'горенка': (52, 26),
    'михайлівка-рубежівка': (53, 24), 'петропавлівська борщагівка': (54, 24),
    'коцюбинське': (51, 26), 'буча': (25, 34), 'бровари': (26, 40), 'бориспіль': (46, 40), 'боярка': (43, 30),
    'тарасівка': (61, 24), 'українка': (45, 30), 'гатне': (58, 24), 'крюківщина': (57, 26), 'вишневе': (34, 30),
    'проліски': (66, 24), 'нові петрівці': (24, 30), 'софіївська борщагівка': (55, 26), 'чабани': (59, 24),
    'зазимя': (62, 28), 'хотів': (60, 24), 'требухів': (64, 24), 'щасливе': (65, 24), 'гора': (67, 24),
    'вишгород': (23, 30),
}
# назви порівнюються з нормалізованими назвами OSM (nm перетворює «і»→«i», «ї»→«i») — ключі теж нормалізуємо,
# інакше будь-яка назва з «і»/«ї» не знаходиться (Ірпінь, Бортничі, Лісовий масив…)
SEED = {nm(k): v for k, v in SEED.items()}
SETTLE = {nm(k): v for k, v in SETTLE.items()}
# додаткові осередки за координатами (об'єкти без вузла place): (lon, lat, зона)
EXTRA = [(30.52483, 50.41311, 31),          # «Либідська» — біля однойменної станції метро
         (30.1929, 50.6014, 42)]            # льотна смуга аеропорту Гостомель
CITY_ZONES = {0, 1, 2, 5, 8, 10, 11, 14, 15, 19, 28, 29, 30, 31, 32, 33, 35, 36, 37, 38, 39, 40, 41, 47, 54, 56}
OBL = sorted(set(range(13, NZ)) - CITY_ZONES - {16, 17, 21, 48, 49, 63, 68})

# полігони населених пунктів області за назвою
POLY = collections.defaultdict(list)
for o, h, tg in F['admin']:
    k = nm(tg.get('name'))
    if k in SETTLE and tg.get('admin_level') in ('8', '9', '10'):
        POLY[k].append((o, h))
log('settlement polygons:', {k: len(v) for k, v in POLY.items()})

land = ~water
seeds = []                       # (x, y, зона)
missed = collections.Counter()
cand = collections.defaultdict(list)
for pid, lon, lat, tg in F['pois']:
    pl = tg.get('place')
    k = nm(tg.get('name'))
    if pl in ('suburb', 'quarter', 'neighbourhood', 'city_block', 'hamlet', 'isolated_dwelling'):
        x, y = px(lon, lat)
        if k in SEED:
            seeds.append((float(x), float(y), SEED[k]))
        elif city[min(H - 1, max(0, int(y))), min(W - 1, max(0, int(x)))]:
            missed[tg.get('name')] += 1
    elif pl in ('town', 'village', 'city') and k in SETTLE:
        x, y = px(lon, lat)
        cand[k].append((float(x), float(y)))
log('city seeds', len(seeds), '| unmatched named nodes inside city:', sum(missed.values()))
print('   unmatched:', missed.most_common(200))

# осередок населеного пункту: вузол усередині його полігона, або найближчий до вузла, або за адресами
sett = {}
for k, (z, reach) in SETTLE.items():
    nodes = cand.get(k, [])
    ex = [(lon, lat) for pid, lon, lat, tg in F['pois'] if nm(tg.get('name')) == k]
    px_, py_ = None, None
    if k in POLY:
        pm = mask_polys([p for o, h in POLY[k] for p in parts(o, h)])
        big_poly = pm.sum() * 625 / 1e6 > 40          # громада на весь район — центром не користуємось
        inside = [(x, y) for x, y in nodes if pm[min(H - 1, int(y)), min(W - 1, int(x))]]
        if inside:
            px_, py_ = inside[0]
        elif nodes:
            dd = ndimage.distance_transform_edt(~pm)
            px_, py_ = min(nodes, key=lambda q: dd[int(q[1]), int(q[0])] ** 2)
        elif not big_poly and not ex:
            dd = ndimage.distance_transform_edt(~pm)
            py_, px_ = np.unravel_index(int(dd.argmax()), dd.shape)
        how = 'node in polygon' if inside else ('node near polygon' if nodes else ('polygon centre' if px_ is not None else ''))
    elif nodes:
        px_, py_ = nodes[0]
        how = 'node'
    else:
        ax = [(lon, lat) for pid, lon, lat, tg in F['pois']
              if any(nm(tg.get(a)) == k for a in ('addr:city', 'addr:village', 'addr:suburb', 'addr:county'))]
        if ax:
            px_, py_ = px(float(np.mean([a[0] for a in ax])), float(np.mean([a[1] for a in ax])))
            how = f'addr x{len(ax)}'
    if px_ is None and ex:
        # точний збіг назви точки OSM (табличка «Рожни», зупинка тощо) — надійніше за центр полігону
        px_, py_ = px(float(np.median([a[0] for a in ex])), float(np.median([a[1] for a in ex])))
        how = f'exact poi x{len(ex)}'
    if px_ is None and len(k) >= 5:
        # запасний шлях: медіана точок, у назві яких є назва населеного пункту (зупинки, школи, відділення)
        ax = [(lon, lat) for pid, lon, lat, tg in F['pois'] if k in nm(tg.get('name'))]
        if len(ax) >= 3:
            mx_, my_ = float(np.median([a[0] for a in ax])), float(np.median([a[1] for a in ax]))
            near = [(lo, la) for lo, la in ax if abs(lo - mx_) * KX < 100 and abs(la - my_) * KY < 100]
            px_, py_ = px(float(np.mean([a[0] for a in near])), float(np.mean([a[1] for a in near])))
            how = f'name-match x{len(ax)}/{len(near)}'
    if px_ is None:
        print('   NO SEED for settlement', k, 'zone', z)
        continue
    sett[z] = (float(px_), float(py_), reach, k, how)
    print(f'   settle {z:2d} {k:26s} lon {LON0 + px_ / KX:.4f} lat {LAT1 - py_ / KY:.4f} | {how}')
for lon, lat, z in EXTRA:
    x, y = px(lon, lat)
    seeds.append((float(x), float(y), z))

# ------------------------------------------------------------------ 4. ВОДОДІЛ
cost = np.ones((H, W), np.float32)
cost[(ter == PARK) & (veg >= 1)] += 2.5
cost[ndimage.binary_dilation(ter == RAIL, iterations=1)] += 5.0
im = Image.new('L', (W, H), 0)
d = ImageDraw.Draw(im)
for kind, wc, pts, br, tu, tg in F['lines']:
    if kind == 'road' and wc >= 2:
        d.line(pts.ravel().tolist(), fill=1, width=3, joint='curve')
big = np.array(im, dtype=bool)
del im
cost[big] += 5.0
cost[(ter == ROAD) & ~big] += 1.5
log('cost ready; big road tiles', int(big.sum()))

markers = np.zeros((H, W), np.int32)
taken = np.zeros((H, W), bool)
nseed = collections.Counter()
seed_px = collections.defaultdict(list)


def put(x, y, z):
    p = snap(x, y, land)
    if p is None:
        return
    xi, yi = p
    seed_px[z].append((xi, yi))
    if taken[yi, xi]:
        return
    taken[yi, xi] = True
    markers[yi, xi] = z + 1
    nseed[z] += 1


for x, y, z in sorted(seeds, key=lambda s: (s[2] not in CITY_ZONES, s[2])):
    put(x, y, z)
for z, (x, y, reach, k, how) in sorted(sett.items()):
    put(x, y, z)
STEP = 36
vx = np.array([q[0] for zz in seed_px if zz not in CITY_ZONES for q in seed_px[zz]])
vy = np.array([q[1] for zz in seed_px if zz not in CITY_ZONES for q in seed_px[zz]])
nf = 0
for gy in range(STEP // 2, H, STEP):
    for gx in range(STEP // 2, W, STEP):
        if city[gy, gx] or not land[gy, gx] or taken[gy, gx] or urban[gy, gx]:
            continue
        if len(vx) and ((vx - gx) ** 2 + (vy - gy) ** 2).min() < 20 ** 2:
            continue
        markers[gy, gx] = 50
        taken[gy, gx] = True
        nf += 1
# компоненти суші без жодного осередка (острівці, клини на краях) — поля області
lblc, NCLAND = ndimage.label(land)
has = np.unique(lblc[markers > 0])
miss = land & ~np.isin(lblc, has)
lblm, nmiss = ndimage.label(miss)
if nmiss:
    flat = lblm.ravel()
    nz = np.flatnonzero(flat)
    first = np.full(nmiss + 1, -1, np.int64)
    first[flat[nz[::-1]]] = nz[::-1]
    markers.flat[first[1:]] = 50
    log('marker-less land components', nmiss, 'tiles', int(miss.sum()))
del lblc, has, miss, lblm
log('markers: named', sum(nseed.values()), dict(sorted(nseed.items())), '| field', nf, '| missing zones',
    [z for z in range(NZ) if z not in nseed and z not in (3, 4, 9, 12, 16, 17, 21, 48, 63, 68)])
zs = watershed(cost, markers, mask=land)
zone = zs.astype(np.int32) - 1
del zs, markers, taken, cost
log('watershed done; unassigned land tiles', int((zone < 0).sum()))
zone[zone < 0] = 49          # безмаркерні острови й піщані коси → поле

# зони-крихітки (усього < 0.4 км²) приєднуємо до сусіда з найдовшою спільною межею
FIXED = {49} | set(range(13, NZ))
for it in range(4):
    areas = np.bincount(zone.ravel(), minlength=NZ)
    small = [z for z in range(NZ) if 0 < areas[z] < 650 and z not in FIXED]
    if not small:
        break
    sm = np.isin(zone, small)
    pairs = collections.Counter()
    for dy, dx in ((0, 1), (1, 0)):
        a = zone[max(0, dy):H + min(0, dy), max(0, dx):W + min(0, dx)]
        b = zone[max(0, -dy):H + min(0, -dy), max(0, -dx):W + min(0, -dx)]
        sa = sm[max(0, dy):H + min(0, dy), max(0, dx):W + min(0, dx)]
        sel = sa & (a != b)
        aa, bb = a[sel], b[sel]
        u, c = np.unique(aa * 256 + bb, return_counts=True)
        for kk, cc in zip(u.tolist(), c.tolist()):
            pairs[(kk // 256, kk % 256)] += cc
    remap = {}
    for z in small:
        best = max(((c, nb) for (zz, nb), c in pairs.items() if zz == z), default=(0, None))[1]
        if best is not None:
            remap[z] = best
    if not remap:
        break
    lut = np.arange(NZ)
    for z, nb in remap.items():
        lut[z] = nb
    zone = lut[zone]
    log('merge tiny zones pass', it, remap)

# зони населених пунктів: басейн (+ частини полігона, які зайняли басейни міських зон) ∩ околиці забудови
yy, xx = np.mgrid[0:H, 0:W]
for z in OBL:
    if z not in sett:
        continue
    sx, sy, reach, k, how = sett[z]
    m = zone == z
    pm = None
    if k in POLY:
        pm = mask_polys([p for o, h in POLY[k] for p in parts(o, h)])
        if pm.sum() * 625 / 1e6 > 60:                 # громада, а не село — полігон ігноруємо
            pm = None
    if pm is not None:
        m |= pm & np.isin(zone, list(CITY_ZONES)) & ~city
        m |= pm & (zone == 49)                        # добираємо поле всередині сільського полігону
        m &= pm | (zone == z)
    m &= ~city
    win = core_raw[max(0, int(sy) - 20):int(sy) + 21, max(0, int(sx) - 20):int(sx) + 21]
    ys, xs = np.nonzero(win)
    near = np.zeros((H, W), bool)
    cid = 0
    if len(xs):
        j = int(np.argmin((xs + max(0, int(sy) - 20) - sy) ** 2 + (xs + max(0, int(sx) - 20) - sx) ** 2))
        cid = clab[int(ys[j]) + max(0, int(sy) - 20), int(xs[j]) + max(0, int(sx) - 20)]
        near = clab == cid
    if cid == 0 or not near.any():
        near = (xx - sx) ** 2 + (yy - sy) ** 2 < reach ** 2
    else:
        near = ndimage.binary_dilation(near, iterations=reach)
    m &= near
    n_before = int((zone == z).sum())
    zone[zone == z] = 49
    zone[m] = z
    print(f'   oblast zone {z:2d} {k:24s} basin {n_before * 625 / 1e6:6.2f} km2 -> kept {int(m.sum()) * 625 / 1e6:6.2f} km2'
          f' | city-mask excluded, reach {reach}')
del yy, xx, clab

# міські зони не виходять за межу міста; поза містом — поля області (49)
cz = np.isin(zone, list(CITY_ZONES))
zone[cz & ~city] = 49
# селище Петропавлівська Борщагівка (54) і міські Борщагівки — одна зона: додаємо кластер поза містом
if 54 in sett:
    sx, sy, reach, k, how = sett[54]
    pm = None
    if k in POLY:
        pm = mask_polys([p for o, h in POLY[k] for p in parts(o, h)])
        if pm.sum() * 625 / 1e6 > 60:
            pm = None
    dd = (np.arange(W)[None, :] - sx) ** 2 + (np.arange(H)[:, None] - sy) ** 2
    add = ~city & ~water & (dd < (reach + 14) ** 2)
    if pm is not None:
        add &= pm | (dd < 14 ** 2)
    zone[add] = 54
    log('petropavlivska borshchagivka added tiles', int(add.sum()))

# ------------------------------------------------------------------ 5. ОСОБЛИВІ ЗОНИ
# національний парк Голосіївський
for o, h, tg in F['admin']:
    if tg.get('boundary') in ('protected_area', 'national_park') and nm('голосіїв') in nm(tg.get('name')):
        m = mask_polys(parts(o, h))
        zone[m & land] = 48
        log('npp', tg.get('name'), 'km2', round(m.sum() * 625 / 1e6, 1))
# Броварські ліси: ліси між східною межею Києва і Броварами
x0, x1, y0, y1 = box(30.700, 30.880, 50.375, 50.475)
sel = np.zeros((H, W), bool)
sel[y0:y1, x0:x1] = True
zone[sel & (ter == PARK) & (veg >= 1) & land] = 17
log('brovary forest tiles', int(((zone == 17)).sum()))
# аеропорт Бориспіль: льотні смуги й руліжні доріжки
ax, ay = [], []
for kind, wc, pts, br, tu, tg in F['lines']:
    if kind == 'aero':
        cx, cy = pts[:, 0].mean(), pts[:, 1].mean()
        lon, lat = LON0 + cx / KX, LAT1 - cy / KY
        if 30.87 <= lon <= 30.92 and 50.31 <= lat <= 50.37:
            ax += [pts[:, 0].min(), pts[:, 0].max()]
            ay += [pts[:, 1].min(), pts[:, 1].max()]
if ax:
    zone[max(0, int(min(ay)) - 8):int(max(ay)) + 9, max(0, int(min(ax)) - 8):int(max(ax)) + 9] = 68
    log('boryspil airport zone x', int(min(ax)), int(max(ax)), 'y', int(min(ay)), int(max(ay)))
# Лавра і Батьківщина-Мати (координати — точки з OSM)
for (lon, lat, z, hw, hh) in ((30.55434, 50.43496, 6, 12, 11), (30.56307, 50.42655, 7, 12, 12)):
    x, y = px(lon, lat)
    zone[int(y - hh):int(y + hh) + 1, int(x - hw):int(x + hw) + 1] = z
    log('special zone', z, 'at', round(x), round(y))
# Хрещатик: смуга вздовж вулиці (лише в центрі міста)
im = Image.new('L', (W, H), 0)
d = ImageDraw.Draw(im)
bx0, bx1, by0, by1 = box(30.500, 30.545, 50.440, 50.462)
n = 0
for kind, wc, pts, br, tu, tg in F['lines']:
    if kind == 'road' and nm(tg.get('name')) in ('хрещатик', 'хрещатик вулиця', 'вулиця хрещатик'):
        if bx0 <= pts[:, 0].mean() <= bx1 and by0 <= pts[:, 1].mean() <= by1:
            d.line(pts.ravel().tolist(), fill=1, width=9, joint='curve')
            n += 1
khr = np.array(im, dtype=bool)
del im
zone[khr & land] = 3
log('khreshchatyk ways', n, 'tiles', int(khr.sum()))
# Майдан Незалежності — ПОВЕРХ смуги Хрещатика (площа ширша за вулицю)
x, y = px(30.5235, 50.4498)
yy, xx = np.mgrid[0:H, 0:W]
zone[(xx - x) ** 2 + (yy - y) ** 2 <= 5.5 ** 2] = 4
log('maidan at', round(x), round(y))
del yy, xx
# острови Дніпра: суша в прямокутнику, не з'єднана з берегами
x0, x1, y0, y1 = box(30.520, 30.590, 50.440, 50.510)
sub = land[y0:y1, x0:x1] & (ter[y0:y1, x0:x1] != ROAD)
lbl, n = ndimage.label(sub)
edge = set(np.unique(np.concatenate([lbl[0], lbl[-1], lbl[:, 0], lbl[:, -1]])))
isl = np.isin(lbl, [i for i in range(1, n + 1) if i not in edge])
sub9 = np.zeros((H, W), bool)
sub9[y0:y1, x0:x1] = isl
zone[sub9] = 9
log('islands components', n, 'kept', int(isl.sum()), 'tiles')
# Трипільська гора: височина (рівень рельєфу >= 3) біля Трипілля
elev = np.load(OUT + '/dem.npz')['elev']
if 27 in sett:
    sx, sy, reach, k, how = sett[27]
    dd = (np.arange(W)[None, :] - sx) ** 2 + (np.arange(H)[:, None] - sy) ** 2
    disc = dd < 55 ** 2
    e = elev[disc]
    if e.size and e.max() >= 1:                    # поріг висоти — локальний (85-й перцентиль), не глобальний
        thr = float(np.percentile(e, 85))
        m = land & disc & (elev >= thr)
        zone[m] = 21
        log('trypilska hora tiles', int(m.sum()), 'thr', round(thr, 2), 'max', round(float(e.max()), 2))

# ------------------------------------------------------------------ 6. ВОДА
y_dam = px(30.5, 50.5875)[1]
x_desna = px(30.538, 50.5)[0]
y_desna = px(30.5, 50.545)[1]
res = (np.arange(H)[:, None] < y_dam) | ((np.arange(H)[:, None] < y_desna) & (np.arange(W)[None, :] > x_desna))
zone[water] = 12
zone[water & res] = 16
# берег Нових Петрівців (смуга вздовж водосховища) — окрема зона
m24 = zone == 24
if m24.any():
    bank = m24 & ndimage.binary_dilation(water, iterations=7)
    zone[bank] = 63
    log('novi petrivtsi bank tiles', int(bank.sum()))
zone[zone < 0] = 49
zone = zone.astype(np.uint8)

# ------------------------------------------------------------------ 7. ПІДПИСИ І СТАТИСТИКА
lab = np.zeros((NZ, 2), np.int32)
cnt = np.bincount(zone.ravel(), minlength=NZ)
for z in range(NZ):
    m = zone == z
    if not m.any():
        print(f'  zone {z:2d}: ABSENT')
        continue
    lbl, n = ndimage.label(m)
    if n > 1:
        sz = np.bincount(lbl.ravel())
        sz[0] = 0
        m = lbl == int(sz.argmax())
    dd = ndimage.distance_transform_edt(m)
    yy, xx = np.unravel_index(int(dd.argmax()), dd.shape)
    lab[z] = (xx, yy)
    ys, xs = np.nonzero(m)
    print(f'  zone {z:2d}: {cnt[z] * 625 / 1e6:7.2f} km2 | label {xx},{yy} | bbox x {xs.min()}..{xs.max()} y {ys.min()}..{ys.max()}'
          f' | lon {LON0 + xx / KX:.3f} lat {LAT1 - yy / KY:.4f}')
np.savez_compressed(OUT + '/zones.npz', zone=zone, rai=rai, urban=urban.astype(np.uint8),
                    dens=np.clip(dens * 255 * 4, 0, 255).astype(np.uint8), lab=lab, city=city.astype(np.uint8))
log('saved zones.npz')
