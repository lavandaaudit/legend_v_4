#!/usr/bin/env python3
"""Домінанти v9.1 — піксель-арт у стилі референсів (замінює Кенні-рендери).
Кожен PNG має ту саму калібровку газону, що й у landmarks.js (pw, px, py),
тому файл замінюється без правок JS. Малюється з суперсемплінгом 3x.
Використання: python3 -I kyiv_landmarks_art.py"""
import os
from PIL import Image, ImageDraw, ImageFont

S = 3                                   # суперсемплінг
REPO = '/home/z/my-project/legend_v_4'
OUT = REPO + '/assets/kyiv'
FNT = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
os.makedirs(OUT, exist_ok=True)

# ---- палітра (референс: кремові фасади, темні дахи, соковита зелень) ----
CREAM, CREAM_D, CREAM_S = '#e6dabc', '#c4b088', '#8f7e5c'
WHT, GLASS, GLASS_D = '#f2ede0', '#5a82ac', '#3c5c84'
ROOF, ROOF_D = '#4e5e50', '#3c4a40'
GRASS, GRASS_D = '#4e7a34', '#3e6228'
POND, POND_L = '#3a6a9c', '#6aa0cc'
PLAZA, PLAZA_D = '#9a948a', '#7e786e'
RED, BLUE, GOLD = '#c04038', '#3a5a9c', '#d8b040'
STEEL, STEEL_D = '#a8b0ba', '#7e8692'


class Iso:
    """пейнтер: усі координати у ФІНАЛЬНИХ пікселях, масштаб S всередині"""

    def __init__(self, W, H):
        self.im = Image.new('RGBA', (W * S, H * S), (0, 0, 0, 0))
        self.d = ImageDraw.Draw(self.im)
        self.W, self.H = W, H

    def poly(self, pts, col=None, outline=None):
        if col is None:
            col = (0, 0, 0, 0)
        self.d.polygon([(x * S, y * S) for x, y in pts], fill=col, outline=outline)

    def line(self, p1, p2, col, w=1):
        self.d.line([(p1[0] * S, p1[1] * S), (p2[0] * S, p2[1] * S)], fill=col, width=w * S)

    def ell(self, cx, cy, rx, ry, col, outline=None, w=1):
        self.d.ellipse([(cx - rx) * S, (cy - ry) * S, (cx + rx) * S, (cy + ry) * S],
                       fill=col, outline=outline, width=w * S)

    def rect(self, x, y, w, h, col):
        self.d.rectangle([x * S, y * S, (x + w) * S, (y + h) * S], fill=col)

    # ---------------- ізометричні примітиви ----------------
    def prism(self, cx, cy, w2, d2, h, top, left, right):
        """iso-бокс: центр підстави (cx,cy), пів-ширина w2, пів-глибина d2, висота h вгору"""
        self.poly([(cx - w2, cy), (cx, cy + d2), (cx, cy + d2 - h), (cx - w2, cy - h)], left)
        self.poly([(cx, cy + d2), (cx + w2, cy), (cx + w2, cy - h), (cx, cy + d2 - h)], right)
        self.poly([(cx, cy - d2 - h), (cx + w2, cy - h), (cx, cy + d2 - h), (cx - w2, cy - h)], top)

    def roof_prism(self, cx, cy, w2, d2, h, top, left, right):
        """дах-клин: коник уздовж NE-SW, звиси"""
        o = 2
        self.poly([(cx - w2 - o, cy + o), (cx, cy + d2 + o + 1), (cx, cy - d2 + 1 - h), (cx - w2 - o, cy - h + o)], left)
        self.poly([(cx, cy + d2 + o + 1), (cx + w2 + o, cy + o), (cx + w2 + o, cy - h + o), (cx, cy - d2 + 1 - h)], right)

    def dome(self, cx, cy, rx, ry, col, stripe=None, n=8):
        """купол: еліпс + меридіани (смуги), як у цирку"""
        self.d.chord([(cx - rx) * S, (cy - ry) * S, (cx + rx) * S, (cy + ry) * S], 180, 360, fill=col)
        if stripe:
            for i in range(n):
                a0 = 180 + i * 360 / n
                self.d.pieslice([(cx - rx) * S, (cy - ry) * S, (cx + rx) * S, (cy + ry) * S],
                                a0, a0 + 360 / n / 2, fill=stripe)
        self.ell(cx, cy - ry * 0.9, rx * 0.34, ry * 0.34, '#ffffff40')

    def plate(self, cx, cy, txt, col, fs=9, bg=(34, 36, 44, 235)):
        f = ImageFont.truetype(FNT, fs * S)
        tw = self.d.textlength(txt, font=f)
        self.d.rounded_rectangle([(cx - tw / 2 / S - 5) * S, (cy - fs * 0.75) * S,
                                  (cx + tw / 2 / S + 5) * S, (cy + fs * 0.75) * S], 3 * S,
                                 fill=bg, outline=col, width=S)
        self.d.text((cx * S - tw / 2, cy * S - fs * 0.62 * S), txt, font=f, fill=col)

    def tree(self, cx, cy, s=1.0):
        self.rect(cx - 1, cy - 4 * s, 2, 4 * s, '#5a4630')
        self.ell(cx, cy - 7 * s, 5 * s, 4.4 * s, GRASS)
        self.ell(cx - 3 * s, cy - 9 * s, 3.6 * s, 3.2 * s, '#5a8a3c')
        self.ell(cx + 3 * s, cy - 9.4 * s, 3.4 * s, 3.0 * s, '#446a2c')

    def bush(self, cx, cy, s=1.0):
        self.ell(cx, cy - 2 * s, 3.4 * s, 2.6 * s, GRASS)
        self.ell(cx + 2 * s, cy - 3 * s, 2.4 * s, 2.0 * s, '#5a8a3c')

    def fence(self, x0, y0, x1, y1, n, col='#d8d2c4'):
        for i in range(n + 1):
            t = i / n
            x, y = x0 + (x1 - x0) * t, y0 + (y1 - y0) * t
            self.rect(x - 0.5, y - 5, 1, 5, col)
        self.line((x0, y0 - 4), (x1, y1 - 4), col, 1)

    def save(self, path):
        self.im.resize((self.W, self.H), Image.LANCZOS).save(path)


def lawn(iso, px, py, A, B, col=GRASS, rim='#00000000'):
    iso.poly([(px, py - B), (px + A, py), (px, py + B), (px - A, py)], col, rim)
    iso.poly([(px, py - B), (px + A, py), (px, py + B)], col)  # світліший NE


# ================================================================ 1. ЗООПАРК
iso = Iso(196, 130)
px, py, A, B = 98, 82, 96, 48
lawn(iso, px, py, A, B, GRASS)
iso.poly([(px, py - B), (px + A, py), (px, py + B), (px - A, py)], outline='#2e4c20')
# ставка з фламинго (NE)
iso.ell(px + 44, py - 16, 24, 10, POND)
iso.ell(px + 44, py - 16, 17, 6.6, POND_L)
iso.rect(px + 38, py - 22, 1, 4, '#e88aa0'); iso.ell(px + 39, py - 23, 2, 1.4, '#e88aa0')
iso.rect(px + 52, py - 12, 1, 4, '#e88aa0'); iso.ell(px + 53, py - 13, 2, 1.4, '#e88aa0')
# скелі з ведмедем (N)
iso.poly([(px - 8, py - 34), (px + 6, py - 40), (px + 18, py - 33), (px + 8, py - 26)], '#8e8e96')
iso.poly([(px - 8, py - 34), (px + 8, py - 26), (px - 4, py - 24)], '#6e6e78')
iso.ell(px - 1, py - 33, 4, 2.6, WHT)
# головні ворота: будівля з аркою і написом (центр)
gx, gy = px - 6, py + 4
iso.prism(gx - 34, gy + 8, 14, 8, 12, '#e8d4b0', CREAM_D, '#d0bca0')   # ліве крило
iso.poly([(gx - 44, gy + 8 - 12 - 8), (gx - 34, gy + 8 - 12 + 6), (gx - 24, gy + 8 - 12 - 8)], '#9c4c3c')
iso.prism(gx + 34, gy + 8, 14, 8, 12, '#e8d4b0', CREAM_D, '#d0bca0')   # праве крило
iso.poly([(gx + 24, gy + 8 - 12 - 8), (gx + 34, gy + 8 - 12 + 6), (gx + 44, gy + 8 - 12 - 8)], '#9c4c3c')
iso.prism(gx, gy, 20, 11, 24, '#f0e6cc', CREAM_D, CREAM)               # центральна башта
# арка-двері ПАРАЛЕЛОГРАМОМ по південно-західній грані (не «висить» у повітрі)
u0, u1 = 0.34, 0.66
ax0, ay0 = gx - 22 + 22 * u0, gy + 12 * u0
ax1, ay1 = gx - 22 + 22 * u1, gy + 12 * u1
iso.poly([(ax0, ay0), (ax1, ay1), (ax1, ay1 - 13), (ax0, ay0 - 13)], '#2c2620')
iso.poly([(ax0, ay0 - 13), (ax1, ay1 - 13), ((ax0 + ax1) / 2, ay0 - 18)], '#1c1814')
iso.prism(gx, gy - 26, 14, 7, 6, '#5a7a3c', '#46602c', '#527038')      # зелений фронтон
iso.plate(gx, gy - 17, 'ЗООПАРК', '#3c6428', fs=8)
# альтанка, дерева, огорожа, доріжка
iso.prism(px - 44, py + 14, 6, 5, 9, '#8a6a48', '#6e5438', '#7c5f40'); iso.dome(px - 44, py + 12, 6, 4, ROOF)
for tx, ty, ts in ((px - 62, py - 6, 1.3), (px - 40, py - 26, 1.1), (px + 6, py - 36, 1.2),
                   (px + 30, py - 2, 1.0), (px - 58, py + 22, 1.1), (px + 62, py + 16, 1.3),
                   (px + 68, py - 2, 1.0), (px - 20, py + 30, 0.9), (px + 40, py + 28, 1.0)):
    iso.tree(tx, ty, ts)
for bx, by in ((px - 30, py + 22), (px + 14, py + 26), (px - 52, py + 4), (px + 60, py + 6)):
    iso.bush(bx, by)
iso.fence(px - A + 6, py + 4, px - 30, py + B - 6, 8)
iso.fence(px + 30, py + B - 6, px + A - 6, py + 4, 8)
iso.poly([(px - 4, py + B - 2), (px + 4, py + B - 2), (px + 10, py + 12), (px - 10, py + 12)], PLAZA)
iso.save(OUT + '/lm_zoo.png')

# ================================================================ 2. ОПЕРА
iso = Iso(164, 118)
px, py, A, B = 82, 78, 80, 40
lawn(iso, px, py, A, B, PLAZA)
iso.poly([(px, py - B), (px + A, py), (px, py + B), (px - A, py)], outline='#5e5850')
bx, by = px, py - 2
iso.prism(bx, by, 26, 16, 26, '#f0e6cc', CREAM_D, CREAM)              # основний об'єм
iso.prism(bx, by - 28, 23, 12, 6, '#3c4a42', ROOF_D, ROOF)            # мансарда (вужча за корпус)
for i, sx in enumerate((-18, -9, 0, 9, 18)):                          # портик: 5 колон
    iso.rect(bx + sx - 1.5, by + 2, 3, 20, WHT)
    iso.rect(bx + sx + 0.5, by + 2, 1, 20, '#c8c2b0')
iso.rect(bx - 22, by - 1, 44, 2, CREAM_D)                             # антаблемент
iso.poly([(bx - 24, by - 1), (bx + 24, by - 1), (bx, by - 14)], CREAM)  # трикутний фронтон
iso.poly([(bx - 18, by - 3), (bx + 18, by - 3), (bx, by - 11)], '#d8caa8')
for sx in (-20, 0, 20):                                               # статуї на аттику
    iso.rect(bx + sx - 1, by - 33, 2, 5, GOLD)
# парадні сходи (SW)
for i in range(4):
    iso.poly([(bx - 14 + i, by + 16 + i * 3.2), (bx + 14 - i, by + 16 + i * 3.2),
              (bx + 10 - i, by + 22 + i * 3.2), (bx - 10 + i, by + 22 + i * 3.2)], '#a89c80')
iso.plate(bx, by + 6, 'ОПЕРА', GOLD, fs=8)
for tx, ty, ts in ((px - 58, py + 6, 1.2), (px + 56, py + 4, 1.2), (px - 44, py + 24, 1.0), (px + 40, py + 24, 1.0)):
    iso.tree(tx, ty, ts)
iso.bush(px - 30, py + 30, 1.2); iso.bush(px + 30, py + 30, 1.2)
iso.save(OUT + '/lm_opera.png')

# ================================================================ 3. ЦИРК
iso = Iso(148, 114)
px, py, A, B = 74, 78, 72, 36
lawn(iso, px, py, A, B, PLAZA)
iso.poly([(px, py - B), (px + A, py), (px, py + B), (px - A, py)], outline='#5e5850')
cx, cy = px, py - 6
iso.ell(cx, cy + 5, 30, 12, CREAM_S)                                  # цоколь-тінь
iso.ell(cx, cy + 1, 30, 13, CREAM)                                    # барабан
iso.ell(cx, cy - 6, 30, 13, '#f0e8d8')                                # світліший верх барабана
for i in range(7):                                                    # віконця по барабану
    iso.rect(cx - 18 + i * 5.5, cy - 3, 3, 6, GLASS_D)
iso.dome(cx, cy - 6, 28, 17, BLUE, stripe='#e8e4dc', n=10)            # смугастий купол
iso.rect(cx - 1, cy - 30, 2, 8, STEEL_D)                              # шпиль
iso.poly([(cx + 1, cy - 30), (cx + 9, cy - 27), (cx + 1, cy - 24)], RED)
iso.plate(cx, cy + 8, 'ЦИРК', RED, fs=9)
for i in range(3):                                                    # сходи
    iso.ell(cx - 8 + i * 8, cy + 22 - i * 2, 8 - i * 1.5, 3.4, '#c8bda0')
for tx, ty, ts in ((px - 54, py + 8, 1.1), (px + 52, py + 6, 1.1), (px - 44, py - 12, 1.0), (px + 44, py - 14, 1.0)):
    iso.tree(tx, ty, ts)
iso.bush(px - 20, py + 28, 1.1); iso.bush(px + 20, py + 28, 1.1)
iso.save(OUT + '/lm_circus.png')

# ================================================================ 4. АВТОВОКАЗАЛ
iso = Iso(148, 102)
px, py, A, B = 74, 66, 72, 36
lawn(iso, px, py, A, B, PLAZA)
iso.poly([(px, py - B), (px + A, py), (px, py + B), (px - A, py)], outline='#5e5850')
bx, by = px - 2, py - 6
iso.prism(bx, by, 32, 12, 20, '#c8ccd4', '#a8aeb8', '#b8bec8')        # плита
iso.rect(bx - 30, by - 14, 60, 10, GLASS)                             # скляна стрічка
for i in range(9):
    iso.rect(bx - 28 + i * 6.6, by - 14, 1, 10, GLASS_D)
iso.prism(bx, by - 22, 30, 10, 3, '#d8dce4', '#b8bec8', '#c8ccd4')    # козирок
iso.plate(bx, by - 30, 'АВТОВОКАЗАЛ', BLUE, fs=8)
# перон і автобуси
iso.poly([(bx - 6, py + 24), (bx + 46, py + 8), (bx + 52, py + 16), (bx, py + 32)], '#6e747e')
iso.prism(bx + 18, by + 14, 7, 4, 7, '#d8b030', '#a8861e', '#c49a26')
iso.rect(bx + 12, by + 6, 9, 3, GLASS_D)
iso.prism(bx + 34, by + 8, 7, 4, 7, '#d8b030', '#a8861e', '#c49a26')
iso.rect(bx + 28, by, 9, 3, GLASS_D)
for tx, ty, ts in ((px - 56, py + 10, 1.1), (px - 48, py - 10, 1.0), (px + 58, py - 6, 1.0)):
    iso.tree(tx, ty, ts)
iso.save(OUT + '/lm_avtovokzal.png')

# ================================================================ 5. ПОЛІГРАФКНИГА
iso = Iso(132, 96)
px, py, A, B = 66, 64, 64, 32
lawn(iso, px, py, A, B, '#8a8e96')
iso.poly([(px, py - B), (px + A, py), (px, py + B), (px - A, py)], outline='#4e525c')
bx, by = px - 4, py - 2
iso.prism(bx, by, 24, 13, 18, '#b8b4ac', '#94908a', '#a6a29a')        # корпус
for i in range(3):                                                    # шедовий (зубчастий) дах цеху
    sx = bx - 16 + i * 11
    iso.poly([(sx, by - 18), (sx + 7, by - 18), (sx + 7, by - 24), (sx, by - 20)], '#8e8a84')
    iso.poly([(sx + 7, by - 18), (sx + 11, by - 18), (sx + 11, by - 21), (sx + 7, by - 24)], '#7e7a74')
for i in range(5):                                                    # віконця цеху
    iso.rect(bx - 18 + i * 8, by + 2, 4, 5, GLASS_D)
iso.prism(px + 34, py - 18, 4, 4, 36, '#c04038', '#9c3430', '#b03834')  # труба
iso.rect(px + 30, py - 40, 8, 3, WHT); iso.rect(px + 30, py - 30, 8, 3, WHT)
iso.plate(bx, by - 26, 'ПОЛІГРАФКНИГА', RED, fs=7)
iso.prism(bx - 18, by + 16, 6, 4, 6, '#c04038', '#9c3430', '#b03834')  # фургон
iso.rect(bx - 12, by + 12, 6, 3, WHT)
iso.prism(bx + 22, by + 12, 6, 4, 6, WHT, '#c8c4bc', '#dcd8d0')        # вантажівка
iso.rect(bx + 28, by + 8, 5, 3, STEEL_D)
iso.fence(px - A + 4, py + 6, px - 26, py + B - 4, 6, STEEL)
iso.fence(px + 26, py + B - 4, px + A - 4, py + 6, 6, STEEL)
for tx, ty, ts in ((px - 46, py + 18, 1.0), (px + 40, py + 22, 1.0)):
    iso.tree(tx, ty, ts)
iso.save(OUT + '/lm_poligraph.png')

# ================================================================ 6. ДИТЯЧА БІБЛІОТЕКА
iso = Iso(132, 94)
px, py, A, B = 66, 62, 64, 32
lawn(iso, px, py, A, B, GRASS)
iso.poly([(px, py - B), (px + A, py), (px, py + B), (px - A, py)], outline='#2e4c20')
bx, by = px, py - 2
iso.prism(bx, by, 22, 13, 24, '#f0e6cc', CREAM_D, CREAM)
for sx in (-14, -4.5, 4.5, 14):                                       # 4 колони
    iso.rect(bx + sx - 1.5, by + 2, 3, 18, WHT)
iso.prism(bx, by - 26, 18, 9, 5, '#3c4a42', ROOF_D, ROOF)             # зелена мансарда (вужча)
iso.rect(bx - 3, by - 34, 6, 9, ROOF_D)                               # башточка
iso.dome(bx, by - 35, 5, 3.6, GOLD)
for i in range(4):                                                    # високі віконця
    iso.rect(bx - 16 + i * 9, by + 4, 4, 9, GLASS_D)
iso.plate(bx + 6, by + 12, 'БІБЛІОТЕКА', '#a8483c', fs=7)             # табличка на грані
for bx2, by2 in ((bx - 26, by + 18), (bx + 26, by + 18), (bx - 34, by + 8), (bx + 34, by + 8)):
    iso.bush(bx2, by2, 1.2)
for tx, ty, ts in ((px - 50, py + 16, 1.1), (px + 50, py + 14, 1.1), (px - 36, py - 16, 1.0)):
    iso.tree(tx, ty, ts)
iso.save(OUT + '/lm_childlib.png')

print('OK: 6 landmark renders →', OUT)
for f in ('lm_zoo', 'lm_opera', 'lm_circus', 'lm_avtovokzal', 'lm_poligraph', 'lm_childlib'):
    p = OUT + '/' + f + '.png'
    print(f, os.path.getsize(p), 'bytes')
