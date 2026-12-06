#!/usr/bin/env python3
"""Пошук за всіма тегами (точки, лінії, відношення) — щоб знайти об'єкт, у якого немає вузла place.
Використання: python3 -I dbg_find.py <work/geo> <regex> [max]"""
import pickle, sys, re
import numpy as np

F = pickle.load(open(sys.argv[1] + '/features.pkl', 'rb'))
rx = re.compile(sys.argv[2], re.I)
mx = int(sys.argv[3]) if len(sys.argv) > 3 else 30
KX, KY = F['KX'], F['KY']
LON0, LAT1 = F['bbox'][0], F['bbox'][3]
k = 0


def show(what, tg, pts):
    global k
    hit = [f'{a}={b}' for a, b in tg.items() if rx.search(str(b))][:3]
    print(what, '|', '; '.join(hit)[:160], '| tags', {a: b for a, b in tg.items() if a in ('place', 'admin_level', 'boundary', 'highway', 'name', 'name:en', 'type', 'capital')})


for pid, lon, lat, tg in F['pois']:
    if any(rx.search(str(v)) for v in tg.values()):
        show('node', tg, None)
        print('     lon lat', round(lon, 5), round(lat, 5), 'tile', round((lon - LON0) * KX), round((LAT1 - lat) * KY))
        k += 1
        if k >= mx:
            break
print('nodes shown', k)
k = 0
for wid, tg, pts, br, tu, tg2 in [(a[0], a[5], a[2], a[3], a[4], a[5]) for a in F['lines']]:
    if any(rx.search(str(v)) for v in tg.values()):
        show('line', tg, pts)
        print('     tile', round(float(pts[:, 0].mean())), round(float(pts[:, 1].mean())))
        k += 1
        if k >= mx:
            break
for o, h, tg in F['admin']:
    if any(rx.search(str(v)) for v in tg.values()):
        show('admin', tg, o)
        print('     bbox x', round(float(o[:, 0].min())), round(float(o[:, 0].max())), 'y', round(float(o[:, 1].min())), round(float(o[:, 1].max())))
