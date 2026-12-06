#!/usr/bin/env python3
"""Діагностика адміністративних меж у features.pkl: форма міста Києва, список громад і районів.
Використання: python3 -I dbg_admin2.py <work/geo>"""
import pickle, sys, collections
import numpy as np
from PIL import Image, ImageDraw

F = pickle.load(open(sys.argv[1] + '/features.pkl', 'rb'))
W, H = F['W'], F['H']
adm = F['admin']
print('admin polygons', len(adm))
cnt = collections.Counter((t.get('admin_level'), t.get('boundary'), t.get('place')) for o, h, t in adm)
print(cnt.most_common(30))
print('--- level 8/9 and named level 10 (first 80) ---')
k = 0
for o, h, t in adm:
    lv = t.get('admin_level')
    if lv in ('8', '9') or (lv == '10' and t.get('place') in ('village', 'town', 'suburb', 'borough', 'allotments')):
        print('  ', lv, t.get('boundary'), t.get('place'), '|', t.get('name'), '|', t.get('name:en'), '| pts', len(o),
              'holes', len(h), '| x', round(float(o[:, 0].min())), round(float(o[:, 0].max())),
              'y', round(float(o[:, 1].min())), round(float(o[:, 1].max())))
        k += 1
        if k >= 80:
            break

# форма міста
for want in ('Київ',):
    im = Image.new('L', (W, H), 0)
    d = ImageDraw.Draw(im)
    for o, h, t in adm:
        if t.get('name') == want and t.get('admin_level') == '4':
            d.polygon(o.ravel().tolist(), fill=1)
            for hh in h:
                d.polygon(hh.ravel().tolist(), fill=0)
            print(want, 'rings', 1 + len(h), 'outer pts', len(o))
    m = np.array(im, dtype=bool)
    print(want, 'area km2', round(m.sum() * 25 * 25 / 1e6, 1))
    cols, rows = 150, 50
    sx, sy = W / cols, H / rows
    for r in range(rows):
        line = ''
        for c in range(cols):
            line += '#' if m[int(r * sy):int((r + 1) * sy), int(c * sx):int((c + 1) * sx)].mean() > 0.45 else '.'
        print(line)
