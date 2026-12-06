/* IBONARIUM KYIV — world.js (ГЕО v4.0: СПРАВЖНІЙ КИЇВ — карта розбита за реальним планом міста)
   Мапа 1600x1660. Масштаб: 28 тайлів = 1 км. Початок координат — Вокзальна площа (640,510).
   • ВСІ відстані — реальні: Академмістечко↔Майдан ≈ 13 км (≈370 тайлів), Вокзал↔Шулявка ≈ 2.6 км (≈80 тайлів).
   • Річки за реальними обрисами: Дніпро з Десною, Ірпенем, Стугною (Васильків→Трипілля), Київське водосховище з греблею.
   • Острови: Труханів (з Наталкою), Венеціанський, Долобецький (Гідропарк); Рибальський півострів.
   • 10 РАЙОНІВ за справжніми межами: Оболонський, Подільський, Шевченківський, Святошинський,
     Солом'янський, Печерський, Голосіївський, Деснянський, Дніпровський, Дарницький.
   • ДОМІНАНТИ по своїх районах: Золотоверхий — Старе місто (НЕ КПІ!), КПІ — Шулявка, Лавра — Печерськ,
     Експоцентр — Виставковий центр, Жуляни — пд-захід Солом'янки, Трипільська ТЕС — Українка.
   • МЕТРО 2023: 4 лінії-кольори, 53 станції — Житомирська, Почайна, Пл. Українських Героїв, Палац «Україна».
   • ВУЛИЦІ ШИРОКІ: магістралі 6-7 тайлів, квартальна сітка 14x14 з вулицями 3 тайли,
     проходи між будинками 3-4 тайли (дороги видно з-під ізометричних будівель).
   • ОБЛАСТЬ: Вишгород, Ворзель, Буча, Ірпінь, Гостомель, Борщагівки, Жуляни, Вишневе, Крюківщина,
     Боярка, Васильків на Стугні, Українка з ТЕС, Трипілля з горою, Бровари, Бориспіль з аеропортом,
     Зазим'я на Десні, Пухівка, Нові Петрівці. */
IB.TER={grass:0,park:1,field:2,sidewalk:3,pave:4,cobble:5,concrete:6,plaza:7,rubble:8,dirt:9,sand:10,rail:11,water:12,road:13,
  rock:14,tunnel:15,track:16,plat:17,
  floorw:18,floort:19,floorc:20,floorr:21};
IB.ZONES=[
  {k:'OBO', n:'ОБОЛОНЬ', d:2},
  {k:'POD', n:'ПОДІЛ • КУРЕНІВКА', d:2},
  {k:'OLD', n:'СТАРЕ МІСТО', d:3},
  {k:'HR',  n:'ХРЕЩАТИК', d:4},
  {k:'MAI', n:'МАЙДАН НЕЗАЛЕЖНОСТІ', d:5},
  {k:'PECH',n:'ПЕЧЕРСЬК • ЛИПКИ', d:3},
  {k:'LVR', n:'КИЄВО-ПЕЧЕРСЬКА ЛАВРА', d:4},
  {k:'MOT', n:'БАТЬКІВЩИНА-МАТИ', d:4},
  {k:'LEFT',n:'ЛІВИЙ БЕРЕГ • РУСАНІВКА', d:2},
  {k:'ISL', n:'ТРУХАНІВ • ГІДРОПАРК', d:1},
  {k:'IND', n:'ПРОМЗОНА • ДАРНИЦЯ', d:4},
  {k:'VOK', n:'ВОКАЗАЛ • СОЛОМ\'ЯНКА', d:2},
  {k:'RIV', n:'ДНІПРО', d:0},
  {k:'IRP', n:'ІРПІНЬ • ЛІС', d:1},
  {k:'TR',  n:'ТРОЄЩИНА', d:2},
  {k:'VYG', n:'ВИГУРІВЩИНА-ТРОЄЩИНА', d:2},
  {k:'DESN',n:'ДЕСНА • ВОДОСХОВИЩЕ', d:0},
  {k:'BRV', n:'БРОВАРСЬКІ ЛІСИ', d:1},
  {k:'PUH', n:'СЕЛО ПУХІВКА', d:1},
  {k:'HRK', n:'ХАРКІВСЬКИЙ МАСИВ', d:2},
  {k:'RZN', n:'СЕЛО РОЖНИ', d:1},
  {k:'TRP', n:'ТРИПІЛЬСЬКА ГОРА', d:3},
  {k:'MOS', n:'СЕЛО МОЩУН • ЛІС', d:1},
  {k:'VYSH',n:'ВИШГОРОД • ГРЕБЛЯ', d:2},
  {k:'NPT', n:'НОВІ ПЕТРІВЦІ', d:1},
  {k:'BUCH',n:'БУЧА', d:1},
  {k:'BRV2',n:'МІСТО БРОВАРИ', d:2},
  {k:'TRPL',n:'СЕЛО ТРИПІЛЛЯ', d:2},
  {k:'SHU', n:'ШУЛЯВКА • КПІ • ЧОКОЛІВКА', d:2},
  {k:'SVT', n:'СВЯТОШИН • НИВКИ', d:2},
  {k:'AKD', n:'АКАДЕММІСТЕЧКО • БІЛИЧІ', d:2},
  {k:'LIB', n:'ЛИБІДСЬКА', d:2},
  {k:'DEM', n:'ДЕМІЇВСЬКА', d:2},
  {k:'IPO', n:'ІПОДРОМ • ТЕРЕМКИ', d:2},
  {k:'VSH', n:'ВИШНЕВЕ', d:1},
  {k:'GOL', n:'ГОЛОСІЇВ', d:1},
  {k:'SOL', n:'СОЛОМ\'ЯНКА • ОЛЕКСАНДРІВСЬКЕ', d:2},
  {k:'SYR', n:'СИРЕЦЬ • ВИНОГРАДАР', d:2},
  {k:'LIS', n:'ЛІСОВИЙ МАСИВ', d:2},
  {k:'POZ', n:'ПОЗНЯКИ • ОСОКОРКИ', d:2},
  {k:'BOR', n:'БОРТНИЧІ', d:1},
  {k:'FEO', n:'ФЕОФАНІЯ • ПАРК', d:1},
  {k:'HST', n:'ГОСТОМЕЛЬ • АЕРОПОРТ', d:2},
  {k:'BYR', n:'БОЯРКА', d:1},
  {k:'VSK', n:'ВАСИЛЬКІВ', d:2},
  {k:'UKR', n:'УКРАЇНКА • ТЕС', d:2},
  {k:'BSP', n:'МІСТО БОРИСПІЛЬ', d:2},
  {k:'PVD', n:'ПУЩА-ВОДИЦЯ', d:1},
  {k:'GPK', n:'ГОЛОСІЇВСЬКИЙ НАЦПАРК', d:1},
  {k:'FLD', n:'ПОЛЯ ОБЛАСТІ', d:1},
  /* ---- НОВІ МІСТА/СЕЛА (індекси 50+) ---- */
  {k:'VORZ',n:'СМТ ВОРЗЕЛЬ', d:1},                    /* 50 */
  {k:'KOB', n:'СЕЛО КОЦЮБИНСЬКЕ', d:1},               /* 51 */
  {k:'GRN', n:'СЕЛО ГОРЕНКА', d:1},                   /* 52 */
  {k:'RUB', n:'МИХАЙЛІВКА-РУБЕЖІВКА', d:1},           /* 53 */
  {k:'PBOR',n:'ПЕТРОПАВЛІВСЬКА БОРЩАГІВКА', d:2},     /* 54 */
  {k:'SBOR',n:'СОФІЇВСЬКА БОРЩАГІВКА', d:2},          /* 55 */
  {k:'JUL', n:'ЖУЛЯНИ • АЕРОДРОМ', d:2},              /* 56 */
  {k:'KRV', n:'КРЮКІВЩИНА', d:1},                     /* 57 */
  {k:'HAT', n:'СЕЛО ГАТНЕ', d:1},                     /* 58 */
  {k:'CHB', n:'СЕЛО ЧАБАНИ', d:1},                    /* 59 */
  {k:'HOT', n:'ХОТІВ • ГОРОДИЩЕ', d:2},               /* 60 */
  {k:'TAR', n:'СЕЛО ТАРАСІВКА', d:1},                 /* 61 */
  {k:'ZAZ', n:'СЕЛО ЗАЗИМ\'Я', d:1},                  /* 62 */
  {k:'SPT', n:'НОВІ ПЕТРІВЦІ (берег)', d:1},          /* 63 */
  {k:'TRB', n:'СЕЛО ТРЕБУХІВ', d:1},                  /* 64 */
  {k:'SHS', n:'СЕЛО ЩАСЛИВЕ', d:1},                   /* 65 */
  {k:'PRL', n:'СЕЛО ПРОЛІСКИ', d:1},                  /* 66 */
  {k:'HRA', n:'СЕЛО ГОРА', d:1},                      /* 67 */
  {k:'BSPA',n:'АЕРОПОРТ БОРИСПІЛЬ • ЗЛП', d:2},       /* 68 */
];
/* ---- 10 ОФІЦІЙНИХ РАЙОНІВ КИЄВА + ПРИВ'ЯЗКИ ЗОН ДО РАЙОНІВ ---- */
IB.RAIONS=[
  {k:'R1', n:'ОБОЛОНСЬКИЙ РАЙОН'},
  {k:'R2', n:'ПОДІЛЬСЬКИЙ РАЙОН'},
  {k:'R3', n:'ШЕВЧЕНКІВСЬКИЙ РАЙОН'},
  {k:'R4', n:'СВЯТОШИНСЬКИЙ РАЙОН'},
  {k:'R5', n:"СОЛОМ'ЯНСЬКИЙ РАЙОН"},
  {k:'R6', n:'ПЕЧЕРСЬКИЙ РАЙОН'},
  {k:'R7', n:'ГОЛОСІЇВСЬКИЙ РАЙОН'},
  {k:'R8', n:'ДЕСНЯНСЬКИЙ РАЙОН'},
  {k:'R9', n:'ДНІПРОВСЬКИЙ РАЙОН'},
  {k:'R10',n:'ДАРНИЦЬКИЙ РАЙОН'},
];
(function(){
  const ZK={};IB.ZONES.forEach((z,i)=>ZK[z.k]=i);
  const BIND={OBO:0,PVD:0,ISL:0,       /* Оболонський */
    POD:1,SYR:1,                       /* Подільський (Сирець — Подільський/Шевченківський межа) */
    OLD:2,HR:2,MAI:2,SHU:2,SYR2:2,     /* Шевченківський (+Шулявка/КПІ) */
    SVT:3,AKD:3,PBOR:3,SBOR:3,         /* Святошинський (+Борщагівки) */
    VOK:4,SOL:4,JUL:4,                 /* Солом'янський */
    PECH:5,LVR:5,MOT:5,LIB:5,          /* Печерський */
    DEM:6,IPO:6,GOL:6,FEO:6,GPK:6,HOT:6, /* Голосіївський */
    TR:7,LIS:7,VYG:7,                  /* Деснянський (Вигурівщина-Троєщина — Деснянський!) */
    LEFT:8,                            /* Дніпровський */
    IND:9,POZ:9,HRK:9,BOR:9};          /* Дарницький */
  IB.RZONE={};
  for(const k in BIND)IB.RZONE[ZK[k]]=BIND[k];
  IB.ZK=ZK;
})();
IB.SEctORS=null;

/* ===== v8: КАРТА КИЄВА З OPENSTREETMAP — шари з IB.GEO (25 м/тайл) ===== */
/* Декодування kyiv_geo.js (gzip + base64 → типізовані масиви). Викликається з main.js одразу. */
IB.decodeGeo = async function () {
  if (!IB.GEO || IB._GB) { IB._geoReady = true; return; }
  const G = IB.GEO, W = G.W, H = G.H;
  function b64u(s) {
    const bin = atob(s), u = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    return u;
  }
  async function gunzip(u) {
    const st = new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'));
    return new Uint8Array(await new Response(st).arrayBuffer());
  }
  const R = await gunzip(b64u(G.R)), B = await gunzip(b64u(G.B));
  const o = G.OFF, n = W * H;
  IB._GB = {
    ter: R.subarray(o[0], o[0] + n), occ: R.subarray(o[1], o[1] + n),
    zone: R.subarray(o[2], o[2] + n), er: R.subarray(o[3], o[3] + n),
    tc: R.subarray(o[4], o[4] + G.HB * G.WB), ts: R.subarray(o[5], o[5] + G.HB * G.WB),
    bx: new Uint16Array(B.buffer, G.BOFF[0], G.NB), by: new Uint16Array(B.buffer, G.BOFF[1], G.NB),
    bw: new Uint8Array(B.buffer, G.BOFF[2], G.NB), bd: new Uint8Array(B.buffer, G.BOFF[3], G.NB),
    bc: new Uint8Array(B.buffer, G.BOFF[4], G.NB), blv: new Uint8Array(B.buffer, G.BOFF[5], G.NB),
  };
  IB._geoReady = true;
};

IB.buildWorld = function () {
  const G8 = IB.GEO, GB = IB._GB, A = G8.A;
  const W = G8.W, H = G8.H;
  const ter = new Uint8Array(GB.ter);
  const vrn = new Uint8Array(W * H), rdm = new Uint8Array(W * H), elev = new Uint8Array(W * H),
        zone = new Uint8Array(GB.zone), rai = new Uint8Array(W * H), blk = new Uint8Array(W * H),
        brg = new Uint8Array(W * H);
  const idx = (x, y) => y * W + x, inb = (x, y) => x >= 0 && y >= 0 && x < W && y < H;
  const T = IB.TER;
  const rnd = IB.rnd, ri = IB.ri, hsh = IB.hsh, M = IB.M;
  /* ---- шари: варіант терену, рельєф, райони, колізії, мости (дорога/рейки над водою) ---- */
  for (let y = 0; y < H; y++) {
    let i = y * W;
    for (let x = 0; x < W; x++, i++) {
      vrn[i] = (hsh(x, y, 1) * 3) | 0;
      elev[i] = GB.er[i] & 7;
      const rv = GB.er[i] >> 3;
      rai[i] = rv === 15 ? 255 : rv;
      const o = GB.occ[i];
      blk[i] = o === 1 ? 1 : (o === 2 ? 2 : (o === 3 ? 3 : 0));
      if ((ter[i] === T.road || ter[i] === T.rail) && o === 2) { brg[i] = 1; blk[i] = 0; }
    }
  }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { if (x < 2 || y < 2 || x >= W - 2 || y >= H - 2) blk[idx(x, y)] = 4; }

  /* ---- висоти нових категорій (спрайти з Kenney; процедурний фолбек тих самих розмірів) ---- */
  const HPX = { hs: 36, hs2: 46, lo: 42, s5: 58, s9: 92, h2: 54, in: 44, sh: 24, tw1: 110, tw2: 130, tws: 116 };
  for (const c of G8.CATS) {
    const nm = c[0], fam = nm.split('_')[0];
    if (HPX[fam] !== undefined && IB.BLD_H[nm] === undefined) IB.BLD_H[nm] = HPX[fam];
  }
  const POOL = { khrus: 6, khrus2: 4, panel9: 4, panel9b: 3, hist2: 6, hist2b: 4, hist2c: 4, hist3: 4, admin3: 3, admin4: 3, shop1: 3, shop2: 4, factory: 4, factory2: 4, garage: 4, khrus_dmg: 4, panel9_dmg: 3, hist_ruin: 3, dacha1: 2, dacha2: 2, dacha3: 1,
    retroA: 1, retroB: 1, retroC: 1, retroD: 1, retroE: 1, towerb1: 2, towerb2: 2, bhouse1: 1, bhouse2: 2,
    wood1: 1, wood2: 1, cottage_b: 1, panel_b1: 1, panel_b2: 1, panel_v1: 1,
    towerO: 1, panelW: 2, podilA: 2, podilB: 2, podilC: 1, univB: 1, classicB: 2, officeT: 1, govtB: 1, mallB: 1, hospB: 1, desnT: 2, rusanT: 2, raildepB: 1, warehB: 1, marketB: 1 };

  /* ============ ЛОКАЦІЇ-ДОМІНАНТИ (якорі з OSM) ============ */
  const lms = [];
  for (const key in A.lm) {
    const p = A.lm[key], d = IB.LM[key];
    if (!d) continue;
    const x = p[0], y = p[1], wT = d.wT, dT = d.dT;
    let dry = 0;
    for (let yy = y; yy < y + dT; yy++) for (let xx = x; xx < x + wT; xx++) {
      if (!inb(xx, yy)) continue;
      if (GB.occ[idx(xx, yy)] !== 2) dry++;
    }
    if (!dry) continue;
    for (let yy = y; yy < y + dT; yy++) for (let xx = x; xx < x + wT; xx++) {
      if (!inb(xx, yy)) continue;
      const i = idx(xx, yy);
      if (GB.occ[i] === 2) continue;
      ter[i] = T.concrete; vrn[i] = 0; blk[i] = 3;
    }
    lms.push({ key, x, y, wT, dT, zone: zone[idx(Math.min(W - 1, x), Math.min(H - 1, y))] });
  }

  /* ---- пропси ---- */
  const props = [];
  let propId = 0;
  function prop(t, x, y, o = {}) {
    const p = { id: propId++, t, x: x + 0.5, y: y + 0.5, s: !!o.s, loot: o.loot || null, looted: false, meta: o.meta || null };
    props.push(p); return p;
  }
  function freeNear(x, y, r) {
    r = r || 6; x = x | 0; y = y | 0;
    if (inb(x, y) && blk[idx(x, y)] === 0 && ter[idx(x, y)] !== T.water) return [x, y];
    for (let rr = 1; rr <= r; rr++) {
      for (let yy = y - rr; yy <= y + rr; yy++) for (let xx = x - rr; xx <= x + rr; xx++) {
        if (!inb(xx, yy)) continue;
        const i = idx(xx, yy);
        if (blk[i] === 0 && ter[i] !== T.water && ter[i] !== T.road) return [xx, yy];
      }
    }
    for (let rr = 1; rr <= r; rr++) for (let yy = y - rr; yy <= y + rr; yy++) for (let xx = x - rr; xx <= x + rr; xx++) {
      if (inb(xx, yy) && blk[idx(xx, yy)] === 0 && ter[idx(xx, yy)] !== T.water) return [xx, yy];
    }
    return [x, y];
  }
  const zpos = z => (A.zlab && A.zlab[z]) ? A.zlab[z] : null;

  /* ============ БУДІВЛІ З КОНТУРІВ OSM (143 908) ============ */
  const CATN = G8.CATS;
  const blds = [];
  for (let i = 0; i < G8.NB; i++) {
    const x = GB.bx[i], y = GB.by[i], w = GB.bw[i], d = GB.bd[i];
    const cn = CATN[GB.bc[i]][0];
    const b = { cat: cn, x, y, wT: w, dT: d, zone: zone[idx(Math.min(W - 1, x), Math.min(H - 1, y))], mural: false, var: ri(0, (POOL[cn] || 1) - 1), lv: GB.blv[i] };
    if ((cn === 'panel9' || cn === 'panel9b' || cn === 'panel_c1' || cn === 'panel_c2') && hsh(x, y, 44) < 0.3) b.mural = true;
    if ((cn === 'khrus' || cn === 'khrus2') && hsh(x, y, 45) < 0.12) b.mural = true;
    if (cn === 'fnmarket') b.sign = 0;
    else if (cn === 'shop1' || cn === 'shop2') b.sign = 1 + ri(0, IB.SPRG_NS - 2);
    else if ((cn === 'hist2' || cn === 'hist3' || cn === 'admin3' || cn === 'khrus' || cn.startsWith('h2_')) && hsh(x, y, 447) < 0.4) b.sign = 1 + ri(0, IB.SPRG_NS - 2);
    if (cn !== 'garage' && cn !== 'fnmarket' && !b.mural && hsh(x, y, 448) < 0.38) b.graf = ri(0, IB.SPRG_NG - 1);
    blds.push(b);
  }

  /* ============ МЕТРО: реальні входи ============ */
  function nmuk(s) {
    if (!s) return '';
    s = ('' + s).toLowerCase();
    const rp = [['\u2019', "'"], ['\u02BC', "'"], ['`', "'"], ['—', '-'], ['–', '-'], ['і', 'i'], ['ї', 'i'], ['є', 'е'], ['ґ', 'г']];
    for (const [a, b] of rp) s = s.split(a).join(b);
    return s.replace(/'/g, '').replace(/\s+/g, ' ').trim();
  }
  for (const st of IB.MSTATIONS) {
    const e = A.metro[nmuk(st.n)];
    if (e && e.length) { st.x = e[0][0]; st.y = e[0][1]; st.entr = e; st.miss = true; }
  }
  for (let k = 0; k < IB.MSTATIONS.length; k++) {
    const st = IB.MSTATIONS[k];
    if (!st.miss || st.entr) continue;
    let p = null, q = null;
    for (let j = k - 1; j >= 0; j--) { if (IB.MSTATIONS[j].ln !== st.ln) break; if (IB.MSTATIONS[j].entr && !p) p = IB.MSTATIONS[j]; }
    for (let j = k + 1; j < IB.MSTATIONS.length; j++) { if (IB.MSTATIONS[j].ln !== st.ln) break; if (IB.MSTATIONS[j].entr && !q) q = IB.MSTATIONS[j]; }
    if (p && q) { st.x = (p.x + q.x) >> 1; st.y = (p.y + q.y) >> 1; }
    else if (p) { st.x = p.x; st.y = p.y; } else if (q) { st.x = q.x; st.y = q.y; }
  }
  for (const st of IB.MSTATIONS) {
    if (!inb(st.x, st.y)) continue;
    const fp = freeNear(st.x, st.y, 5);
    st.x = fp[0]; st.y = fp[1];
    prop('metro_m', st.x, st.y, { s: 1, meta: st.n });
    blk[idx(st.x, st.y)] = 0;
    st.enter = { x: st.x, y: st.y };
    if (st.entr) for (const e of st.entr) { if (inb(e[0], e[1])) blk[idx(e[0], e[1])] = 0; }
  }

  /* ---- підземні переходи біля ключових локацій ---- */
  const passages = [];
  const PDEF = [['maidan_col', 7, 3, 'ПІДЗЕМНИЙ ПЕРЕХІД — МАЙДАН'], ['golden_gate', -3, 4, 'ПІДЗЕМНИЙ ПЕРЕХІД — ЗОЛОТІ ВОРОТА'],
                ['vokzal', -5, 3, 'ПІДЗЕМНИЙ ПЕРЕХІД — ВОКАЗАЛ'], ['gostyny', 3, 3, 'ПІДЗЕМНИЙ ПЕРЕХІД — КОНТРАКТОВА']];
  for (const [k, dx, dy, nn] of PDEF) {
    const p = A.lm[k];
    if (!p) continue;
    const a = freeNear(p[0] + dx, p[1] + dy, 4), b = freeNear(p[0] - dx, p[1] - dy + 1, 4);
    passages.push({ a, b, n: nn });
    prop('stairs', a[0], a[1], { s: 0, meta: 'pass' });
    prop('stairs', b[0], b[1], { s: 0, meta: 'pass' });
  }

  /* ============ СХОВКИ / NPC / ВЕЖІ — по підписах зон ============ */
  const safes = [];
  const ZSAFE = [[0, 'КВАРТИРА ВІКТОРА', 'ОБОЛОНЬ'], [1, 'ПОДІЛЬСЬКИЙ ПІДВАЛ', 'ПОДІЛ'], [2, 'СТАРИЙ СКЛАД БІЛЯ ЗОЛОТИХ ВОРІТ', 'СТАРЕ МІСТО'],
    [9, 'ТАБІР НА ГІДРОПАРКУ', 'ГІДРОПАРК'], [8, 'КВАРТИРА НА ЛІВОБЕРЕЖЖІ', 'ЛІВИЙ БЕРЕГ'], [10, 'СКЛАД У ПРОМЗОНІ', 'ПРОМЗОНА'],
    [11, 'ГАРАЖ БІЛЯ ВОКАЗАЛУ', 'ВОКАЗАЛ'], [14, 'БУНКЕР ТРОЄЩИНИ', 'ТРОЄЩИНА'], [13, 'ДАЧА В ІРПНІ', 'ІРПІНЬ'],
    [13, 'СЕЛИЩСЬКА ХАТА', 'ІРПІНЬ'], [18, 'ХАТА В ПУХІВЦІ', 'ПУХІВКА'], [20, 'КОТРИЦЯ НА РОЖНАХ', 'РОЖНИ'],
    [21, 'СТОЯНКА В ГОРАХ', 'ТРИПІЛЬСЬКА ГОРА'], [31, 'ПІДВАЛ НА ЛИБІДСЬКІЙ', 'ЛИБІДСЬКА'], [32, 'КВАРТИРА НА ДЕМІЇВСЬКІЙ', 'ДЕМІЇВСЬКА'],
    [34, 'КОТЕДЖ У ВИШНЕВОМУ', 'ВИШНЕВЕ'], [23, 'НАСОСНА ГЕС', 'ВИШГОРОД'], [40, 'ХАТА У БОРТНИЧАХ', 'БОРТНИЧІ'],
    [26, 'КВАРТИРА В БРОВАРАХ', 'БРОВАРИ'], [50, 'ДАЧА У ВОРЗЕЛІ', 'ВОРЗЕЛЬ'], [51, 'КОТТЕДЖ КОЦЮБИНСЬКОГО', 'КОЦЮБИНСЬКЕ'],
    [54, 'ПОДВАЛ БОРЩАГІВКИ', 'ПЕТРОПАВЛІВСЬКА БОРЩАГІВКА'], [56, 'АНГАР ЖУЛЯН', 'ЖУЛЯНИ'], [60, 'ГОРОДИЩЕ ХОТОВА', 'ХОТІВ'],
    [57, 'КРЮКІВЩИНСЬКА ХАТА', 'КРЮКІВЩИНА'], [62, 'ХАТА У ЗАЗИМ\'Ї', 'ЗАЗИМ\'Я'], [64, 'ХАТА У ТРЕБУХОВІ', 'ТРЕБУХІВ'],
    [66, 'ХАТА У ПРОЛІСКАХ', 'ПРОЛІСКИ']];
  let ssi = 0;
  for (const [z, n, zn] of ZSAFE) {
    const p = zpos(z);
    if (!p) continue;
    const fp = freeNear(p[0] + ((hsh(ssi, z, 90) * 10) | 0) - 5, p[1] + ((hsh(z, ssi, 91) * 10) | 0) - 5, 8);
    safes.push({ x: fp[0], y: fp[1], n, z: zn });
    prop('cache', fp[0], fp[1], { s: 0, meta: 'safe' });
    ssi++;
  }
  function anchorPos(kind, key) {
    if (kind === 'z') return zpos(key);
    if (kind === 'lm') return A.lm[key] || null;
    if (kind === 'metro') { const e = A.metro[nmuk(key)]; return e && e.length ? e[0] : null; }
    if (kind === 'bridge') {
      for (const b of A.bridges || []) if (b[1].indexOf(key) >= 0) return [b[2], b[0]];
      return null;
    }
    return null;
  }
  const npcs = [];
  const NDEF = [['lm', 'maidan_col', 3, -3, 'ВАЛЕНТИНА — ТОРГОВКА', 'trader'], ['z', 9, 0, 0, 'СЕРГІЙ — ТАБІР', 'camp'],
    ['z', 9, 2, 2, 'ОЛЯ — МЕДСЕСТРА', 'medic'], ['bridge', 'патона', 0, -2, 'ПАТОН — ВАРТОВИЙ МОСТУ', 'guard'],
    ['z', 8, 0, 0, 'ГАНЯ — ЛІВОБЕРЕЖЖЯ', 'trader2'], ['z', 18, 0, 0, 'МІКОЛА — РИБАЛКА З ПУХІВКИ', 'trader2'],
    ['z', 21, 2, 1, 'ОЛЕКСІЙ — СТОЯНКА В ГОРАХ', 'camp'], ['z', 34, 0, 0, 'ВАСИЛЬ — ГОСПОДАР З ВИШНЕВОГО', 'trader2'],
    ['metro', 'іподром', 1, 1, 'ГРИЦЬКО — СТАРТА НА ІПОДРОМІ', 'camp'], ['z', 62, 0, 0, 'ДАНИЛО — ЛІСНИК ЗАЗИМ\'Я', 'trader2'],
    ['z', 57, 0, 0, 'ОЛЬГА — З КРЮКІВЩИНИ', 'trader2']];
  for (const [kind, key, dx, dy, n, role] of NDEF) {
    const p = anchorPos(kind, key);
    if (!p) continue;
    const fp = freeNear(p[0] + dx, p[1] + dy, 6);
    npcs.push({ x: fp[0] + 0.5, y: fp[1] + 0.5, n, role });
  }
  const towers = [];
  const TDEF = [[2, 'ВИШКА СТАРОГО МІСТА'], [9, 'ВИШКА ГІДРОПАРКУ'], [5, 'ВИШКА ПЕЧЕРСЬКА'], [14, 'ВИШКА ТРОЄЩИНИ'],
    [17, 'ВИШКА БРОВАРСЬКИХ ЛІСІВ'], [21, 'ВИШКА ТРИПІЛЬСЬКОЇ ГОРИ'], [29, 'ВИШКА СВЯТОШИНА'], [33, 'ВИШКА ІПОДРОМУ'],
    [34, 'ВИШКА ВИШНЕВОГО'], [23, 'ВИШКА ГЕС • ВИШГОРОД'], [13, 'ВИШКА ІРПІНЯ'], [10, 'ВИШКА ДАРНИЦЯ']];
  for (const [z, n] of TDEF) {
    const p = zpos(z);
    if (!p) continue;
    const fp = freeNear(p[0] + ((hsh(z, 7, 93) * 12) | 0) - 6, p[1] + ((hsh(z, 8, 94) * 12) | 0) - 6, 8);
    towers.push({ x: fp[0], y: fp[1], n });
    prop('radio_tower', fp[0], fp[1], { s: 1 });
  }

  /* ============ АЗС (реальні з OSM) ============ */
  const GASST = [];
  for (const g of A.gas || []) {
    const gx = g[0] - 3, gy = g[1] - 3;
    for (let yy = gy; yy < gy + 6; yy++) for (let xx = gx; xx < gx + 7; xx++) {
      if (!inb(xx, yy)) continue;
      const i = idx(xx, yy);
      if (ter[i] === T.water) continue;
      ter[i] = T.concrete; vrn[i] = 0; blk[i] = 1;
    }
    for (let yy = gy + 1; yy <= gy + 4; yy++) for (let xx = gx + 1; xx <= gx + 5; xx++) { if (inb(xx, yy)) blk[idx(xx, yy)] = 0; }
    for (let xx = gx + 2; xx <= gx + 4; xx++) { if (inb(xx, gy + 5)) blk[idx(xx, gy + 5)] = 0; }
    prop('gas_canopy', gx + 3, gy + 1, { s: 0 });
    prop('gas_pump', gx + 1, gy + 2, { s: 1, meta: 'pump' });
    prop('gas_pump', gx + 4, gy + 2, { s: 1, meta: 'pump' });
    prop('gas_sign', gx + 6, gy + 5, { s: 1 });
    prop('kiosk', gx + 1, gy + 5, { s: 1, loot: 'trunk' });
    prop('barrels', gx + 5, gy + 5, { s: 1, loot: 'barrels' });
    prop('lamp_b', gx + 3, gy + 4, { s: 1 });
    GASST.push({ x: gx + 3.5, y: gy + 3, n: 'АЗС • ' + (IB.ZONES[zone[idx(gx + 3, gy + 3)]] ? IB.ZONES[zone[idx(gx + 3, gy + 3)]].n : '') });
  }

  /* ============ ДЕКОР КЛЮЧОВИХ ЛОКАЦІЙ ============ */
  (function () {
    const mp = A.lm['maidan_col'];
    if (mp) {
      const D = [['shelf', -2, 1, { s: 1, loot: 'market' }], ['shelf', 0, 1, { s: 1, loot: 'market' }], ['bench', 2, -2, { s: 1 }],
        ['fountain', -1, 3, { s: 1 }], ['statue', 0, -1, { s: 1 }], ['traff', -3, 3, { s: 1 }], ['traff', 2, 3, { s: 1 }],
        ['busstop', -4, 4, { s: 1 }], ['barr', 1, 2, { s: 1 }], ['barr', 3, 2, { s: 1 }], ['barr', 4, 3, { s: 1 }],
        ['sandbag', 1, 5, { s: 1 }], ['sandbag', 3, 5, { s: 1 }], ['wreck1', -1, 5, { s: 1 }], ['wreck2', 2, 5, { s: 1 }],
        ['lamp_b', -3, 0, { s: 1 }], ['kiosk', -5, 2, { s: 1, loot: 'crate' }], ['bench', -4, 0, { s: 1 }]];
      for (const [t, dx, dy, o] of D) { const fp = freeNear(mp[0] + dx, mp[1] + dy, 3); prop(t, fp[0], fp[1], o); }
    }
    const gg = A.lm['golden_gate'];
    if (gg) prop('hole', gg[0], gg[1] + 2, { s: 0, loot: 'gate' });
    const lv = A.lm['caves_chapel'];
    if (lv) prop('hole', lv[0], lv[1] + 2, { s: 0, loot: 'caves' });
    const mu = A.lm['museum'];
    if (mu) prop('hole', mu[0], mu[1] + 2, { s: 0, loot: 'museum' });
    const pd = A.lm['samson'];
    if (pd) prop('hole', pd[0], pd[1] + 2, { s: 0, loot: 'podil' });
    const zp = zpos(9);
    if (zp) {
      const C2 = [['campfire', 0, 0, { s: 0 }], ['tent_a', -2, -2, { s: 1 }], ['tent_b', 2, -1, { s: 1 }], ['tent_c', 0, 3, { s: 1 }],
        ['bench', -3, 1, { s: 1 }], ['bench', 3, 1, { s: 1 }]];
      for (const [t, dx, dy, o] of C2) { const fp = freeNear(zp[0] + dx, zp[1] + dy, 4); prop(t, fp[0], fp[1], o); }
    }
    const hp = zpos(60);
    if (hp) {
      const fp = freeNear(hp[0], hp[1], 5);
      prop('mtn_rock', fp[0] - 2, fp[1], { s: 1 }); prop('mtn_rock2', fp[0] + 2, fp[1] + 1, { s: 1 }); prop('mtn_rock3', fp[0], fp[1] - 2, { s: 1 });
      prop('barr', fp[0] - 1, fp[1] + 2, { s: 1 }); prop('barr', fp[0] + 1, fp[1] + 2, { s: 1 });
      prop('cache', fp[0], fp[1], { s: 0, loot: 'cache' });
    }
    const tp = zpos(21);
    if (tp) {
      const fp = freeNear(tp[0], tp[1], 5);
      prop('tent_a', fp[0] - 2, fp[1] - 1, { s: 1 }); prop('tent_b', fp[0] + 2, fp[1], { s: 1 }); prop('tent_c', fp[0], fp[1] + 2, { s: 1 });
      prop('campfire', fp[0], fp[1], { s: 0 }); prop('mtn_rock', fp[0] + 3, fp[1] - 2, { s: 1 }); prop('mtn_rock2', fp[0] - 3, fp[1] + 1, { s: 1 });
      prop('cache', fp[0] - 1, fp[1] + 1, { s: 1, loot: 'cache' });
    }
    /* судна на Дніпрі — будь-яка вода в південній частині русла */
    let ship = 0;
    for (let y = 1500; y < H - 10 && ship < 3; y += 7) for (let x = 1500; x < 2200 && ship < 3; x += 11) {
      if (inb(x, y) && GB.occ[idx(x, y)] === 2 && hsh(x, y, 611) < 0.3) {
        prop(ship === 0 ? 'ship_cargo' : ship === 1 ? 'boat_tug' : 'boat_row', x, y, { s: 0 }); ship++;
      }
    }
    /* v9: мости через Дніпро — сегменти за типом і віссю з якорів OSM */
    for (const b2 of A.bridges || []) {
      const by2 = b2[0], bx2 = b2[2], ax2 = b2[3] || 1, ay2 = b2[4] || 0, tp2 = b2[5] || 'beam';
      const seg = tp2 === 'pylon' ? 'bridge_pylon' : tp2 === 'arch' ? 'bridge_arch' : 'bridge_beam';
      for (let k = -2; k <= 2; k++) {
        const px2 = bx2 + ax2 * k * 5, py2 = by2 + ay2 * k * 5;
        if (inb(px2, py2) && GB.occ[idx(px2, py2)] === 2) prop(seg, px2, py2, { s: 0, meta: 'bridge' });
      }
      if (inb(bx2, by2)) prop(seg, bx2, by2, { s: 0, meta: 'bridge' });
    }
    /* тварини лісів */
    for (const [z, cnt] of [[48, 4], [17, 3], [47, 2]]) {
      const p = zpos(z);
      if (!p) continue;
      const kinds = z === 47 ? ['deer', 'fox'] : ['deer', 'boar', 'fox'];
      for (let k = 0; k < cnt; k++) {
        const fp = freeNear(p[0] + ((hsh(k, z, 612) * 30) | 0) - 15, p[1] + ((hsh(z, k, 613) * 30) | 0) - 15, 9);
        prop(kinds[k % kinds.length], fp[0], fp[1], { s: 0 });
      }
    }
  })();

  /* ============ БАЗА ВВ13 • КПІ ============ */
  const bp = A.base, sp0 = A.spawn;
  const BASE = { x: bp[0] + 0.5, y: bp[1] + 0.5, r: 6.5 };
  (function () {
    const B2 = [['sandbag', -3, -4], ['sandbag', 3, -3], ['barr', -3, -2], ['barr', 3, -1], ['tank', -4, 1],
      ['cache', 2, 1], ['dumpster', -4, -2], ['lamp_b', -2, 0], ['lamp_b', 3, 1], ['flag', 1, -1], ['doorp', 0, 0]];
    for (const [t, dx, dy] of B2) {
      const fp = freeNear(bp[0] + dx, bp[1] + dy, 4);
      prop(t, fp[0], fp[1], t === 'cache' ? { s: 0, loot: 'crate' } : (t === 'dumpster' ? { s: 1, loot: 'dumpster' } : (t === 'doorp' ? { s: 0, meta: 'vv13' } : { s: 1 })));
    }
  })();

  /* ============ ЛИСТИ «НЕДОСТАВЛЕНІ» — до реальних районів ============ */
  if (IB.MAILZ) for (const l of IB.MAILZ) {
    const p = zpos(l.z);
    if (!p) continue;
    const fp = freeNear(p[0] + ((hsh(l.z, 3, 95) * 12) | 0) - 6, p[1] + ((hsh(l.z, 4, 96) * 12) | 0) - 6, 8);
    l.x = fp[0]; l.y = fp[1];
    const fs = freeNear(fp[0] + 4, fp[1] + 4, 6);
    l.sx = fs[0]; l.sy = fs[1];
  }

  /* ---- двері будинків: три кандидати на південній стіні ---- */
  for (let bi = 0; bi < blds.length; bi++) {
    const b = blds[bi];
    if (b.cat === 'garage' || b.cat === 'hist_ruin') continue;
    const cands = [[b.x + ((b.wT / 2) | 0), b.y + b.dT], [b.x + 1, b.y + b.dT], [b.x + b.wT - 1, b.y + b.dT]];
    let dp = null, dx = 0, dy = 0;
    for (const [cx2, cy2] of cands) {
      if (!inb(cx2, cy2)) continue;
      const i = idx(cx2, cy2);
      if (blk[i] || ter[i] === T.water || ter[i] === T.plaza || ter[i] === T.rail) continue;
      dp = prop('doorp', cx2, cy2, { s: 0, meta: 'enter' }); dx = cx2; dy = cy2; break;
    }
    if (!dp) continue;
    dp.bld = bi;
    b.door = { x: dx, y: dy };
    b.floors = Math.min(5, Math.max(IB.BLD_FLOORS(b), b.lv || 0));
    const res2 = b.zone === 0 || b.zone === 1 || b.zone === 8 || b.zone === 14 || b.zone === 15 || ['dacha1', 'dacha2', 'dacha3', 'khrus', 'khrus2', 'panel9', 'panel9b', 'panel_c1', 'panel_c2', 'panel_c3', 'tower_g', 'towerb1', 'towerb2', 'bhouse1', 'bhouse2', 'vill1', 'vill2', 'retroA', 'retroB', 'retroD', 'retroE', 'cottage_b', 'panel_b1', 'panel_b2', 'panel_v1', 'wood1', 'wood2', 'towerO', 'panelW', 'podilA', 'podilB', 'podilC', 'desnT', 'rusanT'].indexOf(b.cat) >= 0 || b.cat.startsWith('hs') || b.cat.startsWith('s5') || b.cat.startsWith('s9') || b.cat.startsWith('tw');
    if (!res2) continue;
    for (let xx = dx - 1; xx <= dx + 1; xx++) for (let yy = dy; yy <= dy + 1; yy++) {
      if (!inb(xx, yy)) continue;
      const ii2 = idx(xx, yy);
      if (blk[ii2] === 0 && (ter[ii2] === T.grass || ter[ii2] === T.dirt || ter[ii2] === T.sidewalk)) ter[ii2] = T.pave;
    }
    if (inb(dx, dy + 1) && blk[idx(dx, dy + 1)] === 0 && res2 && ter[idx(dx, dy + 1)] !== T.road) prop('doormat', dx, dy + 1, { s: 0 });
  }
  /* ---- сміття/ящики біля дверей (лут-точки) ---- */
  for (let bi = 0; bi < blds.length; bi++) {
    const b = blds[bi];
    if (!b.door || b.cat === 'garage' || b.cat === 'hist_ruin') continue;
    const r = hsh(b.x, b.y, 60);
    if (r >= 0.16) continue;
    const spots = [[-2, 1], [2, 1], [0, 2], [-3, 0], [3, 0]];
    for (const [ox, oy] of spots) {
      const xx = b.door.x + ox, yy = b.door.y + oy;
      if (!inb(xx, yy)) continue;
      const i = idx(xx, yy);
      if (blk[i] || ter[i] === T.road || ter[i] === T.water) continue;
      const r2 = hsh(xx, yy, 61);
      if (r2 < 0.4) prop('dumpster', xx, yy, { s: 1, loot: 'dumpster' });
      else if (r2 < 0.7) prop('crate', xx, yy, { s: 1, loot: 'crate' });
      else prop('barrels', xx, yy, { s: 1, loot: 'barrels' });
      break;
    }
  }
  /* ---- ліхтарі на тротуарах міста ---- */
  for (let y = 6; y < H - 6; y += 5) for (let x = 6; x < W - 6; x += 5) {
    const i = idx(x, y);
    if (ter[i] !== T.sidewalk || blk[i] || rai[i] === 255) continue;
    if (hsh(x, y, 909) < 0.5) prop(hsh(x, y, 910) < 0.5 ? 'lamp' : 'lamp_b', x, y, { s: 1 });
  }

  /* ============ АВТО ============ */
  const CARS = IB.SPR.CARS;
  const cars = [];
  function addCar(mdl, x, y, dir, drivable, fuel, hp) {
    const vr = hsh(x * 7 + y, 3, 715) < 0.42 ? (hsh(x, y, 716) < 0.5 ? 'a' : 'b') : null;
    cars.push({ mdl, var: vr, x: x + 0.5, y: y + 0.5, dir, drivable, fuel, hp, broken: !drivable, looted: false });
  }
  function curbOff(x, y, dir, hw, side) {
    const dv = [[1, 0], [-1, 0], [0, 1], [0, -1]][dir];
    const p = side === -1 ? [dv[1], -dv[0]] : [-dv[1], dv[0]];
    let r = 0; while (r < 5 && inb(x + p[0] * (r + 1), y + p[1] * (r + 1)) && ter[idx(x + p[0] * (r + 1), y + p[1] * (r + 1))] === T.road && !brg[idx(x + p[0] * (r + 1), y + p[1] * (r + 1))]) r++;
    let l = 0; while (l < 5 && inb(x - p[0] * (l + 1), y - p[1] * (l + 1)) && ter[idx(x - p[0] * (l + 1), y - p[1] * (l + 1))] === T.road && !brg[idx(x - p[0] * (l + 1), y - p[1] * (l + 1))]) l++;
    const hi = r + 0.5 - hw - 0.07, lo = hw + 0.07 - (l + 0.5);
    return [p, M.max(lo, hi)];
  }
  const MDLS = ['vaz', 'lanos', 'skoda', 'taxi', 'suv', 'vaz', 'lanos', 'truck', 'vaz', 'police', 'skoda', 'van', 'lanos', 'delivery', 'taxi', 'ambulance'];
  let carN = 0;
  outer:
  for (let y = 8; y < H - 8; y += 5) for (let x = 8; x < W - 8; x += 5) {
    if (carN >= 170) break outer;
    if (ter[idx(x, y)] !== T.road || brg[idx(x, y)] || hsh(x, y, 707) > 0.34) continue;
    let rm = 0;
    const isr = (xx, yy) => inb(xx, yy) && (ter[idx(xx, yy)] === T.road);
    if (isr(x, y - 1)) rm |= 1; if (isr(x + 1, y)) rm |= 2; if (isr(x, y + 1)) rm |= 4; if (isr(x - 1, y)) rm |= 8;
    if (rm === 15 || rm === 16 || rm === 0) continue;
    const vert = (rm & 1 || rm & 4) && !(rm & 2 || rm & 8);
    const horiz = (rm & 2 || rm & 8) && !(rm & 1 || rm & 4);
    const dir = vert ? (hsh(x, y, 709) < 0.5 ? 1 : 3) : (horiz ? (hsh(x, y, 710) < 0.5 ? 0 : 2) : (hsh(x, y, 711) < 0.5 ? 0 : 2));
    const mdl = MDLS[ri(0, MDLS.length - 1)];
    const [cp, off] = curbOff(x, y, dir, CARS[mdl].wt * 0.5);
    addCar(mdl, x + 0.5 + cp[0] * off, y + 0.5 + cp[1] * off, dir, hsh(x, y, 712) < 0.6, 15 + M.round(55 * hsh(x, y, 713)), 70 + M.round(30 * hsh(x, y, 714)));
    carN++;
  }
  { const fp = freeNear(safes.length ? safes[0].x + 2 : sp0[0], safes.length ? safes[0].y : sp0[1], 6); addCar('vaz', fp[0], fp[1], 0, true, 45, 95); }
  function carFits(x, y, dir, lt, wt) {
    const dv = [[1, 0], [-1, 0], [0, 1], [0, -1]][dir];
    const px = -dv[1], py = dv[0], hl = lt * 0.5, hw = wt * 0.5 + 0.1;
    for (const [sa, sb] of [[hl, 0], [-hl, 0], [0, hw], [0, -hw], [hl, hw], [hl, -hw], [-hl, hw], [-hl, -hw], [0, 0]]) {
      const tx = (x + dv[0] * sa + px * sb) | 0, ty = (y + dv[1] * sa + py * sb) | 0;
      if (!inb(tx, ty) || blk[idx(tx, ty)] || ter[idx(tx, ty)] === T.water || ter[idx(tx, ty)] === T.rail) return false;
    }
    return true;
  }
  for (const c of cars) {
    const spec = CARS[c.mdl], cx0 = c.x | 0, cy0 = c.y | 0;
    if (!carFits(c.x, c.y, c.dir, spec.lt, spec.wt)) {
      let done = false;
      for (let rr = 1; rr <= 3 && !done; rr++) {
        for (let yy = cy0 - rr; yy <= cy0 + rr && !done; yy++) for (let xx = cx0 - rr; xx <= cx0 + rr && !done; xx++) {
          if (!inb(xx, yy)) continue;
          const fx = xx + 0.5, fy = yy + 0.5;
          if (carFits(fx, fy, c.dir, spec.lt, spec.wt)) { c.x = fx; c.y = fy; done = true; }
        }
      }
      if (!done) { c.x = cx0 + 0.5; c.y = cy0 + 0.5; }
    }
    const sx0 = c.x | 0, sy0 = c.y | 0;
    if (inb(sx0, sy0) && ter[idx(sx0, sy0)] === T.road && !brg[idx(sx0, sy0)]) {
      for (const side of [1, -1]) {
        const [cp2, off2] = curbOff(sx0, sy0, c.dir, spec.wt * 0.5, side);
        const fx2 = sx0 + 0.5 + cp2[0] * off2, fy2 = sy0 + 0.5 + cp2[1] * off2;
        if (carFits(fx2, fy2, c.dir, spec.lt, spec.wt)) { c.x = fx2; c.y = fy2; break; }
      }
    }
  }
  for (const p of props) { if (p.s && inb(p.x | 0, p.y | 0)) { if (blk[idx(p.x | 0, p.y | 0)] === 0) blk[idx(p.x | 0, p.y | 0)] = 1; } }

  /* ============ ДЕРЕВА: сітка 4×4 → типізований масив + кошики ============ */
  const MAXT = 640000;
  const TX = new Uint16Array(MAXT), TY = new Uint16Array(MAXT), TT = new Uint8Array(MAXT);
  let nT = 0;
  const HB = G8.HB, WB = G8.WB;
  const TRS = { 1: ['tree_o', 'tree_b', 'poplar', 'birch', 'tree_o2', 'tree_big'], 2: ['pine', 'pine', 'tree_s', 'bush'],
    3: ['poplar', 'poplar', 'birch', 'tree_b', 'bush'], 4: ['tree_a', 'tree_p', 'tree_o2'], 5: ['tree_o2', 'poplar', 'tree_a', 'bush'] };
  IB.TREEP = TRS;
  const TRP = TRS;
  function treeBlock(hb, wb, sp, cap) {
    const cnt = M.min(GB.tc[hb * WB + wb], cap);
    if (!cnt) return;
    const set = TRP[sp] || TRP[1];
    let placed = 0;
    for (let k = 0; k < 16 && placed < cnt; k++) {
      const sy = (hsh(wb, hb, 700 + k * 3) * 4) | 0, sx = (hsh(hb, wb, 701 + k * 3) * 4) | 0;
      const x = wb * 4 + sx, y = hb * 4 + sy;
      if (!inb(x, y)) continue;
      const i = idx(x, y);
      if (blk[i]) continue;
      const t = ter[i];
      const ok = sp === 5 ? (t === T.sidewalk || t === T.pave || t === T.grass) : (t === T.grass || t === T.park || t === T.field || t === T.dirt);
      if (!ok) continue;
      if (nT >= MAXT) return;
      TX[nT] = x; TY[nT] = y; TT[nT] = sp; nT++; placed++;
    }
  }
  for (let hb = 0; hb < HB; hb++) for (let wb = 0; wb < WB; wb++) { if (GB.ts[hb * WB + wb] === 5) treeBlock(hb, wb, 5, 3); }
  for (let hb = 0; hb < HB; hb++) for (let wb = 0; wb < WB; wb++) {
    const sp = GB.ts[hb * WB + wb];
    if (sp === 5) continue;
    treeBlock(hb, wb, sp, sp === 2 ? 7 : 6);
  }
  const TBW = (W + 31) >> 5, TBH = (H + 31) >> 5;
  const tbStart = new Uint32Array(TBW * TBH + 1);
  {
    const cnt = new Uint32Array(TBW * TBH);
    for (let i = 0; i < nT; i++) cnt[(TY[i] >> 5) * TBW + (TX[i] >> 5)]++;
    let acc2 = 0;
    for (let b = 0; b < cnt.length; b++) { tbStart[b] = acc2; acc2 += cnt[b]; }
    tbStart[cnt.length] = nT;
    var tbIdx = new Uint32Array(nT);
    const cur = tbStart.slice(0, cnt.length);
    for (let i = 0; i < nT; i++) { const b = (TY[i] >> 5) * TBW + (TX[i] >> 5); tbIdx[cur[b]++] = i; }
  }

  /* ---- ГАРАНТОВАНІ ЧИСТІ ЗОНИ ---- */
  function clearArea(cx, cy, r) {
    for (let yy = M.max(1, M.floor(cy - r)); yy <= M.min(H - 2, M.ceil(cy + r)); yy++)
      for (let xx = M.max(1, M.floor(cx - r)); xx <= M.min(W - 2, M.ceil(cx + r)); xx++) {
        const i = idx(xx, yy);
        if (ter[i] === T.water) continue;
        if (blk[i] === 4) continue;
        if (blk[i]) blk[i] = 0;
      }
  }
  for (const s of safes) clearArea(s.x + 0.5, s.y + 0.5, 2.2);
  for (const st of IB.MSTATIONS) clearArea(st.x + 0.5, st.y + 0.5, 2.4);
  for (const gs of GASST) clearArea(gs.x, gs.y + 3.8, 2.4);
  for (const p of passages) { clearArea(p.a[0] + 0.5, p.a[1] + 0.5, 1.6); clearArea(p.b[0] + 0.5, p.b[1] + 0.5, 1.6); }
  for (const n of npcs) clearArea(n.x, n.y, 1.6);
  for (const c of cars) clearArea(c.x, c.y, 0.55);
  for (const l of lms) {
    clearArea(l.x + l.wT / 2, l.y - 1, 1.8);
    clearArea(l.x - 1, l.y + l.dT / 2, 1.8);
    clearArea(l.x + l.wT + 0.5, l.y + l.dT / 2, 1.8);
  }
  const spn = freeNear(sp0[0], sp0[1], 8);
  IB.SPAWN = { x: spn[0] + 0.5, y: spn[1] + 0.5 };
  for (let yy = bp[1] - 1; yy <= bp[1] + 1; yy++) for (let xx = bp[0] - 2; xx <= bp[0] + 2; xx++) {
    if (inb(xx, yy)) { blk[idx(xx, yy)] = 1; ter[idx(xx, yy)] = T.concrete; }
  }
  for (let xx = bp[0] - 3; xx <= bp[0] + 3; xx++) { if (inb(xx, bp[1] + 1)) blk[idx(xx, bp[1] + 1)] = 0; }
  clearArea(bp[0] + 0.5, bp[1] + 2.5, 2.2);

  /* ---- добивка дверей ---- */
  (function () {
    for (let bi = 0; bi < blds.length; bi++) {
      const b = blds[bi];
      if (b.door || b.cat === 'garage' || b.cat === 'hist_ruin') continue;
      const cands = [[b.x + ((b.wT / 2) | 0), b.y + b.dT], [b.x + 1, b.y + b.dT], [b.x + b.wT - 1, b.y + b.dT]];
      for (const [cx2, cy2] of cands) {
        if (!inb(cx2, cy2)) continue;
        const i = idx(cx2, cy2);
        if (blk[i] || ter[i] === T.water || ter[i] === T.plaza || ter[i] === T.rail) continue;
        const dp = prop('doorp', cx2, cy2, { s: 0, meta: 'enter' });
        dp.bld = bi; b.door = { x: cx2, y: cy2 }; b.floors = Math.min(5, Math.max(IB.BLD_FLOORS(b), b.lv || 0));
        break;
      }
    }
  })();

  /* ---- фінальна перевірка прохідності від спавну ---- */
  (function () {
    const sp = { x: IB.SPAWN.x | 0, y: IB.SPAWN.y | 0 };
    const seen = new Uint8Array(W * H);
    const qq = [sp.y * W + sp.x];
    seen[sp.y * W + sp.x] = 1;
    while (qq.length) {
      const i2 = qq.pop();
      const cx2 = i2 % W, cy2 = (i2 / W) | 0;
      for (const [ddx, ddy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx2 = cx2 + ddx, ny2 = cy2 + ddy;
        if (!inb(nx2, ny2)) continue;
        const j2 = ny2 * W + nx2;
        if (seen[j2] || blk[j2] !== 0) continue;
        seen[j2] = 1; qq.push(j2);
      }
    }
    for (let bi2 = blds.length - 1; bi2 >= 0; bi2--) {
      const b = blds[bi2];
      if (!b.door) continue;
      let ok = false;
      for (let yy = b.door.y; yy <= b.door.y + 1 && !ok; yy++) for (let xx = b.door.x - 1; xx <= b.door.x + 1 && !ok; xx++) {
        if (inb(xx, yy) && seen[idx(xx, yy)]) ok = true;
      }
      if (!ok) {
        for (let pi2 = props.length - 1; pi2 >= 0; pi2--) {
          const p2 = props[pi2];
          if (p2.bld === bi2 || (p2.meta === 'enter' && (p2.x | 0) === b.door.x && (p2.y | 0) === b.door.y)) props.splice(pi2, 1);
        }
        delete b.door; delete b.floors;
      }
    }
  })();

  /* ---- просторові кошики пропсів (гра малює лише видиме) ---- */
  const PBW = (W + 31) >> 5, PBH = (H + 31) >> 5;
  const pbStart = new Uint32Array(PBW * PBH + 1);
  {
    const cnt = new Uint32Array(PBW * PBH);
    for (let i = 0; i < props.length; i++) { const p = props[i]; cnt[((p.y | 0) >> 5) * PBW + ((p.x | 0) >> 5)]++; }
    let acc3 = 0;
    for (let b = 0; b < cnt.length; b++) { pbStart[b] = acc3; acc3 += cnt[b]; }
    pbStart[cnt.length] = props.length;
    var pbIdx = new Uint32Array(props.length);
    const cur = pbStart.slice(0, cnt.length);
    for (let i = 0; i < props.length; i++) { const p = props[i]; const b = ((p.y | 0) >> 5) * PBW + ((p.x | 0) >> 5); pbIdx[cur[b]++] = i; }
  }

  /* ============ МІНІКАРТА (ImageData — швидко на 9.7 М тайлів) ============ */
  const mm = IB.mk(W, H);
  const g = mm.g;
  const MC = {};
  MC[T.grass] = [28, 58, 30]; MC[T.park] = [34, 80, 40]; MC[T.field] = [62, 68, 34]; MC[T.sidewalk] = [58, 63, 74];
  MC[T.pave] = [64, 68, 78]; MC[T.cobble] = [58, 56, 48]; MC[T.concrete] = [46, 49, 56]; MC[T.plaza] = [78, 42, 32];
  MC[T.rubble] = [46, 49, 56]; MC[T.dirt] = [58, 50, 40]; MC[T.sand] = [86, 86, 56]; MC[T.rail] = [64, 64, 74];
  MC[T.water] = [28, 56, 96]; MC[T.road] = [76, 76, 85]; MC[T.rock] = [67, 71, 79];
  const img = g.createImageData(W, H);
  const buf = new Uint32Array(img.data.buffer);
  for (let i = 0; i < W * H; i++) {
    const c = MC[ter[i]] || [28, 58, 30];
    const ev = elev[i];
    const f = ev >= 3 ? 0.25 : (ev === 2 ? 0.15 : 0);
    const r = (c[0] + (255 - c[0]) * f) | 0, gg2 = (c[1] + (255 - c[1]) * f) | 0, bb = (c[2] + (255 - c[2]) * f) | 0;
    buf[i] = (255 << 24) | (bb << 16) | (gg2 << 8) | r;
  }
  for (const b of blds) {
    const v = (255 << 24) | (108 << 16) | (96 << 8) | 90;
    for (let yy = b.y, ye = M.min(H, b.y + b.dT); yy < ye; yy++) for (let xx = b.x, xe = M.min(W, b.x + b.wT); xx < xe; xx++) buf[yy * W + xx] = v;
  }
  for (const l of lms) {
    const v = (255 << 24) | (80 << 16) | (208 << 8) | 240;
    for (let yy = l.y, ye = M.min(H, l.y + l.dT); yy < ye; yy++) for (let xx = l.x, xe = M.min(W, l.x + l.wT); xx < xe; xx++) buf[yy * W + xx] = v;
  }
  g.putImageData(img, 0, 0);

  /* ---- road mask ---- */
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = idx(x, y);
    if (ter[i] !== T.road) continue;
    let m = 0;
    const isr = (xx, yy) => inb(xx, yy) && (ter[idx(xx, yy)] === T.road);
    if (isr(x, y - 1)) m |= 1; if (isr(x + 1, y)) m |= 2; if (isr(x, y + 1)) m |= 4; if (isr(x - 1, y)) m |= 8;
    rdm[i] = m;
  }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = idx(x, y);
    if (rdm[i] !== 15) continue;
    const n15 = (dx, dy) => inb(x + dx, y + dy) && rdm[idx(x + dx, y + dy)] === 15;
    if (n15(0, -1) || n15(0, 1) || n15(-1, 0) || n15(1, 0)) rdm[i] = 16;
  }

  const villages = [];
  const ZVILL = [[18, 'СЕЛО ПУХІВКА'], [20, 'СЕЛО РОЖНИ'], [27, 'СЕЛО ТРИПІЛЛЯ'], [25, 'БУЧА'], [26, 'БРОВАРИ'],
    [50, 'ВОРЗЕЛЬ'], [51, 'КОЦЮБИНСЬКЕ'], [52, 'ГОРЕНКА'], [53, 'МИХАЙЛІВКА-РУБЕЖІВКА'], [54, 'ПЕТРОПАВЛІВСЬКА БОРЩАГІВКА'],
    [55, 'СОФІЇВСЬКА БОРЩАГІВКА'], [56, 'ЖУЛЯНИ'], [57, 'КРЮКІВЩИНА'], [58, 'ГАТНЕ'], [59, 'ЧАБАНИ'], [60, 'ХОТІВ'],
    [61, 'ТАРАСІВКА'], [62, 'ЗАЗИМ\'Я'], [63, 'НОВІ ПЕТРІВЦІ'], [64, 'ТРЕБУХІВ'], [65, 'ЩАСЛИВЕ'], [66, 'ПРОЛІСКИ'],
    [67, 'ГОРА'], [46, 'БОРИСПІЛЬ'], [68, 'АЕРОПОРТ БОРИСПІЛЬ'], [45, 'УКРАЇНКА'], [44, 'ВАСИЛЬКІВ'], [43, 'БОЯРКА'],
    [13, 'ІРПІНЬ'], [24, 'НОВІ ПЕТРІВЦІ'], [42, 'ГОСТОМЕЛЬ'], [23, 'ВИШГОРОД'], [34, 'ВИШНЕВЕ'], [22, 'МОЩУН'], [47, 'ПУЩА-ВОДИЦЯ']];
  for (const [z, n] of ZVILL) {
    const p = zpos(z);
    if (p) villages.push({ x: p[0], y: p[1], n });
  }

  const world = { W, H, ter, vrn, rdm, elev, zone, rai, blk, brg, blds, lms, props, cars, stations: IB.MSTATIONS, passages, safes, npcs, towers, mm, base: BASE, gas: GASST,
    bridges: A.bridges || [], ridx: idx, inb, clearArea,
    lake: A.lake ? { x: A.lake[0], y: A.lake[1], n: 'ОЗЕРО' } : null,
    mtn: A.mtn ? { x: A.mtn[0], y: A.mtn[1], n: 'СТОЯНКА В ГОРАХ' } : null,
    trees: { x: TX, y: TY, t: TT, n: nT, bw: 32, TBW, TBH, start: tbStart, idx: tbIdx },
    propsB: { bw: 32, TBW: PBW, TBH: PBH, start: pbStart, idx: pbIdx },
    villages,
    freeSpot: (x, y, maxR = 6) => {
      x |= 0; y |= 0;
      if (!inb(x, y)) return { x: M.max(3, M.min(W - 4, x)), y: M.max(3, M.min(H - 4, y)) };
      if (!blk[idx(x, y)] && ter[idx(x, y)] !== T.water) return { x: x + 0.5, y: y + 0.5 };
      for (let r = 1; r <= maxR; r++) {
        let best = null, bd = 1e9;
        for (let yy = y - r; yy <= y + r; yy++) for (let xx = x - r; xx <= x + r; xx++) {
          if (!inb(xx, yy) || blk[idx(xx, yy)] || ter[idx(xx, yy)] === T.water) continue;
          const d = (xx - x) * (xx - x) + (yy - y) * (yy - y);
          if (d < bd) { bd = d; best = { x: xx + 0.5, y: yy + 0.5 }; }
        }
        if (best) return best;
      }
      return null;
    },
    zoneAt: (x, y) => inb(x | 0, y | 0) ? zone[idx(x | 0, y | 0)] : 0,
    zoneName: z => IB.ZONES[z] ? IB.ZONES[z].n : '—',
    raionAt: (x, y) => inb(x | 0, y | 0) ? rai[idx(x | 0, y | 0)] : 255,
    raionName: r => IB.RAIONS[r] ? IB.RAIONS[r].n : null,
    raionOfZone: z => IB.RZONE[z] !== undefined ? IB.RZONE[z] : -1,
    danger: z => IB.ZONES[z] ? IB.ZONES[z].d : 0,
    elevAt: (x, y) => inb(x | 0, y | 0) ? elev[idx(x | 0, y | 0)] : 0,
    solid: (x, y) => { x |= 0; y |= 0; if (!inb(x, y)) return true; return blk[idx(x, y)] !== 0; },
  };
  IB.WORLD = world;
  return world;
};

/* ================= МЕТРО: СПРАВЖНІ ЛІНІЇ КИЄВА 2023 =================
   ЧЕРВОНА — Святошинсько-Броварська (Академмістечко → Лісова, +Житомирська)
   СИНЯ — Оболонсько-Теремківська (Героїв Дніпра → Теремки, +Пл.Укр.Героїв, Палац «Україна»)
   ЗЕЛЕНА — Сирецько-Печерська (Сирець → Червоний хутір)
   Пересадки: МАЙДАН (червона+синя), ПАЛАЦ СПОРТУ (синя+зелена).
   Відстані між станціями — реальні (28 тайлів = 1 км). */
IB.MSTATIONS=[
  /* — ЧЕРВОНА лінія — */
  {x:373,y:467,n:'АКАДЕММІСТЕЧКО',ln:1},
  {x:393,y:465,n:'ЖИТОМИРСЬКА',ln:1},
  {x:473,y:462,n:'СВЯТОШИН',ln:1},
  {x:508,y:462,n:'НИВКИ',ln:1},
  {x:542,y:467,n:'БЕРЕСТЕЙСЬКА',ln:1},
  {x:574,y:469,n:'ШУЛЯВСЬКА',ln:1},
  {x:595,y:475,n:'ПОЛІТЕХНІЧНИЙ ІНСТИТУТ',ln:1},
  {x:640,y:510,n:'ВОКАЗАЛЬНА',ln:1},
  {x:674,y:508,n:'УНІВЕРСИТЕТ',ln:1},
  {x:688,y:499,n:'ТЕАТРАЛЬНА',ln:1},
  {x:700,y:490,n:'ХРЕЩАТИК',ln:1},
  {x:709,y:484,n:'МАЙДАН НЕЗАЛЕЖНОСТІ',ln:1},
  {x:736,y:491,n:'АРСЕНАЛЬНА',ln:1},
  {x:754,y:497,n:'ДНІПРО',ln:1},
  {x:800,y:502,n:'ГІДРОПАРК',ln:1},
  {x:841,y:417,n:'ЛІВОБЕРЕЖНА',ln:1},
  {x:868,y:430,n:'ДАРНИЦЯ',ln:1},
  {x:903,y:457,n:'ЧЕРНІГІВСЬКА',ln:1},
  {x:955,y:458,n:'ЛІСОВА',ln:1},
  /* — СИНЯ лінія — */
  {x:673,y:281,n:'ГЕРОЇВ ДНІПРА',ln:2},
  {x:660,y:314,n:'МІНСЬКА',ln:2},
  {x:657,y:345,n:'ОБОЛОНЬ',ln:2},
  {x:656,y:375,n:'ПОЧАЙНА',ln:2},
  {x:664,y:414,n:'ТАРАСА ШЕВЧЕНКА',ln:2},
  {x:689,y:439,n:'КОНТРАКТОВА ПЛОЩА',ln:2},
  {x:698,y:457,n:'ПОШТОВА ПЛОЩА',ln:2},
  {x:709,y:484,n:'МАЙДАН НЕЗАЛЕЖНОСТІ',ln:2},
  {x:688,y:512,n:'ПАЛАЦ СПОРТУ',ln:2},
  {x:676,y:530,n:'ПЛОЩА УКРАЇНСЬКИХ ГЕРОЇВ',ln:2},
  {x:655,y:547,n:'ПАЛАЦ «УКРАЇНА»',ln:2},
  {x:642,y:566,n:'ДЕМІЇВСЬКА',ln:2},
  {x:638,y:601,n:'ГОЛОСІЇВСЬКА',ln:2},
  {x:636,y:635,n:'ВАСИЛЬКІВСЬКА',ln:2},
  {x:633,y:665,n:'ВИСТАВКОВИЙ ЦЕНТР',ln:2},
  {x:630,y:693,n:'ІПОДРОМ',ln:2},
  {x:625,y:723,n:'ТЕРЕМКИ',ln:2},
  /* — ЗЕЛЕНА лінія — */
  {x:544,y:358,n:'СИРЕЦЬ',ln:3},
  {x:594,y:405,n:'ДОРОГОЖИЧІ',ln:3},
  {x:632,y:439,n:'ЛУКЬЯНІВСЬКА',ln:3},
  {x:683,y:476,n:'ЗОЛОТІ ВОРОТА',ln:3},
  {x:688,y:512,n:'ПАЛАЦ СПОРТУ',ln:3},
  {x:730,y:514,n:'КЛОВСЬКА',ln:3},
  {x:742,y:544,n:'ПЕЧЕРСЬКА',ln:3},
  {x:765,y:610,n:'ВИДУБИЧІ',ln:3},
  {x:805,y:630,n:'ТЕЛИЧКА',ln:3},
  {x:847,y:646,n:'СЛАВУТИЧ',ln:3},
  {x:873,y:666,n:'ОСОКОРКИ',ln:3},
  {x:901,y:672,n:'ПОЗНЯКИ',ln:3},
  {x:930,y:658,n:'ХАРКІВСЬКА',ln:3},
  {x:943,y:624,n:'ВИРЛИЦЯ',ln:3},
  {x:954,y:603,n:'БОРИСПІЛЬСЬКА',ln:3},
  {x:984,y:602,n:'ЧЕРВОНИЙ ХУТІР',ln:3},
];
/* маршрути: індекси станцій у порядку руху (7=МАЙДАН на двох лініях, 27=ПАЛАЦ СПОРТУ на двох) */
IB.MLINES=[
  [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18],                  /* ЧЕРВОНА */
  [19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35],              /* СИНЯ (МАЙДАН = 26) */
  [36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51],                 /* ЗЕЛЕНА (ПАЛАЦ СПОРТУ = 40) */
];
IB.ZONES_M=[{k:'MET',n:'МЕТРО • ТУНЕЛІ',d:2}];
for(const st of IB.MSTATIONS)IB.ZONES_M.push({k:'M'+st.n,n:'МЕТРО • '+st.n,d:1});

/* ---- поверхи будівель (2-6 за категорією) + спеціальні кімнати метро ---- */
IB.BLD_FLOORS=function(b){
  const F={panel9:4,panel9b:4,panel9_dmg:3,admin4:4,admin3:3,factory:2,factory2:2,
    khrus:2,khrus2:2,khrus_dmg:2,hist2:2,hist2b:2,hist2c:2,hist3:3,shop1:2,shop2:2,
    dacha1:2,dacha2:2,dacha3:2,
    panel_c1:4,panel_c2:4,panel_c3:5,tower_g:5,fnmarket:2,vill1:2,vill2:2,
    retroA:2,retroB:2,retroC:3,retroD:2,retroE:1,towerb1:5,towerb2:6,bhouse1:2,bhouse2:2,
    wood1:1,wood2:1,cottage_b:2,panel_b1:4,panel_b2:4,panel_v1:4,
    towerO:5,panelW:4,podilA:2,podilB:3,podilC:2,univB:3,classicB:3,officeT:6,govtB:3,mallB:2,hospB:4,
    desnT:5,rusanT:4,raildepB:2,warehB:1,marketB:1};
  return F[b.cat]||2;
};
IB.MROOMS=[];
IB.buildMetro=function(){
  const W=1600,H=1660;   /* та ж сітка, що і місто — координати збігаються */
  const T=IB.TER;
  const ter=new Uint8Array(W*H),vrn=new Uint8Array(W*H),rdm=new Uint8Array(W*H),
        elev=new Uint8Array(W*H), zone=new Uint8Array(W*H), blk=new Uint8Array(W*H),
        brg=new Uint8Array(W*H);
  const idx=(x,y)=>y*W+x, inb=(x,y)=>x>=0&&y>=0&&x<W&&y<H;
  const hsh=IB.hsh, ri=IB.ri;
  ter.fill(T.rock);
  vrn.fill(0);
  blk.fill(1);
  const props=[];let propId=0;
  function prop(t,x,y,o={}){
    const p={id:propId++,t,x:x+0.5,y:y+0.5,s:!!o.s,loot:o.loot||null,looted:false,meta:o.meta||null};
    props.push(p);return p;
  }
  function carve(x,y,tt){
    if(!inb(x,y))return;
    const i=idx(x,y);
    ter[i]=tt;blk[i]=0;vrn[i]=0;elev[i]=0;
  }
  function segH(x0,x1,y){
    const st=x0<=x1?1:-1;const pts=[];
    for(let x=x0;x!==x1+st;x+=st){
      carve(x,y-1,T.tunnel);carve(x,y,T.track);carve(x,y+1,T.tunnel);
      pts.push([x,y]);
    }
    return pts;
  }
  function segV(y0,y1,x){
    const st=y0<=y1?1:-1;const pts=[];
    for(let y=y0;y!==y1+st;y+=st){
      carve(x-1,y,T.tunnel);carve(x,y,T.track);carve(x+1,y,T.tunnel);
      pts.push([x,y]);
    }
    return pts;
  }
  const lampPts=[];
  function tunnel(a,b,seed){
    const mx=IB.M.round((a[0]+b[0])/2+hsh(seed,1,10)*10-5);
    const my=IB.M.round((a[1]+b[1])/2+hsh(seed,2,11)*10-5);
    const p1=segH(a[0],mx,a[1]);lampPts.push(...p1.filter((_,i)=>i%5===2));
    const p2=segV(a[1],my,mx);lampPts.push(...p2.filter((_,i)=>i%5===2));
    const p3=segH(mx,b[0],my);lampPts.push(...p3.filter((_,i)=>i%5===2));
    const p4=segV(my,b[1],b[0]);lampPts.push(...p4.filter((_,i)=>i%5===2));
  }
  const stations=[];
  for(let si=0;si<IB.MSTATIONS.length;si++){
    const s=IB.MSTATIONS[si],x=s.x,y=s.y;
    for(let yy=y-2;yy<=y+2;yy++)for(let xx=x-4;xx<=x+4;xx++)carve(xx,yy,T.plat);
    for(let xx=x-7;xx<=x+7;xx++)carve(xx,y+3,T.track);
    carve(x,y-2,T.plat);
    prop('stairs',x,y-2,{s:0,meta:'up'});
    blk[idx(x,y-2)]=0;
    prop('metro_m2',x-2,y,{s:0});
    prop('bench',x+3,y-1,{s:1});
    if(hsh(x,y,101)<0.8)prop('shelf',x+3,y+1,{s:1,loot:'metro'});
    if(hsh(x,y,102)<0.6)prop('shelf',x-3,y+1,{s:1,loot:'metro'});
    if(hsh(x,y,103)<0.5)prop('barrels',x-4,y+2,{s:1,loot:'barrels'});
    lampPts.push([x,y]);
    if(hsh(x,y,134)<0.72)prop('arcade_vend',x-3,y-1,{s:1});
    if(hsh(x,y,135)<0.55)prop('arcade1',x+2,y-2,{s:1});
    if(hsh(x,y,136)<0.4)prop('arcade_pin',x-1,y+1,{s:1});
    if(hsh(x,y,138)<0.35)prop('arcade_claw',x-4,y-1,{s:1});
    if(hsh(x,y,139)<0.4)prop('arcade_cash',x+3,y-2,{s:1});
    const wn = 1 + ((hsh(x,y,131)*3)|0);
    for(let wi=0;wi<wn;wi++){
      const wx2 = x + 1 + wi*5;
      if(wx2+2<W-4 && inb(wx2,y+3)){
        const kind = wi===0 ? 'wagon_a' : ((hsh(x,wi,132)<0.5?'wagon_b':'wagon_c'));
        prop(kind,wx2,y+3,{s:1});
      }
    }
    stations.push({x,y,n:s.n});
  }
  /* ---- ТУНЕЛІ МІЖ СТАНЦІЯМИ (3 справжні лінії) ---- */
  for(let li=0;li<IB.MLINES.length;li++){
    const line=IB.MLINES[li];
    for(let k=0;k<line.length-1;k++){
      const a=IB.MSTATIONS[line[k]],b=IB.MSTATIONS[line[k+1]];
      tunnel([a.x,a.y+3],[b.x,b.y+3],li*17+k*7+3);
    }
  }
  /* ---- лабіринтні відгалужки ---- */
  for(let bi=0;bi<30;bi++){
    const base=lampPts[(hsh(bi,4,77)*lampPts.length)|0];
    if(!base)continue;
    let cx=base[0],cy=base[1];
    const len=4+((hsh(bi,5,78)*5)|0);
    for(let st=0;st<len;st++){
      const dir=(hsh(bi,st,79)*4)|0;
      if(dir===0){const p=segH(cx,cx+3,cy);cx+=3;lampPts.push(p[2]);}
      else if(dir===1){const p=segH(cx,cx-3,cy);cx-=3;lampPts.push(p[2]);}
      else if(dir===2){const p=segV(cy,cy+3,cx);cy+=3;lampPts.push(p[2]);}
      else {const p=segV(cy,cy-3,cx);cy-=3;lampPts.push(p[2]);}
    }
    if(bi%3===2){
      const rt=hsh(bi,9,133);
      const srv=rt<0.28, wrk=rt>=0.28&&rt<0.5, boil=rt>=0.5&&rt<0.66, pump=rt>=0.66&&rt<0.82;
      for(let yy=cy-2;yy<=cy+2;yy++)for(let xx=cx-3;xx<=cx+3;xx++)carve(xx,yy,T.plat);
      if(srv){
        prop('rack',cx-2,cy-1,{s:1});prop('rack',cx-1,cy-1,{s:1});prop('rack',cx,cy-1,{s:1});
        prop('shelf',cx+2,cy,{s:1,loot:'metro'});
        prop('corpse',cx-2,cy+1,{s:0});
      } else if(wrk){
        prop('bench_w',cx,cy-1,{s:1,meta:'craft'});
        prop('barrels',cx-2,cy+1,{s:1,loot:'barrels'});
        prop('shelf',cx+2,cy,{s:1,loot:'metro'});
      } else if(boil){
        prop('fboiler',cx-2,cy-1,{s:1});prop('fboiler',cx,cy-1,{s:1});
        prop('fpipe_valve',cx+2,cy-1,{s:1});prop('fpipe_bend',cx-2,cy+1,{s:1});
        prop('barrels',cx+2,cy+1,{s:1,loot:'barrels'});
        prop('shelf',cx,cy+1,{s:1,loot:'metro'});
      } else if(pump){
        prop('fpiston',cx-2,cy-1,{s:1});prop('fpiston',cx-1,cy-1,{s:1});
        prop('fpipe_glass',cx+1,cy,{s:1});prop('fpipe_valve',cx-2,cy+1,{s:1});
        prop('fbox',cx+2,cy+1,{s:1});
      } else {
        prop('fmachine',cx-2,cy-1,{s:1});prop('fmachine2',cx,cy-1,{s:1});
        prop('fconveyor',cx+1,cy+1,{s:1});prop('frobot',cx-2,cy+1,{s:1});
        prop('fbox',cx+2,cy,{s:1});prop('fscreen',cx,cy+1,{s:1});
      }
      prop('lamp_m',cx,cy,{s:0});
      lampPts.push([cx,cy]);
      const rn=srv?'СЕРВЕРНА':wrk?'МАЙСТЕРНЯ':boil?'КОТЕЛЬНЯ':pump?'НАСОСНА':'ЦЕХ';
      const ri2=srv?'C':wrk?'V':boil?'K':pump?'N':'Z';
      IB.MROOMS.push({x:cx,y:cy,srv,n:rn,ty:srv?'srv':wrk?'wrk':boil?'boil':pump?'pump':'hall',letter:ri2});
    } else {
      for(let yy=cy-1;yy<=cy+1;yy++)for(let xx=cx-1;xx<=cx+1;xx++)carve(xx,yy,T.tunnel);
      prop('shelf',cx,cy,{s:1,loot:'metro'});
      if(hsh(cx,cy,80)<0.5)prop('barrels',cx+1,cy+1,{s:1,loot:'barrels'});
      if(hsh(cx,cy,81)<0.35)prop('corpse',cx-1,cy,{s:0});
      if(hsh(cx,cy,82)<0.3)prop('fbox',cx+1,cy-1,{s:1});
      if(hsh(cx,cy,83)<0.25)prop('barric_win',cx-1,cy-1,{s:1});
    }
  }
  for(const[px,py]of lampPts){
    const r=hsh(px,py,741);
    if(!inb(px,py)||blk[idx(px,py)])continue;
    if(r<0.05)prop('barric_win',px,py,{s:1});
    else if(r<0.09)prop('barric_door',px,py,{s:1});
    else if(r<0.13)prop('fpipe_h',px,py,{s:0});
    else if(r<0.16)prop('fpipe_bend',px,py,{s:0});
    else if(r<0.19)prop('wreck2',px,py,{s:1});
    else if(r<0.22)prop('sandbag',px,py,{s:1});
    else if(r<0.25)prop('fdoor',px,py,{s:1});
    else if(r<0.28)prop('bpipe',px,py,{s:0});
    else if(r<0.30)prop('fbox',px,py,{s:1});
  }
  for(let i=0;i<lampPts.length;i+=6){
    const[px,py]=lampPts[i];
    if(!inb(px,py)||blk[idx(px,py)])continue;
    if(hsh(px,py,743)<0.5)prop(hsh(px,py,744)<0.5?'fpipe_h':'fpipe_glass',px,py-1,{s:0});
  }
  for(const[px,py]of lampPts){
    if(!inb(px,py)||blk[idx(px,py)])continue;
    if(hsh(px,py,90)<0.62)prop('lamp_m',px,py,{s:0});
  }
  for(let i=0;i<30;i++){
    const p=lampPts[(hsh(i,9,88)*lampPts.length)|0];
    if(!p)continue;
    if(inb(p[0],p[1])&&!blk[idx(p[0],p[1])])prop(hsh(i,7,89)<0.3?'fbox':'crate',p[0],p[1],{s:1,loot:'crate'});
  }
  for(const p of props){if(p.s&&inb(p.x|0,p.y|0)){if(blk[idx(p.x|0,p.y|0)]===0)blk[idx(p.x|0,p.y|0)]=1;}}
  function zoneAt(x,y){
    for(let si=0;si<stations.length;si++){
      const s=stations[si];
      if(IB.dist(x,y,s.x,s.y)<6)return si+1;
    }
    return 0;
  }
  for(let yy=0;yy<H;yy++)for(let xx=0;xx<W;xx++)zone[idx(xx,yy)]=zoneAt(xx,yy);
  for(let yy=0;yy<H;yy++)for(let xx=0;xx<W;xx++){if(xx<2||yy<2||xx>=W-2||yy>=H-2)blk[idx(xx,yy)]=4;}
  function clearArea(cx,cy,r){
    for(let yy=IB.M.max(1,IB.M.floor(cy-r));yy<=IB.M.min(H-2,IB.M.ceil(cy+r));yy++)
    for(let xx=IB.M.max(1,IB.M.floor(cx-r));xx<=IB.M.min(W-2,IB.M.ceil(cx+r));xx++){
      const i=idx(xx,yy);
      if(blk[i]===4)continue;
      if(blk[i])blk[i]=0;
    }
  }
  for(const st of stations)clearArea(st.x+0.5,st.y+0.5,3.4);
  /* ---- СІТКА БЕЗПЕКИ МЕТРО ---- */
  (function(){
    const st0=stations[0];
    for(let pass=0;pass<80;pass++){
      const seen=new Uint8Array(W*H);
      const qq=[[st0.x,st0.y]];seen[idx(st0.x,st0.y)]=1;
      while(qq.length){
        const[ccx,ccy]=qq.pop();
        for(const[ddx,ddy]of[[1,0],[-1,0],[0,1],[0,-1]]){
          const nx2=ccx+ddx,ny2=ccy+ddy;
          if(!inb(nx2,ny2)||seen[idx(nx2,ny2)]||blk[idx(nx2,ny2)])continue;
          seen[idx(nx2,ny2)]=1;qq.push([nx2,ny2]);
        }
      }
      let hasCl=false;
      for(let i=0;i<W*H&&!hasCl;i++){if(blk[i]===0&&!seen[i])hasCl=true;}
      if(!hasCl)break;
      let freed=0;
      for(const p of props){
        if(!p.s)continue;
        const px2=p.x|0,py2=p.y|0;
        if(!inb(px2,py2)||!blk[idx(px2,py2)])continue;
        for(const[ddx,ddy]of[[1,0],[-1,0],[0,1],[0,-1]]){
          const nx2=px2+ddx,ny2=py2+ddy;
          if(inb(nx2,ny2)&&blk[idx(nx2,ny2)]===0&&!seen[idx(nx2,ny2)]){p.s=false;blk[idx(px2,py2)]=0;freed++;break;}
        }
      }
      if(!freed)break;
    }
  })();
  const mm=IB.mk(W,H);const g=mm.g;
  const MC={[T.rock]:'#101218',[T.tunnel]:'#33363e',[T.track]:'#26282e',[T.plat]:'#3e4a58'};
  for(let yy=0;yy<H;yy++)for(let xx=0;xx<W;xx++){g.fillStyle=MC[ter[idx(xx,yy)]]||'#101218';g.fillRect(xx,yy,1,1);}
  for(const st of stations){g.fillStyle='#cc4438';g.fillRect(st.x-1,st.y-1,3,3);}
  const world={W,H,ter,vrn,rdm,elev,zone,blk,brg,blds:[],lms:[],props,cars:[],stations,passages:[],safes:[],npcs:[],towers:[],mm,
    base:null,bridges:[],ridx:idx,inb,clearArea,
    metro:true,
    freeSpot:(x,y,maxR=6)=>{
      x|=0;y|=0;
      if(!inb(x,y))return {x:IB.M.max(3,IB.M.min(W-4,x)),y:IB.M.max(3,IB.M.min(H-4,y))};
      if(!blk[idx(x,y)])return {x:x+0.5,y:y+0.5};
      for(let r=1;r<=maxR;r++){
        let best=null,bd=1e9;
        for(let yy2=y-r;yy2<=y+r;yy2++)for(let xx2=x-r;xx2<=x+r;xx2++){
          if(!inb(xx2,yy2)||blk[idx(xx2,yy2)])continue;
          const d=(xx2-x)*(xx2-x)+(yy2-y)*(yy2-y);
          if(d<bd){bd=d;best={x:xx2+0.5,y:yy2+0.5};}
        }
        if(best)return best;
      }
      return null;
    },
    zoneAt:(x,y)=>inb(x|0,y|0)?zone[idx(x|0,y|0)]:0,
    zoneName:z=>IB.ZONES_M[z]?IB.ZONES_M[z].n:'МЕТРО',
    danger:z=>IB.ZONES_M[z]?IB.ZONES_M[z].d:2,
    elevAt:(x,y)=>0,
    solid:(x,y)=>{x|=0;y|=0;if(!inb(x,y))return true;return blk[idx(x,y)]!==0;},
  };
  IB.MWORLD=world;
  return world;
};

/* ================= БАТЧ 13: ІНТЕР'ЄРИ БУДИНКІВ =================
   Кожна будівля має 2-4 поверхи (IB.BLD_FLOORS). Інтер'єр генерується при вході,
   сідується від id будівлі + поверху (детерміновано). Зомбі всередині: зачистив
   поверх/будівлю → будівля «ЗВІЛЬНЕНА» (позначка на карті, можна сховатись/відпочити).
   Через 30-40 хв реального часу зомбі захоплюють будівлю назад (динаміка). */
IB.INTERIORS={};          /* кеш: bldIdx_floor -> world */
IB.bldState=function(bi){  /* стан будівлі: {cleared: 0/1, t: коли зачищено, floor: останній} */
  const G=IB.G;
  G.blds=G.blds||{};
  return G.blds[bi]||(G.blds[bi]={cleared:0,t:0});
};

IB.buildInterior=function(bi,floor){
  const key=bi+'_'+floor;
  if(IB.INTERIORS[key])return IB.INTERIORS[key];
  const b=IB.CWORLD.blds[bi];
  const T=IB.TER;
  /* ---- БАТЧ 15: ІНТЕР'ЄРИ V2 — БІЛЬШІ ПЛАНИ, ОКРЕМІ КІМНАТИ (спальні з двома ліжками,
     кухні, ванні, вітальні, довгі коридори у довгих будинках, аркадні кімнати, цехи з трубами) ---- */
  const W=(b.wT*4+7)|0, H=(b.dT*4+7)|0;
  const ter=new Uint8Array(W*H),vrn=new Uint8Array(W*H),rdm=new Uint8Array(W*H),
        elev=new Uint8Array(W*H), zone=new Uint8Array(W*H), blk=new Uint8Array(W*H),
        brg=new Uint8Array(W*H);
  const idx=(x,y)=>y*W+x, inb=(x,y)=>x>=0&&y>=0&&x<W&&y<H;
  const hsh=IB.hsh, ri=IB.ri, seed=bi*13+floor*7;
  /* тип інтер'єру за категорією будівлі */
  const res=b.zone===0||b.zone===1||b.zone===8||b.zone===14||b.zone===15||b.zone===23||b.zone===26||(b.zone>=28&&b.zone<=46)||b.cat==='dacha1'||b.cat==='dacha2'||b.cat==='dacha3'||b.cat==='khrus'||b.cat==='khrus2'||b.cat==='panel9'||b.cat==='panel9b'||b.cat==='panel_c1'||b.cat==='panel_c2'||b.cat==='panel_c3'||b.cat==='tower_g'||b.cat==='towerb1'||b.cat==='towerb2'||b.cat==='bhouse1'||b.cat==='bhouse2'||b.cat==='cottage_b'||b.cat==='panel_b1'||b.cat==='panel_b2'||b.cat==='panel_v1';
  const vill=b.cat==='vill1'||b.cat==='vill2'||b.cat==='retroA'||b.cat==='retroB'||b.cat==='retroD'||b.cat==='retroE'||b.cat==='wood1'||b.cat==='wood2';
  const ind=b.cat==='factory'||b.cat==='factory2';
  const off=b.zone===3||b.zone===4||b.cat==='admin3'||b.cat==='admin4'||b.cat==='hist3';
  const shop=b.cat==='shop1'||b.cat==='shop2'||b.cat==='fnmarket';
  const wallT=res||vill?'intwall':(off?'intwall2':'intwall3');
  const floorT=(res||vill)?T.floorw:(off?T.floorc:(ind?T.floorc:T.floort));
  for(let i=0;i<W*H;i++){ter[i]=floorT;blk[i]=1;}
  const x0=1,y0=1,x1=W-2,y1=H-2;
  for(let yy=y0;yy<=y1;yy++)for(let xx=x0;xx<=x1;xx++){blk[idx(xx,yy)]=0;}
  const props=[];let propId=0;
  function prop(t,x,y,o={}){
    const p={id:propId++,t,x:x+0.5,y:y+0.5,s:!!o.s,loot:o.loot||null,looted:false,meta:o.meta||null};
    props.push(p);return p;
  }
  /* каркас стін по периметру */
  for(let xx=x0;xx<=x1;xx++){prop(wallT,xx,y0,{s:1});prop(wallT,xx,y1,{s:1});}
  for(let yy=y0+1;yy<y1;yy++){prop(wallT,x0,yy,{s:1});prop(wallT,x1,yy,{s:1});}
  /* ---- ЗАХИЩЕНІ ТАЙЛИ (fix "застрягаю біля входу"): кишеня дверей, сходи й гапки у стінах —
     там НІКОЛИ не з'явиться меблі, а стіни не будуються перед дверима ---- */
  const guard=new Set();
  const gkey=(x,y)=>x+','+y;
  const guardTile=(x,y)=>{for(let ddy=-1;ddy<=1;ddy++)for(let ddx=-1;ddx<=1;ddx++){if(inb(x+ddx,y+ddy))guard.add(gkey(x+ddx,y+ddy));}};
  /* ВИХІД: двері в центрі південної стіни + ПРИХОЖА (батч 15: розширений вхід) */
  const dx=((x0+x1)/2)|0;
  for(let xx=dx-1;xx<=dx+1;xx++){
    for(let pi=props.length-1;pi>=0;pi--){
      const q=props[pi];
      if(q.t===wallT&&q.x===xx+0.5&&q.y===y1+0.5)props.splice(pi,1);
    }
  }
  prop('intdoor',dx,y1,{s:0,meta:'exit'});
  guardTile(dx,y1);guardTile(dx,y1-1);guardTile(dx-1,y1-1);guardTile(dx+1,y1-1);
  /* сходи: ВНИЗ у південно-західному куті (поверх>0), ВГОРУ у південно-східному */
  if(floor>0){
    for(let yy=y0+1;yy<=y1-1;yy++)for(let xx=x0+1;xx<=x0+2;xx++)blk[idx(xx,yy)]=0;
    prop('stairs',x0+1,y1-1,{s:0,meta:'fdown'});
    guardTile(x0+1,y1-1);guardTile(x0+2,y1-1);
  }
  if(floor<(b.floors||2)-1){
    for(let yy=y0+1;yy<=y1-1;yy++)for(let xx=x1-2;xx<=x1-1;xx++)blk[idx(xx,yy)]=0;
    prop('stairs',x1-1,y1-1,{s:0,meta:'fup'});
    guardTile(x1-1,y1-1);guardTile(x1-2,y1-1);
  }
  /* ---- ПЛАНУВАННЯ: quad (4-6 кімнат) / long (коридор + довгі кімнати) / hall (зал) ---- */
  const rooms=[];
  const bigW=W>=19, bigH=H>=17;
  const kindL=hsh(bi,floor,901);
  const forceHall=ind||shop&&hsh(bi,floor,905)<0.5;
  let plan=forceHall?'hall':(bigW&&kindL<0.42)?'long':(bigW&&bigH&&kindL<0.72)?'quad':'quad';
  if(!bigW&&!bigH)plan=kindL<0.5?'quad':'long';
  if(vill)plan=hsh(bi,floor,906)<0.55?'long':'quad';        /* сільські хати — витягнуті */
  function wallH(xx,yy0,yy1,gaps){                           /* вертикальна стіна з прорізами */
    for(let yy=yy0;yy<=yy1;yy++){
      if(gaps.some(g=>yy>=g[0]&&yy<=g[1])){guardTile(xx,yy);continue;}
      prop(wallT,xx,yy,{s:1});
    }
  }
  function wallV(yy,xx0,xx1,gaps){                           /* горизонтальна стіна з прорізами */
    for(let xx=xx0;xx<=xx1;xx++){
      if(gaps.some(g=>xx>=g[0]&&xx<=g[1])){guardTile(xx,yy);continue;}
      prop(wallT,xx,yy,{s:1});
    }
  }
  if(plan==='quad'){
    const mx=(W/2)|0, my=(H/2)|0;
    wallV(my,x0+1,x1-1,[[mx-1,mx+1]]);                       /* горизонтальна стіна */
    wallH(mx,y0+1,my-1,[[my-2,my-1]]);                       /* верхня вертикаль */
    wallH(mx,my+1,y1-1,[[y1-2,y1-1]]);                       /* нижня вертикаль — гапка БІЛЯ ВИХОДУ,
                                                                ніколи не будуємо стіну перед дверима */
    rooms.push({x0:x0+1,y0:y0+1,x1:mx-1,y1:my-1,t:'nw'});
    rooms.push({x0:mx+1,y0:y0+1,x1:x1-1,y1:my-1,t:'ne'});
    rooms.push({x0:x0+1,y0:my+1,x1:mx-1,y1:y1-1,t:'sw'});
    rooms.push({x0:mx+1,y0:my+1,x1:x1-1,y1:y1-1,t:'se'});
  } else if(plan==='long'){
    /* коридор по центру + ДОВГІ кімнати з обох боків (батч 15: «деякі дома довгі») */
    const cy=(H/2)|0;
    const wyA=cy-2, wyB=cy+2;
    const nseg=Math.max(2,Math.min(3,(W/8)|0));
    const cuts=[x0+1,...Array.from({length:nseg-1},(_,s2)=>x0+1+Math.round((x1-x0-2)*(s2+1)/nseg)),x1-1];
    /* фікс: перегородки не будуємо в колонці дверей — не ставить стіну прямо перед входом */
    for(let i=1;i<cuts.length-1;i++){if(Math.abs(cuts[i]-dx)<=1)cuts[i]=Math.min(x1-2,dx+3);}
    const gapsA=[[dx-1,dx+1],...cuts.slice(1,-1).map(c=>[c-1,c+1])];   /* гапки з ОБОХ боків перегородки */
    wallV(wyA,x0+1,x1-1,gapsA);                              /* північна стіна коридору */
    wallV(wyB,x0+1,x1-1,gapsA);                              /* південна стіна коридору */
    for(let s2=1;s2<nseg;s2++){
      const xm=cuts[s2];
      wallH(xm,y0+1,wyA-1,[]);                               /* розділювачі довгих кімнат */
      wallH(xm,wyB+1,y1-1,[]);
    }
    for(let s2=0;s2<nseg;s2++){
      rooms.push({x0:cuts[s2]+1,y0:y0+1,x1:cuts[s2+1]-1,y1:wyA-1,t:'n'+s2});
      rooms.push({x0:cuts[s2]+1,y0:wyB+1,x1:cuts[s2+1]-1,y1:y1-1,t:'s'+s2});
    }
    rooms.push({x0:x0+1,y0:wyA+1,x1:x1-1,y1:wyB-1,t:'cor'}); /* сам коридор */
  } else {
    rooms.push({x0:x0+1,y0:y0+1,x1:x1-1,y1:y1-1,t:'hall'});
  }
  /* ---- НАПОВНЕННЯ КІМНАТ (furniture-kit + factory-kit + mini-arcade) ---- */
  const LOOT={'furn_shelf2':'flat','furn_shelf':'flat','furn_box':'flat','furn_boxo':'flat','furn_fridge':'flat',
    'furn_drawer':'flat','furn_desk':'flat','furn_pc':'flat','rack':'flat','fbox':'flat','furn_wardrobe':'flat',
    'furn_tv':'flat','furn_tv2':'flat','barrels':'barrels'};
  const POOLS={
    res:[['bedroom'],['kids'],['living'],['kitchen'],['bath'],['storage'],['living'],['bedroom'],['kitchen'],['storage']],
    vill:[['bedroom'],['kitchen'],['living'],['pantry'],['storage'],['living'],['bedroom'],['pantry']],
    off:[['office'],['office'],['meeting'],['server'],['reception'],['storage'],['office'],['meeting']],
    ind:[['workshop'],['boiler'],['storage'],['office'],['workshop'],['boiler'],['storage']],
    shop:[['shopfloor'],['storage'],['arcade'],['shopfloor'],['storage'],['arcade']],
  };
  const PKEY=shop?'shop':ind?'ind':vill?'vill':off?'off':res?'res':'shop';
  const ROOMDEF={
    bedroom:[['furn_bed'],['furn_wardrobe'],['furn_rug','nolock'],['furn_lamp2'],['furn_bed2'],['furn_boxo','nolock'],['furn_plant'],['furn_chair2'],['furn_lamp'],['furn_shelf2'],['furn_bear'],['furn_drawer']],
    kids:[['furn_bed'],['furn_bear'],['furn_boxo','nolock'],['furn_rug','nolock'],['furn_lamp2'],['furn_chair'],['furn_table'],['furn_shelf']],
    living:[['furn_sofa'],['furn_tv'],['furn_table'],['furn_chair2'],['furn_shelf2'],['furn_rug','nolock'],['furn_sofa2'],['furn_plant2'],['furn_lamp'],['furn_tv2'],['furn_plant'],['furn_bench']],
    kitchen:[['furn_fridge'],['furn_stove'],['furn_sink'],['furn_table'],['furn_chair2'],['furn_drawer'],['furn_boxo','nolock'],['furn_shelf2'],['furn_washer'],['furn_bench']],
    bath:[['furn_toilet'],['furn_tub'],['furn_sink'],['furn_washer'],['furn_plant']],
    storage:[['furn_shelf2'],['furn_box'],['furn_boxo','nolock'],['furn_shelf2'],['barrels'],['furn_drawer'],['furn_box'],['furn_shelf'],['barrels'],['furn_shelf2'],['furn_boxo','nolock'],['furn_box']],
    pantry:[['furn_shelf2'],['furn_box'],['furn_boxo','nolock'],['furn_shelf'],['furn_drawer'],['furn_box'],['furn_shelf2']],
    office:[['furn_desk'],['furn_chair'],['furn_pc'],['furn_shelf2'],['furn_drawer'],['furn_plant'],['furn_desk'],['furn_chair2'],['furn_pc'],['furn_shelf']],
    meeting:[['furn_table'],['furn_chair2'],['furn_chair2'],['furn_plant'],['furn_shelf'],['furn_chair'],['furn_drawer']],
    server:[['rack'],['rack'],['furn_pc'],['furn_shelf'],['fscreen'],['fpipe_valve'],['rack'],['furn_shelf2'],['fbox']],
    reception:[['furn_desk'],['furn_chair2'],['furn_plant'],['furn_bench'],['furn_shelf2'],['furn_lamp']],
    workshop:[['bench_w'],['fmachine'],['fbox'],['furn_shelf2'],['barrels'],['fconveyor','nolock'],['fmachine2'],['fpipe_valve'],['furn_shelf2'],['fbox'],['barrels']],
    boiler:[['fboiler'],['fpipe_valve'],['fpipe_bend'],['barrels'],['furn_shelf2'],['fpipe_glass','nolock'],['fboiler'],['fpiston'],['barrels'],['furn_shelf']],
    shopfloor:[['furn_shelf2'],['furn_shelf2'],['arcade_cash'],['furn_fridge'],['furn_table'],['arcade_vend'],['furn_boxo','nolock'],['furn_shelf2'],['furn_chair2'],['furn_shelf'],['furn_box'],['arcade_claw']],
    arcade:[['arcade1'],['arcade_pin'],['arcade_dance'],['arcade_vend'],['arcade_air','nolock'],['furn_sofa'],['arcade_wheel'],['fscreen'],['arcade_gam'],['furn_table'],['arcade1'],['furn_lamp']],
    cor:[['furn_bench'],['furn_rug','nolock'],['barrels'],['furn_boxo','nolock'],['furn_lamp'],['furn_plant'],['furn_bench'],['furn_box','nolock'],['barrels']],
    hall:[['furn_table'],['furn_chair2'],['furn_chair2'],['furn_sofa'],['furn_shelf2'],['furn_rug','nolock'],['furn_plant'],['furn_boxo','nolock'],['furn_lamp'],['furn_bench'],['furn_tv'],['furn_shelf']],
    /* v9: прихожа за референсом — шафа, вішак, лава, дзеркало-лампа */
    entry:[['furn_wardrobe'],['furn_bench'],['furn_rug','nolock'],['furn_lamp2'],['furn_chair2'],['furn_shelf'],['furn_boxo','nolock'],['furn_plant']],
  };
  function fillRoom(r,rt){
    const list=ROOMDEF[rt]||ROOMDEF.hall;
    const inside=[],edge=[];
    for(let yy=r.y0;yy<=r.y1;yy++)for(let xx=r.x0;xx<=r.x1;xx++){
      const wallAdj=xx===r.x0||xx===r.x1||yy===r.y0||yy===r.y1||blk[idx(xx-1,yy)]||blk[idx(xx+1,yy)]||blk[idx(xx,yy-1)]||blk[idx(xx,yy+1)];
      (wallAdj?edge:inside).push([xx,yy]);
    }
    const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=(hsh(i*3+1,r.x0*7+r.y0+rt.length,931+i)*(i+1))|0;const t2=a[i];a[i]=a[j];a[j]=t2;}};
    shuf(edge);shuf(inside);
    const tset=edge.concat(inside);   /* спочатку стінові тайли — меблі стоять уздовж стін */
    let ii=0;
    for(const[xx,yy]of tset){
      if(ii>=list.length)break;
      if(blk[idx(xx,yy)])continue;
      if(guard.has(gkey(xx,yy)))continue;   /* кишеня виходу/сходів/гапок — завжди вільна */
      let meta=false;
      for(const p of props)if(p.meta&&(p.x|0)===xx&&(p.y|0)===yy)meta=true;
      if(meta)continue;
      const it=list[ii];ii++;
      const noLock=it[1]==='nolock';
      const o={s:!noLock,loot:LOOT[it[0]]||null};
      if(it[0]==='bench_w')o.meta='craft';
      prop(it[0],xx,yy,o);
    }
    /* гарантоване заповнення: якщо кімната порожня — ящики і бочки */
    if(ii<3){
      for(let yy=r.y0;yy<=r.y1&&ii<4;yy++)for(let xx=r.x0;xx<=r.x1&&ii<4;xx++){
        if(blk[idx(xx,yy)]||guard.has(gkey(xx,yy)))continue;
        let meta=false;
        for(const p of props)if(p.meta&&(p.x|0)===xx&&(p.y|0)===yy)meta=true;
        if(meta)continue;
        prop(hsh(xx,yy,951)<0.5?'furn_boxo':'barrels',xx,yy,{s:true,loot:hsh(xx,yy,952)<0.5?'flat':'barrels'});
        ii++;
      }
    }
    /* лампа під стелею в кожній кімнаті */
    const cxx=((r.x0+r.x1)/2)|0, cyy=((r.y0+r.y1)/2)|0;
    if(!blk[idx(cxx,cyy)])prop('lamp_m',cxx,cyy,{s:0});
  }
  for(const r of rooms){
    let rt;
    if(r.t==='cor')rt='cor';
    else if(r.t==='hall'){
      /* зал: для магазину — прилавки, для цеху — верстати, для житла — вітальня+куточок аркад */
      rt=shop?'shopfloor':ind?'workshop':(hsh(bi,floor,941)<0.3?'arcade':'living');
      fillRoom(r,rt);
      if(ind){  /* цех: РЯДИ ВЕРСТАТІВ і стелажів + труби по стінах (батч 15) */
        for(let yy=r.y0+1;yy<=r.y1-1;yy+=3){
          for(let xx=r.x0+1;xx<=r.x1-1;xx+=4){
            if(blk[idx(xx,yy)]||guard.has(gkey(xx,yy)))continue;
            let meta=false;
            for(const p of props)if(p.meta&&(p.x|0)===xx&&(p.y|0)===yy)meta=true;
            if(meta)continue;
            const rr=hsh(xx,yy,961);
            prop(rr<0.35?'fmachine':rr<0.55?'fmachine2':rr<0.7?'fboiler':rr<0.85?'fbox':'furn_shelf2',xx,yy,{s:1,loot:rr<0.7?null:'flat'});
          }
          const py=yy+1;
          if(py<=r.y1-1&&!blk[idx(r.x0+2,py)])prop('fpipe_h',r.x0+2,py,{s:0});
        }
        for(let xx=r.x0;xx<=r.x1;xx+=3){
          if(!blk[idx(xx,r.y0)]&&hsh(xx,r.y0,943)<0.5)prop('fpipe_h',xx,r.y0,{s:0});
          if(!blk[idx(xx,r.y1)]&&hsh(xx,r.y1,944)<0.5)prop(hsh(xx,r.y1,945)<0.5?'fpipe_h':'bpipe',xx,r.y1,{s:0});
        }
        if(!blk[idx(r.x0+1,r.y1-1)])prop('bench_w',r.x0+1,r.y1-1,{s:1,meta:'craft'});
        if(!blk[idx(r.x1-2,r.y1-1)])prop('frobot',r.x1-2,r.y1-1,{s:1});
        if(!blk[idx(r.x1-3,r.y0+1)])prop('fscreen',r.x1-3,r.y0+1,{s:1});
      } else if(shop){
        /* магазин: РЯДИ ПРИЛАВКІВ уздовж залу */
        for(let yy=r.y0+1;yy<=r.y1-1;yy+=3){
          for(let xx=r.x0+1;xx<=r.x1-1;xx+=4){
            if(blk[idx(xx,yy)]||guard.has(gkey(xx,yy)))continue;
            let meta=false;
            for(const p of props)if(p.meta&&(p.x|0)===xx&&(p.y|0)===yy)meta=true;
            if(meta)continue;
            const rr=hsh(xx,yy,963);
            prop(rr<0.45?'furn_shelf2':rr<0.65?'furn_fridge':rr<0.8?'furn_table':'arcade_cash',xx,yy,{s:rr>=0.8,loot:rr>=0.8?'flat':null});
          }
        }
        for(let xx=r.x0;xx<=r.x1;xx+=3){
          if(!blk[idx(xx,r.y0)]&&hsh(xx,r.y0,943)<0.5)prop('fpipe_h',xx,r.y0,{s:0});
          if(!blk[idx(xx,r.y1)]&&hsh(xx,r.y1,944)<0.5)prop(hsh(xx,r.y1,945)<0.5?'fpipe_h':'bpipe',xx,r.y1,{s:0});
        }
      }
      continue;
    }
    else{
      const pool=POOLS[PKEY];
      rt=pool[(hsh(bi*7+floor*3,r.x0,r.y0)*pool.length)|0][0];
    }
    /* v9: прихожа при вході на першому поверсі житлових будинків */
    if(floor===0&&(res||vill)&&r.x0<=dx&&dx<=r.x1&&r.y0<=y1-1&&y1-1<=r.y1)rt='entry';
    fillRoom(r,rt);
  }
  /* ---- зомбі поверху (спавн при вході; зачистка = смерть усіх) ---- */
  const ndanger=Math.min(4,1+floor+((IB.ZONES[b.zone]||{}).d>=4?1:0));
  const zdefs=[];
  const types=['walker','crawler','runner'];
  for(let zi=0;zi<ndanger;zi++){
    const zx=x0+1+((hsh(bi,zi+floor*3,151)*(W-4))|0);
    const zy=y0+1+((hsh(zi,bi+floor,152)*(H-4))|0);
    const tt=types[(hsh(zi,bi,153)*3)|0];
    zdefs.push({x:IB.clamp(zx,x0+1,x1-1),y:IB.clamp(zy,y0+1,y1-1),t:tt,dead:false});
  }
  /* лампа освітлення в центрі (gfx light holes) */
  prop('lamp_m',((x0+x1)/2)|0,((y0+y1)/2)|0,{s:0});
  /* блокування від пропсів (стіни/меблі з s) */
  for(const p of props){if(p.s&&inb(p.x|0,p.y|0)){if(blk[idx(p.x|0,p.y|0)]===0)blk[idx(p.x|0,p.y|0)]=1;}}
  /* двері/сходи не блокують */
  for(const p of props){if((p.meta==='exit'||p.meta==='fup'||p.meta==='fdown')&&inb(p.x|0,p.y|0))blk[idx(p.x|0,p.y|0)]=0;}
  /* ---- СІТКА БЕЗПЕКИ (анти-застрягання): кожен вільний тайл мусить бути доступним від виходу.
     Для кожного недосяжного «кишенькового» кластера прибираємо меблі на його межі — гравець
     ніколи не застрягне, і всі заражені лишаються досяжними для зачистки ---- */
  (function(){
    const doorp=props.find(q=>q.meta==='exit');
    if(!doorp)return;
    const sx2=doorp.x|0, sy2=doorp.y|0;
    for(let pass=0;pass<60;pass++){
      const seen=new Uint8Array(W*H);
      const qq=[[sx2,sy2]];seen[idx(sx2,sy2)]=1;
      while(qq.length){
        const[ccx,ccy]=qq.pop();
        for(const[ddx,ddy]of[[1,0],[-1,0],[0,1],[0,-1]]){
          const nx2=ccx+ddx,ny2=ccy+ddy;
          if(!inb(nx2,ny2)||seen[idx(nx2,ny2)]||blk[idx(nx2,ny2)])continue;
          seen[idx(nx2,ny2)]=1;qq.push([nx2,ny2]);
        }
      }
      /* кластери недосяжних вільних тайлів */
      const cl=new Int32Array(W*H).fill(0);
      const clusters=[];
      for(let yy=1;yy<H-1;yy++)for(let xx=1;xx<W-1;xx++){
        const i=idx(xx,yy);
        if(blk[i]||seen[i]||cl[i])continue;
        const id=clusters.length+1;
        const q2=[[xx,yy]];cl[i]=id;
        while(q2.length){
          const[cx2,cy2]=q2.pop();
          for(const[ddx,ddy]of[[1,0],[-1,0],[0,1],[0,-1]]){
            const nx2=cx2+ddx,ny2=cy2+ddy;
            if(!inb(nx2,ny2))continue;
            const j=idx(nx2,ny2);
            if(cl[j]||blk[j]||seen[j])continue;
            cl[j]=id;q2.push([nx2,ny2]);
          }
        }
        clusters.push(id);
      }
      if(!clusters.length)break;
      /* прибираємо завади на межах кластерів (все, крім стін і дверей) */
      let freed=0;
      for(const p of props){
        if(!p.s||p.t===wallT||p.t==='intdoor')continue;
        const px2=p.x|0,py2=p.y|0;
        if(!inb(px2,py2))continue;
        let borders=false;
        for(const[ddx,ddy]of[[1,0],[-1,0],[0,1],[0,-1]]){
          const nx2=px2+ddx,ny2=py2+ddy;
          if(inb(nx2,ny2)&&!seen[idx(nx2,ny2)]&&blk[idx(nx2,ny2)]===0){borders=true;break;}
        }
        if(borders){p.s=false;blk[idx(px2,py2)]=0;freed++;}
      }
      if(!freed)break;
    }
  })();
  /* ---- мінімапа інтер'єру ---- */
  const mm=IB.mk(W,H);const g=mm.g;
  const MC={[T.floorw]:'#5e4630',[T.floort]:'#6e7680',[T.floorc]:'#44464e',[T.floorr]:'#6e3830'};
  for(let yy=0;yy<H;yy++)for(let xx=0;xx<W;xx++){g.fillStyle=blk[idx(xx,yy)]?'#20232c':(MC[ter[idx(xx,yy)]]||'#4a4c54');g.fillRect(xx,yy,1,1);}
  /* БАТЧ 17: ЖОВТИЙ ВИХІД і блакитні сходи на мінімапі — щоб не губитись */
  const dpM=props.find(q=>q.meta==='exit');
  if(dpM){g.fillStyle='#f0d050';g.fillRect((dpM.x|0)-1,(dpM.y|0)-1,3,3);}
  const stM=props.find(q=>q.meta==='fup')||props.find(q=>q.meta==='fdown');
  if(stM){g.fillStyle='#60c8f0';g.fillRect((stM.x|0)-1,(stM.y|0)-1,3,3);}
  const zoneName='БУДИНОК • '+(IB.ZONES[b.zone]?IB.ZONES[b.zone].n:'КИЇВ')+' • ПОВЕРХ '+(floor+1)+'/'+(b.floors||2);
  const world={W,H,ter,vrn,rdm,elev,zone,blk,brg,blds:[],lms:[],props,cars:[],stations:[],passages:[],safes:[],npcs:[],towers:[],mm,
    base:null,bridges:[],ridx:idx,inb,
    clearArea:null,
    freeSpot:(x,y,maxR=5)=>{
      x|=0;y|=0;
      if(!inb(x,y))return{x:W/2,y:H/2};
      if(!blk[idx(x,y)])return{x:x+0.5,y:y+0.5};
      for(let r=1;r<=maxR;r++){
        for(let yy2=y-r;yy2<=y+r;yy2++)for(let xx2=x-r;xx2<=x+r;xx2++){
          if(!inb(xx2,yy2)||blk[idx(xx2,yy2)])continue;
          return{x:xx2+0.5,y:yy2+0.5};
        }
      }
      return{x:W/2,y:H/2};
    },
    zoneAt:()=>b.zone,
    zoneName:()=>zoneName,
    danger:()=>(IB.ZONES[b.zone]||{}).d||2,
    elevAt:()=>0,
    solid:(x,y)=>{x|=0;y|=0;if(!inb(x,y))return true;return blk[idx(x,y)]!==0;},
    interior:true,bld:bi,floor,floors:(b.floors||2),zdefs,
  };
  IB.INTERIORS[key]=world;
  return world;
};
/* ================= БАТЧ 17: ІНТЕР'ЄР БАЗИ ВВ13 • КПІ =================
   Гравець ЗАХОДИТЬ ВСЕРЕДИНУ бази (як у будинок): головний зал з радіо
   103.1 і планом міста, майстерня з верстаком, спальня з ліжками,
   склад, кухонька. Без заражених — безпечна зона. */
IB.buildBase=function(){
  if(IB.BASEWORLD)return IB.BASEWORLD;
  const T=IB.TER;
  const W=30,H=22;
  const ter=new Uint8Array(W*H),vrn=new Uint8Array(W*H),rdm=new Uint8Array(W*H),
        elev=new Uint8Array(W*H), zone=new Uint8Array(W*H), blk=new Uint8Array(W*H),
        brg=new Uint8Array(W*H);
  const idx=(x,y)=>y*W+x, inb=(x,y)=>x>=0&&y>=0&&x<W&&y<H;
  const props=[];let propId=0;
  function prop(t,x,y,o={}){
    const p={id:propId++,t,x:x+0.5,y:y+0.5,s:!!o.s,loot:o.loot||null,looted:false,meta:o.meta||null};
    props.push(p);return p;
  }
  for(let i=0;i<W*H;i++){ter[i]=T.floorc;blk[i]=1;}
  const x0=1,y0=1,x1=W-2,y1=H-2;
  for(let yy=y0;yy<=y1;yy++)for(let xx=x0;xx<=x1;xx++)blk[idx(xx,yy)]=0;
  /* стіни по периметру */
  for(let xx=x0;xx<=x1;xx++){prop('intwall2',xx,y0,{s:1});prop('intwall2',xx,y1,{s:1});}
  for(let yy=y0+1;yy<y1;yy++){prop('intwall2',x0,yy,{s:1});prop('intwall2',x1,yy,{s:1});}
  /* ВИХІД: двері в центрі південної стіни */
  const dx=((x0+x1)/2)|0;
  for(let xx=dx-1;xx<=dx+1;xx++){
    for(let pi=props.length-1;pi>=0;pi--){
      const q=props[pi];
      if(q.t==='intwall2'&&q.x===xx+0.5&&q.y===y1+0.5)props.splice(pi,1);
    }
  }
  prop('intdoor',dx,y1,{s:0,meta:'exit'});
  /* ---- ВНУТРІШНІ СТІНИ: 4 КІМНАТИ ---- */
  const mx=(W/2)|0, my=(H/2)|0;
  function wallV(yy,xx0,xx1,gaps){for(let xx=xx0;xx<=xx1;xx++){if(gaps.some(g=>xx>=g[0]&&xx<=g[1]))continue;prop('intwall2',xx,yy,{s:1});}}
  function wallH(xx,yy0,yy1,gaps){for(let yy=yy0;yy<=yy1;yy++){if(gaps.some(g=>yy>=g[0]&&yy<=g[1]))continue;prop('intwall2',xx,yy,{s:1});}}
  wallV(my,2,x1-1,[[mx-2,mx+2],[2,4]]);            /* поперечна стіна */
  wallH(mx,2,my-1,[[my-2,my-1]]);                  /* північна перегородка */
  wallH(mx,my+2,y1-1,[]);                          /* південна перегородка (склад/майстерня) */
  /* ---- ГОЛОВНИЙ ЗАЛ (пд-схід): радіо 103.1, план міста, прапор, диван ---- */
  prop('radio_post',mx+4,my+1,{s:1,meta:'radio103'});
  prop('furn_table',mx+7,my+1,{s:1,meta:'maptbl'});
  prop('furn_chair2',mx+7,my+3,{s:0});
  prop('furn_sofa',mx+2,my+3,{s:1});
  prop('furn_tv',mx+5,my+3,{s:1});
  prop('flag',mx+9,my-1,{s:0});
  prop('lamp_m',mx+5,my+2,{s:0});
  /* ---- МАЙСТЕРНЯ (пд-захід): верстак, полиці, бочки, ящики ---- */
  prop('bench_w',x0+3,y1-2,{s:1,meta:'craft'});
  prop('furn_shelf2',x0+6,y1-2,{s:1,loot:'flat'});
  prop('barrels',x0+2,y1-4,{s:1,loot:'barrels'});
  prop('fbox',x0+5,y1-4,{s:1,loot:'flat'});
  prop('fmachine',x0+3,my+2,{s:1});
  prop('lamp_m',x0+4,my+3,{s:0});
  /* ---- СПАЛЬНЯ (пн-захід): два ліжка, шафа, килим ---- */
  prop('furn_bed',x0+3,y0+2,{s:1});
  prop('furn_bed2',x0+6,y0+2,{s:1});
  prop('furn_wardrobe',x0+9,y0+2,{s:1});
  prop('furn_rug',x0+5,y0+4,{s:0});
  prop('furn_lamp2',x0+7,y0+3,{s:0});
  prop('lamp_m',x0+5,y0+3,{s:0});
  /* ---- СКЛАД (пн-схід): стелажі, тайник-склад, ящики ---- */
  prop('furn_shelf',x1-3,y0+2,{s:1,loot:'flat'});
  prop('furn_shelf',x1-3,y0+4,{s:1,loot:'flat'});
  prop('furn_box',x1-4,y0+2,{s:1,meta:'stash'});
  prop('furn_boxo',x1-4,y0+4,{s:0,loot:'flat'});
  prop('furn_boxo',x1-6,y0+3,{s:0,loot:'flat'});
  prop('furn_pc',x1-3,my-2,{s:1,meta:'save'});
  prop('lamp_m',x1-4,y0+3,{s:0});
  /* ---- КУХОНЬКА (кут пн-схід під стіною) ---- */
  prop('furn_fridge',x1-7,y0+2,{s:1,loot:'flat'});
  prop('furn_stove',x1-8,y0+2,{s:1,loot:'flat'});
  /* колізії від пропсів */
  for(const p of props){if(p.s&&inb(p.x|0,p.y|0)){if(blk[idx(p.x|0,p.y|0)]===0)blk[idx(p.x|0,p.y|0)]=1;}}
  for(const p of props){if((p.meta==='exit'||p.meta==='radio103'||p.meta==='maptbl'||p.meta==='stash'||p.meta==='save'||p.meta==='craft')&&inb(p.x|0,p.y|0))blk[idx(p.x|0,p.y|0)]=0;}
  /* ---- СІТКА БЕЗПЕКИ БАЗИ: все вільне — досяжне від виходу ---- */
  (function(){
    const doorp=props.find(q=>q.meta==='exit');
    if(!doorp)return;
    const sx2=doorp.x|0, sy2=doorp.y|0;
    for(let pass=0;pass<50;pass++){
      const seen=new Uint8Array(W*H);
      const qq=[[sx2,sy2]];seen[idx(sx2,sy2)]=1;
      while(qq.length){
        const[ccx,ccy]=qq.pop();
        for(const[ddx,ddy]of[[1,0],[-1,0],[0,1],[0,-1]]){
          const nx2=ccx+ddx,ny2=ccy+ddy;
          if(!inb(nx2,ny2)||seen[idx(nx2,ny2)]||blk[idx(nx2,ny2)])continue;
          seen[idx(nx2,ny2)]=1;qq.push([nx2,ny2]);
        }
      }
      let freed=0;
      for(const p of props){
        if(!p.s||p.t==='intwall2'||p.t==='intdoor')continue;
        const px2=p.x|0,py2=p.y|0;
        if(!inb(px2,py2)||!blk[idx(px2,py2)])continue;
        const D4=[[1,0],[-1,0],[0,1],[0,-1]];
        const nearR=D4.some(([ddx,ddy])=>inb(px2+ddx,py2+ddy)&&seen[idx(px2+ddx,py2+ddy)]);
        const nearU=D4.some(([ddx,ddy])=>{
          const nx2=px2+ddx,ny2=py2+ddy;
          return inb(nx2,ny2)&&!seen[idx(nx2,ny2)]&&blk[idx(nx2,ny2)]===0;
        });
        if(nearR&&nearU){p.s=false;blk[idx(px2,py2)]=0;freed++;}
      }
      if(!freed)break;
    }
  })();
  /* ---- мінімапа з ЖОВТОЮ СТРІЛКОЮ ВИХОДУ ---- */
  const mm=IB.mk(W,H);const g=mm.g;
  const MC={[T.floorw]:'#5e4630',[T.floort]:'#6e7680',[T.floorc]:'#44464e',[T.floorr]:'#6e3830'};
  for(let yy=0;yy<H;yy++)for(let xx=0;xx<W;xx++){g.fillStyle=blk[idx(xx,yy)]?'#20232c':(MC[ter[idx(xx,yy)]]||'#4a4c54');g.fillRect(xx,yy,1,1);}
  const dp2=props.find(q=>q.meta==='exit');
  if(dp2){g.fillStyle='#f0d050';g.fillRect((dp2.x|0)-1,(dp2.y|0)-1,3,3);}
  const world={W,H,ter,vrn,rdm,elev,zone,blk,brg,blds:[],lms:[],props,cars:[],stations:[],passages:[],safes:[],npcs:[],towers:[],mm,
    base:null,bridges:[],ridx:idx,inb,
    clearArea:null,
    freeSpot:(x,y,maxR=5)=>{
      x|=0;y|=0;
      if(!inb(x,y))return{x:W/2,y:H/2};
      if(!blk[idx(x,y)])return{x:x+0.5,y:y+0.5};
      for(let r=1;r<=maxR;r++){
        for(let yy=y-r;yy<=y+r;yy++)for(let xx=x-r;xx<=x+r;xx++){
          if(!inb(xx,yy)||blk[idx(xx,yy)])continue;
          return{x:xx+0.5,y:yy+0.5};
        }
      }
      return{x:W/2,y:H/2};
    },
    zoneAt:()=>11,
    zoneName:()=>'БАЗА ВВ13 • КПІ • ВСЕРЕДИНІ',
    danger:()=>0,
    elevAt:()=>0,
    solid:(x,y)=>{x|=0;y|=0;if(!inb(x,y))return true;return blk[idx(x,y)]!==0;},
    interior:true,bld:-1,base:true,floor:0,floors:1,zdefs:[],
  };
  IB.BASEWORLD=world;
  return world;
};
