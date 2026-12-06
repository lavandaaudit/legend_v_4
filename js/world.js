/* IBONARIUM KYIV — world.js (ГЕО-ПЕРЕГЕНЕРАЦІЯ: справжня географія Києва і області в мініатюрі)
   Мапа 810x900. Усе — за реальними координатами:
   • Дніпро з вигинами: Київське водосховище → гребля Вишгорода → Оболонь → Поділ → коліно
     біля Печерська → Дарницькі затоки → Трипілля. Десна падає з північного сходу, Ірпінь — із заходу,
     Стугна — з південного заходу (Васильків).
   • Острови: Труханів (з Наталкою), Долобецький (Гідропарк), Венеціанський.
   • Правий берег (з півночі): Пуща-Водиця → Виноградар → Сирець → Оболонь → Вигурівщина → Поділ →
     Старе місто → Хрещатик → Майдан → Печерськ → Лавра → Батьківщина-Мати → Видубичі → Солом'янка →
     Вокзал → Шулявка/КПІ → Святошин → Академмістечко → Либідська → Деміївська → Голосіївський ЛІС
     (пд-схід, ПРАВИЛЬНО — далеко від КПІ) → Іподром → Теремки → Феофанія → Голосіївський нацпарк.
   • Лівий берег: Троєщина → Воскресенка/Русанівка → Дарниця (житлова + промзона) → Позняки/Осокорки →
     Харківський масив → Лісовий → Бортничі → Броварські ліси → Бровари → Бориспіль.
   • Область: Вишгород з греблею/ГЕС, Нові Петрівці, Пухівка, Мощун, Гостомель з АЕРОПОРТОМ,
     Буча, Ірпінь, Вишневе, Боярка, Васильків на Стугні, Українка з ТЕС, Трипілля з горою.
   • Мости (справжні): Північний, Подільський, Гаванський (залізничний), Метро, Патона, Південний.
   • Метро: 3 справжні лінії (Червона/Синя/Зелена), 49 станцій (нова — Теличка), пересадки Майдан (Ч+С) і Палац Спорту (С+З).
   • Порожніх місць немає: міські зони заливаються будівлями/дворами, ліси — густими деревами,
     позамісто — полями і лісом. */
IB.TER={grass:0,park:1,field:2,sidewalk:3,pave:4,cobble:5,concrete:6,plaza:7,rubble:8,dirt:9,sand:10,rail:11,water:12,road:13,
  rock:14,tunnel:15,track:16,plat:17,
  floorw:18,floort:19,floorc:20,floorr:21};
IB.ZONES=[
  {k:'OBO', n:'ОБОЛОНЬ', d:2},
  {k:'POD', n:'ПОДІЛ', d:2},
  {k:'OLD', n:'СТАРЕ МІСТО', d:3},
  {k:'HR',  n:'ХРЕЩАТИК', d:4},
  {k:'MAI', n:'МАЙДАН НЕЗАЛЕЖНОСТІ', d:5},
  {k:'PECH',n:'ПЕЧЕРСЬК', d:3},
  {k:'LVR', n:'КИЄВО-ПЕЧЕРСЬКА ЛАВРА', d:4},
  {k:'MOT', n:'БАТЬКІВЩИНА-МАТИ', d:4},
  {k:'LEFT',n:'ЛІВИЙ БЕРЕГ • РУСАНІВКА', d:2},
  {k:'ISL', n:'ТРУХАНІВ • ГІДРОПАРК', d:1},
  {k:'IND', n:'ПРОМЗОНА • ДАРНИЦЯ', d:4},
  {k:'VOK', n:'ВОКАЗАЛ • СОЛОМ\'ЯНКА', d:2},
  {k:'RIV', n:'ДНІПРО', d:0},
  {k:'IRP', n:'ІРПІНЬ • ЛІС', d:1},
  {k:'TR',  n:'ТРОЄЩИНА', d:2},
  {k:'VYG', n:'ВИГУРІВЩИНА', d:2},
  {k:'DESN',n:'ДЕСНА', d:0},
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
  {k:'SHU', n:'ШУЛЯВКА • КПІ', d:2},
  {k:'SVT', n:'СВЯТОШИН', d:2},
  {k:'AKD', n:'АКАДЕММІСТЕЧКО', d:2},
  {k:'LIB', n:'ЛИБІДСЬКА', d:2},
  {k:'DEM', n:'ДЕМІЇВСЬКА', d:2},
  {k:'IPO', n:'ІПОДРОМ • ТЕРЕМКИ', d:2},
  {k:'VSH', n:'ВИШНЕВЕ', d:1},
  {k:'GOL', n:'ГОЛОСІЇВСЬКИЙ ЛІС', d:1},
  {k:'SOL', n:'СОЛОМ\'ЯНКА', d:2},
  {k:'SYR', n:'СИРЕЦЬ • ВИНОГРАДАР', d:2},
  {k:'LIS', n:'ЛІСОВИЙ МАСИВ', d:2},
  {k:'POZ', n:'ПОЗНЯКИ • ОСОКОРКИ', d:2},
  {k:'BOR', n:'БОРТНИЧІ', d:1},
  {k:'FEO', n:'ФЕОФАНІЯ • ПАРК', d:1},
  {k:'HST', n:'ГОСТОМЕЛЬ • АЕРОПОРТ', d:2},
  {k:'BYR', n:'БОЯРКА', d:1},
  {k:'VSK', n:'ВАСИЛЬКІВ', d:2},
  {k:'UKR', n:'УКРАЇНКА • ТЕС', d:2},
  {k:'BSP', n:'БОРИСПІЛЬ • АЕРОПОРТ', d:2},
  {k:'PVD', n:'ПУЩА-ВОДИЦЯ', d:1},
  {k:'GPK', n:'ГОЛОСІЇВСЬКИЙ НАЦПАРК', d:1},
  {k:'FLD', n:'ПОЛЯ ОБЛАСТІ', d:1},
];
IB.SEctORS=null;

IB.buildWorld=function(){
  const W=810,H=900;
  const ter=new Uint8Array(W*H),vrn=new Uint8Array(W*H),rdm=new Uint8Array(W*H),
        elev=new Uint8Array(W*H), zone=new Uint8Array(W*H), blk=new Uint8Array(W*H),
        brg=new Uint8Array(W*H);
  const idx=(x,y)=>y*W+x, inb=(x,y)=>x>=0&&y>=0&&x<W&&y<H;
  const T=IB.TER;
  const rnd=IB.rnd, ri=IB.ri, hsh=IB.hsh, M=IB.M;
  /* ---- база: трава ---- */
  ter.fill(T.grass);
  for(let i=0;i<W*H;i++)vrn[i]=ri(0,2);

  /* ============ 1. ВОДА: ДНІПРО + ВОДОСХОВИЩЕ ============ */
  for(let y=0;y<=44;y++)for(let x=448;x<=680;x++){ter[idx(x,y)]=T.water;vrn[idx(x,y)]=0;}
  for(let y=45;y<=92;y++){const c=556+M.round(2*M.sin(y*0.1));for(let x=c-32;x<=c+32;x++)if(inb(x,y)){ter[idx(x,y)]=T.water;vrn[idx(x,y)]=0;}}
  /* фарватер Дніпра: крива центру + півширина (кусочно-лінійна інтерполяція) */
  const DN_C=[[0,556],[98,556],[150,550],[205,552],[250,554],[300,552],[352,560],[408,578],[452,600],[500,614],[528,634],[560,648],[620,662],[700,682],[800,700],[900,712]];
  const DN_W=[[0,26],[98,24],[150,22],[205,29],[250,29],[300,29],[352,26],[408,36],[452,40],[500,42],[528,44],[560,45],[620,46],[700,44],[800,30],[900,26]];
  function tbl(t,y){
    if(y<=t[0][0])return t[0][1];
    for(let i=1;i<t.length;i++){
      if(y<=t[i][0]){const a=t[i-1],b=t[i];return a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0]);}
    }
    return t[t.length-1][1];
  }
  const dC=y=>M.round(tbl(DN_C,y)+4.5*M.sin(y*0.043)+3*M.sin(y*0.011+2));
  const dW=y=>M.round(tbl(DN_W,y));
  for(let y=92;y<H;y++){const c=dC(y),w=dW(y);for(let x=c-w;x<=c+w;x++)if(inb(x,y)){const i=idx(x,y);ter[i]=T.water;vrn[i]=0;}}
  /* ---- ДЕСНА: з північного сходу впадає у Дніпро за Троєщиною ---- */
  const DS_X=[[58,796],[95,762],[125,718],[150,676],[168,636],[182,606],[194,586]];
  const dS=y=>M.round(tbl(DS_X,y)+3*M.sin(y*0.06));
  for(let y=58;y<=192;y++){
    const c=dS(y),w=y<110?6:4;
    for(let x=c-w;x<=c+w;x++)if(inb(x,y)&&ter[idx(x,y)]!==T.water){ter[idx(x,y)]=T.water;vrn[idx(x,y)]=0;}
  }
  /* гирло Десни: з'єднання з Дніпром */
  for(let y=185;y<=205;y++){const lb=dC(y)+dW(y);for(let x=lb-4;x<=lb+20;x++)if(inb(x,y)&&ter[idx(x,y)]!==T.water){ter[idx(x,y)]=T.water;vrn[idx(x,y)]=0;}}
  /* ---- РІЧКА ІРПІНЬ (захід): з півдня на північ у водосховище ---- */
  const IP_X=[[440,112],[400,128],[355,140],[310,158],[270,180],[235,205],[205,235],[180,270],[160,310],[145,355],[135,400],[130,440]];
  const iR=y=>M.round(tbl(IP_X,y)+2*M.sin(y*0.05));
  for(let y=36;y<=440;y++){
    const c=iR(y),w=y<150?3:4;
    for(let x=c-w;x<=c+w;x++)if(inb(x,y)&&ter[idx(x,y)]!==T.water){ter[idx(x,y)]=T.water;vrn[idx(x,y)]=0;}
  }
  /* ---- РІЧКА СТУГНА (пд-захід): Васильків → Трипілля ---- */
  const SG_X=[[740,258],[800,285],[838,330],[825,390],[822,470],[820,540],[818,600],[830,660],[830,720],[820,760]];
  const sG=y=>M.round(tbl(SG_X,y)+2*M.sin(y*0.07));
  for(let y=740;y<=832;y++){
    const c=sG(y),w=3;
    for(let x=c-w;x<=c+w;x++)if(inb(x,y)&&ter[idx(x,y)]!==T.water){ter[idx(x,y)]=T.water;vrn[idx(x,y)]=0;}
  }
  /* ---- ОЗЕРА ---- */
  function lake(cx,cy,rx,ry){for(let y=cy-ry;y<=cy+ry;y++)for(let x=cx-rx;x<=cx+rx;x++){
    if(!inb(x,y))continue;const q=((x-cx)/rx)**2+((y-cy)/ry)**2;
    if(q<=1){const i=idx(x,y);if(ter[i]!==T.water){ter[i]=T.water;vrn[i]=0;}}}}
  lake(376,150,20,7);lake(388,182,22,7);lake(378,213,20,6);            /* ланцюг Пущі-Водиці */
  lake(320,88,13,5);                                                   /* озеро Пухівське (під каплицею — не на ній) */
  lake(514,256,11,5);                                                  /* Вербне (Оболонь) */
  lake(545,455,9,5);                                                   /* Тельбіна (Печерськ) */
  lake(700,552,15,7);                                                  /* Вирлиця (Позняки) */
  lake(534,634,8,4);lake(543,660,7,4);                                 /* ставки Феофанії */
  lake(640,760,10,5);lake(560,742,9,5);                                /* озерця нацпарку */

  /* ============ 2. ОСТРОВИ ============ */
  function islandY(y,x0,x1){for(let x=x0;x<=x1;x++){const i=idx(x,y);if(ter[i]===T.water){ter[i]=T.grass;vrn[i]=ri(0,2);}}}
  for(let y=210;y<=340;y++){          /* Труханів острів (з Наталкою) */
    const c=dC(y);
    const half=M.round(9*M.sqrt(M.max(0,1-((y-275)/65)**2)));
    islandY(y,c-20-half,c-6+half);
  }
  for(let y=385;y<=448;y++){          /* Долобецький острів (Гідропарк) */
    const c=dC(y);
    const half=M.round(15*M.sqrt(M.max(0,1-((y-417)/32)**2)));
    islandY(y,c-16-half,c+14+half);
  }
  for(let y=458;y<=510;y++){          /* Венеціанський острів */
    const c=dC(y);
    const half=M.round(9*M.sqrt(M.max(0,1-((y-484)/26)**2)));
    islandY(y,c-18-half,c-2+half);
  }

  /* ============ 3. ГРЕБЛЯ ВИШГОРОДА ============ */
  for(let x=455;x<=605;x++){
    for(let y=93;y<=97;y++){const i=idx(x,y);ter[i]=T.concrete;vrn[i]=0;}
    ter[idx(x,95)]=T.road;
  }

  /* ============ 4. ПАГОРБИ ============ */
  function hill(x0,y0,x1,y1,e){for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){if(inb(x,y)&&ter[idx(x,y)]!==T.water)elev[idx(x,y)]=e;}}
  hill(422,296,492,360,2);   /* Старе місто */
  hill(470,300,532,400,2);   /* Поділ схил */
  hill(493,352,522,396,2);   /* Хрещатик/Майдан */
  hill(502,388,600,480,3);   /* Печерськ */
  hill(550,402,600,452,3);   /* Лавра */
  hill(485,338,530,368,3);   /* Михайлівська гірка */
  function ridgeY(x){return 838+M.round(9*M.sin(x*0.03)+5*M.sin(x*0.014+2));}
  for(let x=556;x<=700;x++){
    const ry=ridgeY(x);
    for(let dd=-4;dd<=4;dd++){
      const yy=ry+dd;if(!inb(x,yy))continue;const i=idx(x,yy);
      if(ter[i]===T.water||ter[i]===T.road||ter[i]===T.dirt)continue;
      elev[i]=1+M.round((1-M.abs(dd)/5)*2);
      if(M.abs(dd)<=1)ter[i]=T.rock;
    }
  }
  /* ---- ЕРОЗІЯ ПАГОРБІВ (фікс прохідності): плавні переходи 0-1-2-3.
     Раніше були різкі обриви 0→2/3 (Старе місто, Хрещатик, Печерськ, Лавра,
     кінці мостів) — гравець «упирався» в невидиму стіну і не міг пройти ---- */
  for(let pass=0;pass<3;pass++){
    const e2=new Uint8Array(elev);
    for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){
      const i=idx(x,y);
      if(ter[i]===T.water)continue;
      let m2=elev[i];
      for(const[ddx,ddy]of[[1,0],[-1,0],[0,1],[0,-1]]){
        const j=idx(x+ddx,y+ddy);
        if(ter[j]===T.water)continue;
        m2=M.min(m2,elev[j]+1);
      }
      e2[i]=m2;
    }
    elev.set(e2);
  }

  /* ============ 5. РЕЛЬСИ ============ */
  function railPath(pts){
    for(let pi=0;pi<pts.length-1;pi++){
      const[a,b]=[pts[pi],pts[pi+1]];
      const steps=M.ceil(M.max(M.abs(b[0]-a[0]),M.abs(b[1]-a[1])));
      for(let s=0;s<=steps;s++){
        const x=M.round(a[0]+(b[0]-a[0])*s/steps),y=M.round(a[1]+(b[1]-a[1])*s/steps);
        for(let ddx=0;ddx<=1;ddx++)for(let ddy=0;ddy<=1;ddy++){
          if(!inb(x+ddx,y+ddy))continue;const i=idx(x+ddx,y+ddy);
          if(ter[i]!==T.water){ter[i]=T.rail;vrn[i]=0;}
        }
      }
    }
  }
  railPath([[2,318],[100,320],[160,318],[240,325],[300,330],[350,332],[400,336],[430,341]]);
  railPath([[430,341],[433,388]]);
  railPath([[160,318],[180,280],[200,240],[215,205],[225,175],[230,162]]);
  railPath([[433,388],[433,430],[445,450],[470,458],[500,462],[530,470],[556,482],[568,492],[574,510],[578,525]]);
  railPath([[688,530],[695,515],[700,490],[700,455]]);
  railPath([[700,455],[740,445],[765,432],[790,420],[806,412]]);

  /* ============ 6. ДОРОГИ ============ */
  function R(x,y,t){if(inb(x,y)&&ter[idx(x,y)]!==T.water){ter[idx(x,y)]=t;vrn[idx(x,y)]=0;}}
  function VR(x0,x1,y0,y1,t){for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)R(x,y,t);}
  function HR(y0,y1,x0,x1,t){for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)R(x,y,t);}
  function RD(pts,w,t){
    for(let pi=0;pi<pts.length-1;pi++){
      const[a,b]=[pts[pi],pts[pi+1]];
      const steps=M.ceil(M.max(M.abs(b[0]-a[0]),M.abs(b[1]-a[1])));
      for(let s=0;s<=steps;s++){
        const x=M.round(a[0]+(b[0]-a[0])*s/steps),y=M.round(a[1]+(b[1]-a[1])*s/steps);
        for(let ox=-(w>>1);ox<=w>>1;ox++)for(let oy=-(w>>1);oy<=w>>1;oy++)R(x+ox,y+oy,t);
      }
    }
  }
  const rd=T.road, drt=T.dirt, pv=T.pave;
  /* Берестейський проспект: Академмістечко → Святошин → КПІ */
  RD([[80,326],[160,328],[240,328],[300,332],[340,332],[375,334],[410,336],[438,338],[458,342]],4,rd);
  /* Повітрофлотський узвіз: КПІ → Вокзал */
  RD([[458,342],[452,360],[446,376],[438,386]],3,rd);
  /* Велика Васильківська/Васильківська: Бессарабка → Либідська → Деміївська → Голосіївське */
  RD([[486,366],[486,392],[484,420],[482,448],[480,478],[478,505],[476,530],[474,556],[472,584],[469,612],[466,638],[462,662]],4,rd);
  /* Одеське шосе: Теремки → Васильків */
  RD([[458,668],[438,700],[405,730],[370,755],[338,778],[310,798],[290,820],[262,848]],3,rd);
  /* Хрещатик: Європейська площа → Майдан */
  HR(360,364,498,512,rd);VR(497,503,364,377,rd);
  VR(494,506,355,362,pv);
  /* Грушевського → Лаврська */
  RD([[506,358],[520,376],[534,394],[548,412],[560,424]],3,rd);
  /* Європейська площа */
  for(let y=352;y<=362;y++)for(let x=500;x<=516;x++)R(x,y,pv);
  /* Володимирська: Старе місто → Бессарабка */
  RD([[470,300],[478,318],[486,338],[490,354],[490,366]],3,rd);
  /* Вокзальна площа → центр */
  RD([[438,386],[460,380],[476,372],[488,368]],3,rd);
  /* Антоновича: Вокзал → Солом'янка → Либідська */
  RD([[436,390],[440,412],[446,432],[456,448],[466,455]],3,rd);
  /* Набережне шосе (правий берег) — вздовж річки */
  for(let y=200;y<=680;y++){
    const ex=dC(y)-dW(y)-3;
    for(let x=ex-1;x<=ex+1;x++)R(x,y,rd);
  }
  RD([[552,680],[566,720],[582,760],[596,800],[606,824]],3,rd);
  /* Оболонський проспект + вулиці Оболоні */
  RD([[500,205],[497,240],[494,270],[492,298]],3,rd);
  HR(222,224,446,520,rd);HR(252,254,444,516,rd);HR(284,286,446,514,rd);
  VR(456,458,200,300,rd);VR(472,474,205,300,rd);
  /* Виноградар/Сирець */
  RD([[452,232],[440,258],[428,282],[416,300],[408,318],[404,330]],3,rd);
  HR(250,252,388,462,rd);HR(272,274,386,458,rd);
  /* Пуща-Водиця: шосе */
  RD([[448,232],[424,206],[400,180],[378,158],[356,136]],2,rd);
  /* Поділ: Верхній/Нижній Вал */
  HR(368,370,466,530,rd);HR(384,386,470,528,rd);VR(478,480,356,396,rd);VR(500,502,356,396,rd);
  /* Печерські вулиці */
  HR(400,402,510,556,rd);HR(420,422,506,552,rd);HR(440,442,508,550,rd);VR(520,522,396,470,rd);VR(538,540,402,466,rd);
  /* Солом'янські вулиці */
  HR(410,412,408,474,rd);HR(432,434,406,476,rd);VR(420,422,398,448,rd);VR(452,454,400,446,rd);
  /* Либідська/Деміївські вулиці */
  HR(452,454,444,500,rd);HR(478,480,440,500,rd);HR(502,504,440,498,rd);VR(458,460,440,510,rd);
  /* Голосіївські вулиці */
  HR(540,542,452,548,rd);HR(578,580,456,486,rd);VR(500,502,520,560,rd);
  /* Іподром/Теремки */
  RD([[436,548],[442,576],[446,604]],2,rd);HR(620,622,408,462,rd);VR(424,426,548,668,rd);
  /* Вишневе/Боярка */
  HR(560,562,280,340,rd);HR(592,594,276,342,rd);VR(296,298,548,616,rd);VR(322,324,548,616,rd);
  RD([[300,690],[322,710],[342,732]],2,rd);
  /* Васильків */
  VR(316,318,776,850,rd);HR(806,808,292,352,rd);
  /* Академмістечко/Святошин вулиці */
  HR(310,312,296,392,rd);HR(344,346,294,394,rd);VR(318,320,296,370,rd);VR(358,360,296,368,rd);
  /* Житомирське шосе: Академмістечко → Мощун → Буча → Гостомель */
  RD([[296,330],[272,312],[258,290],[252,264],[248,240],[244,214]],3,rd);
  RD([[244,214],[228,190],[208,168],[196,148]],3,rd);
  RD([[252,264],[228,272],[204,282],[182,292],[164,300]],3,rd);
  RD([[208,168],[188,190],[172,212],[160,232]],2,rd);
  RD([[196,148],[200,138],[206,132]],2,rd);
  /* Вишгород */
  RD([[470,18],[472,50],[474,82],[476,94]],3,rd);
  RD([[474,50],[440,54],[410,58],[386,58]],2,rd);
  RD([[386,58],[356,64],[330,72],[312,80]],2,rd);
  /* ЛІВИЙ БЕРЕГ */
  RD([[658,452],[672,444],[690,438],[710,432],[736,424],[758,410],[772,392],[778,372]],4,rd);
  for(let y=205;y<=528;y++){
    const ex=dC(y)+dW(y)+3;
    for(let x=ex-1;x<=ex+1;x++)R(x,y,rd);
  }
  /* Троєщина */
  RD([[606,205],[614,228],[622,252],[628,276],[630,296]],3,rd);
  HR(222,224,596,676,rd);HR(254,256,592,682,rd);HR(186,188,606,700,rd);
  VR(648,650,190,290,rd);VR(672,674,196,282,rd);
  /* Воскресенка/Русанівка */
  HR(312,314,592,668,rd);HR(340,342,590,662,rd);HR(368,370,588,660,rd);
  VR(620,622,296,396,rd);VR(644,646,300,400,rd);
  /* Дарниця промзона */
  HR(452,454,632,748,rd);HR(492,494,628,752,rd);VR(700,702,428,528,rd);VR(664,666,440,524,rd);
  /* Позняки/Осокорки + Бажана */
  RD([[700,470],[704,504],[708,536],[718,556],[736,560],[758,560],[786,566]],3,rd);
  HR(540,542,664,744,rd);HR(572,574,668,742,rd);HR(600,602,670,738,rd);VR(682,684,520,616,rd);VR(716,718,524,612,rd);
  /* Харківський масив */
  HR(500,502,730,796,rd);HR(530,532,728,798,rd);VR(748,750,470,568,rd);VR(776,778,474,566,rd);
  /* Лісовий масив */
  HR(276,278,702,788,rd);HR(308,310,700,790,rd);VR(732,734,250,330,rd);
  /* Бортничі */
  RD([[700,612],[710,640],[722,668],[736,694]],2,drt);HR(652,654,690,764,rd);
  /* Бровари */
  VR(762,764,338,408,rd);HR(362,364,748,804,rd);VR(786,788,340,404,rd);
  RD([[778,372],[796,352],[806,340]],2,rd);
  RD([[786,566],[790,596],[788,624],[782,644]],2,rd);
  HR(648,650,766,804,rd);
  /* Українка/ТЕС */
  RD([[740,800],[742,830],[744,856]],2,rd);
  /* КІЛЬЦЕВА дорога області */
  VR(100,104,92,880,rd);VR(795,799,98,876,rd);HR(876,880,100,799,rd);
  HR(95,98,104,455,rd);HR(95,98,605,795,rd);
  RD([[104,326],[120,326],[160,322]],2,rd);

  /* ============ 7. МОСТИ ============ */
  const BRIDGES=[];
  function bridge(y,name,rail){
    const c=dC(y),w=dW(y);
    const x0=c-w-3,x1=c+w+3;
    for(let x=x0;x<=x1;x++){
      const i=idx(x,y);
      ter[i]=rail?T.rail:T.road;brg[i]=1;vrn[i]=0;blk[i]=0;
      if(!rail&&inb(x,y-1)){const j=idx(x,y-1);if(ter[j]!==T.water){ter[j]=T.road;brg[j]=1;vrn[j]=0;}}
    }
    BRIDGES.push([y,name,c]);
  }
  bridge(205,'ПІВНІЧНИЙ МІСТ',false);
  bridge(352,'ПОДІЛЬСЬКИЙ МІСТ',false);
  bridge(360,'ГАВАНСЬКИЙ ЗАЛІЗНИЧНИЙ МІСТ',true);
  bridge(408,'МЕТРО МІСТ',false);
  bridge(452,'МІСТ ПАТОНА',false);
  bridge(528,'ПІВДЕННИЙ МІСТ',false);
  bridge(532,'ДАРНИЦЬКИЙ ЗАЛІЗНИЧНИЙ МІСТ',true);
  for(let x=302;x<=330;x++){const i=idx(x,806);if(ter[i]===T.water){ter[i]=T.road;brg[i]=1;}}
  for(let y=288;y<=294;y++){const i=idx(178,y);if(ter[i]===T.water){ter[i]=T.road;brg[i]=1;}}
  for(let y=246;y<=252;y++){const i=idx(252,y);if(ter[i]===T.water){ter[i]=T.road;brg[i]=1;}}
  for(let y=164;y<=170;y++){const i=idx(196,y);if(ter[i]===T.water){ter[i]=T.road;brg[i]=1;}}

  /* ============ 8. ТРОТУАРИ + ПЛЯЖІ ============ */
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){
    if(ter[idx(x,y)]!==T.grass&&ter[idx(x,y)]!==T.field)continue;
    let near=false;
    for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){if(inb(x+dx,y+dy)&&ter[idx(x+dx,y+dy)]===T.road)near=true;}
    if(near&&hsh(x,y,77)<0.9)ter[idx(x,y)]=T.sidewalk;
  }
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){
    if(ter[idx(x,y)]!==T.grass)continue;
    for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){if(inb(x+dx,y+dy)&&ter[idx(x+dx,y+dy)]===T.water){if(hsh(x,y,55)<0.55)ter[idx(x,y)]=T.sand;break;}}
  }

  /* ============ 9. ЗОНИ ============ */
  function zoneAt(x,y){
    const t=ter[idx(x,y)];
    if(t===T.water){
      if(x>560&&y<215)return 16;
      return 12;
    }
    if(x>=526&&x<=562&&y>=208&&y<=342)return 9;   /* Труханів */
    if(x>=562&&x<=648&&y>=383&&y<=450)return 9;   /* Долобецький */
    if(x>=578&&x<=606&&y>=456&&y<=512)return 9;   /* Венеціанський */
    if(x>=493&&x<514&&y>=352&&y<380)return 3;     /* Хрещатик */
    if(x>=488&&x<520&&y>=372&&y<398)return 4;     /* Майдан */
    if(x>=398&&x<462&&y>=288&&y<372)return 28;    /* Шулявка • КПІ */
    if(x>=462&&x<494&&y>=296&&y<362)return 2;     /* Старе місто */
    if(x>=438&&x<530&&y>=192&&y<304)return 0;     /* Оболонь */
    if(x>=500&&x<534&&y>=298&&y<354)return 15;    /* Вигурівщина */
    if(x>=466&&x<534&&y>=352&&y<404)return 1;     /* Поділ */
    if(x>=522&&x<538&&y>=404&&y<432)return 6;     /* Лавра (справжній правий берег) */
    if(x>=522&&x<540&&y>=450&&y<470)return 7;     /* Батьківщина-Мати */
    if(x>=502&&x<552&&y>=388&&y<484)return 5;     /* Печерськ */
    if(x>=570&&x<598&&y>=484&&y<516)return 5;     /* Видубичі */
    if(x>=412&&x<460&&y>=364&&y<410)return 11;    /* Вокзал */
    if(x>=402&&x<480&&y>=398&&y<454)return 36;    /* Солом'янка */
    if(x>=336&&x<402&&y>=288&&y<374)return 29;    /* Святошин */
    if(x>=292&&x<340&&y>=292&&y<376)return 30;    /* Академмістечко */
    if(x>=440&&x<504&&y>=436&&y<480)return 31;    /* Либідська */
    if(x>=436&&x<504&&y>=474&&y<520)return 32;    /* Деміївська */
    if(x>=512&&x<574&&y>=596&&y<694)return 41;    /* Феофанія */
    if(x>=490&&x<572&&y>=514&&y<702)return 35;    /* Голосіївський ЛІС */
    if(x>=398&&x<472&&y>=538&&y<672)return 33;    /* Іподром • Теремки */
    if(x>=436&&x<572&&y>=690&&y<806)return 48;    /* Голосіївський нацпарк */
    if(x>=276&&x<344&&y>=540&&y<620)return 34;    /* Вишневе */
    if(x>=244&&x<324&&y>=654&&y<738)return 43;    /* Боярка */
    if(x>=284&&x<364&&y>=770&&y<856)return 44;    /* Васильків */
    if(x>=382&&x<468&&y>=226&&y<294)return 37;    /* Сирець • Виноградар */
    if(x>=326&&x<434&&y>=110&&y<240)return 47;    /* Пуща-Водиця */
    if(x>=580&&x<692&&y>=180&&y<288)return 14;    /* Троєщина */
    if(x>=580&&x<700&&y>=288&&y<432)return 8;     /* Лівий берег */
    if(x>=626&&x<764&&y>=426&&y<536)return 10;    /* Промзона */
    if(x>=694&&x<756&&y>=278&&y<330)return 20;    /* Рожни */
    if(x>=696&&x<794&&y>=246&&y<334)return 38;    /* Лісовий масив */
    if(x>=656&&x<750&&y>=516&&y<624)return 39;    /* Позняки */
    if(x>=726&&x<802&&y>=466&&y<574)return 19;    /* Харківський */
    if(x>=684&&x<774&&y>=616&&y<708)return 40;    /* Бортничі */
    if(x>=428&&x<520&&y>=8&&y<92)return 23;       /* Вишгород */
    if(x>=342&&x<422&&y>=30&&y<94)return 24;      /* Нові Петрівці */
    if(x>=292&&x<358&&y>=46&&y<112)return 18;     /* Пухівка */
    if(x>=240&&x<312&&y>=116&&y<184)return 22;    /* Мощун */
    if(x>=170&&x<260&&y>=98&&y<174)return 42;     /* Гостомель */
    if(x>=122&&x<208&&y>=176&&y<266)return 25;    /* Буча */
    if(x>=136&&x<218&&y>=274&&y<398)return 13;    /* Ірпінь */
    if(x>=742&&x<806&&y>=330&&y<414)return 26;    /* Бровари */
    if(x>=760&&x<806&&y>=596&&y<694)return 46;    /* Бориспіль */
    if(x>=712&&x<792&&y>=808&&y<890)return 45;    /* Українка */
    if(x>=592&&x<666&&y>=802&&y<866)return 27;    /* Трипілля */
    if(x>=552&&x<706&&y>=796&&y<898)return 21;    /* Трипільська гора */
    if(x<250)return 13;
    if(x>=742)return 17;
    if(y>=700&&x<438)return 13;
    if(y>=806&&x>=666)return 48;
    return 49;
  }
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)zone[idx(x,y)]=zoneAt(x,y);

  /* ---- масиви колізій ---- */
  for(let i=0;i<W*H;i++){if(ter[i]===T.water)blk[i]=2;}
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(x<2||y<2||x>=W-2||y>=H-2)blk[idx(x,y)]=4;}

  /* ============ 10. ЛОКАЦІЇ-ДОМІНАНТИ ============ */
  const LMS=[
    ['sophia_cath',466,330],['sophia_bell',475,333],
    ['golden_gate',487,349],
    ['maidan_col',503,381],['lachida',497,388],
    ['lavra_cath',524,412],['lavra_bell',532,408],['lavra_refect',525,422],['caves_chapel',531,426],
    ['st_andrew',482,342],
    ['motherland',532,456],['museum',524,461],
    ['gostyny',489,366],['samson',496,369],
    ['stadium',524,394],
    ['stadium2',626,246],
    ['chapel',158,332],
    ['chapel2',320,78],
    ['chapel3',378,56],
    ['mm13',445,318],
    ['radio_tower',457,333],['radio_tower',548,444],['radio_tower',598,418],['radio_tower',640,235],
    ['radio_tower',770,290],['radio_tower',620,850],['radio_tower',360,320],['radio_tower',445,575],
    ['radio_tower',320,590],['radio_tower',490,70],['radio_tower',150,335],['radio_tower',680,470],
  ];
  const lms=[];
  for(const[key,x,y]of LMS){
    const d=IB.LM[key];const wT=d.wT,dT=d.dT;
    for(let yy=y;yy<y+dT;yy++)for(let xx=x;xx<x+wT;xx++){if(inb(xx,yy)){ter[idx(xx,yy)]=T.concrete;blk[idx(xx,yy)]=3;}}
    lms.push({key,x,y,wT,dT,zone:zoneAt(x,y)});
  }

  /* ============ 11. БУДІВЛІ ============ */
  const props=[];
  let propId=0;
  function prop(t,x,y,o={}){
    const p={id:propId++,t,x:x+0.5,y:y+0.5,s:!!o.s,loot:o.loot||null,looted:false,meta:o.meta||null};
    props.push(p);return p;
  }
  const CATS={
    khrus:[3,2],khrus2:[3,2],panel9:[3,3],panel9b:[3,3],hist2:[3,2],hist2b:[3,2],hist2c:[3,2],hist3:[4,2],
    admin3:[4,2],admin4:[4,3],shop1:[3,1],shop2:[3,1],factory:[4,3],factory2:[4,3],garage:[1,1],
    khrus_dmg:[3,2],panel9_dmg:[3,3],hist_ruin:[2,1],
    dacha1:[3,2],dacha2:[3,2],dacha3:[3,2],
    panel_c1:[3,3],panel_c2:[3,3],panel_c3:[4,3],tower_g:[3,3],fnmarket:[5,3],vill1:[3,2],vill2:[2,2],
    retroA:[2,2],retroB:[2,2],retroC:[2,2],retroD:[3,2],retroE:[2,2],
    towerb1:[3,3],towerb2:[3,3],bhouse1:[2,2],bhouse2:[2,2],
    wood1:[2,2],wood2:[2,2],cottage_b:[2,2],panel_b1:[3,3],panel_b2:[3,3],panel_v1:[3,3],
  };
  const POOL={khrus:6,khrus2:4,panel9:4,panel9b:3,hist2:6,hist2b:4,hist2c:4,hist3:4,admin3:3,admin4:3,shop1:3,shop2:4,factory:4,factory2:4,garage:4,khrus_dmg:4,panel9_dmg:3,hist_ruin:3,dacha1:2,dacha2:2,dacha3:1,
    retroA:1,retroB:1,retroC:1,retroD:1,retroE:1,towerb1:2,towerb2:2,bhouse1:1,bhouse2:2,
    wood1:1,wood2:1,cottage_b:1,panel_b1:1,panel_b2:1,panel_v1:1};
  const GAS_RECTS=[{x:458,y:236,w:7,d:6},{x:638,y:348,w:7,d:6},{x:653,y:223,w:7,d:6},{x:148,y:298,w:7,d:6},{x:753,y:513,w:7,d:6},{x:723,y:308,w:7,d:6},{x:316,y:588,w:7,d:6},{x:766,y:373,w:7,d:6},{x:490,y:78,w:7,d:6}];
  const blds=[];
  function keepOut(x,y,w,d){
    if(x+w>438&&x<456&&y+d>312&&y<328)return true;
    for(const gr of GAS_RECTS){if(x+w>gr.x-1&&x<gr.x+gr.w+1&&y+d>gr.y-1&&y<gr.y+gr.d+1)return true;}
    return false;
  }
  function nearRoadOrWater(x,y,w,d){
    for(let yy=y-1;yy<=y+d;yy++)for(let xx=x-1;xx<=x+w;xx++){
      if(!inb(xx,yy))return true;
      const t=ter[idx(xx,yy)];
      if(t===T.road||t===T.water||t===T.rail||t===T.plaza||blk[idx(xx,yy)])return true;
    }
    return false;
  }
  function placeB(x,y,w,d,cat,z){
    if(x<3||y<3||x+w>W-3||y+d>H-3)return false;
    if(nearRoadOrWater(x,y,w,d))return false;
    if(keepOut(x,y,w,d))return false;
    for(let yy=y;yy<y+d;yy++)for(let xx=x;xx<x+w;xx++){if(blk[idx(xx,yy)])return false;}
    for(let yy=y;yy<y+d;yy++)for(let xx=x;xx<x+w;xx++){ter[idx(xx,yy)]=T.concrete;blk[idx(xx,yy)]=1;}
    const b={cat,x,y,wT:w,dT:d,zone:z,mural:false,var:ri(0,(POOL[cat]||1)-1)};
    blds.push(b);
    if((cat==='panel9'||cat==='panel9b'||cat==='panel_c1'||cat==='panel_c2')&&hsh(x,y,44)<0.3)b.mural=true;
    if((cat==='khrus'||cat==='khrus2')&&hsh(x,y,45)<0.12)b.mural=true;
    if(cat==='fnmarket')b.sign=0;
    else if(cat==='shop1'||cat==='shop2')b.sign=1+ri(0,IB.SPRG_NS-2);
    else if((cat==='hist2'||cat==='hist3'||cat==='admin3'||cat==='khrus')&&hsh(x,y,447)<0.4)b.sign=1+ri(0,IB.SPRG_NS-2);
    if(cat!=='garage'&&cat!=='fnmarket'&&!b.mural&&hsh(x,y,448)<0.38)b.graf=ri(0,IB.SPRG_NG-1);
    return b;
  }
  function lootProp(x,y){
    if(!inb(x,y)||blk[idx(x,y)])return;
    const t=ter[idx(x,y)];
    if(t===T.water||t===T.road)return;
    const r=hsh(x,y,60);
    if(r<0.2)prop('dumpster',x,y,{s:1,loot:'dumpster'});
    else if(r<0.34)prop('crate',x,y,{s:1,loot:'crate'});
    else if(r<0.42)prop('barrels',x,y,{s:1,loot:'barrels'});
  }
  function courtyard(x0,y0,w,d,z){
    for(let yy=y0;yy<y0+d;yy++)for(let xx=x0;xx<x0+w;xx++){
      if(!inb(xx,yy))continue;
      const i=idx(xx,yy);
      const t=ter[i];
      if(blk[i]||t===T.road||t===T.water||t===T.sidewalk||t===T.plaza||t===T.rail)continue;
      ter[i]=(z===3||z===4)?T.pave:T.dirt;
    }
    const cx2=(x0+w/2)|0,cy2=(y0+d/2)|0;
    const r=hsh(cx2,cy2,61);
    if(r<0.75&&inb(cx2,cy2)&&!blk[idx(cx2,cy2)])prop('bench',cx2,cy2,{s:1});
    if(r<0.55&&inb(cx2-2,cy2)&&!blk[idx(cx2-2,cy2)]){
      const tw=hsh(cx2,cy2,62);
      prop(tw<0.30?'tree_o':tw<0.50?'tree_o2':tw<0.66?'tree_b':tw<0.80?'tree_big':tw<0.90?'tree_a':'tree_p',cx2-2,cy2,{s:0});
    }
    if(r<0.62&&inb(cx2+2,cy2)&&!blk[idx(cx2+2,cy2)])prop('bush',cx2+2,cy2,{s:0});
    if(r>0.66&&(z===0||z===1||z===8||z===14)&&inb(cx2,cy2-1)&&!blk[idx(cx2,cy2-1)]){prop('swing',cx2,cy2-1,{s:1});prop('slide',cx2+1,cy2-1,{s:1});}
    if(r>0.52&&inb(x0,cy2)&&!blk[idx(x0,cy2)])prop('dumpster',x0,cy2,{s:1,loot:'dumpster'});
  }
  function district(x0,y0,x1,y1,z,cats,dens){
    for(let gy=y0;gy<y1-7;gy+=8)for(let gx=x0;gx<x1-7;gx+=8){
      const roll=hsh(gx,gy,771);
      const zc=zone[idx(M.min(W-1,gx+2),M.min(H-1,gy+2))];
      if(zc!==z)continue;
      if(roll>dens)continue;
      const list=cats;
      const res=(z===3||z===4);
      const pick=seed=>list[((hsh(gx,gy,seed)*list.length)|0)%list.length]||list[0];
      let n=0;
      if(z===10){
        const c0=pick(1772),d0=CATS[c0];
        placeB(gx+1,gy+1,d0[0],d0[1],c0,z);
        if(roll<0.72){const c1=pick(1773),d1=CATS[c1];placeB(gx+1,gy+5,d1[0],d1[1],c1,z);}
        if(roll>0.42)placeB(gx+6,gy+2,1,1,'garage',z);
        lootProp(gx+4,gy+4);
        continue;
      }
      if(roll<dens*0.52){
        const o=hsh(gx,gy,772);
        const cA=pick(1772),cB=pick(1773),cC=pick(1774);
        const dA=CATS[cA],dB=CATS[cB],dC=CATS[cC];
        if(o<0.25){
          if(placeB(gx,gy,dA[0],dA[1],cA,z))n++;
          if(placeB(gx+8-dB[0],gy,dB[0],dB[1],cB,z))n++;
          if(placeB(gx+2,gy+5,dC[0],dC[1],cC,z))n++;
          if(n>=2&&roll<dens*0.18){const cg=res?'shop1':'garage',dg=CATS[cg];placeB(gx+2,gy+7-dg[1],dg[0],dg[1],cg,z);}
          courtyard(gx+2,gy+2,4,3,z);
        } else if(o<0.5){
          if(placeB(gx,gy,dA[0],dA[1],cA,z))n++;
          if(placeB(gx+8-dB[0],gy,dB[0],dB[1],cB,z))n++;
          if(placeB(gx+2,gy+5,dC[0],dC[1],cC,z))n++;
          courtyard(gx+2,gy+2,4,3,z);
        } else if(o<0.75){
          if(placeB(gx,gy,dA[0],dA[1],cA,z))n++;
          if(placeB(gx,gy+4,dB[0],dB[1],cB,z))n++;
          if(placeB(gx+5,gy+2,dC[0],dC[1],cC,z))n++;
          courtyard(gx+3,gy,2,8,z);
        } else {
          if(placeB(gx,gy,dA[0],dA[1],cA,z))n++;
          if(placeB(gx,gy+4,dB[0],dB[1],cB,z))n++;
          if(placeB(gx+5,gy+5,dC[0],dC[1],cC,z))n++;
          courtyard(gx+2,gy+2,3,3,z);
        }
        lootProp(gx+2,gy+7);
        if(n===0){
          for(let tr=0;tr<3;tr++){
            const cat=list[ri(0,list.length-1)];
            const[w,d]=CATS[cat];
            if(placeB(gx+ri(0,7-w),gy+ri(0,7-d),w,d,cat,z))break;
          }
        }
      } else if(roll<dens*0.78){
        let x=gx;
        const shopC=res?['shop1','shop2','admin3']:['hist2','hist3','shop1'];
        for(let i=0;i<3&&x<gx+8;i++){
          const cat=(i===1&&roll<dens*0.74)?shopC[ri(0,shopC.length-1)]:list[ri(0,list.length-1)];
          const[w,d]=CATS[cat];
          if(placeB(x,gy+1,w,d,cat,z))x+=w+1; else x+=2;
        }
        courtyard(gx+1,gy+4,6,3,z);
      } else {
        const tall=res?'admin4':(z===19?(hsh(gx,gy,773)<0.5?'towerb1':'towerb2'):(z===15?'retroC':(hsh(gx,gy,773)<0.5?'panel9':'panel9b')));
        const[tW,tD]=CATS[tall];
        if(placeB(gx+2,gy+2,tW,tD,tall,z)){
          courtyard(gx+1,gy+1,6,1,z);
          courtyard(gx+1,gy+5,6,2,z);
        } else {
          const cat=list[ri(0,list.length-1)];
          const[w,d]=CATS[cat];
          placeB(gx+2,gy+2,w,d,cat,z);
        }
      }
    }
  }
  const DIST=[
    [438,192,528,300,0,['panel9','panel9b','khrus','khrus2','shop1','panel9_dmg'],0.95],
    [466,352,532,402,1,['hist2','hist2b','hist2c','hist3','shop1','shop2','hist_ruin'],0.95],
    [462,296,494,362,2,['hist2','hist3','hist2b','hist2c','admin3','hist_ruin','khrus'],0.93],
    [493,356,524,380,3,['admin4','admin3','shop2'],0.9],
    [490,372,518,396,4,['admin4','admin3'],0.9],
    [502,388,570,478,5,['admin3','khrus','panel9b','shop1'],0.88],
    [582,282,700,430,8,['panel9','panel9b','khrus','khrus2','shop2','panel9_dmg'],0.95],
    [628,428,760,532,10,['factory','factory2','garage','factory2','garage'],0.92],
    [412,368,458,452,11,['admin3','factory','garage','hist_ruin'],0.85],
    [588,182,688,285,14,['panel_c1','panel_c2','panel_c3','tower_g','khrus','shop1'],0.95],
    [500,300,532,352,15,['retroA','retroB','retroC','retroD','retroE','shop1'],0.9],
    [728,468,800,572,19,['towerb1','towerb2','bhouse1','bhouse2','admin3','shop2'],0.92],
    [398,290,462,372,28,['panel9','khrus','factory2','admin3','shop1'],0.95],
    [336,288,400,372,29,['panel9b','panel9','khrus','admin3','shop2','khrus2'],0.94],
    [292,292,338,374,30,['panel9','khrus2','panel9b','admin4','shop1'],0.92],
    [442,438,502,478,31,['admin4','panel9b','panel9','shop2'],0.92],
    [438,474,502,518,32,['khrus','panel9','shop1','khrus2'],0.92],
    [398,540,470,670,33,['panel9b','khrus','shop1'],0.88],
    [276,542,342,618,34,['cottage_b','vill1','wood2','vill2','dacha2'],0.9],
    [402,398,478,452,36,['panel9','khrus','admin3','shop1','khrus2'],0.92],
    [383,228,465,292,37,['panel9b','khrus','hist3','shop1'],0.9],
    [698,248,792,332,38,['panel9','panel_c1','shop1','khrus'],0.9],
    [658,518,748,622,39,['panel9b','panel_c1','tower_g','shop2','panel9'],0.92],
    [686,618,772,705,40,['vill1','vill2','wood1','dacha2'],0.86],
    [172,100,258,172,42,['vill1','vill2','wood1','wood2'],0.85],
    [246,656,322,736,43,['vill1','dacha2','cottage_b','wood1'],0.85],
    [286,772,362,852,44,['vill1','vill2','hist3','wood1'],0.85],
    [716,812,790,886,45,['panel_v1','vill1','cottage_b'],0.85],
    [745,332,806,412,26,['panel_b1','panel_b2','panel_v1','shop1','fnmarket'],0.92],
    [760,596,806,692,46,['vill1','panel_v1','wood1'],0.82],
    [125,180,205,262,25,['cottage_b','wood1','wood2','panel_b1','vill1'],0.88],
    [445,16,525,88,23,['panel_v1','vill1','cottage_b','wood1'],0.82],
    [345,32,418,94,24,['vill1','vill2','cottage_b'],0.8],
    [328,112,432,238,47,['wood1','wood2','vill2'],0.45],
  ];
  for(const d of DIST)district(d[0],d[1],d[2],d[3],d[4],d[5],d[6]);
  /* ДОБИВКА: друга прохідка зі зсувом сітки — у кварталах не лишається порожніх клітинок */
  for(const d of DIST)district(d[0]+4,d[1]+4,d[2]+4,d[3]+4,d[4],d[5],d[6]*0.72);
  /* села: ґрунтові вулички + хати вздовж */
  function village(x0,y0,x1,y1,z,cat1,cat2){
    for(let gy=y0;gy<y1;gy+=7)HR(gy,gy+1,x0,x1,drt);
    for(let gx=x0;gx<x1;gx+=7)VR(gx,gx+1,y0,y1,drt);
    for(let gy=y0;gy<y1-7;gy+=7)for(let gx=x0;gx<x1-7;gx+=7){
      if(zone[idx(M.min(W-1,gx+2),M.min(H-1,gy+2))]!==z)continue;
      if(hsh(gx,gy,774)<0.9){
        const dcs=[cat1,cat2,'dacha1','dacha3'];
        const spots=[[1,1],[5,1],[1,4],[5,4],[3,2],[1,2],[5,3]];
        let n=0;
        for(let si=0;si<5;si++){
          const sp=spots[(si+((hsh(gx,gy,775)*5)|0))%5];
          const cat=dcs[((hsh(gx+sp[0],gy+sp[1],776)*4)|0)%4];
          const dw=CATS[cat][0],dd=CATS[cat][1];
          const bx0=gx+sp[0],by0=gy+sp[1];
          if(bx0+dw>W-4||by0+dd>H-4)continue;
          if(placeB(bx0,by0,dw,dd,cat,z))n++;
        }
        if(n>0&&hsh(gx,gy,778)<0.55){
          for(let fx=gx;fx<gx+4;fx++){
            const py2=gy+6;
            if(inb(fx,py2)&&!blk[idx(fx,py2)]&&ter[idx(fx,py2)]!==T.dirt&&ter[idx(fx,py2)]!==T.road&&ter[idx(fx,py2)]!==T.water)prop('fence',fx,py2,{s:0});
          }
        }
        if(n>0)lootProp(gx+3,gy+6);
      }
    }
  }
  village(138,276,216,396,13,'dacha1','dacha2');
  village(140,326,214,352,13,'vill1','vill2');
  village(296,50,354,110,18,'vill1','vill2');
  village(698,280,754,328,20,'vill1','dacha2');
  village(244,118,306,182,22,'vill2','wood1');
  village(598,806,660,864,27,'vill1','wood2');
  /* великі коробки FN< */
  placeB(464,240,5,3,'fnmarket',0);
  placeB(616,306,5,3,'fnmarket',8);
  placeB(740,344,5,3,'fnmarket',26);
  placeB(420,416,5,3,'fnmarket',36);
  placeB(296,570,5,3,'fnmarket',34);
  /* КПІ: головні корпуси */
  placeB(400,322,4,3,'admin4',28);placeB(426,322,4,3,'admin3',28);placeB(406,342,4,2,'factory2',28);
  placeB(430,344,3,2,'khrus',28);placeB(398,300,4,2,'admin3',28);
  /* аеропорт Гостомель: ЗЛП, термінал, ангари */
  (function(){
    for(let y=118;y<=126;y++)for(let x=186;x<=262;x++){const i=idx(x,y);if(ter[i]===T.grass||ter[i]===T.field){ter[i]=T.sand;vrn[i]=0;}}
    placeB(206,130,4,3,'factory',42);
    placeB(228,130,4,3,'factory2',42);
    placeB(244,130,4,3,'factory',42);
    prop('wreck2',214,122,{s:1});prop('wreck1',236,122,{s:1});
    prop('tank',250,128,{s:1});prop('crate',210,126,{s:1,loot:'crate'});
    prop('barrels',246,126,{s:1,loot:'barrels'});
    prop('fence',186,127,{s:0});prop('fence',187,127,{s:0});prop('fence',188,127,{s:0});
  })();
  /* Трипільська ТЕС (Українка) */
  (function(){
    placeB(746,828,4,3,'factory',45);placeB(762,828,4,3,'factory2',45);placeB(750,840,4,3,'factory',45);
    prop('chimney',758,826,{s:1});prop('chimney',764,826,{s:1});prop('chimney',770,826,{s:1});
    prop('tank',744,838,{s:1});prop('tank',748,838,{s:1});
    prop('fpipe_h',754,844,{s:0});prop('fbox',756,838,{s:1,loot:'parts'});
  })();
  /* Вишгородська ГЕС */
  (function(){
    placeB(460,90,4,3,'factory',23);placeB(472,90,4,3,'factory2',23);placeB(484,90,4,2,'admin3',23);
    placeB(460,82,4,3,'factory2',23);
    prop('fpipe_h',468,94,{s:0});prop('fpipe_valve',470,96,{s:1});
    prop('tank',478,94,{s:1});prop('tank',482,94,{s:1});prop('chimney',492,90,{s:1});
    prop('fboiler',464,96,{s:1});prop('fbox',474,96,{s:1,loot:'parts'});
    prop('barrels',488,96,{s:1,loot:'barrels'});
  })();
  /* двері будинків */
  for(let bi=0;bi<blds.length;bi++){
    const b=blds[bi];
    if(b.cat==='garage'||b.cat==='hist_ruin')continue;
    const dx=b.x+((b.wT/2)|0), dy=b.y+b.dT;
    if(!inb(dx,dy))continue;
    const i=idx(dx,dy);
    if(blk[i]||ter[i]===T.road||ter[i]===T.water||ter[i]===T.plaza||ter[i]===T.rail)continue;
    const dp=prop('doorp',dx,dy,{s:0,meta:'enter'});
    dp.bld=bi;
    b.door={x:dx,y:dy};
    b.floors=IB.BLD_FLOORS(b);
    const res2=b.zone===0||b.zone===1||b.zone===8||b.zone===14||b.zone===15||['dacha1','dacha2','dacha3','khrus','khrus2','panel9','panel9b','panel_c1','panel_c2','panel_c3','tower_g','towerb1','towerb2','bhouse1','bhouse2','vill1','vill2','retroA','retroB','retroD','retroE','cottage_b','panel_b1','panel_b2','panel_v1','wood1','wood2'].indexOf(b.cat)>=0;
    if(!res2)continue;
    for(let xx=dx-1;xx<=dx+1;xx++)for(let yy=dy;yy<=dy+1;yy++){
      if(!inb(xx,yy))continue;
      const ii2=idx(xx,yy);
      if(blk[ii2]===0&&(ter[ii2]===T.grass||ter[ii2]===T.dirt||ter[ii2]===T.sidewalk))ter[ii2]=T.pave;
    }
    if(inb(dx,dy+1)&&blk[idx(dx,dy+1)]===0)prop('doormat',dx,dy+1,{s:0});
    if(inb(dx-2,dy+1)&&blk[idx(dx-2,dy+1)]===0&&hsh(dx,dy,7715)<0.5)prop('bench',dx-2,dy+1,{s:1});
    if(inb(dx+2,dy+1)&&blk[idx(dx+2,dy+1)]===0&&hsh(dx,dy,7716)<0.55)prop('lamp_b',dx+2,dy+1,{s:1});
    if(inb(dx+1,dy+1)&&blk[idx(dx+1,dy+1)]===0&&hsh(dx,dy,7717)<0.3)prop('pallet_r',dx+1,dy+1,{s:0});
    if(inb(dx-1,dy+1)&&blk[idx(dx-1,dy+1)]===0&&hsh(dx,dy,7718)<0.25)prop('crate',dx-1,dy+1,{s:1,loot:'crate'});
  }

  /* ============ 12. АЗС ============ */
  const GASST=[];
  function gasStation(gx,gy,zn){
    for(let yy=gy;yy<gy+6;yy++)for(let xx=gx;xx<gx+7;xx++){
      if(!inb(xx,yy))continue;const i=idx(xx,yy);
      if(ter[i]===T.water||ter[i]===T.road)continue;
      ter[i]=T.concrete;vrn[i]=0;blk[i]=1;
    }
    for(let yy=gy+1;yy<=gy+4;yy++)for(let xx=gx+1;xx<=gx+5;xx++)blk[idx(xx,yy)]=0;
    for(let xx=gx+2;xx<=gx+4;xx++){if(inb(xx,gy+5))blk[idx(xx,gy+5)]=0;}
    prop('gas_canopy',gx+3,gy+1,{s:0});
    prop('gas_pump',gx+1,gy+2,{s:1,meta:'pump'});
    prop('gas_pump',gx+4,gy+2,{s:1,meta:'pump'});
    prop('gas_sign',gx+6,gy+5,{s:1});
    prop('kiosk',gx+1,gy+5,{s:1,loot:'trunk'});
    prop('barrels',gx+5,gy+5,{s:1,loot:'barrels'});
    prop('lamp_b',gx+3,gy+4,{s:1});
    GASST.push({x:gx+3.5,y:gy+3,n:'АЗС • '+(IB.ZONES[zn]?IB.ZONES[zn].n:'')});
  }
  gasStation(458,236,0);gasStation(638,348,8);gasStation(653,223,14);gasStation(148,298,13);
  gasStation(753,513,19);gasStation(723,308,20);gasStation(316,588,34);gasStation(766,373,26);gasStation(490,78,23);

  /* ============ 13. ЛУТ-ТОЧКИ ТА ДЕКОР ============ */
  const put=[
    ['shelf',460,336,{s:1,loot:'market'}],['shelf',462,336,{s:1,loot:'market'}],
    ['bench',464,342,{s:1}],['fountain',461,340,{s:1}],['statue',465,343,{s:1}],
    ['hole',488,353,{s:0,loot:'gate'}],['hole',533,428,{s:0,loot:'caves'}],['hole',527,464,{s:0,loot:'museum'}],
    ['hole',497,371,{s:0,loot:'podil'}],['hole',484,345,{s:0,loot:'andrew'}],
    ['traff',500,366,{s:1}],['traff',510,367,{s:1}],['busstop',496,368,{s:1}],['busstop',508,364,{s:1}],
    ['barr',498,378,{s:1}],['barr',504,378,{s:1}],['barr',508,379,{s:1}],['sandbag',500,375,{s:1}],['sandbag',506,374,{s:1}],
    ['wreck1',496,372,{s:1}],['wreck2',506,372,{s:1}],['wreck1',510,373,{s:1}],
    ['barr',497,392,{s:1}],['sandbag',500,394,{s:1}],['wreck2',494,392,{s:1}],
    ['lamp_b',486,372,{s:1}],['kiosk',492,374,{s:1,loot:'crate'}],['bench',484,376,{s:1}],
    ['shelf',470,248,{s:1,loot:'pharmacy'}],['shelf',472,250,{s:1,loot:'pharmacy'}],['kiosk',471,249,{s:1}],
    ['swing',464,242,{s:1}],['slide',466,243,{s:1}],['bench',465,245,{s:1}],['wreck1',463,244,{s:1}],
    ['dumpster',461,246,{s:1,loot:'dumpster'}],
    ['barrels',512,232,{s:1,loot:'barrels'}],['barrels',514,232,{s:1,loot:'barrels'}],['tank',510,230,{s:1}],
    ['fountain',598,420,{s:0}],['bench',596,422,{s:1}],['bench',600,422,{s:1}],['campfire',598,423,{s:0}],
    ['tent_a',596,418,{s:1}],['tent_b',601,419,{s:1}],['tent_c',599,425,{s:1}],
    ['bench',628,238,{s:1}],['tree_b',632,238,{s:0}],['swing',629,236,{s:1}],['dumpster',637,240,{s:1,loot:'dumpster'}],
    ['traff',621,246,{s:1}],['busstop',624,247,{s:1}],['kiosk',640,248,{s:1,loot:'crate'}],
    ['pipe',672,466,{s:1}],['pipe',678,472,{s:1}],['chimney',668,458,{s:1}],['chimney',684,452,{s:1}],
    ['tank',676,464,{s:1}],['tank',686,470,{s:1}],['vent',674,478,{s:1}],['cone',682,482,{s:1}],
    ['wreck1',670,472,{s:1}],['wreck2',692,468,{s:1}],['dumpster',686,460,{s:1,loot:'dumpster'}],
    ['vent',436,394,{s:1}],['fence',440,390,{s:1}],['wreck2',430,392,{s:1}],
    ['ship_cargo',652,590,{s:0}],['boat_tug',648,600,{s:0}],['buoy',612,300,{s:0}],['buoy',630,420,{s:0}],
    ['buoy',618,520,{s:0}],['boat_row',600,430,{s:0}],['buoy',570,250,{s:0}],
    ['planks_r',374,150,{s:0}],['planks_r',374,152,{s:0}],['pallet_r',378,182,{s:0}],['boat_row',372,183,{s:0}],
    ['well',314,66,{s:1,loot:'well'}],['kiosk',306,64,{s:1,loot:'crate'}],['bench',315,63,{s:1}],['bench',312,68,{s:1}],
    ['boat_row2',316,86,{s:0}],['boat_fish',322,88,{s:0}],['fence',304,70,{s:0}],['fence',305,70,{s:0}],
    ['lamp_b',307,60,{s:1}],['cache',298,68,{s:1,loot:'cache'}],
    ['well',722,298,{s:1,loot:'well'}],['kiosk',714,296,{s:1,loot:'crate'}],['bench',723,296,{s:1}],
    ['cache',710,306,{s:1,loot:'cache'}],['lamp_b',716,298,{s:1}],
    ['well',270,148,{s:1,loot:'well'}],['bench',272,146,{s:1}],['cache',262,152,{s:1,loot:'cache'}],
    ['kiosk',146,330,{s:1}],['cache',151,334,{s:1,loot:'cache'}],['cache',145,336,{s:1,loot:'cache'}],
    ['bench',150,330,{s:1}],['swing',145,333,{s:1}],['slide',146,333,{s:1}],
    ['wreck1',153,327,{s:1}],['dumpster',144,331,{s:1,loot:'dumpster'}],['barr',151,330,{s:1}],
    ['fence',146,335,{s:0}],['fence',147,335,{s:0}],['fence',148,335,{s:0}],
    ['tent_a',612,830,{s:1}],['tent_b',618,832,{s:1}],['tent_c',614,838,{s:1}],['campfire',615,835,{s:0}],
    ['pallet_r',610,834,{s:0}],['planks_r',622,834,{s:0}],['barrels',608,832,{s:1,loot:'barrels'}],
    ['cache',606,836,{s:1,loot:'cache'}],['mtn_rock',626,828,{s:1}],['mtn_rock2',600,826,{s:1}],['mtn_rock3',630,840,{s:1}],
    ['light_d',458,96,{s:1}],['light_d',480,96,{s:1}],['barr_s',470,96,{s:1}],['kiosk',462,100,{s:1,loot:'crate'}],
    ['sandbag',208,128,{s:1}],['barr',212,128,{s:1}],['light_d',230,128,{s:1}],
    ['bench',532,632,{s:1}],['tree_big',536,638,{s:0}],['kiosk',530,636,{s:1,loot:'crate'}],
    ['bench',744,486,{s:1}],['traff',730,480,{s:1}],['busstop',734,481,{s:1}],['dumpster',754,490,{s:1,loot:'dumpster'}],
    ['bench',690,540,{s:1}],['fountain',692,542,{s:1}],
    ['bench_r',512,320,{s:1}],['light_d',510,318,{s:1}],['awning_r',518,314,{s:0}],['pallet_r',523,322,{s:0}],['barr_s',516,326,{s:1}],
    ['tree_a',524,316,{s:0}],['bush',508,322,{s:0}],['kiosk',514,324,{s:1,loot:'crate'}],
  ];
  for(const[t,x,y,o]of put)prop(t,x,y,o||{});

  /* ---- БАЗА ВВ13 • КПІ: укріплення ---- */
  const BASE={x:446.5,y:322.6,r:6.5};
  prop('sandbag',442,318,{s:1});prop('sandbag',450,319,{s:1});prop('sandbag',443,321,{s:0});
  prop('barr',442,320,{s:1});prop('barr',450,321,{s:1});prop('tank',441,323,{s:1});
  prop('cache',448,323,{s:0,loot:'crate'});prop('dumpster',440,320,{s:1,loot:'dumpster'});
  prop('lamp_b',444,322,{s:1});prop('lamp_b',449,323,{s:1});prop('flag',447,321,{s:0});
  prop('doorp',446,321,{s:0,meta:'vv13'});

  /* ---- РУЛОН ҐРУНТУ: у міських зонах не лишається «голої» трави, поля — рілля ---- */
  for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){
    const i=idx(x,y);
    if(ter[i]!==T.grass||blk[i])continue;
    const z=zone[i];
    if(z===49){if(hsh(x,y,981)<0.6)ter[i]=T.field;continue;}
    if(z===0||z===1||z===2||z===3||z===4||z===5||z===8||z===10||z===11||z===14||z===15||z===19||z===26||z===28||z===29||z===30||z===31||z===32||z===33||z===34||z===36||z===37||z===38||z===39||z===40||z===42||z===43||z===44||z===45||z===46||z===23){
      const r=hsh(x,y,980);
      if(r<0.3)ter[i]=T.park;
      else if(r<0.44)ter[i]=T.dirt;
    }
  }

  /* ============ 14. ДЕРЕВА ============ */
  for(let y=4;y<H-4;y+=2)for(let x=4;x<W-4;x+=2){
    if(ter[idx(x,y)]!==T.grass||blk[idx(x,y)])continue;
    const r=hsh(x,y,808);
    const z=zone[idx(x,y)];
    if(z===35||z===48||z===41){
      if(r<0.20)prop('pine',x,y,{s:0});
      else if(r<0.32)prop('tree_s',x,y,{s:0});
      else if(r<0.42)prop('tree_big',x,y,{s:0});
      else if(r<0.50)prop('tree_o2',x,y,{s:0});
      else if(r<0.58)prop('bush',x,y,{s:0});
      continue;
    }
    if(z===47){
      if(r<0.30)prop('pine',x,y,{s:0});
      else if(r<0.42)prop('tree_s',x,y,{s:0});
      else if(r<0.50)prop('tree_o2',x,y,{s:0});
      else if(r<0.58)prop('bush',x,y,{s:0});
      continue;
    }
    if(z===17){
      if(r<0.28)prop('pine',x,y,{s:0});
      else if(r<0.40)prop('tree_s',x,y,{s:0});
      else if(r<0.48)prop('tree_o2',x,y,{s:0});
      else if(r<0.56)prop('bush',x,y,{s:0});
      continue;
    }
    if(z===13){
      if(r<0.18)prop('pine',x,y,{s:0});
      else if(r<0.28)prop('tree_s',x,y,{s:0});
      else if(r<0.34)prop('tree_big',x,y,{s:0});
      else if(r<0.42)prop('tree_o2',x,y,{s:0});
      else if(r<0.48)prop('bush',x,y,{s:0});
      continue;
    }
    if(z===18||z===20||z===22||z===27||z===25||z===40){
      if(r<0.14){const tw=hsh(x,y,821);prop(tw<0.3?'tree_a':tw<0.6?'tree_b':tw<0.85?'tree_o2':'tree_big',x,y,{s:0});}
      else if(r<0.20)prop('bush',x,y,{s:0});
      continue;
    }
    if(z===21){
      if(r<0.05)prop('pine',x,y,{s:0});
      else if(r<0.09)prop('tree_s',x,y,{s:0});
      else if(r<0.115)prop('mtn_rock3',x,y,{s:1});
      else if(r<0.13)prop('bush',x,y,{s:0});
      continue;
    }
    if(z===49){
      /* поля області: не порожні — поодинокі дерева, кущі, ГАЇ-КЛУЧКИ */
      if(r<0.06)prop(hsh(x,y,818)<0.5?'tree_o':'tree_p',x,y,{s:0});
      else if(r<0.078)prop('bush',x,y,{s:0});
      else if(r<0.081)prop('mtn_rock3',x,y,{s:1});
      else if(hsh(x,y,838)<0.022){
        for(let gy2=-2;gy2<=2;gy2++)for(let gx2=-2;gx2<=2;gx2++){
          const gx3=x+gx2*2,gy3=y+gy2*2;
          if(inb(gx3,gy3)&&ter[idx(gx3,gy3)]===T.grass&&!blk[idx(gx3,gy3)]&&hsh(gx3,gy3,839)<0.72)prop(hsh(gx3,gy3,840)<0.5?'pine':'tree_s',gx3,gy3,{s:0});
        }
      }
      continue;
    }
    if(z===9||z===12||z===16)continue;
    const p=(z===5||z===10)?0.07:0.05;
    if(r<p){const tw=hsh(x,y,818);prop(tw<0.38?'tree_o':tw<0.58?'tree_o2':tw<0.72?'tree_b':tw<0.84?'tree_big':tw<0.92?'tree_p':'tree_a',x,y,{s:0});}
    else if(r<p+0.022)prop('bush',x,y,{s:0});
    else if(r<p+0.03&&(z===10||z===11))prop('dead',x,y,{s:0});
  }
  for(let y=210;y<=340;y++)for(let x=526;x<=562;x+=2){
    if(ter[idx(x,y)]!==T.grass||blk[idx(x,y)])continue;
    const r=hsh(x,y,931);
    if(r<0.22)prop(hsh(x,y,932)<0.5?'tree_b':'tree_a',x,y,{s:0});
    else if(r<0.27)prop('bush',x,y,{s:0});
  }
  for(let y=385;y<=510;y++)for(let x=560;x<=648;x+=2){
    if(!inb(x,y))continue;
    if(zone[idx(x,y)]!==9||ter[idx(x,y)]!==T.grass||blk[idx(x,y)])continue;
    const r=hsh(x,y,933);
    if(r<0.24)prop(hsh(x,y,934)<0.5?'tree_a':'tree_o2',x,y,{s:0});
    else if(r<0.30)prop('bush',x,y,{s:0});
  }
  /* вітрозахисні смуги та гаї по полях: жодних порожніх полів */
  for(let y=8;y<H-8;y+=2)for(let x=8;x<W-8;x+=2){
    const i2=idx(x,y);
    if(ter[i2]!==T.field||blk[i2])continue;
    const z2=zone[i2];
    if(z2!==49&&z2!==21&&z2!==12&&z2!==17)continue;
    const nearRoad=[[1,0],[-1,0],[0,1],[0,-1],[2,0],[-2,0],[0,2],[0,-2]].some(([ddx,ddy])=>inb(x+ddx,y+ddy)&&ter[idx(x+ddx,y+ddy)]===T.road);
    if(nearRoad&&hsh(x,y,845)<0.5)prop('pine',x,y,{s:0});
    else if(hsh(x,y,846)<0.05)prop(hsh(x,y,847)<0.6?'tree_o2':'tree_b',x,y,{s:0});
  }
  for(let y=6;y<H-6;y+=5)for(let x=6;x<W-6;x+=5){
    if(ter[idx(x,y)]!==T.sidewalk||blk[idx(x,y)])continue;
    if(hsh(x,y,909)<0.5)prop(hsh(x,y,910)<0.5?'lamp':'lamp_b',x,y,{s:1});
  }

  /* ============ 15. МЕТРО: ВХОДИ НА ПОВЕРХНЮ ============ */
  for(const st of IB.MSTATIONS){
    if(!inb(st.x,st.y))continue;
    prop('metro_m',st.x,st.y,{s:1,meta:st.n});
    blk[idx(st.x,st.y)]=0;
    st.enter={x:st.x,y:st.y};
  }
  const passages=[
    {a:[498,388],b:[508,378],n:'ПІДЗЕМНИЙ ПЕРЕХІД — МАЙДАН'},
    {a:[502,366],b:[494,360],n:'ПІДЗЕМНИЙ ПЕРЕХІД — ХРЕЩАТИК'},
    {a:[504,376],b:[510,386],n:'ПІДЗЕМНИЙ ПЕРЕХІД — ПОДІЛ'},
    {a:[438,388],b:[434,396],n:'ПІДЗЕМНИЙ ПЕРЕХІД — ВОКАЗАЛ'},
  ];
  for(const p of passages){prop('stairs',p.a[0],p.a[1],{s:0,meta:'pass'});prop('stairs',p.b[0],p.b[1],{s:0,meta:'pass'});}

  /* ============ 16. СХОВАНКИ / NPC / ВЕЖІ ============ */
  const safes=[
    {x:468,y:248,n:'КВАРТИРА ВІКТОРА',z:'ОБОЛОНЬ'},
    {x:498,y:376,n:'ПОДІЛЬСЬКИЙ ПІДВАЛ',z:'ПОДІЛ'},
    {x:466,y:346,n:'СТАРИЙ СКЛАД БІЛЯ ЗОЛОТИХ ВОРІТ',z:'СТАРЕ МІСТО'},
    {x:598,y:424,n:'ТАБІР НА ГІДРОПАРКУ',z:'ГІДРОПАРК'},
    {x:628,y:326,n:'КВАРТИРА НА ЛІВОБЕРЕЖЖІ',z:'ЛІВИЙ БЕРЕГ'},
    {x:668,y:472,n:'СКЛАД У ПРОМЗОНІ',z:'ПРОМЗОНА'},
    {x:428,y:398,n:'ГАРАЖ БІЛЯ ВОКАЗАЛУ',z:'ВОКАЗАЛ'},
    {x:638,y:238,n:'БУНКЕР ТРОЄЩИНИ',z:'ТРОЄЩИНА'},
    {x:152,y:334,n:'ДАЧА В ІРПНІ',z:'ІРПІНЬ'},
    {x:180,y:362,n:'СЕЛИЩСЬКА ХАТА',z:'ІРПІНЬ'},
    {x:302,y:70,n:'ХАТА В ПУХІВЦІ',z:'ПУХІВКА'},
    {x:722,y:304,n:'КОТРИЦЯ НА РОЖНАХ',z:'РОЖНИ'},
    {x:615,y:836,n:'СТОЯНКА В ГОРАХ',z:'ТРИПІЛЬСЬКА ГОРА'},
    {x:468,y:455,n:'ПІДВАЛ НА ЛИБІДСЬКІЙ',z:'ЛИБІДСЬКА'},
    {x:458,y:492,n:'КВАРТИРА НА ДЕМІЇВСЬКІЙ',z:'ДЕМІЇВСЬКА'},
    {x:305,y:580,n:'КОТЕДЖ У ВИШНЕВОМУ',z:'ВИШНЕВЕ'},
    {x:486,y:74,n:'НАСОСНА ГЕС',z:'ВИШГОРОД'},
    {x:718,y:652,n:'ХАТА У БОРТНИЧАХ',z:'БОРТНИЧІ'},
    {x:766,y:384,n:'КВАРТИРА В БРОВАРАХ',z:'БРОВАРИ'},
  ];
  for(const s of safes)prop('cache',s.x,s.y,{s:0,meta:'safe'});
  const npcs=[
    {x:495.5,y:372.5,n:'ВАЛЕНТИНА — ТОРГОВКА',role:'trader'},
    {x:597.5,y:420.5,n:'СЕРГІЙ — ТАБІР',role:'camp'},
    {x:600.5,y:424.5,n:'ОЛЯ — МЕДСЕСТРА',role:'medic'},
    {x:560.5,y:452.5,n:'ПАТОН — ВАРТОВИЙ МОСТУ',role:'guard'},
    {x:630.5,y:330.5,n:'ГАНЯ — ЛІВОБЕРЕЖЖЯ',role:'trader2'},
    {x:316.5,y:65.5,n:'МІКОЛА — РИБАЛКА З ПУХІВКИ',role:'trader2'},
    {x:616.5,y:838.5,n:'ОЛЕКСІЙ — СТОЯНКА В ГОРАХ',role:'camp'},
    {x:307.5,y:588.5,n:'ВАСИЛЬ — ГОСПОДАР З ВИШНЕВОГО',role:'trader2'},
    {x:443.5,y:574.5,n:'ГРИЦЬКО — СТАРТА НА ІПОДРОМІ',role:'camp'},
  ];
  const towers=[
    {x:457,y:333,n:'ВИШКА СТАРОГО МІСТА'},{x:598,y:418,n:'ВИШКА ГІДРОПАРКУ'},{x:548,y:444,n:'ВИШКА ПЕЧЕРСЬКА'},
    {x:640,y:235,n:'ВИШКА ТРОЄЩИНИ'},{x:770,y:290,n:'ВИШКА БРОВАРСЬКИХ ЛІСІВ'},{x:620,y:850,n:'ВИШКА ТРИПІЛЬСЬКОЇ ГОРИ'},
    {x:360,y:320,n:'ВИШКА СВЯТОШИНА'},{x:445,y:575,n:'ВИШКА ІПОДРОМУ'},{x:320,y:590,n:'ВИШКА ВИШНЕВОГО'},
    {x:490,y:70,n:'ВИШКА ГЕС • ВИШГОРОД'},{x:150,y:335,n:'ВИШКА ІРПІНЯ'},{x:680,y:470,n:'ВИШКА ДАРНИЦЯ'},
  ];
  for(const t of towers)prop('radio_tower',t.x,t.y,{s:1});

  /* ============ 17. АВТО ============ */
  const CARS=IB.SPR.CARS;
  const cars=[];
  function addCar(mdl,x,y,dir,drivable,fuel,hp){
    const vr=hsh(x*7+y,3,715)<0.42?(hsh(x,y,716)<0.5?'a':'b'):null;
    cars.push({mdl,var:vr,x:x+0.5,y:y+0.5,dir,drivable,fuel,hp,broken:!drivable,looted:false});
  }
  function curbOff(x,y,dir,hw,side){
    const dv=[[1,0],[-1,0],[0,1],[0,-1]][dir];
    const p=side===-1?[dv[1],-dv[0]]:[-dv[1],dv[0]];
    let r=0;while(r<5&&inb(x+p[0]*(r+1),y+p[1]*(r+1))&&ter[idx(x+p[0]*(r+1),y+p[1]*(r+1))]===T.road&&!brg[idx(x+p[0]*(r+1),y+p[1]*(r+1))])r++;
    let l=0;while(l<5&&inb(x-p[0]*(l+1),y-p[1]*(l+1))&&ter[idx(x-p[0]*(l+1),y-p[1]*(l+1))]===T.road&&!brg[idx(x-p[0]*(l+1),y-p[1]*(l+1))])l++;
    const hi=r+0.5-hw-0.07, lo=hw+0.07-(l+0.5);
    return [p,Math.max(lo,hi)];
  }
  addCar('vaz',466,244,0,true,45,95);
  addCar('truck',510,228,1,true,60,120);
  const MDLS=['vaz','lanos','skoda','taxi','suv','vaz','lanos','truck','vaz','police','skoda','van','lanos','delivery','taxi','ambulance'];
  let carN=2;
  outer:
  for(let y=8;y<H-8;y+=5)for(let x=8;x<W-8;x+=5){
    if(carN>=130)break outer;
    if(ter[idx(x,y)]!==T.road||brg[idx(x,y)]||hsh(x,y,707)>0.34)continue;
    let rm=0;
    const isr=(xx,yy)=>inb(xx,yy)&&(ter[idx(xx,yy)]===T.road);
    if(isr(x,y-1))rm|=1; if(isr(x+1,y))rm|=2; if(isr(x,y+1))rm|=4; if(isr(x-1,y))rm|=8;
    if(rm===15||rm===16||rm===0)continue;
    const vert=(rm&1||rm&4)&&!(rm&2||rm&8);
    const horiz=(rm&2||rm&8)&&!(rm&1||rm&4);
    const dir=vert?(hsh(x,y,709)<0.5?1:3):(horiz?(hsh(x,y,710)<0.5?0:2):(hsh(x,y,711)<0.5?0:2));
    const mdl=MDLS[ri(0,MDLS.length-1)];
    const[cp,off]=curbOff(x,y,dir,CARS[mdl].wt*0.5);
    addCar(mdl,x+0.5+cp[0]*off,y+0.5+cp[1]*off,dir,hsh(x,y,712)<0.6,15+M.round(55*hsh(x,y,713)),70+M.round(30*hsh(x,y,714)));
    carN++;
  }
  addCar('lanos',500,368,0,false,0,0);addCar('skoda',505,373,2,true,35,88);
  addCar('skoda',528,400,1,true,50,110);addCar('vaz',546,404,0,false,0,0);
  addCar('truck',668,456,0,true,70,140);addCar('skoda',604,330,0,true,40,90);
  addCar('vaz',148,320,1,true,30,80);addCar('skoda',170,300,1,true,25,75);
  addCar('lanos',196,150,1,true,20,70);
  addCar('vaz',628,240,1,true,40,90);addCar('suv',650,230,1,true,45,100);
  addCar('lanos',752,486,1,true,35,80);addCar('vaz',770,382,1,true,30,75);addCar('skoda',772,566,1,true,30,70);
  addCar('vaz',298,580,0,true,30,80);addCar('skoda',320,600,0,true,25,75);addCar('lanos',310,700,2,false,0,0);
  addCar('suv',464,590,1,true,35,80);addCar('vaz',458,650,1,true,25,70);
  function carFits(x,y,dir,lt,wt){
    const dv=[[1,0],[-1,0],[0,1],[0,-1]][dir];
    const px=-dv[1],py=dv[0],hl=lt*0.5,hw=wt*0.5+0.1;
    for(const[sa,sb]of[[hl,0],[-hl,0],[0,hw],[0,-hw],[hl,hw],[hl,-hw],[-hl,hw],[-hl,-hw],[0,0]]){
      const tx=(x+dv[0]*sa+px*sb)|0,ty=(y+dv[1]*sa+py*sb)|0;
      if(!inb(tx,ty)||blk[idx(tx,ty)]||ter[idx(tx,ty)]===T.water||ter[idx(tx,ty)]===T.rail)return false;
    }
    return true;
  }
  for(const c of cars){
    const spec=CARS[c.mdl],cx0=c.x|0,cy0=c.y|0;
    if(!carFits(c.x,c.y,c.dir,spec.lt,spec.wt)){
      let done=false;
      for(let rr=1;rr<=3&&!done;rr++){
        for(let yy=cy0-rr;yy<=cy0+rr&&!done;yy++)for(let xx=cx0-rr;xx<=cx0+rr&&!done;xx++){
          if(!inb(xx,yy))continue;
          const fx=xx+0.5,fy=yy+0.5;
          if(carFits(fx,fy,c.dir,spec.lt,spec.wt)){c.x=fx;c.y=fy;done=true;}
        }
      }
      if(!done){c.x=cx0+0.5;c.y=cy0+0.5;}
    }
    const sx0=c.x|0,sy0=c.y|0;
    if(inb(sx0,sy0)&&ter[idx(sx0,sy0)]===T.road&&!brg[idx(sx0,sy0)]){
      for(const side of [1,-1]){
        const[cp2,off2]=curbOff(sx0,sy0,c.dir,spec.wt*0.5,side);
        const fx2=sx0+0.5+cp2[0]*off2, fy2=sy0+0.5+cp2[1]*off2;
        if(carFits(fx2,fy2,c.dir,spec.lt,spec.wt)){c.x=fx2;c.y=fy2;break;}
      }
    }
  }
  for(const p of props){if(p.s&&inb(p.x|0,p.y|0)){if(blk[idx(p.x|0,p.y|0)]===0)blk[idx(p.x|0,p.y|0)]=1;}}

  /* ---- ГАРАНТОВАНІ ЧИСТІ ЗОНИ ---- */
  function clearArea(cx,cy,r){
    for(let yy=Math.max(1,Math.floor(cy-r));yy<=Math.min(H-2,Math.ceil(cy+r));yy++)
    for(let xx=Math.max(1,Math.floor(cx-r));xx<=Math.min(W-2,Math.ceil(cx+r));xx++){
      const i=idx(xx,yy);
      if(ter[i]===T.water)continue;
      if(blk[i]===4)continue;
      if(blk[i])blk[i]=0;
    }
  }
  for(let yy=245;yy<=252;yy++)for(let xx=462;xx<=470;xx++){const i=idx(xx,yy);if(ter[i]===T.grass&&blk[i]===0)ter[i]=T.dirt;}
  clearArea(467.5,249.5,2.6);
  for(const s of safes)clearArea(s.x+0.5,s.y+0.5,2.2);
  for(const st of IB.MSTATIONS)clearArea(st.x+0.5,st.y+0.5,2.4);
  for(const gs of GASST)clearArea(gs.x,gs.y+3.8,2.4);
  clearArea(313.5,67.5,3.0);
  for(const p of passages){clearArea(p.a[0]+0.5,p.a[1]+0.5,1.6);clearArea(p.b[0]+0.5,p.b[1]+0.5,1.6);}
  for(const n of npcs)clearArea(n.x,n.y,1.6);
  for(const c of cars)clearArea(c.x,c.y,0.55);
  for(const l of lms){
    clearArea(l.x+l.wT/2,l.y-1,1.8);
    clearArea(l.x-1,l.y+l.dT/2,1.8);
    clearArea(l.x+l.wT+0.5,l.y+l.dT/2,1.8);
  }
  for(let yy=318;yy<=320;yy++)for(let xx=445;xx<=448;xx++){const ii=idx(xx,yy);if(inb(xx,yy)){blk[ii]=1;ter[ii]=T.concrete;}}
  for(let xx=444;xx<=451;xx++){const ii=idx(xx,321);if(inb(xx,321))blk[ii]=0;}

  /* ---- ФІНАЛЬНА ПЕРЕВІРКА ПРОХІДНОСТІ: будівлі, двері яких недосяжні (запечатані дворами),
     стають декорацією без входу — гравець ніколи не бачить двері, до яких не дійти ---- */
  (function(){
    const sp={x:467,y:249};
    const seen=new Uint8Array(W*H);
    const qq=[[sp.x,sp.y]];seen[idx(sp.x,sp.y)]=1;
    while(qq.length){
      const[cx2,cy2]=qq.pop();
      for(const[ddx,ddy]of[[1,0],[-1,0],[0,1],[0,-1]]){
        const nx2=cx2+ddx,ny2=cy2+ddy;
        if(!inb(nx2,ny2))continue;
        const i2=idx(nx2,ny2);
        if(seen[i2]||blk[i2]!==0)continue;
        seen[i2]=1;qq.push([nx2,ny2]);
      }
    }
    for(let bi2=blds.length-1;bi2>=0;bi2--){
      const b=blds[bi2];
      if(!b.door)continue;
      let ok=false;
      for(let yy=b.door.y;yy<=b.door.y+1&&!ok;yy++)for(let xx=b.door.x-1;xx<=b.door.x+1&&!ok;xx++){
        if(inb(xx,yy)&&seen[idx(xx,yy)])ok=true;
      }
      if(!ok){
        for(let pi2=props.length-1;pi2>=0;pi2--){
          const p2=props[pi2];
          if(p2.bld===bi2||(p2.meta==='enter'&&(p2.x|0)===b.door.x&&(p2.y|0)===b.door.y))props.splice(pi2,1);
        }
        delete b.door;delete b.floors;
      }
    }
  })();

  /* ============ 18. МІНІКАРТА ============ */
  const mm=IB.mk(W,H);const g=mm.g;
  const MC={[T.grass]:'#1c3a1e',[T.park]:'#225028',[T.field]:'#3e4422',[T.sidewalk]:'#3a3f4a',[T.pave]:'#40444e',[T.cobble]:'#3a3830',
    [T.concrete]:'#2e3138',[T.plaza]:'#4e2a20',[T.rubble]:'#2e3138',[T.dirt]:'#3a3228',[T.sand]:'#565638',[T.rail]:'#40404a',[T.water]:'#1c3860',[T.road]:'#4c4c55',[T.rock]:'#43474f'};
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){g.fillStyle=MC[ter[idx(x,y)]]||'#1c3a1e';g.fillRect(x,y,1,1);}
  for(const b of blds){g.fillStyle='#5a606c';g.fillRect(b.x,b.y,b.wT,b.dT);}
  for(const l of lms){g.fillStyle='#f0d050';g.fillRect(l.x,l.y,l.wT,l.dT);}
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(elev[idx(x,y)]>=2){g.fillStyle='#ffffff10';g.fillRect(x,y,1,1);}}

  /* ---- road mask ---- */
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    if(ter[idx(x,y)]!==T.road)continue;
    let m=0;
    const isr=(x,y)=>inb(x,y)&&(ter[idx(x,y)]===T.road);
    if(isr(x,y-1))m|=1; if(isr(x+1,y))m|=2; if(isr(x,y+1))m|=4; if(isr(x-1,y))m|=8;
    rdm[idx(x,y)]=m;
  }
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const i=idx(x,y);
    if(rdm[i]!==15)continue;
    const n15=(dx,dy)=>inb(x+dx,y+dy)&&rdm[idx(x+dx,y+dy)]===15;
    if(n15(0,-1)||n15(0,1)||n15(-1,0)||n15(1,0))rdm[i]=16;
  }

  const world={W,H,ter,vrn,rdm,elev,zone,blk,brg,blds,lms,props,cars,stations:IB.MSTATIONS,passages,safes,npcs,towers,mm,base:BASE,gas:GASST,
    bridges:BRIDGES,ridx:idx,inb,clearArea,
    lake:{x:514.5,y:256.5,n:'ОЗЕРО ВЕРБНЕ'},
    mtn:{x:615,y:836,n:'СТОЯНКА В ГОРАХ'},
    villages:[{x:320,y:78,n:'СЕЛО ПУХІВКА'},{x:722,y:300,n:'СЕЛО РОЖНИ'},{x:628,y:832,n:'СЕЛО ТРИПІЛЛЯ'},{x:172,y:220,n:'БУЧА'},{x:772,y:370,n:'БРОВАРИ'}],
    freeSpot:(x,y,maxR=6)=>{
      x|=0;y|=0;
      if(!inb(x,y))return {x:M.max(3,M.min(W-4,x)),y:M.max(3,M.min(H-4,y))};
      if(!blk[idx(x,y)]&&ter[idx(x,y)]!==T.water)return {x:x+0.5,y:y+0.5};
      for(let r=1;r<=maxR;r++){
        let best=null,bd=1e9;
        for(let yy=y-r;yy<=y+r;yy++)for(let xx=x-r;xx<=x+r;xx++){
          if(!inb(xx,yy)||blk[idx(xx,yy)]||ter[idx(xx,yy)]===T.water)continue;
          const d=(xx-x)*(xx-x)+(yy-y)*(yy-y);
          if(d<bd){bd=d;best={x:xx+0.5,y:yy+0.5};}
        }
        if(best)return best;
      }
      return null;
    },
    zoneAt:(x,y)=>inb(x|0,y|0)?zone[idx(x|0,y|0)]:0,
    zoneName:z=>IB.ZONES[z]?IB.ZONES[z].n:'—',
    danger:z=>IB.ZONES[z]?IB.ZONES[z].d:0,
    elevAt:(x,y)=>inb(x|0,y|0)?elev[idx(x|0,y|0)]:0,
    solid:(x,y)=>{x|=0;y|=0;if(!inb(x,y))return true;return blk[idx(x,y)]!==0;},
  };
  IB.WORLD=world;
  return world;
};
/* ================= МЕТРО: СПРАВЖНІ ЛІНІЇ КИЄВА =================
   ЧЕРВОНА — Святошинсько-Броварська (Академмістечко → Лісова)
   СИНЯ — Оболонсько-Теремківська (Героїв Дніпра → Теремки)
   ЗЕЛЕНА — Сирецько-Печерська (Сирець → Червоний хутір)
   Пересадки: МАЙДАН (червона+синя), ПАЛАЦ СПОРТУ (синя+зелена). */
IB.MSTATIONS=[
  /* — ЧЕРВОНА лінія — */
  {x:312,y:330,n:'АКАДЕММІСТЕЧКО',ln:1},
  {x:352,y:330,n:'СВЯТОШИН',ln:1},
  {x:382,y:332,n:'НИВКИ',ln:1},
  {x:408,y:334,n:'БЕРЕСТЕЙСЬКА',ln:1},
  {x:438,y:336,n:'ШУЛЯВСЬКА',ln:1},
  {x:452,y:344,n:'ПОЛІТЕХНІЧНИЙ ІНСТИТУТ',ln:1},
  {x:436,y:388,n:'ВОКАЗАЛЬНА',ln:1},
  {x:466,y:380,n:'УНІВЕРСИТЕТ',ln:1},
  {x:482,y:372,n:'ТЕАТРАЛЬНА',ln:1},
  {x:500,y:364,n:'ХРЕЩАТИК',ln:1},
  {x:503,y:381,n:'МАЙДАН НЕЗАЛЕЖНОСТІ',ln:1},
  {x:519,y:386,n:'АРСЕНАЛЬНА',ln:1},
  {x:530,y:398,n:'ДНІПРО',ln:1},
  {x:596,y:414,n:'ГІДРОПАРК',ln:1},
  {x:618,y:368,n:'ЛІВОБЕРЕЖНА',ln:1},
  {x:646,y:428,n:'ДАРНИЦЯ',ln:1},
  {x:692,y:416,n:'ЧЕРНІГІВСЬКА',ln:1},
  {x:728,y:412,n:'ЛІСОВА',ln:1},
  /* — СИНЯ лінія — */
  {x:478,y:218,n:'ГЕРОЇВ ДНІПРА',ln:2},
  {x:486,y:244,n:'МІНСЬКА',ln:2},
  {x:492,y:272,n:'ОБОЛОНЬ',ln:2},
  {x:497,y:300,n:'ПЕТРІВКА',ln:2},
  {x:502,y:322,n:'ТАРАСА ШЕВЧЕНКА',ln:2},
  {x:474,y:356,n:'КОНТРАКТОВА ПЛОЩА',ln:2},
  {x:516,y:370,n:'ПОШТОВА ПЛОЩА',ln:2},
  {x:498,y:400,n:'ПАЛАЦ СПОРТУ',ln:2},
  {x:474,y:452,n:'ЛИБІДСЬКА',ln:2},
  {x:470,y:490,n:'ДЕМІЇВСЬКА',ln:2},
  {x:472,y:530,n:'ГОЛОСІЇВСЬКА',ln:2},
  {x:470,y:570,n:'ВАСИЛЬКІВСЬКА',ln:2},
  {x:466,y:610,n:'ВИСТАВКОВИЙ ЦЕНТР',ln:2},
  {x:462,y:640,n:'ІПОДРОМ',ln:2},
  {x:458,y:668,n:'ТЕРЕМКИ',ln:2},
  /* — ЗЕЛЕНА лінія — */
  {x:402,y:292,n:'СИРЕЦЬ',ln:3},
  {x:428,y:278,n:'ДОРОГОЖИЧІ',ln:3},
  {x:448,y:296,n:'ЛУКЬЯНІВСЬКА',ln:3},
  {x:486,y:360,n:'ЗОЛОТІ ВОРОТА',ln:3},
  {x:510,y:412,n:'КЛОВСЬКА',ln:3},
  {x:520,y:428,n:'ПЕЧЕРСЬКА',ln:3},
  {x:530,y:446,n:'ДРУЖБИ НАРОДІВ',ln:3},
  {x:560,y:486,n:'ВИДУБИЧІ',ln:3},
  {x:566,y:506,n:'ТЕЛИЧКА',ln:3},
  {x:684,y:538,n:'СЛАВУТИЧ',ln:3},
  {x:698,y:570,n:'ОСОКОРКИ',ln:3},
  {x:704,y:540,n:'ПОЗНЯКИ',ln:3},
  {x:730,y:524,n:'ХАРКІВСЬКА',ln:3},
  {x:752,y:512,n:'ВИРЛИЦЯ',ln:3},
  {x:772,y:502,n:'БОРИСПІЛЬСЬКА',ln:3},
  {x:792,y:496,n:'ЧЕРВОНИЙ ХУТІР',ln:3},
];
/* маршрути: індекси станцій у порядку руху (10=МАЙДАН на двох лініях, 25=ПАЛАЦ СПОРТУ на двох) */
IB.MLINES=[
  [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17],   /* ЧЕРВОНА */
  [18,19,20,21,22,23,24,10,25,26,27,28,29,30,31,32], /* СИНЯ */
  [33,34,35,36,25,37,38,39,40,48,41,42,43,44,45,46,47],    /* ЗЕЛЕНА */
];
IB.ZONES_M=[{k:'MET',n:'МЕТРО • ТУНЕЛІ',d:2}];
for(const st of IB.MSTATIONS)IB.ZONES_M.push({k:'M'+st.n,n:'МЕТРО • '+st.n,d:1});

/* ---- БАТЧ 13: поверхи будівель (2-4 за категорією) + спеціальні кімнати метро ---- */
IB.BLD_FLOORS=function(b){
  const F={panel9:4,panel9b:4,panel9_dmg:3,admin4:4,admin3:3,factory:2,factory2:2,
    khrus:2,khrus2:2,khrus_dmg:2,hist2:2,hist2b:2,hist2c:2,hist3:3,shop1:2,shop2:2,
    dacha1:2,dacha2:2,dacha3:2,
    panel_c1:4,panel_c2:4,panel_c3:5,tower_g:5,fnmarket:2,vill1:2,vill2:2,
    retroA:2,retroB:2,retroC:3,retroD:2,retroE:1,towerb1:5,towerb2:6,bhouse1:2,bhouse2:2,
    wood1:1,wood2:1,cottage_b:2,panel_b1:4,panel_b2:4,panel_v1:4};
  return F[b.cat]||2;
};
IB.MROOMS=[];
IB.buildMetro=function(){
  const W=810,H=900;   /* та ж сітка, що і місто — координати збігаються */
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
  /* ---- СІТКА БЕЗПЕКИ МЕТРО: всі вільні тайли досяжні від першої станції.
     Якщо вагони/барикади/ящики запечатали тунель — прибираємо завади на межі ---- */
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
      /* чи є недосяжні вільні тайли? */
      let hasCl=false;
      for(let i=0;i<W*H&&!hasCl;i++){if(blk[i]===0&&!seen[i])hasCl=true;}
      if(!hasCl)break;
      /* прибираємо кожну заваду, що торкається недосяжного вільного тайла */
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
