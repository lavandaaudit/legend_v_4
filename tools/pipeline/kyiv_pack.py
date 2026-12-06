#!/usr/bin/env python3
"""Крок 7 пайплайна: пакування карти у js/kyiv_geo.js для гри.

Один gzip-блоб шарів (ter, occ, zone, elev|район, сітка дерев) + один блоб будівель
(x, y, w, d, категорія, поверхи) → base64. Декодує гра через DecompressionStream.

Використання: python3 -I kyiv_pack.py <work/geo> <репозиторій гри>"""
import json, sys, time, gzip, base64, pickle
import numpy as np

OUT = sys.argv[1]
REPO = sys.argv[2] if len(sys.argv) > 2 else '/home/z/my-project/legend_v_4'
T0 = time.time()


def log(*a):
    print(*a, '| t', round(time.time() - T0, 1), 's', flush=True)


R = np.load(OUT + '/raster.npz')
Z = np.load(OUT + '/zones.npz')
D = np.load(OUT + '/dem.npz')
B = np.load(OUT + '/build.npz')
C = json.load(open(OUT + '/cats.json'))
A = json.load(open(OUT + '/anchors.json'))
F = pickle.load(open(OUT + '/features.pkl', 'rb'))
W, H = F['W'], F['H']
KX, KY = float(F['KX']), float(F['KY'])
MLAT, MLON = float(F['MLAT']), float(F['MLON'])
bbox = [float(v) for v in F['bbox']]
log('map', W, H)

ter = B['ter'].ravel().astype(np.uint8)
occ = B['occ'].ravel().astype(np.uint8)
zone = Z['zone'].ravel().astype(np.uint8)
elev = D['elev'].ravel().astype(np.uint8)
rai = Z['rai'].ravel().astype(np.uint8)
er = ((elev & 7) | (np.minimum(rai, 15) << 3)).astype(np.uint8)
tcnt = B['tcnt'].ravel().astype(np.uint8)
tsp = B['tsp'].ravel().astype(np.uint8)
Hb, Wb = B['tcnt'].shape

parts = [ter, occ, zone, er, tcnt, tsp]
offs = []
o = 0
for p in parts:
    offs.append(o)
    o += p.size
blob = b''.join(p.tobytes() for p in parts)
gz = gzip.compress(blob, 9, mtime=0)
rasters_b64 = base64.b64encode(gz).decode('ascii')
log('rasters blob', len(blob), '-> gz', len(gz), '-> b64', len(rasters_b64))

nb = int(len(B['bx']))
bparts = [B['bx'].astype('<u2'), B['by'].astype('<u2'), B['bw'], B['bd'], B['bc'], B['blv']]
boffs = []
o = 0
for p in bparts:
    boffs.append(o)
    o += p.size * p.dtype.itemsize
bblob = b''.join(p.tobytes() for p in bparts)
bgz = gzip.compress(bblob, 9, mtime=0)
bld_b64 = base64.b64encode(bgz).decode('ascii')
log('buildings', nb, 'blob', len(bblob), '-> gz', len(bgz), '-> b64', len(bld_b64))

cats = []
for n in C['order']:
    w, d = C['cats'][n]
    cats.append([n, int(w), int(d)])

# підписи зон (поле недоступності) — для прив'язки сховків/NPC/веж у buildWorld
zlab = {}
lb = Z['lab']
zone_r = Z['zone']
for z in range(lb.shape[0]):
    if (zone_r == z).any():
        zlab[z] = [int(lb[z][0]), int(lb[z][1])]
A['zlab'] = zlab

js = ('// IBONARIUM: KYIV — карта Києва з OpenStreetMap (© OpenStreetMap contributors, ODbL),\n'
      '// рельєф SRTM (NASA/USGS), спрайти Kenney City Kits (CC0). Згенеровано пайплайном kyiv_*.\n'
      '// v8: 25 м/тайл, ' + str(W) + 'x' + str(H) + ' тайлів, ' + str(nb) + ' будівель, ' + str(len(cats)) + ' категорій.\n'
      '// rasters: ter | occ | zone | elev&7|rai<<3 | дерев-кількість | дерев-вид (gzip, base64)\n'
      '// bld: x u16 | y u16 | w u8 | d u8 | cat u8 | levels u8 (gzip, base64)\n'
      'IB.GEO={v:8,W:' + str(W) + ',H:' + str(H) + ',S:40,KX:' + repr(KX) + ',KY:' + repr(KY) +
      ',MLAT:' + repr(MLAT) + ',MLON:' + repr(MLON) + ',bbox:[' + ','.join(map(str, bbox)) + ']' +
      ',HB:' + str(Hb) + ',WB:' + str(Wb) + ',NB:' + str(nb) +
      ',OFF:[' + ','.join(map(str, offs)) + '],BOFF:[' + ','.join(map(str, boffs)) + ']' +
      ',R:"' + rasters_b64 + '",B:"' + bld_b64 + '"' +
      ',CATS:' + json.dumps(cats, ensure_ascii=False, separators=(",", ":")) +
      ',A:' + json.dumps(A, ensure_ascii=False, separators=(",", ":")) + '};\n')
open(REPO + '/js/kyiv_geo.js', 'w', encoding='utf-8').write(js)
log('written', REPO + '/js/kyiv_geo.js', round(len(js) / 1e6, 2), 'MB')
