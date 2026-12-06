#!/usr/bin/env python3
"""Крок 4 пайплайна: рельєф із SRTM (AWS Terrain Tiles, 1"). Дає шар elev 0..5 (кожен рівень = уступ у 22 м,
плавні переходи — між сусідніми тайлами різниця не більша за 1, тож пагорби проходимі скрізь).

Використання: python3 -I kyiv_dem.py <work/geo> <dem_dir з N50E030.hgt.gz, N50E031.hgt.gz>
Результат: work/geo/dem.npz (elev uint8 H×W)"""
import gzip, sys, time
import numpy as np
from scipy import ndimage

T0 = time.time()


def log(*a):
    print(*a, '| t', round(time.time() - T0, 1), 's', flush=True)


OUT, DEMD = sys.argv[1], sys.argv[2]
R = np.load(OUT + '/raster.npz')
W, H = R['ter'].shape[1], R['ter'].shape[0]
import pickle
F = pickle.load(open(OUT + '/features.pkl', 'rb'))
KX, KY, LON0, LAT1 = F['KX'], F['KY'], F['bbox'][0], F['bbox'][3]
W, H = F['W'], F['H']

tiles = []
for name in ('N50E030', 'N50E031'):
    raw = gzip.open(DEMD + '/' + name + '.hgt.gz').read()
    a = np.frombuffer(raw, '>i2').reshape(3601, 3601)
    tiles.append(a)
mos = np.hstack([tiles[0], tiles[1][:, 1:]]).astype(np.float32)
del tiles
log('mosaic', mos.shape, 'min', mos.min(), 'max', mos.max())
# вікно навколо карти (розмір береться з features.pkl — карту можна збільшувати); край тайла: 50.99986 N, 29.99986 E
r0 = int((50.99986 - (LAT1 + 0.02)) * 3600)
r1 = int((50.99986 - (LAT1 - H / KY - 0.02)) * 3600) + 2
c0 = int((LON0 - 0.02 - 29.99986) * 3600)
c1 = int((LON0 + W / KX + 0.02 - 29.99986) * 3600) + 2
sub = mos[r0:r1, c0:c1].copy()
del mos
sub[sub < -1000] = np.nan
if np.isnan(sub).any():
    mask = np.isnan(sub)
    log('voids', int(mask.sum()))
    filled = ndimage.gaussian_filter(np.where(mask, 0, sub), 3)
    wgt = ndimage.gaussian_filter((~mask).astype(np.float32), 3)
    sub[mask] = (filled / np.maximum(wgt, 1e-6))[mask]
log('window', sub.shape)

yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
lon = LON0 + (xx + 0.5) / KX
lat = LAT1 - (yy + 0.5) / KY
rows = (50.99986 - lat) * 3600 - r0
cols = (lon - 29.99986) * 3600 - c0
del yy, xx, lon, lat
h = ndimage.map_coordinates(sub, [rows, cols], order=1, mode='nearest')
del rows, cols
log('sampled; h min', round(float(h.min()), 1), 'max', round(float(h.max()), 1))
for q in (1, 5, 25, 50, 75, 95, 99, 100):
    log('  pct', q, round(float(np.percentile(h, q)), 1))

# згладжування: уступи по 22 м на широких пагорбах правого берега
hs = ndimage.gaussian_filter(h, 4.0)
BASE, STEP = 90.0, 22.0
elev = np.clip(np.floor((hs - BASE) / STEP), 0, 5).astype(np.uint8)
water = R['water']
elev[water] = 0
log('levels before smoothing', {int(k): int(v) for k, v in zip(*np.unique(elev, return_counts=True))})


def relax(e, water, passes=60):
    """сусіди (4-напрямки) відрізняються не більше ніж на 1: високий тайл поруч із низьким опускаємо"""
    for it in range(passes):
        changed = 0
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            a = e[max(0, dy):H + min(0, dy), max(0, dx):W + min(0, dx)]
            b = e[max(0, -dy):H + min(0, -dy), max(0, -dx):W + min(0, -dx)]
            over = (a > b + 1)
            if over.any():
                a[over] = (b[over] + 1).astype(e.dtype)
                changed += int(over.sum())
        if not changed:
            break
    return it + 1


n = relax(elev, water)
log('relax passes', n, '| levels', {int(k): int(v) for k, v in zip(*np.unique(elev, return_counts=True))})
np.savez_compressed(OUT + '/dem.npz', elev=elev, h=h.astype(np.float32))
log('saved dem.npz')

# ---- ASCII рельєфу ----
cols, rows_n = 188, 62
sx, sy = W / cols, H / rows_n
CH = '.12345'
for r in range(rows_n):
    line = ''
    for c in range(cols):
        blk = elev[int(r * sy):int((r + 1) * sy), int(c * sx):int((c + 1) * sx)]
        tot = blk.size
        w = int((blk == 0).sum())
        if R['water'][int(r * sy):int((r + 1) * sy), int(c * sx):int((c + 1) * sx)].sum() > tot * 0.45:
            line += '~'
        else:
            line += CH[int(np.median(blk))]
    print(line)
