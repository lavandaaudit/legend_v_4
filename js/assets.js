/* IBONARIUM KYIV — assets.js: Kenney CC0 asset loader (city kits + cars + train + furniture) */
IB.ASSETS = (function(){
  const POOLS = {
    khrus: 6, khrus2: 4, panel9: 4, panel9b: 3,
    hist2: 6, hist2b: 4, hist2c: 4, hist3: 4,
    admin3: 3, admin4: 3, shop1: 3, shop2: 4,
    factory: 4, factory2: 4, garage: 4,
    khrus_dmg: 4, panel9_dmg: 3, hist_ruin: 3,
    dacha1: 2, dacha2: 2, dacha3: 1,
    /* батч 15 (PNG-рендери; батч-14 категорії процедурні — без PNG) */
    retroA: 1, retroB: 1, retroC: 1, retroD: 1, retroE: 1,
    towerb1: 2, towerb2: 2, bhouse1: 1, bhouse2: 2,
    /* батч 17 (v3.5): районні категорії — нові PNG-асети */
    towerO: 1, panelW: 2, podilA: 2, podilB: 2, podilC: 1,
    univB: 1, classicB: 2, officeT: 1, govtB: 1, mallB: 1, hospB: 1,
    desnT: 2, rusanT: 2, raildepB: 1, warehB: 1, marketB: 1,
    /* v8: тонкі категорії (спрайти Kenney CC0, рендер kyiv_sprites.py) */
    hs_1x1a: 1,
    hs_1x1b: 1,
    hs_1x1c: 1,
    hs_2x1a: 1,
    hs_2x1b: 1,
    hs_2x1c: 1,
    hs_1x2a: 1,
    hs_1x2b: 1,
    hs_1x2c: 1,
    hs2_1x1a: 1,
    hs2_1x1b: 1,
    hs2_2x1a: 1,
    hs2_2x1b: 1,
    hs2_1x2a: 1,
    hs2_1x2b: 1,
    lo_2x1: 1,
    lo_3x1: 1,
    lo_4x1: 1,
    lo_1x2: 1,
    lo_1x3: 1,
    lo_1x4: 1,
    s5_2x1a: 1,
    s5_2x1b: 1,
    s5_3x1a: 1,
    s5_3x1b: 1,
    s5_4x1a: 1,
    s5_4x1b: 1,
    s5_1x2a: 1,
    s5_1x2b: 1,
    s5_1x3a: 1,
    s5_1x3b: 1,
    s5_1x4a: 1,
    s5_1x4b: 1,
    s5_2x2a: 1,
    s5_2x2b: 1,
    s5_3x2a: 1,
    s5_3x2b: 1,
    s5_2x3a: 1,
    s5_2x3b: 1,
    s9_2x1a: 1,
    s9_2x1b: 1,
    s9_3x1a: 1,
    s9_3x1b: 1,
    s9_4x1a: 1,
    s9_4x1b: 1,
    s9_1x2a: 1,
    s9_1x2b: 1,
    s9_1x3a: 1,
    s9_1x3b: 1,
    s9_1x4a: 1,
    s9_1x4b: 1,
    s9_2x2a: 1,
    s9_2x2b: 1,
    s9_3x2a: 1,
    s9_3x2b: 1,
    s9_2x3a: 1,
    s9_2x3b: 1,
    h2_3x1: 1,
    h2_4x1: 1,
    h2_5x1: 1,
    h2_6x1: 1,
    h2_1x3: 1,
    h2_1x4: 1,
    h2_1x5: 1,
    h2_1x6: 1,
    h2_3x2: 1,
    h2_4x2: 1,
    h2_2x3: 1,
    h2_3x3: 1,
    in_1x1: 1,
    in_1x2: 1,
    in_1x3: 1,
    in_2x1: 1,
    in_2x2: 1,
    in_2x3: 1,
    in_3x1: 1,
    in_3x2: 1,
    in_3x3: 1,
    in_4x1: 1,
    in_4x2: 1,
    in_4x3: 1,
    in_5x1: 1,
    in_5x2: 1,
    in_5x3: 1,
    in_6x1: 1,
    in_6x2: 1,
    in_6x3: 1,
    in_1x4: 1,
    in_2x4: 1,
    in_3x4: 1,
    in_1x5: 1,
    in_2x5: 1,
    in_3x5: 1,
    in_1x6: 1,
    in_2x6: 1,
    in_3x6: 1,
    sh_1x1a: 1,
    sh_1x1b: 1,
    tw1_1x1a: 1,
    tw1_1x1b: 1,
    tw2_2x2a: 1,
    tw2_2x2b: 1,
    tw2_2x2c: 1,
    tws_2x1: 1,
    tws_3x1: 1,
    tws_1x2: 1,
    tws_1x3: 1,
  };
  const PROPS = ['tree_o','tree_o2','pine','dumpster','traff','lamp','lamp_b','barr','cone',
                 'crate','crate2','crate3','chimney','tank','fence','bush','antenna',
                 /* батч 15: човни (watercraft-kit) */
                 'boat_row','boat_row2','boat_fish','boat_speed','boat_tug','ship_cargo','buoy','container_r',
                 /* фабрика (factory-kit) */
                 'fmachine','fmachine2','fboiler','fpiston','fcog','frobot','fscreen','fconveyor',
                 'fpipe_h','fpipe_valve','fpipe_bend','fpipe_glass','fbox','fdoor',
                 /* аркади (mini-arcade) */
                 'arcade1','arcade_pin','arcade_claw','arcade_dance','arcade_vend','arcade_gam','arcade_air','arcade_bb','arcade_wheel','arcade_cash',
                 /* building-kit + retro-urban-kit + гори */
                 'barric_win','barric_win2','barric_door','bpipe','bcolumn',
                 'pallet_r','planks_r','awning_r','barr_s','light_d','bench_r','mtn_rock','mtn_rock2','mtn_rock3',
                 /* батч 17 (v3.5): парки/природа/промисловість/тварини */
                 'gazebo','fountain_b','flowerbed','water_tower','chim_big','crane_p','silo',
                 'poplar','birch','deer','boar','fox','umbrella','carousel',
                 /* v8: станції метро — вхід-павільйон М */
                 'metro_m',
                 /* v9: мости через Дніпро (рендери kyiv_sprites2.py) */
                 'bridge_beam','bridge_arch','bridge_pylon'];
  const ROADS = [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,'wide'];
  /* БАТЧ 13: авто (car-kit), вагони (train-kit), меблі (furniture-kit) */
  const CARS = ['vaz','vaz_a','vaz_b','lanos','lanos_a','lanos_b','skoda','skoda_a','skoda_b',
                'taxi','suv','truck','police','ambulance','van','delivery','wreck1','wreck2'];
  const DIRS = ['se','sw','nw','ne'];
  const WAGONS = ['wagon_a','wagon_b','wagon_c','loco_a'];
  const FURN = ['bed','bed2','bunk','table','chair','chair2','sofa','sofa2','shelf','shelf2',
                'fridge','stove','sink','washer','tv','tv2','toilet','tub','desk','pc',
                'wardrobe','drawer','plant','plant2','rug','doormat','lamp','lamp2','box','boxo','bear','bench'];
  const IMG = {};
  function listAll(){
    const out = [];
    for(const cat in POOLS) for(let i = 0; i < POOLS[cat]; i++)
      out.push(['bld_' + cat + '_' + i, 'assets/bld_' + cat + '_' + i + '.png']);
    for(const p of PROPS) out.push(['prop_' + p, 'assets/' + p + '.png']);
    for(const r of ROADS) out.push(['road_' + r, 'assets/road_' + r + '.png']);
    for(const m of CARS) for(const d of DIRS){
      out.push(['car_' + m + '_' + d, 'assets/car_' + m + '_' + d + '.png']);
      out.push(['car_' + m + '_' + d + '_d', 'assets/car_' + m + '_' + d + '_d.png']);
    }
    for(const w of WAGONS) out.push([w, 'assets/' + w + '.png']);
    for(const f of FURN) out.push(['furn_' + f, 'assets/furn_' + f + '.png']);
    return out;
  }
  function load(){
    const list = listAll();
    let done = 0;
    return new Promise(res=>{
      if(!list.length){ res(IMG); return; }
      const fin = ()=>{ done++; if(done >= list.length) res(IMG); };
      for(const [key, url] of list){
        const im = new Image();
        im.onload = fin;
        im.onerror = fin;   /* missing file -> procedural fallback */
        im.src = url;
        IMG[key] = im;
      }
    });
  }
  return {load, IMG, POOLS};
})();
