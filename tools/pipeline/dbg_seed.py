#!/usr/bin/env python3
"""Чому осередки Ірпіня/Рожнів не знайшлися: перевірка nm і даних pois/admin.
Використання: python3 -I dbg_seed.py <work/geo>"""
import pickle, sys, re

OUT = sys.argv[1] if len(sys.argv) > 1 else '/home/z/my-project/work/geo'
F = pickle.load(open(OUT + '/features.pkl', 'rb'))

# беремо САМЕ справжню nm з тексту kyiv_zones.py
src = open('/home/z/my-project/scripts/kyiv_zones.py', encoding='utf-8').read()
m = re.search(r'def nm\(s\):.*?(?=\nOUT = )', src, re.S)
ns = {}
exec(m.group(0), ns)
nm = ns['nm']
print('nm(Ірпінь)=', repr(nm('Ірпінь')), '| nm(ірпінь)=', repr(nm('ірпінь')),
      '| equal:', nm('Ірпінь') == nm('ірпінь'))

k = nm('ірпінь')
raw = sum(1 for pid, lon, lat, tg in F['pois'] if 'рп' in (tg.get('name') or ''))
print('pois з «рп» у сирий назві:', raw)
hits = [(lon, lat, tg.get('name')) for pid, lon, lat, tg in F['pois'] if k in nm(tg.get('name'))]
print('substr-збігів:', len(hits))
for lon, lat, n in hits[:6]:
    print('   ', round(lon, 4), round(lat, 5), repr(n)[:60])
exact = [(pid, lon, lat, tg) for pid, lon, lat, tg in F['pois'] if nm(tg.get('name')) == k]
print('точних збігів:', len(exact))
for pid, lon, lat, tg in exact[:4]:
    print('   ', pid, round(lon, 4), round(lat, 5),
          {a: b for a, b in tg.items() if a in ('place', 'admin_level', 'boundary', 'katotth', 'official_status')})

kr = nm('рожні')
hits = [(lon, lat, tg.get('name')) for pid, lon, lat, tg in F['pois'] if kr in nm(tg.get('name'))]
print('Рожні substr:', len(hits), [(round(a, 4), round(b, 5), n) for a, b, n in hits[:6]])

from shapely.geometry import Polygon
for o, h, tg in F['admin']:
    kk = nm(tg.get('name'))
    if kk == k or 'рожн' in kk:
        p = Polygon(o, [x for x in h if len(x) >= 3])
        ar = round(p.area * 625 / 1e6, 1) if p.is_valid else -1
        print('admin', repr(tg.get('name'))[:44], 'level', tg.get('admin_level'),
              'km2', ar, 'bounds', [round(v, 3) for v in p.bounds] if p.is_valid else '')
