#!/usr/bin/env python3
"""Спрайти нових «тонких» категорій будинків v8 з наборів Kenney City Kits (CC0).

Використовує власний рендер репозиторію (tools/kenney_render.py: текстурний
z-буферний рендер + функції build_assets.py render_cat_model / damage_post).
Кожен PNG — точний розмір канвасу (wT+dT)*16+4 × (wT+dT)*8+hpx+8, кут N у (2+dT*16, 8).

Використання: python3 -I kyiv_sprites.py <репозиторій> <work/geo>"""
import os, sys, json, time
sys.path.insert(0, '/home/z/my-project/legend_v_4/tools')
import kenney_render as K
K.SRC = '/home/z/my-project/work/kenney_dl'
K.OUT = '/home/z/my-project/work/sprites_out'
os.makedirs(K.OUT, exist_ok=True)
from PIL import Image, ImageDraw

REPO = sys.argv[1] if len(sys.argv) > 1 else '/home/z/my-project/legend_v_4'
GEO = sys.argv[2] if len(sys.argv) > 2 else '/home/z/my-project/work/geo'
OUTDIR = REPO + '/assets'
os.makedirs(OUTDIR, exist_ok=True)
T0 = time.time()


def log(*a):
    print(*a, '| t', round(time.time() - T0, 1), 's', flush=True)


# беремо перевірені функції з tools/build_assets.py (рядки 53-71 і 72-218)
ba = open('/home/z/my-project/legend_v_4/tools/build_assets.py', encoding='utf-8').read().splitlines()
ns = {'K': K, 'Image': Image, 'ImageDraw': ImageDraw, 'SS': 2}
exec('\n'.join(ba[52:71]), ns)          # render_cat_model
exec('\n'.join(ba[71:218]), ns)         # damage_post
render_cat_model = ns['render_cat_model']
damage_post = ns['damage_post']

COM = 'dl_commercial/src'
SUB = 'dl_suburban/src'
IND = 'dl_industrial/src'

FAM = {
    'hs':  (SUB, ['building-type-n', 'building-type-u', 'building-type-m', 'building-type-q', 'building-type-o']),
    'hs2': (SUB, ['building-type-u', 'building-type-n', 'building-type-q', 'building-type-m', 'building-type-o']),
    'sh':  (IND, ['building-j', 'building-h', 'building-k']),
    'lo':  (COM, ['building-g', 'building-h', 'building-i', 'building-l', 'building-m', 'building-c']),
    's5':  (COM, ['building-a', 'building-b', 'building-d', 'building-f', 'building-g', 'building-h', 'building-i', 'building-l']),
    's9':  (COM, ['building-skyscraper-b', 'building-skyscraper-c', 'building-skyscraper-d', 'building-skyscraper-e', 'building-skyscraper-a']),
    'h2':  (SUB, ['building-type-b', 'building-type-d', 'building-type-j', 'building-type-o', 'building-type-a', 'building-type-e']),
    'in':  (IND, ['building-a', 'building-b', 'building-c', 'building-g', 'building-f', 'building-n', 'building-r', 'building-t', 'building-j', 'building-h', 'building-k', 'building-i', 'building-l']),
    'tw1': (COM, ['building-skyscraper-e', 'building-skyscraper-f']),
    'tw2': (COM, ['building-skyscraper-c', 'building-skyscraper-d', 'building-skyscraper-e']),
    'tws': (COM, ['building-skyscraper-b', 'building-skyscraper-d', 'building-skyscraper-a']),
}


def IB_hsh(x, y, s=0):
    h = (int(x) * 374761393 + int(y) * 668265263 + int(s) * 1274126177) & 0xFFFFFFFF
    h = ((h ^ (h >> 13)) * 1274126177) & 0xFFFFFFFF
    h = (h ^ (h >> 16)) & 0xFFFFFFFF
    return h / 4294967296.0


C = json.load(open(GEO + '/cats.json'))
news = C['new']
log('нових категорій:', len(news))
ok = 0
fail = []
for e in news:
    nm, w, d, hpx, fam = e['name'], e['w'], e['d'], e['hpx'], e['fam']
    kit, models = FAM[fam]
    mdl = models[int(IB_hsh(7, len(nm), 3) * len(models))]
    try:
        r = render_cat_model(kit, mdl, w, d, hpx)
        img = damage_post(r, heavy=(fam in ('in', 'sh')), graffiti=(fam in ('h2', 'lo')))
        p = OUTDIR + '/bld_' + nm + '_0.png'
        img.save(p)
        ok += 1
    except Exception as ex:
        fail.append((nm, str(ex)))
    if ok % 20 == 0:
        log('  rendered', ok)
log('rendered', ok, 'of', len(news), '| failed:', fail[:6])
# перевірка: усі файли існують, розмір канвасу правильний
bad = []
for e in news:
    nm, w, d = e['name'], e['w'], e['d']
    p = OUTDIR + '/bld_' + nm + '_0.png'
    if not os.path.exists(p) or os.path.getsize(p) < 300:
        bad.append(nm)
        continue
    im = Image.open(p)
    if im.size != ((w + d) * 16 + 4, (w + d) * 8 + e['hpx'] + 8):
        bad.append(nm + str(im.size))
log('verify: bad', bad[:8], '| total ok', len(news) - len(bad))
