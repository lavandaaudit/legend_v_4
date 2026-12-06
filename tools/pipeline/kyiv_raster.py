#!/usr/bin/env python3
"""Крок 3 пайплайна карти Києва: растеризація — усі шари з features.pkl у тайлові растри
(терени, щільність дерев, маски води/доріг/залізниці). Плюс PNG-прев'ю для перевірки.

Використання: python3 -I kyiv_raster.py <work/geo>
Результат: work/geo/raster.npz, preview.png"""
import pickle, sys, time
import numpy as np
from PIL import Image, ImageDraw

T0 = time.time()


def log(*a):
    print(*a, '| t', round(time.time() - T0, 1), 's', flush=True)


OUT = sys.argv[1]
F = pickle.load(open(OUT + '/features.pkl', 'rb'))
W, H = F['W'], F['H']
GRASS, PARK, FIELD, SIDEWALK, PAVE, COBBLE, CONCRETE, PLAZA, RUBBLE, DIRT, SAND, RAIL, WATER, ROAD, ROCK = range(15)

ter = np.zeros((H, W), np.uint8)      # трава
veg = np.zeros((H, W), np.uint8)      # 0 галявина, 1 парк, 2 ліс
layer_polys = {}


def mask_of(polys):
    """полігони (зовнішній контур + дірки) → булева маска"""
    im = Image.new('L', (W, H), 0)
    d = ImageDraw.Draw(im)
    for o, holes in polys:
        if len(o) >= 3:
            d.polygon(o.ravel().tolist(), fill=1)
        for h in holes:
            if len(h) >= 3:
                d.polygon(h.ravel().tolist(), fill=0)
    return np.array(im, dtype=bool)


def paint(polys, t, v=None):
    m = mask_of(polys)
    ter[m] = t
    if v is not None:
        veg[m] = v
    return m


for layer, v, outer, holes in F['areas']:
    layer_polys.setdefault((layer, v), []).append((outer, holes))
log('area groups', len(layer_polys))

# поля
paint(layer_polys.get(('field', 0), []), FIELD)
# зелений покрив
for v in (0, 1, 2):
    paint(layer_polys.get(('park', v), []), PARK, v)
# ґрунт, бетон, плитка, площі
paint(layer_polys.get(('dirt', 0), []), DIRT)
paint(layer_polys.get(('concrete', 0), []), CONCRETE)
paint(layer_polys.get(('pave', 0), []), PAVE)
paint(layer_polys.get(('plaza', 0), []), PLAZA)
water = paint(layer_polys.get(('water', 0), []), WATER)
paint(layer_polys.get(('sand', 0), []), SAND)
log('areas painted; water tiles', int(water.sum()))


def draw_lines(sel, width, im):
    d = ImageDraw.Draw(im)
    for pts in sel:
        d.line(pts.ravel().tolist(), fill=1, width=width, joint='curve')


by = {}
for kind, wc, pts, br, tu, tg in F['lines']:
    by.setdefault((kind, wc), []).append(pts)
log('line groups', {k: len(v) for k, v in by.items()})


def group_mask(key, width):
    im = Image.new('L', (W, H), 0)
    draw_lines(by.get(key, []), width, im)
    return np.array(im, dtype=bool)


# водні лінії (річки, канали) — до доріг: дорога поверх води = міст
for wc in (1, 2, 3):
    m = group_mask(('water', wc), wc)
    ter[m] = WATER
    water |= m
# греблі
im = Image.new('L', (W, H), 0)
d = ImageDraw.Draw(im)
for kind, wc, pts, br, tu, tg in F['lines']:
    if kind == 'water' and tg.get('waterway') == 'dam':
        d.line(pts.ravel().tolist(), fill=1, width=2, joint='curve')
dam = np.array(im, dtype=bool)
ter[dam] = CONCRETE
water[dam] = False
log('water lines done; water tiles', int(water.sum()))

rail = group_mask(('rail', 0), 1)
ter[rail] = RAIL
tun_lines = [pts for kind, wc, pts, br, tu, tg in F['lines'] if kind == 'road' and tu]
if tun_lines:
    im = Image.new('L', (W, H), 0)
    draw_lines(tun_lines, 3, im)
    tun = np.array(im, dtype=bool)
aero = group_mask(('aero', 4), 4)
ter[aero] = CONCRETE
aero2 = group_mask(('aero', 2), 2)
ter[aero2] = PAVE
log('rail done; rail tiles', int(rail.sum()))

road = np.zeros((H, W), bool)
# підземні ділянки під водою не малюємо: це тунелі
tun = np.zeros((H, W), bool)
# проїзди у дворах і майданчики — не «дорога», а плитка: інакше двори складаються з однієї бітумної сітки
svc = np.zeros((H, W), bool)
im = Image.new('L', (W, H), 0)
draw_lines(by.get(('road', 0), []), 1, im)
svc = np.array(im, dtype=bool) & ~road
ter[svc] = PAVE
# ширина вулиці в тайлах: житлова вулиця 1 тайл (25 м — проїжджа частина + тротуари),
# магістралі 2 тайли, автомагістралі 3 тайли
for wc in (1, 2, 3):
    m = group_mask(('road', wc), wc)
    before = int(road.sum())
    m = m & ~(water & tun)
    ter[m] = ROAD
    road |= m
    log('  road class', wc, 'width', wc + 1, 'tiles', int(road.sum()) - before)
brg = road & water & ~tun
road &= ~tun
log('roads done; road tiles', int(road.sum()), 'bridge tiles', int(brg.sum()), 'service→pave', int(svc.sum()))

# пірси
pier = group_mask(('pier', 1), 1)
ter[pier] = PAVE
# стежки в парках
foot = group_mask(('foot', 0), 1)
m = foot & (ter == PARK)
ter[m] = DIRT
log('parks paths', int(m.sum()))

np.savez_compressed(OUT + '/raster.npz', ter=ter, veg=veg, water=water, road=road, rail=rail, brg=brg)
log('saved raster.npz')

# ---- PNG-прев'ю (для користувача) ----
COL = {GRASS: (58, 96, 52), PARK: (40, 104, 52), FIELD: (150, 130, 70), SIDEWALK: (120, 122, 128), PAVE: (105, 108, 116),
       COBBLE: (110, 100, 90), CONCRETE: (128, 128, 132), PLAZA: (176, 128, 96), RUBBLE: (110, 100, 96), DIRT: (122, 96, 66),
       SAND: (214, 196, 140), RAIL: (60, 60, 66), WATER: (38, 92, 160), ROAD: (168, 168, 172), ROCK: (110, 112, 116)}
pal = np.zeros((256, 3), np.uint8)
for k, c in COL.items():
    pal[k] = c
img = pal[ter]
img[brg] = (200, 160, 90)
Image.fromarray(img).save(OUT + '/preview_full.png')
Image.fromarray(img).resize((W // 3, H // 3), Image.LANCZOS).save(OUT + '/preview.png')
log('preview saved', W // 3, 'x', H // 3)

# ---- ASCII-мапа для перевірки без очей ----
cols, rows = 188, 62
sx, sy = W / cols, H / rows
CH = {WATER: '~', ROAD: '#', PARK: '"', FIELD: ',', RAIL: '%', SAND: ':', DIRT: 'd', CONCRETE: 'c', PAVE: 'p', PLAZA: 'o', SIDEWALK: 's'}
for r in range(rows):
    line = ''
    for c in range(cols):
        x0, x1 = int(c * sx), int((c + 1) * sx)
        y0, y1 = int(r * sy), int((r + 1) * sy)
        blk = ter[y0:y1, x0:x1]
        cnt = np.bincount(blk.ravel(), minlength=16)
        tot = max(1, cnt.sum())
        if cnt[WATER] > tot * 0.45:
            line += '~'
        elif cnt[ROAD] > tot * 0.25:
            line += '#'
        elif cnt[PARK] > tot * 0.5:
            line += '"'
        elif cnt[FIELD] > tot * 0.5:
            line += ','
        elif cnt[RAIL] > tot * 0.3:
            line += '%'
        elif cnt[SAND] > tot * 0.5:
            line += ':'
        elif cnt[PLAZA] > tot * 0.5:
            line += 'o'
        elif cnt[DIRT] + cnt[CONCRETE] + cnt[PAVE] > tot * 0.5:
            line += '.'
        elif cnt[ROAD] > 0:
            line += '+'
        else:
            line += '.'
    print(line)
print('tile counts:', {k: int(v) for k, v in zip(*np.unique(ter, return_counts=True))})
