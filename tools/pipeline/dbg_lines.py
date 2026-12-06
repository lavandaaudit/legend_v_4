#!/usr/bin/env python3
"""Список ліній одного типу (kind) з центром у lon/lat і довжиною — щоб задавати вікна特殊них зон.
Використання: python3 -I dbg_lines.py <work/geo> <kind:road|rail|water|aero|pier|foot> <name-regex|*> [max]"""
import pickle, sys, re
import numpy as np

F = pickle.load(open(sys.argv[1] + '/features.pkl', 'rb'))
kind = sys.argv[2]
rx = None if sys.argv[3] == '*' else re.compile(sys.argv[3], re.I)
mx = int(sys.argv[4]) if len(sys.argv) > 4 else 40
KX, KY = F['KX'], F['KY']
LON0, LAT1 = F['bbox'][0], F['bbox'][3]
k = 0
for kd, wc, pts, br, tu, tg in F['lines']:
    if kd != kind:
        continue
    if rx and not (rx.search(tg.get('name', '')) or rx.search(str(tg.get('aeroway', '')))):
        continue
    if len(pts) < 2:
        continue
    ln = float(np.hypot(np.diff(pts[:, 0]), np.diff(pts[:, 1])).sum())
    cx, cy = pts[:, 0].mean(), pts[:, 1].mean()
    print(f"len {ln:6.0f} tiles | center lon {LON0 + cx / KX:.4f} lat {LAT1 - cy / KY:.4f} | x {pts[:, 0].min():.0f}..{pts[:, 0].max():.0f}"
          f" y {pts[:, 1].min():.0f}..{pts[:, 1].max():.0f} | {tg.get('name', '')} | {tg.get('aeroway', '')} {tg.get('highway', '')} {tg.get('railway', '')} {tg.get('waterway', '')}")
    k += 1
    if k >= mx:
        break
print('shown', k)
