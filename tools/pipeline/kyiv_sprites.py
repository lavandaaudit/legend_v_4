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

# ------------------------------------------------ 2. ДОМІНАНТИ З РЕФЕРЕНСІВ (assets/kyiv/lm_*.png)
from PIL import ImageFont
FNT = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
KYIV = REPO + '/assets/kyiv'
os.makedirs(KYIV, exist_ok=True)
LMR = [
    ('zoo',        7, 5, 26, SUB, 'building-type-o', 'ЗООПАРК',       (74, 122, 58)),
    ('poligraph',  5, 3, 24, IND, 'building-i',      'ПОЛІГРАФКНИГА', (196, 62, 48)),
    ('opera',      6, 4, 30, SUB, 'building-type-b', 'ОПЕРА',         (186, 148, 62)),
    ('circus',     5, 4, 34, COM, 'building-c',      'ЦИРК',          (58, 92, 168)),
    ('avtovokzal', 6, 3, 22, COM, 'low-detail-building-d', 'АВТОВОКАЗАЛ', (54, 74, 110)),
    ('childlib',   5, 3, 22, SUB, 'building-type-j', 'БІБЛІОТЕКА',    (168, 74, 54)),
]
lm_ok = 0
for key, w, d, hpx, kit, mdl, txt, col in LMR:
    try:
        r = render_cat_model(kit, mdl, w, d, hpx)
        img = damage_post(r, heavy=False, graffiti=False)
        dr2 = ImageDraw.Draw(img)
        fnt = ImageFont.truetype(FNT, 12)
        tw = dr2.textlength(txt, font=fnt)
        px2, py2 = img.width // 2, img.height - (w + d) * 4 - int(hpx * 0.45)
        dr2.rounded_rectangle([px2 - tw // 2 - 6, py2 - 8, px2 + tw // 2 + 6, py2 + 8], 3,
                              fill=(38, 40, 48, 235), outline=col + (255,))
        dr2.text((px2 - tw / 2, py2 - 6), txt, font=fnt, fill=col + (255,))
        img.save(f'{KYIV}/lm_{key}.png')
        lm_ok += 1
    except Exception as ex:
        log('lm FAIL', key, str(ex)[:80])
log('landmarks rendered:', lm_ok, 'of', len(LMR), '→', KYIV)

# ------------------------------------------------ 3. МОСТИ (procedural, якорь низ-центр)
BRC = {'deck': (150, 158, 170), 'dark': (74, 82, 96), 'conc': (168, 176, 186), 'road': (58, 63, 74),
       'steel': (138, 148, 162), 'red': (176, 58, 46)}


def bridge_beam():
    im = Image.new('RGBA', (52, 34), (0, 0, 0, 0))
    dr2 = ImageDraw.Draw(im)
    dr2.polygon([(2, 14), (26, 6), (50, 14), (26, 22)], fill=BRC['road'] + (255,))
    dr2.polygon([(2, 14), (26, 22), (26, 26), (2, 18)], fill=BRC['dark'] + (255,))
    dr2.polygon([(26, 22), (50, 14), (50, 18), (26, 26)], fill=BRC['conc'] + (255,))
    dr2.line([(6, 14), (26, 8)], fill=(220, 220, 200, 255), width=1)
    dr2.line([(26, 8), (46, 14)], fill=(220, 220, 200, 255), width=1)
    for xx, yy in ((10, 22), (26, 27), (42, 22)):
        dr2.rectangle([xx - 2, yy, xx + 2, yy + 6], fill=BRC['conc'] + (255,))
    return im


def bridge_arch():
    im = bridge_beam()
    dr2 = ImageDraw.Draw(im)
    dr2.arc([8, 8, 44, 30], 200, 340, fill=BRC['steel'] + (255,), width=2)
    return im


def bridge_pylon():
    im = Image.new('RGBA', (56, 64), (0, 0, 0, 0))
    dr2 = ImageDraw.Draw(im)
    dr2.polygon([(2, 30), (28, 22), (54, 30), (28, 38)], fill=BRC['road'] + (255,))
    dr2.polygon([(2, 30), (28, 38), (28, 42), (2, 34)], fill=BRC['dark'] + (255,))
    dr2.polygon([(28, 38), (54, 30), (54, 34), (28, 42)], fill=BRC['conc'] + (255,))
    dr2.polygon([(25, 2), (31, 2), (30, 30), (26, 30)], fill=BRC['conc'] + (255,))
    for yy in (8, 16, 24):
        dr2.line([(26, yy), (6, 30)], fill=BRC['steel'] + (255,), width=1)
        dr2.line([(30, yy), (50, 30)], fill=BRC['steel'] + (255,), width=1)
    dr2.rectangle([26, 0, 30, 3], fill=BRC['red'] + (255,))
    return im


for nm3, im3 in (('bridge_beam', bridge_beam()), ('bridge_arch', bridge_arch()), ('bridge_pylon', bridge_pylon())):
    im3.save(OUTDIR + '/prop_' + nm3 + '.png')
log('bridge props: 3 →', OUTDIR)

