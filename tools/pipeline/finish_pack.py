#!/usr/bin/env python3
"""Фінальне пакування v9: прев'ю мінімапи → download/ і ZIP оновлень гри.
Використання: python3 -I finish_pack.py"""
import os, zipfile, time
from PIL import Image

T0 = time.time()
REPO = '/home/z/my-project/legend_v_4'
DL = '/home/z/my-project/download'
GEO = '/home/z/my-project/work/geo'

# ---------- прев'ю мінімапи ----------
raw = open('/tmp/mm.raw', 'rb').read()
W, H = 3814, 2558
im = Image.frombytes('RGBA', (W, H), raw)
bg = Image.new('RGB', (W, H), (24, 26, 34))
bg.paste(im, mask=im.split()[3])
full = bg.resize((1800, int(1800 * H / W)), Image.LANCZOS)
full.save(DL + '/kyiv_v9_1_map_full.png')
crop = bg.crop((500, 600, 1750, 1500))
crop.save(DL + '/kyiv_v9_1_map_center.png')
for f in ('kyiv_v9_1_map_full.png', 'kyiv_v9_1_map_center.png'):
    im2 = Image.open(DL + '/' + f).convert('L')
    h = im2.histogram()
    print(f, Image.open(DL + '/' + f).size, 'non-blank', round(1 - h[255] / sum(h), 3))

# ---------- список спрайтів ----------
import json
C = json.load(open(GEO + '/cats.json'))
new_assets = ['assets/bld_' + e['name'] + '_0.png' for e in C['new']]
new_assets += ['assets/kyiv/lm_zoo.png', 'assets/kyiv/lm_poligraph.png', 'assets/kyiv/lm_opera.png',
               'assets/kyiv/lm_circus.png', 'assets/kyiv/lm_avtovokzal.png', 'assets/kyiv/lm_childlib.png',
               'assets/prop_bridge_beam.png', 'assets/prop_bridge_arch.png', 'assets/prop_bridge_pylon.png']

# ---------- скрипти пайплайна → repo/tools ----------
os.makedirs(REPO + '/tools/pipeline', exist_ok=True)
import shutil
for f in os.listdir('/home/z/my-project/scripts'):
    if f.startswith(('kyiv_', 'dbg_', 'extract_osm', 'harness', 'patch_game', 'new_buildworld', 'finish_pack')):
        shutil.copy('/home/z/my-project/scripts/' + f, REPO + '/tools/pipeline/' + f)

# ---------- README ----------
readme = """IBONARIUM: KYIV — ОНОВЛЕННЯ v9 «РІДШЕ БУДІВЛІ, НИЖЧІ ВИСОТИ, РЕФЕРЕНСИ»
=========================================================================

Що змінено (після v8)
---------------------
  * v9.1: ДОРОГИ ВИДІЛЯЮТЬСЯ — темний асфальт з білими крайовими й жовтим пунктиром,
    світлий бордюр по краях; тротуар світліший, трава й парки соковитіші (sprites.js);
  * v9.1: домінанти ПЕРЕМАЛЬОВАНІ у піксель-арт за референсами: ворота зоопарку
    (червоні дахи крил, ставок з фламинго, огорожа), опера з портиком і мансардою,
    цирк зі смугастим куполом, автовокзал зі скляною стрічкою і автобусами,
    поліграфкнига з трубою і фургонами, бібліотека з золотою башточкой;
  * ЗАБУДОВА РІДША: між будинками тепер вільні 2 тайли з усіх боків (було 1) —
    «вулиці» і просвіти видно скрізь; дрібні сараї/гаражі більше не множаться
    у щільних кварталах. Будівель 59 971 (було 143 908) — усе ще в 3.7 раза
    більше від початкової гри;
  * БІЛЬШЕ ДЕРЕВ: бюджет 640 тис. (було 420 тис.), у лісах до 7 дерев на блок,
    вуличні до 3, двори зеленіші (36 % газону замість 24 %);
  * ВИСОТИ ЗНИЖЕНО під ізометрію: нові категорії 24–130 px (було 24–230),
    всі 107 спрайтів перерендерено; старі високі вежі (panel9, towerO,
    officeT...) стискаються при малюванні до 150 px — слід будівлі не псується;
  * ДОМІНАНТИ З РЕФЕРЕНСІВ — по своїх районах: Київський ЗООПАРК
    (Шевченківський), ОПЕРА (Шевченківський), ЦИРК (Шевченківський),
    ПОЛІГРАФКНИГА (Шулявка), АВТОВОКАЗАЛ (Деміївський), ДИТЯЧА БІБЛІОТЕКА
    (Голосіївський) — рендер з табличками (assets/kyiv/lm_*.png);
  * МОСТИ ЧЕРЕЗ ДНІПРО: 3 типи спрайтів (балковий, арковий, вантовий пілон)
    розставлені по 9 реальних мостах за віссю переправи (вантажівка їде —
    під мостом проходять судна);
  * ВХІД У БУДІНОК: на першому поверсі житлових будинків тепер ПРИХОЖА
    (шафа, вішалка, лава, килимок) — за референсом «вхід в будівлю»;
  * кімнатні типи інтер'єрів вже відповідали референсу (кухня, вітальня,
    спальня, ванна, коридор, комора, сходи, котельня) — збережено.

Перевірено headless (node harness)
----------------------------------
  збірка світу 1.9 с; будівель 59 971; пропсів 93 404 (мости включно);
  домінант 34 (28 + 6 нових); досяжність 99.4 % тайлів від спавну;
  будинків без дверей лише 3.2 %.

Змінені файли гри
-----------------
  index.html                  — версії v21
  js/kyiv_geo.js              — карта v9 (2.9 МБ, будівель 59 971)
  js/world.js                 — висоти, дерева, мости, прихожа
  js/gfx.js                   — стиск високих спрайтів (BLD_HMAX 150)
  js/landmarks.js             — 6 нових домінант + PNG-калібрування
  js/assets.js / js/kenney.js — пропси мостів
  assets/bld_*_0.png          — 107 перерендерених спрайтів (нижчі)
  assets/kyiv/lm_*.png        — 6 нових домінант
  assets/prop_bridge_*.png    — 3 типи мостів

Як оновити
----------
Скопіювати вміст папки game/ поверх репозиторію.

Дані й ліцензії
---------------
  * Карта: (c) OpenStreetMap contributors, ODbL
  * Рельєф: SRTM, NASA/USGS (public domain)
  * Спрайти будинків: Kenney City Kits (CC0)
  * Пайплайн: tools/pipeline/
"""
open(REPO + '/README-V8.txt', 'w', encoding='utf-8').write(readme)

# ---------- ZIP ----------
changed = ['index.html', 'README-V8.txt', 'js/kyiv_geo.js', 'js/world.js', 'js/gfx.js',
           'js/assets.js', 'js/kenney.js', 'js/main.js', 'js/sys.js', 'js/landmarks.js', 'js/sprites.js'] + new_assets
import glob
pipe = glob.glob(REPO + '/tools/pipeline/*')
zf = zipfile.ZipFile(DL + '/kyiv_v9_1_game_update.zip', 'w', zipfile.ZIP_DEFLATED)
for f in changed + [p.replace(REPO + '/', '') for p in pipe]:
    zf.write(REPO + '/' + f, 'game/' + f)
zf.close()
print('zip:', DL + '/kyiv_v9_1_game_update.zip', round(os.path.getsize(DL + '/kyiv_v9_1_game_update.zip') / 1e6, 1), 'MB |', len(changed) + len(pipe), 'файлів | t', round(time.time() - T0, 1), 's')
