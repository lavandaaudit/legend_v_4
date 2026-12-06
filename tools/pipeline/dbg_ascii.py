#!/usr/bin/env python3
"""ASCII-мапа будь-якого прямокутника карти (для перевірки без очей).
Використання: python3 -I dbg_ascii.py <work/geo> x0 x1 y0 y1 cols rows [ter|zone|rai|bld|elev]"""
import sys
import numpy as np

G = sys.argv[1]
x0, x1, y0, y1, cols, rows = map(int, sys.argv[2:8])
mode = sys.argv[8] if len(sys.argv) > 8 else 'ter'
R = np.load(G + '/raster.npz')
CH = {12: '~', 13: '#', 1: '"', 2: ',', 11: '%', 10: ':', 9: 'd', 6: 'c', 4: 'p', 7: 'o', 3: 's', 14: '^', 5: 'b'}
A = None
if mode == 'ter':
    A = R['ter']
elif mode == 'elev':
    A = np.load(G + '/dem.npz')['elev']
elif mode == 'bld':
    B = np.load(G + '/build.npz')
    A = B['occ'] * 10 + R['ter']
else:
    A = np.load(G + '/zones.npz')[mode]
sx, sy = (x1 - x0) / cols, (y1 - y0) / rows
B36 = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz@'
x0 = max(0, x0); y0 = max(0, y0)
for r in range(rows):
    line = ''
    for c in range(cols):
        blk = A[int(y0 + r * sy):max(int(y0 + (r + 1) * sy), int(y0 + r * sy) + 1),
                int(x0 + c * sx):max(int(x0 + (c + 1) * sx), int(x0 + c * sx) + 1)]
        if mode == 'ter':
            cnt = np.bincount(blk.ravel(), minlength=16)
            tot = max(1, cnt.sum())
            if cnt[12] > tot * 0.45:
                line += '~'
            elif cnt[13] > tot * 0.18:
                line += '#'
            elif cnt[11] > tot * 0.2:
                line += '%'
            elif cnt[1] > tot * 0.5:
                line += '"'
            elif cnt[2] > tot * 0.5:
                line += ','
            else:
                line += CH.get(int(np.argmax(cnt)), '.')
        elif mode == 'elev':
            line += '.' if int(np.median(blk)) == 0 else str(int(np.median(blk)))
        elif mode == 'bld':
            line += 'B' if blk.max() >= 10 else ('~' if blk.max() == 12 else '.')
        else:
            v = int(np.median(blk))
            line += B36[v]
    print(line)
