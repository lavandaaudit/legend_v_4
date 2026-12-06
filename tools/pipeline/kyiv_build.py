#!/usr/bin/env python3
"""Крок 6 пайплайна: будівлі з контурів OSM + якорі локацій.

  * кожен контур будівлі OSM → прямокутник (minAreaRect) на тайлах 25 м;
  * розстановка за пріоритетом (громадські → великі → середні → житлові → сараї),
    з відступом-кільцем навколо (правило прохідності: будинки не стоять стіна-до-стіни);
  * будинки злегка зсунуті, щоб не перетинати дороги; терен під ними — бетон,
    двори між ними — тротуар/бруківка/бетон/ґрунт;
  * сітка дерев 4×4 тайли (кількість + вид: парк/ліс/сосна/тополя/сад/вуличні);
  * якорі: орієнтири (ластавка? ні — пам'ятки), входи метро, АЗС, мости, села, озеро, гора, база КПІ.

Використання: python3 -I kyiv_build.py <work/geo>
Результат: work/geo/build.npz (occ, ter, bx, by, bw, bd, bc, blv, tcnt, tsp),
           work/geo/anchors.json, work/geo/cats.json, work/geo/build.log"""
import pickle, sys, time, re, json, collections
import numpy as np
from scipy import ndimage
import cv2

T0 = time.time()


def log(*a):
    print(*a, '| t', round(time.time() - T0, 1), 's', flush=True)


OUT = sys.argv[1]
F = pickle.load(open(OUT + '/features.pkl', 'rb'))
R = np.load(OUT + '/raster.npz')
Z = np.load(OUT + '/zones.npz')
W, H = F['W'], F['H']
KX, KY = F['KX'], F['KY']
LON0, LAT1 = F['bbox'][0], F['bbox'][3]
ter = R['ter'].copy()
veg = R['veg']
water = R['water']
road = R['road']
brg = R['brg']
zone = Z['zone']
urban = Z['urban']
dens = Z['dens']
city = Z['city'].astype(bool)
lab = Z['lab']
log('map', W, H)


def px(lon, lat):
    return (lon - LON0) * KX, (LAT1 - lat) * KY


# --------------------------------------------------------------- 1. КАТЕГОРІЇ
# назва → (w, d); успадковані категорії гри з готовими PNG-спрайтами
LEGACY = {
    'khrus': (3, 2), 'khrus2': (3, 2), 'hist2': (3, 2), 'hist2b': (3, 2), 'hist2c': (3, 2),
    'classicB': (3, 2), 'podilC': (3, 2), 'dacha1': (3, 2), 'dacha2': (3, 2), 'dacha3': (3, 2),
    'vill1': (3, 2), 'retroD': (3, 2), 'khrus_dmg': (3, 2),
    'panel9': (3, 3), 'panel9b': (3, 3), 'panel_c1': (3, 3), 'panel_c2': (3, 3), 'tower_g': (3, 3),
    'towerO': (3, 3), 'panelW': (3, 3), 'towerb1': (3, 3), 'towerb2': (3, 3), 'panel_b1': (3, 3),
    'panel_b2': (3, 3), 'panel_v1': (3, 3), 'desnT': (3, 3), 'rusanT': (3, 3), 'officeT': (3, 3),
    'panel9_dmg': (3, 3),
    'hist3': (4, 2), 'admin3': (4, 2), 'univB': (4, 2), 'govtB': (4, 2), 'raildepB': (4, 2),
    'admin4': (4, 3), 'factory': (4, 3), 'factory2': (4, 3), 'hospB': (4, 3), 'warehB': (4, 3),
    'shop1': (3, 1), 'shop2': (3, 1),
    'vill2': (2, 2), 'podilA': (2, 2), 'podilB': (2, 2), 'bhouse1': (2, 2), 'bhouse2': (2, 2),
    'wood1': (2, 2), 'wood2': (2, 2), 'cottage_b': (2, 2), 'retroA': (2, 2), 'retroB': (2, 2),
    'retroC': (2, 2), 'retroE': (2, 2),
    'fnmarket': (5, 3), 'mallB': (5, 3), 'marketB': (5, 3),
    'garage': (1, 1), 'hist_ruin': (2, 1),
}
# нові «тонкі» родини (спрайти рендерить kyiv_sprites.py з наборів Kenney CC0)
# v9: висоти знижені під ізометрію (герой ~30 px; вежі не вищі за 130 px)
HPX = {'hs': 36, 'hs2': 46, 'lo': 42, 's5': 58, 's9': 92, 'h2': 54, 'in': 44, 'sh': 24,
       'tw1': 110, 'tw2': 130, 'tws': 116}
FAM_SIZES = {
    'hs': [(1, 1), (2, 1), (1, 2)],
    'hs2': [(1, 1), (2, 1), (1, 2)],
    'lo': [(2, 1), (3, 1), (4, 1), (1, 2), (1, 3), (1, 4)],
    's5': [(2, 1), (3, 1), (4, 1), (1, 2), (1, 3), (1, 4), (2, 2), (3, 2), (2, 3)],
    's9': [(2, 1), (3, 1), (4, 1), (1, 2), (1, 3), (1, 4), (2, 2), (3, 2), (2, 3)],
    'h2': [(3, 1), (4, 1), (5, 1), (6, 1), (1, 3), (1, 4), (1, 5), (1, 6), (3, 2), (4, 2), (2, 3), (3, 3)],
    'in': [(w, d) for w in range(1, 7) for d in range(1, 4)] + [(w, d) for d in range(4, 7) for w in range(1, 4)],
    'sh': [(1, 1)],
    'tw1': [(1, 1)],
    'tw2': [(2, 2)],
    'tws': [(2, 1), (3, 1), (1, 2), (1, 3)],
}
FAM_VAR = {'hs': 3, 'hs2': 2, 'lo': 1, 's5': 2, 's9': 2, 'h2': 1, 'in': 1, 'sh': 2, 'tw1': 2, 'tw2': 3, 'tws': 1}

CATS = dict(LEGACY)
NEW = []
for fam, sizes in FAM_SIZES.items():
    for (w, d) in sizes:
        for v in range(FAM_VAR[fam]):
            nm2 = f'{fam}_{w}x{d}' + (chr(ord("a") + v) if FAM_VAR[fam] > 1 else '')
            CATS[nm2] = (w, d)
            NEW.append({'name': nm2, 'w': w, 'd': d, 'hpx': HPX[fam], 'fam': fam})
SIZE2CATS = collections.defaultdict(list)
for nm2, (w, d) in CATS.items():
    SIZE2CATS[(w, d)].append(nm2)
log('categories', len(CATS), '(нові', len(NEW), ')')

# --------------------------------------------------------------- 2. РЕЗЕРВИ
res = np.zeros((H, W), np.uint8)          # 1 — орієнтир/АЗС/база: тут не будуємо
BT = np.isin(ter, [0, 1, 2, 4, 6, 7, 9, 10])   # терен, придатний під будівлю

LM_WD = {'motherland': (3, 3), 'museum': (5, 3), 'lavra_cath': (5, 4), 'lavra_refect': (4, 3),
         'lavra_bell': (3, 3), 'caves_chapel': (3, 3), 'sophia_cath': (5, 4), 'sophia_bell': (3, 3),
         'golden_gate': (3, 2), 'maidan_col': (3, 3), 'lachida': (6, 2), 'st_andrew': (4, 3),
         'gostyny': (6, 2), 'samson': (2, 2), 'radio_tower': (1, 1), 'mm13': (4, 3), 'vokzal': (6, 3),
         'zolotoverh': (5, 3), 'rport': (4, 3), 'vdnh': (5, 3), 'aero': (5, 3), 'darn_tec': (5, 4),
         'univ': (6, 2), 'stadium': (8, 6), 'stadium2': (7, 5), 'chapel': (3, 3), 'chapel2': (3, 3),
         'chapel3': (3, 3), 'zoo': (7, 5), 'poligraph': (5, 3), 'opera': (6, 4), 'circus': (5, 4),
         'avtovokzal': (6, 3), 'childlib': (5, 3)}
LM_PLAZA = {'maidan_col', 'golden_gate', 'samson', 'lachida'}
LM_ANCH = [
    ('motherland', 'батьківщина-мат', 30.56307, 50.42655),
    ('museum', 'музей.*(друг.*світ|ввв)|історії україни у другій', 30.55644, 50.43203),
    ('lavra_cath', 'успенськ.*собор', 30.55434, 50.43496),
    ('lavra_refect', 'трапезн', 30.5479, 50.43894),
    ('lavra_bell', 'велика дзвіниця|дзвіниця', 30.5567, 50.4343),
    ('caves_chapel', '(дальні|ближні) печери', 30.5449, 50.4411),
    ('sophia_cath', 'софійський собор', 30.51752, 50.45446),
    ('sophia_bell', 'дзвіниця', 30.5183, 50.4536),
    ('golden_gate', 'золоті ворота', 30.51348, 50.44825),
    ('maidan_col', 'монумент незалежност|стела незалежност', 30.5235, 50.4498),
    ('lachida', 'лядськ', 30.5247, 50.4492),
    ('st_andrew', 'андріївська церква', 30.51836, 50.45854),
    ('gostyny', 'гостинний двір', 30.5187, 50.4576),
    ('samson', 'самсон', 30.517, 50.464),
    ('radio_tower', 'телевежа|телевізійн', 30.5306, 50.4325),
    ('mm13', 'політехнічн', 30.4645, 50.4490),
    ('vokzal', 'залізничний вокзал', 30.48675, 50.43827),
    ('zolotoverh', 'золотоверх|михайлівський собор', 30.5211, 50.4544),
    ('rport', 'річков', 30.520, 50.463),
    ('vdnh', 'національний виставковий центр', 30.47417, 50.37998),
    ('aero', 'аеропорт «київ»|аеропорт київ', 30.4415, 50.4022),
    ('darn_tec', 'тец', 30.6205, 50.4090),
    ('univ', 'червоний корпус|університет св.*володимир', 30.5112, 50.4414),
    ('stadium', 'олімпійськ', 30.5219, 50.4349),
    ('stadium2', 'динамо.*лобановськ|лобановськ.*стадіон', 30.5305, 50.4342),
    ('chapel', 'каплиця святого князя ярослава', 30.52771, 50.40956),
    ('chapel2', 'каплиця св.*гіацинта', 30.4711, 50.46623),
    ('chapel3', 'каплиця вознесіння', 30.53399, 50.43403),
    # v9: домінанти з референсів — кожна у своєму районі
    ('zoo', 'зоопарк', 30.4536, 50.4543),
    ('poligraph', 'поліграфкнига', 30.4455, 50.4550),
    ('opera', 'національна опера|оперний театр', 30.5134, 50.4467),
    ('circus', 'цирк', 30.5130, 50.4412),
    ('avtovokzal', 'автовокзал', 30.4884, 50.4090),
    ('childlib', 'бібліотека', 30.4830, 50.4170),
]


def find_near(rx_str, lon, lat, rad=70):
    """найближча до (lon,lat) назва за regex серед точок і контурів OSM (спершу фільтр за вікном)"""
    rx = re.compile(rx_str, re.I | re.U)
    cx, cy = px(lon, lat)
    best, bd = None, float(rad * rad)
    m = (np.abs(P_XY[:, 0] - cx) < rad) & (np.abs(P_XY[:, 1] - cy) < rad)
    for j in np.flatnonzero(m):
        n = F['pois'][j][3].get('name', '')
        if n and rx.search(n):
            dd = float((P_XY[j, 0] - cx) ** 2 + (P_XY[j, 1] - cy) ** 2)
            if dd < bd:
                best, bd = (float(P_XY[j, 0]), float(P_XY[j, 1])), dd
    m = (np.abs(BL_XY[:, 0] - cx) < rad) & (np.abs(BL_XY[:, 1] - cy) < rad)
    for j in np.flatnonzero(m):
        n = B_NAME[j]
        if n and rx.search(n):
            dd = float((BL_XY[j, 0] - cx) ** 2 + (BL_XY[j, 1] - cy) ** 2)
            if dd < bd:
                best, bd = (float(BL_XY[j, 0]), float(BL_XY[j, 1])), dd
    return best


# центроїди точок і контурів — для швидкого пошуку орієнтирів
P_XY = np.array([[px(p[1], p[2])[0], px(p[1], p[2])[1]] for p in F['pois']], np.float32) \
    if F['pois'] else np.zeros((0, 2), np.float32)
BL_XY = np.array([[float(b[0][:, 0].mean()), float(b[0][:, 1].mean())] for b in F['bldgs']], np.float32)
B_NAME = [(b[2].get('name') or '') for b in F['bldgs']]
log('poi/footprint centroids ready')

anchors = {}
lm = {}
for key, rx, lo, la in LM_ANCH:
    p = find_near(rx, lo, la, rad=90)
    if p is None:
        p = px(lo, la)
        log('lm', key, 'НЕ ЗНАЙДЕНО — фікс. координати')
    x, y = int(round(p[0])), int(round(p[1]))
    w, d = LM_WD[key]
    x0, y0 = x - (w + 2) // 2, y - (d + 2) // 2
    xa, ya = max(0, x0), max(0, y0)
    xb, yb = min(W, x0 + w + 2), min(H, y0 + d + 2)
    if xb > xa and yb > ya:
        res[ya:yb, xa:xb] = 1
        ter[ya:yb, xa:xb] = 7 if key in LM_PLAZA else 6
    lm[key] = [x, y]
    log(f'lm {key:14s} at {x},{y}  lon {LON0 + x / KX:.4f} lat {LAT1 - y / KY:.4f}')
anchors['lm'] = lm
log('landmarks reserved:', len(lm))

# --------------------------------------------------------------- 3. МЕТРО, АЗС, БАЗА
mjson = json.load(open('/home/z/my-project/work/osm/metro.json'))
stations = []
for el in mjson.get('elements', []):
    tg = el.get('tags', {})
    if tg.get('railway') == 'station' and tg.get('name'):
        stations.append((tg['name'], float(el['lon']), float(el['lat'])))
log('metro stations in osm:', len(stations))


def nmuk(s):
    s = s.lower()
    for a, b in (('’', "'"), ('ʼ', "'"), ('`', "'"), ('—', '-'), ('–', '-'), ('і', 'i'), ('ї', 'i'), ('є', 'е'), ('ґ', 'г')):
        s = s.replace(a, b)
    return ' '.join(s.replace("'", '').split())


st_xy = np.array([[px(lo, la)[0], px(lo, la)[1]] for _, lo, la in stations], np.float32) if stations \
    else np.zeros((0, 2), np.float32)
metro = collections.defaultdict(list)
R500 = (500 / 25.0) ** 2
for pid, lo, la, tg in F['pois']:
    if tg.get('railway') != 'subway_entrance':
        continue
    x, y = px(lo, la)
    if len(st_xy):
        dd = ((st_xy[:, 0] - x) ** 2 + (st_xy[:, 1] - y) ** 2)
        j = int(dd.argmin())
        if dd[j] < R500:
            metro[nmuk(stations[j][0])].append([int(round(x)), int(round(y))])
anchors['metro'] = {k: sorted(v)[:6] for k, v in sorted(metro.items())}
log('metro anchors:', len(anchors['metro']), '| entrances bound:', sum(len(v) for v in anchors['metro'].values()))

fuel = [(pid, lo, la) for pid, lo, la, tg in F['pois'] if tg.get('amenity') == 'fuel']
gas = []
for pid, lo, la in fuel[:90]:
    x, y = px(lo, la)
    x0, y0 = int(round(x)) - 3, int(round(y)) - 3
    xa, ya = max(0, x0), max(0, y0)
    xb, yb = min(W, x0 + 7), min(H, y0 + 6)
    if xb - xa < 5 or yb - ya < 4 or res[ya:yb, xa:xb].any():
        continue
    res[ya:yb, xa:xb] = 1
    ter[ya:yb, xa:xb] = 4
    gas.append([xa + 3, ya + 2])
anchors['gas'] = gas
log('gas stations reserved:', len(gas), 'of', len(fuel))

# база КПІ (головний корпус) і точка появи гравця поруч
bx0, by0 = lm['mm13']
x0, y0 = max(0, bx0 - 8), max(0, by0 - 4)
res[y0:min(H, y0 + 10), x0:min(W, x0 + 16)] = 1
ter[y0:min(H, y0 + 10), x0:min(W, x0 + 16)] = 6
anchors['base'] = [bx0, by0]
anchors['spawn'] = [min(W - 2, bx0 + 1), min(H - 2, by0 + 5)]
log('base at', bx0, by0)

# --------------------------------------------------------------- 4. КАНДИДАТИ З КОНТУРІВ
OBL_KEEP = [13, 18, 20, 22, 23, 24, 25, 26, 27, 34, 42, 43, 44, 45, 46, 50, 51, 52, 53, 55, 57, 58, 59,
            60, 61, 62, 64, 65, 66, 67]
place_ok = city | (urban > 0) | np.isin(zone, OBL_KEEP)
log('place_ok tiles', int(place_ok.sum()), '=', round(place_ok.sum() * 625 / 1e6), 'km2')

RUIN_RX = re.compile(r'ruin|abandoned|руйн', re.I)


def kind_of(tg):
    b = (tg.get('building') or '').lower()
    am = (tg.get('amenity') or '').lower()
    if tg.get('building:ruined') == 'yes' or tg.get('abandoned') == 'yes' or tg.get('building:abandoned') == 'yes' \
            or RUIN_RX.search(b):
        return 'ruin'
    if b in ('industrial', 'warehouse', 'service', 'shed', 'garage', 'garages', 'hangar', 'carport', 'roof',
             'greenhouse', 'bunker', 'silo', 'farm_auxiliary', 'barn', 'stable', 'cowshed', 'slurry_tank') \
            or tg.get('man_made') in ('storage_tank', 'silo', 'chimney'):
        return 'ind'
    if am == 'place_of_worship' or b in ('church', 'cathedral', 'chapel', 'monastery', 'synagogue', 'mosque'):
        return 'church'
    if am in ('school', 'kindergarten', 'university', 'college', 'hospital', 'clinic', 'fire_station', 'police',
              'library', 'public_building', 'townhall', 'courthouse', 'post_office') \
            or b in ('government', 'public', 'train_station', 'civic', 'school', 'university', 'hospital') \
            or tg.get('government'):
        return 'pub'
    if am in ('restaurant', 'cafe', 'bar', 'fast_food', 'pharmacy', 'bank', 'marketplace', 'cinema', 'theatre') \
            or b in ('retail', 'commercial', 'supermarket', 'mall', 'kiosk', 'hotel', 'office') \
            or tg.get('office') is not None:
        return 'com'
    if b in ('house', 'detached', 'semidetached_house', 'bungalow', 'terrace', 'villa'):
        return 'house'
    if b in ('apartments', 'residential', 'dormitory', 'construction'):
        return 'res'
    return 'unk'


def parse_lv(tg):
    s = tg.get('building:levels')
    if s:
        try:
            v = float(re.sub(r'[^0-9.]', '', str(s)) or 0)
            if v > 0:
                return max(1, min(16, int(round(v))))
        except ValueError:
            pass
    hh = tg.get('height')
    if hh:
        try:
            v = float(re.sub(r'[^0-9.]', '', str(hh)) or 0)
            if v > 0:
                return max(1, min(16, int(round(v / 3.2))))
        except ValueError:
            pass
    return 0


rng = np.random.default_rng(11)
cand = []
B = F['bldgs']
NB = len(B)
n_place_zone = 0
for i in range(NB):
    o = B[i][0]
    tg = B[i][2]
    xs, ys = o[:, 0], o[:, 1]
    area = 0.5 * abs(float(np.dot(xs, np.roll(ys, -1)) - np.dot(ys, np.roll(xs, -1))))
    if area < 0.02:
        continue
    cx, cy = float(xs.mean()), float(ys.mean())
    xi, yi = int(round(cx)), int(round(cy))
    if xi < 2 or yi < 2 or xi >= W - 2 or yi >= H - 2:
        continue
    n_place_zone += 1
    dv0 = int(dens[yi, xi])
    # v9: розрідження — дрібні сараї не множимо в щільному місті (друга перевірка після minAreaRect)
    if dv0 > 150 and area < 0.12 and rng.random() < 0.55:
        continue
    kind = kind_of(tg)
    (rcx, rcy), (rw, rh), ang = cv2.minAreaRect(o.astype(np.float32))
    box = cv2.boxPoints(((rcx, rcy), (rw, rh), ang))
    e1 = box[1] - box[0]
    e2 = box[2] - box[1]
    eL = e1 if float((e1 * e1).sum()) >= float((e2 * e2).sum()) else e2
    horiz = abs(float(eL[0])) >= abs(float(eL[1]))
    wl = min(6, max(1, int(round(rw))))
    ws = min(3, max(1, int(round(rh))))
    w, d = (wl, ws) if horiz else (ws, wl)
    if dv0 > 150 and w == 1 and d == 1 and kind in ('unk', 'ind') and rng.random() < 0.5:
        continue
    lv = parse_lv(tg)
    if lv == 0:
        dv = int(dens[min(H - 1, yi), min(W - 1, xi)])
        if kind == 'ind':
            lv = 1
        elif kind == 'house':
            lv = 1 if area < 0.12 else 2
        elif kind == 'church':
            lv = 1 if area < 0.5 else 2
        elif kind == 'com':
            lv = int(rng.integers(1, 3))
        elif kind == 'pub':
            lv = int(rng.integers(2, 5))
        elif vill := (not city[min(H - 1, yi), min(W - 1, xi)]):
            lv = int(rng.integers(1, 3))
        elif dv > 200:
            lv = int(rng.integers(4, 10))
        elif dv > 60:
            lv = int(rng.integers(3, 7))
        else:
            lv = int(rng.integers(2, 5))
    vill = not city[min(H - 1, yi), min(W - 1, xi)]
    # дрібні контури не бувають багатоповерховими
    if lv > 2 and area < 0.2:
        lv = 1 if area < 0.12 else 2
    elif lv > 4 and area < 0.5:
        lv = int(rng.integers(2, 5))
    if kind in ('church', 'pub'):
        rank = 0
    elif kind == 'com' and area >= 3:
        rank = 1
    elif area >= 6:
        rank = 1
    elif area >= 3:
        rank = 2
    elif area >= 1.2:
        rank = 3
    elif kind == 'ind' or (w == 1 and d == 1):
        rank = 5
    else:
        rank = 4
    cand.append((rank, area, xi, yi, w, d, kind, lv, vill, i))
log('candidates:', len(cand), 'in place zone', n_place_zone, '| of footprints', NB)

# --------------------------------------------------------------- 5. РОЗСТАНОВКА
SIZE2CATS = {s: [n for n, (w, d) in CATS.items() if (w, d) == s] for s in set(CATS.values())}


def cat_for(kind, lv, w, d, vill, dv, rr):
    S = (w, d)

    def fam(f):
        return [n for n in SIZE2CATS[S] if n.split('_')[0] == f]

    def leg(names):
        return [n for n in names if CATS[n] == S]

    if kind == 'ruin':
        if S == (3, 2):
            return 'khrus_dmg'
        if S == (3, 3):
            return 'panel9_dmg'
        if S == (2, 1):
            return 'hist_ruin'
        return None
    if kind == 'church':
        p = leg(['classicB']) or fam('h2')
        return rr.choice(p) if p else None
    if kind == 'ind':
        if S == (4, 3):
            return str(rr.choice(['factory', 'factory2', 'warehB']))
        if S == (4, 2):
            return 'raildepB'
        p = fam('in') or fam('sh') or leg(['garage'])
        return rr.choice(p) if p else None
    if kind == 'com':
        if S == (3, 1):
            return str(rr.choice(['shop1', 'shop2']))
        if S == (5, 3):
            return str(rr.choice(['mallB', 'marketB', 'fnmarket']))
        p = fam('tws') or fam('s9') or fam('s5') if lv >= 4 else fam('lo') or fam('h2') or fam('s5')
        return rr.choice(p) if p else None
    if kind == 'pub':
        if S == (4, 3):
            return str(rr.choice(['hospB', 'admin4']))
        if S == (4, 2):
            return str(rr.choice(['univB', 'govtB', 'admin3']))
        p = fam('h2') or fam('s5') or leg(['classicB', 'govtB'])
        return rr.choice(p) if p else None
    if lv >= 10:
        p = leg(['towerO', 'officeT', 'desnT', 'rusanT', 'admin4']) or fam('tw2') or fam('tw1') or fam('tws') or fam('s9')
    elif lv >= 6:
        p = leg(['panel9', 'panel9b', 'panel_c1', 'panel_c2', 'panelW', 'towerb1', 'towerb2', 'panel_b1',
                 'panel_b2', 'panel_v1']) or fam('s9') or fam('tws')
    elif lv >= 3:
        p = leg(['khrus', 'khrus2', 'hist2', 'hist2b', 'hist2c', 'classicB', 'podilC', 'hist3', 'univB',
                 'podilA', 'podilB', 'bhouse2', 'retroB', 'retroC', 'retroD']) or fam('s5') or fam('h2')
    elif vill:
        p = leg(['dacha1', 'dacha2', 'dacha3', 'vill1', 'vill2', 'wood1', 'wood2', 'cottage_b', 'bhouse1',
                 'retroA', 'retroE'])
    else:
        p = leg(['dacha1', 'dacha2', 'dacha3', 'vill1', 'vill2', 'bhouse1', 'bhouse2', 'wood1', 'wood2',
                 'cottage_b']) or fam('hs2') or fam('hs')
        if S == (1, 1):
            p = p + ['garage']
    return rr.choice(p) if p else None


cand.sort(key=lambda c: (c[0], -c[1]))
OCCP = np.pad(res, 2)                       # 0 вільно, 1 зайнято (резерв або будинок); поля ±2 тайли
BM = np.zeros((H, W), bool)                 # тільки будинки
IM = np.zeros((H, W), bool)                 # промислові
MAXB = 300000
FB = {'com': ('lo', 'h2', 'sh'), 'pub': ('h2', 's5', 'hs2'), 'church': ('h2', 'hs2'),
      'house': ('hs2', 'hs', 'sh'), 'res': ('hs2', 'hs', 's5'), 'unk': ('hs2', 'hs', 'in', 'sh'),
      'ind': ('in', 'sh'), 'ruin': ('hs', 'sh')}
OFFS = ((0, 0), (-1, 0), (1, 0), (0, -1), (0, 1), (-1, -1), (1, -1), (-1, 1), (1, 1))
bx_l, by_l, bw_l, bd_l, bc_l, bl_l = [], [], [], [], [], []
nbad = 0
cnt_kind = collections.Counter()
cnt_cat = collections.Counter()
rr = np.random.default_rng(23)
IND_LEG = {'factory', 'factory2', 'warehB', 'raildepB', 'garage'}
for (rank, area, xi, yi, w, d, kind, lv, vill, idx) in cand:
    if len(bx_l) >= MAXB:
        break
    fit = None
    for ddx, ddy in OFFS:
        x0 = min(max(xi + ddx - (w >> 1), 0), W - w)
        y0 = min(max(yi + ddy - (d >> 1), 0), H - d)
        if OCCP[y0 + 2:y0 + 2 + d, x0 + 2:x0 + 2 + w].any():
            continue
        if not BT[y0:y0 + d, x0:x0 + w].all():
            continue
        # v9: «вулиці» між будинками — вільне КОЛЬЦО радіуса 2 (Chebyshev), не тільки 1
        ring = OCCP[y0:y0 + d + 4, x0:x0 + w + 4].copy()
        ring[2:-2, 2:-2] = 0
        if ring.any():
            continue
        fit = (x0, y0)
        break
    if fit is None:
        nbad += 1
        continue
    x0, y0 = fit
    c = cat_for(kind, lv, w, d, vill, int(dens[min(H - 1, y0), min(W - 1, x0)]), rr)
    if c is None:
        # фолбек за типом: промисловий — «in», житловий — «hs2/hs», торговий — «lo»…
        p = [n for f in FB.get(kind, ('in', 'sh')) for n in SIZE2CATS[(w, d)] if n.split('_')[0] == f]
        if not p and (w, d) == (1, 1):
            p = ['garage']
        c = str(rr.choice(p)) if p else None
    if c is None:
        nbad += 1
        continue
    if c in ('khrus', 'khrus2', 'hist2', 'hist2b', 'hist2c') and rr.random() < 0.05:
        c = 'khrus_dmg'
    elif c in ('panel9', 'panel9b') and rr.random() < 0.05:
        c = 'panel9_dmg'
    OCCP[y0 + 2:y0 + 2 + d, x0 + 2:x0 + 2 + w] = 1
    BM[y0:y0 + d, x0:x0 + w] = True
    bx_l.append(x0); by_l.append(y0); bw_l.append(w); bd_l.append(d); bc_l.append(c); bl_l.append(lv)
    if c in ('factory', 'factory2', 'warehB', 'raildepB') or (c.split('_')[0] == 'in' and w * d >= 3):
        IM[y0:y0 + d, x0:x0 + w] = True
    cnt_kind[kind] += 1
    cnt_cat[c] += 1
    if len(bx_l) % 50000 == 0:
        log('  placed', len(bx_l))
log('placed:', len(bx_l), '| skipped:', nbad)
log('by kind:', dict(cnt_kind))
log('top cats:', cnt_cat.most_common(20))

for j in range(len(bx_l)):
    ter[by_l[j]:by_l[j] + bd_l[j], bx_l[j]:bx_l[j] + bw_l[j]] = 6
log('terrain under buildings set')

# --------------------------------------------------------------- 6. ДВОРИ, ТРОТУАРИ, ҐРУНТ
noise = np.random.default_rng(31).random((H, W), dtype=np.float32)
grassish = (ter == 0) | (ter == 1) | (ter == 2)
near_b7 = ndimage.binary_dilation(BM, iterations=7)
near_b12 = ndimage.binary_dilation(BM, iterations=12)
m = grassish & ~BM & (veg == 0) & (urban > 0) & near_b7 & city
cour1 = m & (noise < 0.42)
cour2 = m & (noise >= 0.42) & (noise < 0.55)
cour3 = m & (noise >= 0.55) & (noise < 0.64)
ter[cour1] = 4
ter[cour2] = 6
ter[cour3] = 9
log('courtyard tiles pave/concrete/dirt:', int(cour1.sum()), int(cour2.sum()), int(cour3.sum()))
road_dil = ndimage.binary_dilation(road, iterations=2)
m_sw = ((ter == 0) | (ter == 1)) & ~BM & (veg == 0) & (urban > 0) & road_dil & near_b12 & (noise >= 0.76) & city
ter[m_sw] = 3
log('sidewalk tiles', int(m_sw.sum()))
near_i = ndimage.binary_dilation(IM, iterations=3)
m_i = grassish & ~BM & near_i & (noise < 0.6)
m_i2 = grassish & ~BM & near_i & (noise >= 0.6)
ter[m_i] = 6
ter[m_i2] = 9
log('industrial ground tiles', int(m_i.sum()) + int(m_i2.sum()))
m_v = (ter == 0) & ~BM & ~city & near_b7 & (noise < 0.35)
ter[m_v] = 9
log('village dirt tiles', int(m_v.sum()))

# --------------------------------------------------------------- 7. ДЕРЕВА (сітка 4×4)
Hb = (H + 3) // 4
Wb = (W + 3) // 4
ph, pw = Hb * 4 - H, Wb * 4 - W


def pad4(a, val):
    return np.pad(a, ((0, ph), (0, pw)), constant_values=val)


v2c = (pad4(veg, 0) == 2).reshape(Hb, 4, Wb, 4).sum(axis=(1, 3))
v1c = (pad4(veg, 0) == 1).reshape(Hb, 4, Wb, 4).sum(axis=(1, 3))
wtc = pad4(water, False).reshape(Hb, 4, Wb, 4).sum(axis=(1, 3))
rdc = pad4(road, False).reshape(Hb, 4, Wb, 4).sum(axis=(1, 3))
zblk = pad4(zone, 49).reshape(Hb, 4, Wb, 4)[:, 0, :, 0]
cblk = pad4(city, False).reshape(Hb, 4, Wb, 4)[:, 0, :, 0]
v2s = v2c / 16.0
v1s = v1c / 16.0
tcnt = np.clip(np.rint(v2c * 0.9 + v1c * 0.25), 0, 15).astype(np.uint8)
tsp = np.full((Hb, Wb), 1, np.uint8)                    # 1 — мішаний ліс/парк
tsp[(v2s > 0.65) & ((zblk == 17) | (zblk == 48))] = 2   # сосна: Броварські ліси, НПП
tsp[(v2s <= 0.65) & (rdc > 3) & cblk & (v1s > 0.12)] = 5  # вуличні дерева
tsp[wtc > 0] = 3                                        # тополі/верби біля води
log('tree blocks', Hb, 'x', Wb, '| dense forest blocks', int((tcnt >= 12).sum()),
    '| pine', int((tsp == 2).sum()), '| street', int((tsp == 5).sum()), '| riverine', int((tsp == 3).sum()))

# --------------------------------------------------------------- 8. МОСТИ, ОЗЕРО, СЕЛА
bmap = {}
for kind2, wc, pts, br, tu, tg in F['lines']:
    if kind2 not in ('road', 'pedestrian') or not tg.get('bridge') or not tg.get('name'):
        continue
    nm2 = nmuk(tg['name'])
    # розріджені вузли way → щільна вибірка по сегментах (крок ≈ 1 тайл)
    xx, yy = pts[:, 0], pts[:, 1]
    fx, fy = [], []
    for i in range(len(xx) - 1):
        a, b2, c2, d2 = xx[i], yy[i], xx[i + 1], yy[i + 1]
        ln = float(np.hypot(c2 - a, d2 - b2))
        t = np.linspace(0.0, 1.0, max(1, int(ln)), endpoint=False)
        fx.extend((a + (c2 - a) * t).tolist())
        fy.extend((b2 + (d2 - b2) * t).tolist())
    fx.append(float(xx[-1]))
    fy.append(float(yy[-1]))
    sx = np.array(fx)
    sy = np.array(fy)
    sel = brg[np.clip(sy.astype(int), 0, H - 1), np.clip(sx.astype(int), 0, W - 1)]
    if int(sel.sum()) < 10:
        continue
    nz = np.flatnonzero(sel)
    j = int(nz[len(nz) // 2])
    cand2 = (int(sel.sum()), int(sx[j]), int(sy[j]))
    if nm2 not in bmap or bmap[nm2][0] < cand2[0]:
        bmap[nm2] = cand2
# v9: тип і вісь кожного мосту (головна вісь смуги brg-тайлів навколо якоря)
anchors_b = []
for nm2, (c, x, y) in sorted(bmap.items(), key=lambda q: q[1][2]):
    win = brg[max(0, y - 55):min(H, y + 55), max(0, x - 55):min(W, x + 55)]
    ys2, xs2 = np.nonzero(win)
    if len(xs2) > 10:
        axis = (1, 0) if float(xs2.max() - xs2.min()) >= float(ys2.max() - ys2.min()) else (0, 1)
    else:
        axis = (1, 0)
    t = 'beam'
    if 'арк' in nm2 or ('дарницьк' in nm2 and 'залізнич' in nm2):
        t = 'arch'
    elif any(k in nm2 for k in ('патона', 'пiвнiчний', 'пiвденний мiст', 'русанiв', 'десенк', 'шляхопровiд')):
        t = 'pylon'
    anchors_b.append([y, nm2, x, axis[0], axis[1], t])
anchors['bridges'] = anchors_b
log('bridges:', len(anchors['bridges']), '|', [b[1] for b in anchors['bridges'][:8]])
lblw, _ = ndimage.label(water)
szs = np.bincount(lblw.ravel())
szs[0] = 0
szs[int(szs.argmax())] = 0                              # головне русло й водосховище не «озеро»
if int(szs.max()) > 120:
    lk = int(szs.argmax())
    ys2, xs2 = np.nonzero(lblw == lk)
    anchors['lake'] = [int(xs2.mean()), int(ys2.mean())]
    log('lake', anchors['lake'], 'km2', round(int(szs[lk]) * 625 / 1e6, 2))
else:
    anchors['lake'] = None
ys3, xs3 = np.nonzero(zone == 21)
anchors['mtn'] = [int(xs3.mean()), int(ys3.mean())] if len(xs3) else None
anchors['villages'] = {z: [int(lab[z][0]), int(lab[z][1])] for z in OBL_KEEP if (zone == z).any()}

# --------------------------------------------------------------- 9. ЗБЕРЕЖЕННЯ
occ = np.zeros((H, W), np.uint8)
occ[water] = 2
occ[BM] = 1
occ[(res == 1) & (occ == 0)] = 3
CATN = list(CATS.keys())
CIDX = {n: i for i, n in enumerate(CATN)}
np.savez_compressed(OUT + '/build.npz', occ=occ, ter=ter.astype(np.uint8),
                    bx=np.array(bx_l, np.uint16), by=np.array(by_l, np.uint16),
                    bw=np.array(bw_l, np.uint8), bd=np.array(bd_l, np.uint8),
                    bc=np.array([CIDX[c] for c in bc_l], np.uint8),
                    blv=np.array(bl_l, np.uint8), tcnt=tcnt, tsp=tsp)
json.dump({'cats': {k: list(v) for k, v in CATS.items()}, 'order': CATN, 'new': NEW},
          open(OUT + '/cats.json', 'w'), ensure_ascii=False, indent=1)
json.dump(anchors, open(OUT + '/anchors.json', 'w'), ensure_ascii=False)
log('saved build.npz | buildings', len(bx_l), '| cats', len(CATS))
for z in (0, 28, 29, 10, 33, 5, 57, 26, 13, 46):
    mz = zone == z
    print(f'   zone {z:2d}: buildings {int(((occ == 1) & mz).sum())}, zone tiles {int(mz.sum())}')



