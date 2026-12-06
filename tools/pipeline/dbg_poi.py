#!/usr/bin/env python3
"""Пошук точкових об'єктів OSM за регулярним виразом у назві (для якорів локацій).
Використання: python3 -I dbg_poi.py <work/geo> <regex> [max]"""
import pickle, sys, re
import numpy as np

F = pickle.load(open(sys.argv[1] + '/features.pkl', 'rb'))
rx = re.compile(sys.argv[2], re.I)
mx = int(sys.argv[3]) if len(sys.argv) > 3 else 60
KX, KY = F['KX'], F['KY']
LON0, LAT1 = F['bbox'][0], F['bbox'][3]
skip = {'name:uk', 'name:en', 'name:ru', 'addr:street', 'addr:housenumber', 'wikidata', 'wikipedia', 'wikimedia_commons',
        'source', 'opening_hours', 'phone', 'website', 'contact:phone', 'description', 'image'}
k = 0
for pid, lon, lat, tg in F['pois']:
    nm = tg.get('name', '')
    if rx.search(nm):
        x = (lon - LON0) * KX
        y = (LAT1 - lat) * KY
        extra = ' '.join(f'{a}={b}' for a, b in tg.items() if a not in skip and a != 'name')
        print(f'{nm} | {round(lon, 5)} {round(lat, 5)} | tile {x:.0f} {y:.0f} | {extra[:150]}')
        k += 1
        if k >= mx:
            break
print('shown', k)
