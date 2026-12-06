#!/usr/bin/env python3
"""Діагностика водних полігонів: найбільші водойми з features.pkl (щоб бачити, звідки взялись сумнівні плями).
Використання: python3 -I dbg_water.py <work/geo> [x0 x1 y0 y1]"""
import pickle, sys
import numpy as np

F = pickle.load(open(sys.argv[1] + '/features.pkl', 'rb'))
KX, KY = F['KX'], F['KY']
LON0, LAT1 = F['bbox'][0], F['bbox'][3]
ar = [(float(np.ptp(o[:, 0]) * np.ptp(o[:, 1])), len(o), o, len(h)) for l, v, o, h in F['areas'] if l == 'water']
ar.sort(key=lambda t: -t[0])
print('water polygons', len(ar))
for a, n, o, nh in ar[:22]:
    x0, x1, y0, y1 = o[:, 0].min(), o[:, 0].max(), o[:, 1].min(), o[:, 1].max()
    print('  bbox area', round(a / 1600, 2), 'km2-ish | pts', n, 'holes', nh,
          '| lon', round(LON0 + x0 / KX, 3), round(LON0 + x1 / KX, 3),
          '| lat', round(LAT1 - y1 / KY, 4), round(LAT1 - y0 / KY, 4))
if len(sys.argv) > 5:
    x0, x1, y0, y1 = map(int, sys.argv[2:6])
    print('--- water polygons intersecting window', x0, x1, y0, y1)
    for a, n, o, nh in ar:
        if o[:, 0].max() > x0 and o[:, 0].min() < x1 and o[:, 1].max() > y0 and o[:, 1].min() < y1:
            print('  pts', n, 'holes', nh, '| lon', round(LON0 + o[:, 0].min() / KX, 3), round(LON0 + o[:, 0].max() / KX, 3),
                  '| lat', round(LAT1 - o[:, 1].max() / KY, 4), round(LAT1 - o[:, 1].min() / KY, 4))
R = np.load(sys.argv[1] + '/raster.npz')
wt = R['water']
if len(sys.argv) > 5:
    print('water tiles in window', int(wt[y0:y1, x0:x1].sum()))
