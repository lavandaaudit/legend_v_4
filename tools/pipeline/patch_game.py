#!/usr/bin/env python3
"""Патч гри IBONARIUM: KYIV під реальну карту з IB.GEO (v8).

  * world.js — повна заміна IB.buildWorld на data-driven версію (+ IB.decodeGeo);
  * assets.js — реєстрація нових категорій у POOLS (рендери assets/bld_<cat>_0.png);
  * sys.js — спавн з IB.SPAWN (квартира Віктора на Оболоні з якорів OSM);
  * main.js — декодування гео-даних перед buildWorld + кеш-бамп;
  * gfx.js — кошики пропсів/дерев (кошік 32×32), якорі зон/районів з даних;
  * index.html — <script js/kyiv_geo.js> + версії ?v=21.

Використання: python3 -I patch_game.py <репозиторій> <work/geo>"""
import json, sys, re, shutil, time

REPO = sys.argv[1] if len(sys.argv) > 1 else '/home/z/my-project/legend_v_4'
GEO = sys.argv[2] if len(sys.argv) > 2 else '/home/z/my-project/work/geo'
T0 = time.time()
FRAG = open('/home/z/my-project/scripts/new_buildworld.js', encoding='utf-8').read()


def log(*a):
    print(*a, '| t', round(time.time() - T0, 1), 's', flush=True)


def patch(path, old, new, count=1, optional=False):
    src = open(path, encoding='utf-8').read()
    if old not in src:
        if optional:
            log('  skip (не знайдено):', path, repr(old[:60]))
            return
        raise SystemExit(f'NOT FOUND in {path}: {old[:80]!r}')
    src = src.replace(old, new, count)
    open(path, 'w', encoding='utf-8').write(src)
    log('  patched', path)


# ---------------------------------------------------------------- world.js
p = REPO + '/js/world.js'
src = open(p, encoding='utf-8').read()
a = src.index('IB.buildWorld=function(){')
b = src.index('  IB.WORLD=world;\n  return world;\n};') + len('  IB.WORLD=world;\n  return world;\n};')
old_lines = src[:a].count('\n')
src = src[:a] + FRAG + src[b:]
open(p, 'w', encoding='utf-8').write(src)
log('world.js: buildWorld рядки', old_lines + 1, '-', src[:a].count('\n'), 'замінено; новий розмір', len(src))

# ---------------------------------------------------------------- assets.js
C = json.load(open(GEO + '/cats.json'))
new_entries = ',\n    '.join(f"{n}: 1" for n in [e['name'] for e in C['new']])
patch(REPO + '/js/assets.js',
      "    desnT: 2, rusanT: 2, raildepB: 1, warehB: 1, marketB: 1,\n  };",
      "    desnT: 2, rusanT: 2, raildepB: 1, warehB: 1, marketB: 1,\n"
      "    /* v8: тонкі категорії (спрайти Kenney CC0, рендер kyiv_sprites.py) */\n"
      "    " + new_entries + ",\n  };")
patch(REPO + '/js/assets.js', "'poplar','birch','deer','boar','fox','umbrella','carousel'];",
      "'poplar','birch','deer','boar','fox','umbrella','carousel',\n"
      "                 /* v8: станції метро — вхід-павільйон М */\n"
      "                 'metro_m'];", optional=True)

# ---------------------------------------------------------------- sys.js
patch(REPO + '/js/sys.js',
      "const sp=IB.snapFree(660.5,300.5);",
      "const sp=IB.snapFree(IB.SPAWN?IB.SPAWN.x:660.5,IB.SPAWN?IB.SPAWN.y:300.5);")

# ---------------------------------------------------------------- main.js
patch(REPO + '/js/main.js',
      "if(!IB.WORLD){IB.buildWorld();IB.buildMetro();IB.CWORLD=IB.WORLD;}   /* місто + ПІДЗЕМКА (батч 10) */",
      "if(!IB.WORLD&&IB._geoReady){IB.buildWorld();IB.buildMetro();IB.CWORLD=IB.WORLD;}   /* місто з OSM + ПІДЗЕМКА */")
patch(REPO + '/js/main.js',
      "window.addEventListener('DOMContentLoaded',()=>{IB.MAIN.init();});",
      "window.addEventListener('DOMContentLoaded',()=>{if(IB.decodeGeo)IB.decodeGeo();IB.MAIN.init();});")

# ---------------------------------------------------------------- index.html
patch(REPO + '/index.html',
      '<script src="js/palette.js?v=20"></script>',
      '<script src="js/palette.js?v=21"></script>\n<script src="js/kyiv_geo.js?v=21"></script>')
src = open(REPO + '/index.html', encoding='utf-8').read()
src = src.replace('?v=20', '?v=21')
open(REPO + '/index.html', 'w', encoding='utf-8').write(src)
log('index.html: kyiv_geo.js підключено, версії v21')

# ---------------------------------------------------------------- gfx.js
G = REPO + '/js/gfx.js'
# 1) пропси → кошики (гра малює лише видиме; 300 тис. об'єктів перебирати не можна)
OLD_PROPS = '''    /* пропси */
    for(const pr of W.props){
      const prx=pr.x|0,pry=pr.y|0;
      if(prx<b0||prx>b1||pry<c0||pry>c1)continue;
      let sp=IB.SPR.props[pr.t];
      if(pr.t==='crate'&&IB.SPR.cratePool){
        const ci=IB.SPR.cratePool[(pr.id||0)%IB.SPR.cratePool.length];
        if(ci&&ci.width)sp={c:ci,ax:ci.width/2,ay:ci.height};
      }
      if(!sp)continue;
      const e=W.elevAt(prx,pry);
      items.push({s:pr.x+pr.y-0.5,f:(gg)=>{
        /* тінь під пропсом */
        const gx=IB.wx(pr.x,pr.y)-csx+shx, gy=IB.wy(pr.x,pr.y)-csy-e*14+shy;
        const rx=IB.M.min(15,sp.c.width*0.30), ry=IB.M.max(2,rx*0.40);
        gg.fillStyle='rgba(8,10,16,0.30)';gg.beginPath();gg.ellipse(gx,gy-1,rx,ry,0,0,7);gg.fill();
        gg.drawImage(sp.c,IB.wx(pr.x,pr.y)-csx-sp.ax+shx,IB.wy(pr.x,pr.y)-csy-e*14-sp.ay+shy);
      }});
      if(pr.t==='lamp'||pr.t==='lamp_b'){if(IB.nightFactor()>0.12)lights.push({x:pr.x,y:pr.y,r:4.4});}
      if(pr.t==='metro_m')lights.push({x:pr.x,y:pr.y,r:2.6});
      if(pr.t==='metro_m2'||pr.t==='lamp_m')lights.push({x:pr.x,y:pr.y,r:2.8});   /* підземка: світильники */
      if(pr.t==='rack')lights.push({x:pr.x,y:pr.y,r:1.8,flick:true});              /* серверні: моргають діоди */
      if(pr.t==='bench_w')lights.push({x:pr.x,y:pr.y,r:2.0});                      /* верстак: лампа */
      if(pr.t==='kiosk'&&IB.nightFactor()>0.3)lights.push({x:pr.x,y:pr.y,r:2.2});
      if(pr.t==='gas_pump')lights.push({x:pr.x,y:pr.y,r:2.4});   /* АЗС: колонки підсвічені */
      if(pr.t==='gas_sign')lights.push({x:pr.x,y:pr.y,r:2.8});
    }'''
NEW_PROPS = '''    /* дерева з сітки 4×4 (кошики 32×32 — малюємо лише видиме) */
    if(W.trees&&W.trees.n){
      const TRS=IB.TREEP,TRP2=IB.SPR.props;
      const tbx0=IB.M.max(0,b0>>5),tbx1=IB.M.min(W.trees.TBW-1,b1>>5),tby0=IB.M.max(0,c0>>5),tby1=IB.M.min(W.trees.TBH-1,c1>>5);
      for(let tby=tby0;tby<=tby1;tby++)for(let tbx=tbx0;tbx<=tbx1;tbx++){
        const bkt=tby*W.trees.TBW+tbx;
        for(let tj=W.trees.start[bkt];tj<W.trees.start[bkt+1];tj++){
          const tj2=W.trees.idx[tj],tx2=W.trees.x[tj2],ty2=W.trees.y[tj2];
          const set2=TRS[W.trees.t[tj2]];if(!set2)continue;
          const nm2=set2[(IB.hsh(tx2,ty2,7)*set2.length)|0];
          const sp2=TRP2[nm2];if(!sp2)continue;
          const e2=W.elevAt(tx2,ty2);
          items.push({s:tx2+ty2-0.4,f:(gg)=>{
            const gx=IB.wx(tx2,ty2)-csx+shx, gy=IB.wy(tx2,ty2)-csy-e2*14+shy;
            const rx=IB.M.min(13,sp2.c.width*0.26), ry=IB.M.max(2,rx*0.4);
            gg.fillStyle='rgba(8,10,16,0.25)';gg.beginPath();gg.ellipse(gx,gy-1,rx,ry,0,0,7);gg.fill();
            gg.drawImage(sp2.c,IB.wx(tx2,ty2)-csx-sp2.ax+shx,IB.wy(tx2,ty2)-csy-e2*14-sp2.ay+shy);
          }});
        }
      }
    }
    /* пропси: кошики 32×32 (в інтер'єрах — простий перебір) */
    const pushProp=(pr)=>{
      const prx=pr.x|0,pry=pr.y|0;
      let sp=IB.SPR.props[pr.t];
      if(pr.t==='crate'&&IB.SPR.cratePool){
        const ci=IB.SPR.cratePool[(pr.id||0)%IB.SPR.cratePool.length];
        if(ci&&ci.width)sp={c:ci,ax:ci.width/2,ay:ci.height};
      }
      if(!sp)return;
      const e=W.elevAt(prx,pry);
      items.push({s:pr.x+pr.y-0.5,f:(gg)=>{
        /* тінь під пропсом */
        const gx=IB.wx(pr.x,pr.y)-csx+shx, gy=IB.wy(pr.x,pr.y)-csy-e*14+shy;
        const rx=IB.M.min(15,sp.c.width*0.30), ry=IB.M.max(2,rx*0.40);
        gg.fillStyle='rgba(8,10,16,0.30)';gg.beginPath();gg.ellipse(gx,gy-1,rx,ry,0,0,7);gg.fill();
        gg.drawImage(sp.c,IB.wx(pr.x,pr.y)-csx-sp.ax+shx,IB.wy(pr.x,pr.y)-csy-e*14-sp.ay+shy);
      }});
      if(pr.t==='lamp'||pr.t==='lamp_b'){if(IB.nightFactor()>0.12)lights.push({x:pr.x,y:pr.y,r:4.4});}
      if(pr.t==='metro_m')lights.push({x:pr.x,y:pr.y,r:2.6});
      if(pr.t==='metro_m2'||pr.t==='lamp_m')lights.push({x:pr.x,y:pr.y,r:2.8});   /* підземка: світильники */
      if(pr.t==='rack')lights.push({x:pr.x,y:pr.y,r:1.8,flick:true});              /* серверні: моргають діоди */
      if(pr.t==='bench_w')lights.push({x:pr.x,y:pr.y,r:2.0});                      /* верстак: лампа */
      if(pr.t==='kiosk'&&IB.nightFactor()>0.3)lights.push({x:pr.x,y:pr.y,r:2.2});
      if(pr.t==='gas_pump')lights.push({x:pr.x,y:pr.y,r:2.4});   /* АЗС: колонки підсвічені */
      if(pr.t==='gas_sign')lights.push({x:pr.x,y:pr.y,r:2.8});
    };
    if(W.propsB){
      const PB=W.propsB;
      const pbx0=IB.M.max(0,b0>>5),pbx1=IB.M.min(PB.TBW-1,b1>>5),pby0=IB.M.max(0,c0>>5),pby1=IB.M.min(PB.TBH-1,c1>>5);
      for(let pby=pby0;pby<=pby1;pby++)for(let pbx=pbx0;pbx<=pbx1;pbx++){
        const bkt=pby*PB.TBW+pbx;
        for(let pj=PB.start[bkt];pj<PB.start[bkt+1];pj++)pushProp(W.props[PB.idx[pj]]);
      }
    } else for(const pr of W.props)pushProp(pr);'''
patch(G, OLD_PROPS, NEW_PROPS)

# 2) якорі зон і районів — з даних (zlab + підписи районів з растра rai)
OLD_ANCH = """  const ANCH=[[666,330],[666,432],[694,470],[706,478],[709,484],[760,515],[774,532],[786,557],[860,390],[805,505],[860,560],[640,510],[700,400],[180,280],[860,240],
    [840,300],[700,60],[1100,350],[890,35],[990,640],[975,425],[1160,1510],
    [345,250],[660,140],[895,80],[115,185],[1240,300],[1130,1600],
    [565,470],[490,462],[380,465],[655,548],[650,580],[628,700],[432,685],[640,645],
    /* v4.0: нові міста/села області */
    [40,170],[165,235],[605,175],[250,65],[435,510],[475,600],[572,640],[465,645],[555,648],[530,688],[620,690],[550,765],[1100,45],[895,78],[1259,456],[996,700],[988,510],[1088,683],[1370,690]]"""
NEW_ANCH = """  const ANCH=IB._ANCH||(IB._ANCH=(IB.GEO&&IB.GEO.A&&IB.GEO.A.zlab)?
    IB.ZONES.map((z,i)=>IB.GEO.A.zlab[i]||[10,10]):
    [[666,330],[666,432],[694,470],[706,478],[709,484],[760,515],[774,532],[786,557],[860,390],[805,505],[860,560],[640,510],[700,400],[180,280],[860,240],
    [840,300],[700,60],[1100,350],[890,35],[990,640],[975,425],[1160,1510],
    [345,250],[660,140],[895,80],[115,185],[1240,300],[1130,1600],
    [565,470],[490,462],[380,465],[655,548],[650,580],[628,700],[432,685],[640,645],
    [40,170],[165,235],[605,175],[250,65],[435,510],[475,600],[572,640],[465,645],[555,648],[530,688],[620,690],[550,765],[1100,45],[895,78],[1259,456],[996,700],[988,510],[1088,683],[1370,690]])"""
patch(G, OLD_ANCH, NEW_ANCH)
OLD_RANCH = "  const RANCH=[[666,330],[666,430],[694,478],[490,462],[660,548],[760,525],[640,645],[860,240],[860,390],[880,560]];"
NEW_RANCH = """  const RANCH=IB._RALAB||(IB._RALAB=(function(){
    const WW=IB.WORLD;
    if(!(WW&&WW.rai&&WW.W>2000))return [[666,330],[666,430],[694,478],[490,462],[660,548],[760,525],[640,645],[860,240],[860,390],[880,560]];
    const out=[];
    for(let r=0;r<10;r++){
      let sx=0,sy=0,c=0;
      for(let y=0;y<WW.H;y+=20)for(let x=0;x<WW.W;x+=20){
        if(WW.rai[y*WW.W+x]===r){sx+=x;sy+=y;c++;}
      }
      out.push(c?[Math.round(sx/c),Math.round(sy/c)]:[10,10]);
    }
    return out;
  })());"""
patch(G, OLD_RANCH, NEW_RANCH)
log('patch_game done')
