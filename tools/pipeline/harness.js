/* Headless-обгортка для генератора світу IBONARIUM KYIV (node, без браузера).
   Запуск: node harness.js <repo_dir> [--dump-minimap file.raw] [--dump-zones file.raw]
   Створює заглушки canvas/document і запускає palette → landmarks → letters → world (+ IB.buildMetro). */
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm');

/* ---------- заглушка canvas: справжній RGBA-буфер лише для fillRect / putImageData / getImageData ---------- */
function parseColor(s){
  if(typeof s!=='string')return [0,0,0,255];
  if(s[0]==='#'){
    if(s.length===4)return [parseInt(s[1]+s[1],16),parseInt(s[2]+s[2],16),parseInt(s[3]+s[3],16),255];
    if(s.length>=7)return [parseInt(s.slice(1,3),16),parseInt(s.slice(3,5),16),parseInt(s.slice(5,7),16),s.length>=9?parseInt(s.slice(7,9),16):255];
  }
  const m=/rgba?\(([^)]+)\)/.exec(s);
  if(m){const p=m[1].split(',').map(Number);return [p[0]|0,p[1]|0,p[2]|0,p.length>3?Math.round(p[3]*255):255];}
  return [0,0,0,255];
}
function mkCanvas(w,h){
  const c={width:w||300,height:h||150,style:{}};
  let data=null;
  const g={imageSmoothingEnabled:false,fillStyle:'#000',strokeStyle:'#000',font:'10px monospace',textAlign:'left',
    textBaseline:'alphabetic',globalAlpha:1,lineWidth:1,globalCompositeOperation:'source-over'};
  const reset=()=>{if(!data)data=new Uint8ClampedArray(c.width*c.height*4);};
  g._reset=reset;
  g._px=()=>{reset();return data;};
  g.fillRect=function(x,y,ww,hh){
    reset();x|=0;y|=0;ww|=0;hh|=0;const col=parseColor(g.fillStyle);const a=col[3]/255;
    for(let j=y;j<y+hh;j++){if(j<0||j>=c.height)continue;
      for(let i=x;i<x+ww;i++){if(i<0||i>=c.width)continue;const k=(j*c.width+i)*4;
        if(a>=1){data[k]=col[0];data[k+1]=col[1];data[k+2]=col[2];data[k+3]=255;}
        else{data[k]=data[k]*(1-a)+col[0]*a;data[k+1]=data[k+1]*(1-a)+col[1]*a;data[k+2]=data[k+2]*(1-a)+col[2]*a;data[k+3]=Math.max(data[k+3],col[3]);}
      }}
  };
  g.clearRect=function(x,y,ww,hh){reset();x|=0;y|=0;ww|=0;hh|=0;for(let j=y;j<y+hh;j++){if(j<0||j>=c.height)continue;for(let i=x;i<x+ww;i++){if(i<0||i>=c.width)continue;const k=(j*c.width+i)*4;data[k]=data[k+1]=data[k+2]=data[k+3]=0;}}};
  g.getImageData=function(x,y,ww,hh){reset();const out=new Uint8ClampedArray(ww*hh*4);for(let j=0;j<hh;j++){const yy=y+j;if(yy<0||yy>=c.height)continue;for(let i=0;i<ww;i++){const xx=x+i;if(xx<0||xx>=c.width)continue;const s=(yy*c.width+xx)*4,d=(j*ww+i)*4;out[d]=data[s];out[d+1]=data[s+1];out[d+2]=data[s+2];out[d+3]=data[s+3];}}return {data:out,width:ww,height:hh};};
  g.putImageData=function(id,x,y){reset();x|=0;y|=0;for(let j=0;j<id.height;j++){const yy=y+j;if(yy<0||yy>=c.height)continue;for(let i=0;i<id.width;i++){const xx=x+i;if(xx<0||xx>=c.width)continue;const s=(j*id.width+i)*4,d=(yy*c.width+xx)*4;data[d]=id.data[s];data[d+1]=id.data[s+1];data[d+2]=id.data[s+2];data[d+3]=id.data[s+3];}}};
  g.createImageData=(ww,hh)=>({data:new Uint8ClampedArray(ww*hh*4),width:ww,height:hh});
  g.drawImage=function(){};g.save=function(){};g.restore=function(){};g.translate=function(){};g.rotate=function(){};g.scale=function(){};
  g.beginPath=function(){};g.closePath=function(){};g.moveTo=function(){};g.lineTo=function(){};g.arc=function(){};g.ellipse=function(){};g.rect=function(){};g.clip=function(){};
  g.fill=function(){};g.stroke=function(){};g.strokeRect=function(){};g.setLineDash=function(){};g.fillText=function(){};g.strokeText=function(){};
  g.measureText=()=>({width:8});g.createRadialGradient=()=>({addColorDraw:0,addColorStop:function(){}});
  c.getContext=()=>g;c.g=g;
  return c;
}
const store={};
globalThis.document={createElement(tag){if(tag!=='canvas')return {style:{},appendChild(){},setAttribute(){},classList:{add(){},remove(){},toggle(){}}};return mkCanvas(300,150);},createElementNS(ns,tag){return this.createElement(tag);},body:{appendChild(){},style:{}},getElementById(){return null;},querySelector(){return null;},querySelectorAll(){return [];},addEventListener(){},hidden:false,visibilityState:'visible'};
globalThis.addEventListener=function(){};globalThis.removeEventListener=function(){};globalThis.innerWidth=1280;globalThis.innerHeight=720;globalThis.location={search:''};globalThis.window=globalThis;
globalThis.localStorage={getItem:k=>store[k]??null,setItem(k,v){store[k]=String(v);},removeItem(k){delete store[k];}};
globalThis.Image=function(){return {width:0,height:0,src:'',onload:null,crossOrigin:null};};
globalThis.performance={now:()=>Number(process.hrtime.bigint()/1000000n)};
globalThis.requestAnimationFrame=f=>setTimeout(f,16);
globalThis.devicePixelRatio=1;

const repo=process.argv[2];
const args=process.argv.slice(3);
function load(f){const src=fs.readFileSync(path.join(repo,f),'utf8');vm.runInThisContext(src,{filename:f});}
['js/palette.js','js/kyiv_geo.js','js/landmarks.js','js/letters.js','js/world.js'].forEach(load);
/* заглушки того, що normally дають sprites.js / assets.js / gfx.js */
vm.runInThisContext(`
  if(IB.SPRG_NS==null)IB.SPRG_NS=24;
  if(IB.SPRG_NG==null)IB.SPRG_NG=16;
  if(!IB.BLD_H)IB.BLD_H={};
  if(!IB.BLD_FLOORS)IB.BLD_FLOORS=()=>2;
  if(!IB.SPR)IB.SPR={};
  if(!IB.SPR.CARS)IB.SPR.CARS={vaz:{hp:90},lanos:{hp:90},skoda:{hp:100},taxi:{hp:90},suv:{hp:130},truck:{hp:150},police:{hp:120},van:{hp:110},delivery:{hp:110},ambulance:{hp:110},wreck:{hp:1}};
  if(!IB.G)IB.G={};
`);
const IB=vm.runInThisContext('IB');
/* --meta: лише таблиці розмірів локацій і категорій (для резервування місця в пайплайні) */
if(args.includes('--meta')){
  const lm={};for(const k in IB.LM){const d=IB.LM[k];lm[k]=[d.wT,d.dT,d.hpx];}
  console.log(JSON.stringify({lm,bldH:IB.BLD_H,floors:IB.BLD_FLOORS}));
  process.exit(0);
}
const t0=Date.now();
(async()=>{
await IB.decodeGeo();
if(!IB._GB)throw new Error('geo decode failed');
const W=IB.buildWorld();
const t1=Date.now();
console.log('buildWorld: '+(t1-t0)+' ms; map '+W.W+'x'+W.H+' = '+(W.W*W.H)+' tiles; buildings '+W.blds.length+'; props '+W.props.length+'; lms '+W.lms.length+'; cars '+W.cars.length);
/* зони */
const cnt=new Array(IB.ZONES.length).fill(0),bcnt=new Array(IB.ZONES.length).fill(0);
for(let i=0;i<W.zone.length;i++){const z=W.zone[i];if(z<cnt.length)cnt[z]++;}
for(const b of W.blds){if(b.zone<bcnt.length)bcnt[b.zone]++;}
const rows=[];
for(let z=0;z<IB.ZONES.length;z++)rows.push({z,k:IB.ZONES[z].k,n:IB.ZONES[z].n,tiles:cnt[z],blds:bcnt[z]});
console.log('zone  key   tiles   blds  name');
for(const r of rows)console.log(String(r.z).padStart(3)+'  '+r.k.padEnd(5)+String(r.tiles).padStart(8)+String(r.blds).padStart(7)+'  '+r.n);
/* досяжність: частка вільних тайлів, досяжних від спавну */
(function(){
  const sx=(IB.SPAWN?IB.SPAWN.x:660)|0,sy=(IB.SPAWN?IB.SPAWN.y:300)|0;const N=W.W*W.H;const seen=new Uint8Array(N);const q=new Int32Array(N);let qh=0,qt=0;
  const si=sy*W.W+sx;if(!W.blk[si]){seen[si]=1;q[qt++]=si;}
  let free=0;for(let i=0;i<N;i++)if(!W.blk[i])free++;
  while(qh<qt){const cur=q[qh++];const x=cur%W.W,y=(cur/W.W)|0;
    const nb=[cur+1,cur-1,cur+W.W,cur-W.W];
    for(const ni of nb){if(seen[ni]||W.blk[ni])continue;seen[ni]=1;q[qt++]=ni;}}
  console.log('reachability from spawn ('+sx+','+sy+'): free tiles '+free+', reachable '+qt+' ('+(100*qt/Math.max(1,free)).toFixed(1)+'%)');
  /* будинки з недосяжними дверима — видалено buildWorld'ом; перевіряємо лишки */
  let nod=0;for(const b of W.blds)if(!b.door)nod++;
  console.log('buildings without door: '+nod+' of '+W.blds.length);
  /* метро: скільки станцій прив'язано до реальних входів */
  let mb=0;for(const st of IB.MSTATIONS)if(st.entr)mb++;
  console.log('metro stations bound to OSM entrances: '+mb+' of '+IB.MSTATIONS.length);
})();
function dump(argName){
  const k=args.indexOf(argName);if(k<0)return;
  const cv=(argName==='--dump-minimap')?W.mm:null;if(!cv)return;
  fs.writeFileSync(args[k+1],Buffer.from(cv.g._px().buffer));
  console.log('dumped '+cv.width+'x'+cv.height+' → '+args[k+1]);
}
dump('--dump-minimap');
/* ASCII-прев'ю карти (для перевірки без очей): вода ~, дорога #, міст =, парк ", поле ,, будинок B, залізниця % */
if(args.includes('--ascii')){
  const cols=Number(args[args.indexOf('--ascii')+1])||180;
  const rows=Math.max(10,Math.round(cols*W.H/W.W/2.1));
  const sx=W.W/cols,sy=W.H/rows;const T=IB.TER;
  for(let r=0;r<rows;r++){let line='';
    for(let c=0;c<cols;c++){
      let water=0,road=0,brg=0,park=0,rail=0,bld=0,field=0;
      for(let y=Math.floor(r*sy);y<Math.floor((r+1)*sy);y++)for(let x=Math.floor(c*sx);x<Math.floor((c+1)*sx);x++){
        const i=W.ridx(x,y);if(W.blk[i]===1)bld++;const t=W.ter[i];
        if(t===T.water)water++;else if(t===T.road){road++;if(W.brg[i])brg++;}else if(t===T.park)park++;else if(t===T.rail)rail++;else if(t===T.field)field++;
      }
      const tot=Math.max(1,Math.floor(sx)*Math.floor(sy));
      if(water>tot*0.45)line+='~';else if(water>tot*0.2&&road===0)line+='~';
      else if(brg>0&&road>0)line+='=';
      else if(road>tot*0.35)line+='#';
      else if(bld>tot*0.45)line+='B';
      else if(park>tot*0.5)line+='"';else if(field>tot*0.5)line+=',';else if(rail>tot*0.35)line+='%';
      else if(bld>tot*0.15)line+='b';else if(road>tot*0.15)line+='+';else if(park>tot*0.2)line+="'";else line+='.';
    }
    console.log(line);
  }
}
})().catch(e=>{console.error('HARNESS FAIL:',(e&&e.stack)||e);process.exit(1);});
