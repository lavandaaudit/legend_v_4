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
  const HPX = { hs: 48, hs2: 66, lo: 58, s5: 84, s9: 170, h2: 76, in: 62, sh: 30, tw1: 210, tw2: 230, tws: 220 };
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
  const MAXT = 420000;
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
  for (let hb = 0; hb < HB; hb++) for (let wb = 0; wb < WB; wb++) { if (GB.ts[hb * WB + wb] === 5) treeBlock(hb, wb, 5, 2); }
  for (let hb = 0; hb < HB; hb++) for (let wb = 0; wb < WB; wb++) {
    const sp = GB.ts[hb * WB + wb];
    if (sp === 5) continue;
    treeBlock(hb, wb, sp, sp === 2 ? 5 : 4);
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
