// Shared by the APK artwork generator and the interactive NAG-A5 preview.
(function (scope) {
  'use strict';

  function weatherIcon(condition=14, isDay=true, isError=false) {
    if (isError) return 'warning';
    switch (condition) {
      case 1: case 8: return isDay ? 'sun' : 'moon';
      case 14: return isDay ? 'partly_day' : 'partly_night';
      case 2: return 'cloud';
      case 3: case 13: return 'fog';
      case 4: case 6: case 12: return 'rain';
      case 5: case 7: case 11: return 'snow';
      case 10: return 'sleet';
      case 9: return 'thunder';
      case 15: return 'wind';
      default: return 'thermometer';
    }
  }

  function weatherText(temperature) {
    if (temperature === null) return '—';
    const sign = temperature > 0 ? '+' : temperature < 0 ? '−' : '';
    return sign + Math.abs(temperature) + '°';
  }

  // The paths stay inside a transparent 32 × 32 square in dial coordinates.
  function drawWeatherIcon(ctx, name, x=0, y=0) {
    ctx.save();
    ctx.translate(x,y);
    ctx.fillStyle = ctx.strokeStyle = '#fff';
    ctx.lineJoin = ctx.lineCap = 'round';
    ctx.lineWidth = 2.6;
    function line(x1,y1,x2,y2) {
      ctx.beginPath();
      ctx.moveTo(x1,y1);
      ctx.lineTo(x2,y2);
      ctx.stroke();
    }
    function disc(cx,cy,r) {
      ctx.beginPath();
      ctx.arc(cx,cy,r,0,2*Math.PI);
      ctx.fill();
    }
    function sun(cx,cy,r,first,last) {
      disc(cx,cy,r);
      for (let i=first;i<=last;i++) {
        const dx = Math.sin(i*Math.PI/4), dy = -Math.cos(i*Math.PI/4);
        line(cx+dx*(r+3.5),cy+dy*(r+3.5),cx+dx*(2*r),cy+dy*(2*r));
      }
    }
    function cloud(left,top,width) {
      ctx.save();
      ctx.translate(left,top);
      ctx.scale(width/26,width/26);
      ctx.beginPath();
      ctx.moveTo(5,15);
      ctx.bezierCurveTo(-1.5,15,-1.7,5.6,4.9,5.1);
      ctx.bezierCurveTo(7,-2.4,17.6,-1.3,18.9,4.3);
      ctx.bezierCurveTo(27.5,3.3,28.5,15,20.4,15);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    function snowflake(cx) {
      ctx.lineWidth = 2.2;
      line(cx,20.5,cx,29.5);
      line(cx-4,22.7,cx+4,27.3);
      line(cx-4,27.3,cx+4,22.7);
    }
    switch (name) {
      case 'sun':
        sun(16,16,6.8,0,7);
        break;
      case 'moon':
        ctx.beginPath();
        ctx.moveTo(16.5,2.4);
        ctx.bezierCurveTo(8,2.5,2.3,9,2.9,17.1);
        ctx.bezierCurveTo(4,32.4,25.1,34.3,29.7,19.5);
        ctx.bezierCurveTo(18.8,22.8,11.9,12.3,16.5,2.4);
        ctx.fill();
        break;
      case 'partly_day':
        ctx.lineWidth = 2.1;
        sun(21,11,4.85,-2,3);
        cloud(1.5,15,24.5);
        break;
      case 'partly_night':
        ctx.beginPath();
        ctx.moveTo(22.7,2);
        ctx.bezierCurveTo(17.6,2.8,14.4,7.2,15.8,12.3);
        ctx.bezierCurveTo(19.2,18.7,28,17.5,30.5,11.1);
        ctx.bezierCurveTo(24.2,12.9,20.7,7.2,22.7,2);
        ctx.fill();
        cloud(1.5,15,24.5);
        break;
      case 'cloud':
        cloud(1,7,30);
        break;
      case 'fog':
        ctx.lineWidth = 3;
        line(7,7,26,7);
        line(3,13,22,13);
        line(10,19,29,19);
        line(5,25,24,25);
        break;
      case 'rain':
        cloud(3,2,26);
        for (const x of [10.5,17.5,24.5]) line(x,21,x-3.5,28);
        break;
      case 'snow':
        cloud(3,2,26);
        snowflake(16);
        break;
      case 'sleet':
        cloud(3,2,26);
        ctx.beginPath();
        ctx.moveTo(9.5,19);
        ctx.bezierCurveTo(8.7,21.5,5.9,24,5.9,26.2);
        ctx.bezierCurveTo(5.9,31,13.1,31,13.1,26.2);
        ctx.bezierCurveTo(13.1,24,10.3,21.5,9.5,19);
        ctx.fill();
        snowflake(22);
        break;
      case 'thunder':
        cloud(3,1,26);
        ctx.beginPath();
        ctx.moveTo(14,18);
        ctx.lineTo(9,25);ctx.lineTo(15,25);ctx.lineTo(12,31);
        ctx.lineTo(23,22);ctx.lineTo(17,22);ctx.lineTo(21,18);
        ctx.fill();
        break;
      case 'wind':
        ctx.beginPath();
        ctx.moveTo(4,11);ctx.lineTo(14,11);
        ctx.bezierCurveTo(20,11,17,1,12,5.5);
        ctx.moveTo(2.5,16);ctx.lineTo(25,16);
        ctx.bezierCurveTo(32,16,30.5,5,23,9);
        ctx.moveTo(6,21);ctx.lineTo(19,21);
        ctx.bezierCurveTo(25,21,22,31,16,27);
        ctx.stroke();
        break;
      case 'warning':
        ctx.beginPath();
        ctx.moveTo(16,3);ctx.lineTo(2.5,28);ctx.lineTo(29.5,28);
        ctx.closePath();ctx.stroke();
        ctx.lineWidth = 3;
        line(16,12,16,18);
        disc(16,23,1.6);
        break;
      case 'thermometer':
        ctx.beginPath();
        ctx.moveTo(9,17);
        ctx.lineTo(9,6.5);
        ctx.bezierCurveTo(9,1,18,1,18,6.5);
        ctx.lineTo(18,17);
        ctx.bezierCurveTo(27,25,15,34,8.5,27.2);
        ctx.quadraticCurveTo(4.5,22,9,17);
        ctx.stroke();
        disc(13.5,22.5,3);
        line(13.5,13,13.5,21);
        line(23,6,27,6);line(23,11,25,11);line(23,16,27,16);
        break;
      default:
        ctx.restore();
        throw Error('Unknown weather icon: '+name);
    }
    ctx.restore();
  }

  const api = {weatherIcon,weatherText,drawWeatherIcon};
  if (typeof module === 'object' && module.exports) module.exports = api;
  else scope.rallyWeather = api;
})(globalThis);


// All dimensions in 450 x 450 artwork units. Render individual layers or a complete mockup.
const weatherAPI = typeof module==='object'?require('./weather.js'):globalThis.rallyWeather;
const finishes=[
 ['#faf3dd','#eee9d9','#b0aa9b','#161d22','#ff4b11'],
 ['#41474c','#20262c','#090b0e','#f2f4ee','#ffd420'],
 ['#24608c','#12395b','#071c32','#f3fbff','#ff6332'],
 ['#286c53','#124634','#001912','#ffefc9','#ffb538'],
 ['#d3f3fb','#a9d6e5','#689aaa','#102944','#fa3219'],
 ['#903849','#5f1523','#210910','#fff3d3','#ffbe5b']
];
// Gradient, minute scale, 60-minute accent. The first six reproduce the original pairings.
const bezels=[
 ['#363e42','#0f151c','#fffde9','#ff4b11'],
 ['#272d32','#090b0d','#fafdfc','#ffd420'],
 ['#102944','#06101c','#f4faff','#ff6332'],
 ['#16352e','#08150f','#fff1d3','#ffb538'],
 ['#204060','#061628','#f5ffff','#fa3219'],
 ['#43262d','#180c10','#fff6db','#ffbe5b'],
 ['#fff8e4','#d4c6a9','#171e26','#a32212'],
 ['#bb252c','#69050b','#fff7e2','#ffe26d'],
 ['#ffb648','#ff742b','#161617','#471507']
];
// Highlight, anodized surface, shadow facet, independent seconds accent.
const handColors=[
 ['#ffffff','#c6d6e5','#5f7389','#ff531c'],
 ['#fff8d6','#f5c16e','#9e5d21','#ff3824'],
 ['#ffe6d4','#e99268','#86371c','#ffeaaf'],
 ['#e5faff','#59cdfb','#12558c','#ff6933'],
 ['#ebfff5','#4de3bd','#087461','#ffd038'],
 ['#fdffe0','#c7f35c','#668624','#ff6334'],
 ['#fff2c0','#ff9424','#b24409','#e4faff'],
 ['#ffe2db','#ff4b57','#99172c','#ffce46'],
 ['#f9edff','#c79eff','#7243b8','#4beace']
];
function rally(canvas,opt={},layer='all'){
const {background=0,layout=0,hands=1,handColor=0,markers=0,ambient=false,t=36516,en=false,missing=false,battery=78,steps=12345,pulse=76,temp=18,condition=14,day=28,weekday=en?'MON':'ПН'}=opt;
const theme=finishes[background],g=canvas.getContext('2d'),n=canvas.width,k=n/450,pi=Math.PI,all=layer==='all';
g.save();g.clearRect(0,0,n,n);g.scale(k,k);g.translate(225,225);g.beginPath();g.arc(0,0,224.85,0,2*pi);g.clip();
const fill=c=>{g.fillStyle=c;g.fill()},stroke=(c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.stroke()};
function disc(r,c,x=0,y=0,w=0){g.beginPath();g.arc(x,y,r,0,2*pi);if(w)stroke(c,w);else fill(c)}
function ring(r,c,w=.7){disc(r,c,0,0,w)}
function line(x,y,X,Y,c,w=1){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);stroke(c,w)}
function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function poly(c,...p){g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();fill(c)}
function rot(deg,f,x=0,y=0){g.save();g.translate(x,y);g.rotate(deg*pi/180);f();g.restore()}
function around(count,f){for(let i=0;i<count;i++)rot(i*360/count,()=>f(i))}
function grad(v,...colors){colors.forEach((c,i)=>v.addColorStop(i/(colors.length-1),c));return v}
function lin(x,y,X,Y,...colors){return grad(g.createLinearGradient(x,y,X,Y),...colors)}
function radial(r,...colors){return grad(g.createRadialGradient(0,0,0,0,0,r),...colors)}
function shade(f,blur=4,dy=2,color='#000a'){g.save();g.shadowBlur=k*blur;g.shadowColor=color;g.shadowOffsetY=dy*k;f();g.restore()}
function label(s,x,y,size,c,font='Bahnschrift',weight=500,scale=1){
 g.save();g.translate(x,y);g.scale(scale,1);g.font=weight+' '+size+'px "'+font+'",sans-serif';g.textAlign='center';g.textBaseline='alphabetic';
 let m=g.measureText(s);g.fillStyle=c;g.fillText(s,0,(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)*.5);g.restore()
}

const steel=['#383e40','#b5bec2','#f9f9ee','#51565b','#b6b8b7','#ffffff','#45484b'];
const metal=(r,p=steel)=>lin(-r,-r*.55,r,r*.55,...p);
const ink=theme[3], orange=theme[4];
const [shine,tint,deep,signal]=handColors[handColor];
function logo(y,c){
 rot(0,()=>{g.lineJoin='miter';g.beginPath();g.moveTo(-26,6);g.lineTo(-26,-6);g.lineTo(-15,6);g.lineTo(-15,-6);g.moveTo(-7,6);g.lineTo(-1,-6);g.lineTo(1,-6);g.lineTo(7,6);g.moveTo(-4,1);g.lineTo(4,1);g.moveTo(26,-4);g.bezierCurveTo(23,-7.8,14,-7,14,0);g.bezierCurveTo(14,6,21,8,26,4);g.lineTo(26,0);g.lineTo(21,0);stroke(c,2.4)},0,y)
}
let seed=7143;const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
function grain(strength){
 const buf=g.getImageData(0,0,n,n),d=buf.data;
 for(let i=0;i<d.length;i+=4){let noise=(random()+random()-1)*strength;d[i]+=noise;d[i+1]+=noise;d[i+2]+=noise}
 g.putImageData(buf,0,0);
}



function windowPlate(x,y,w,h){
 rect(x,y,w,h,lin(x,y,x,y+h,'#544f49','#fff9ec'));
 rect(x+1,y+1,w-2,h-2,lin(x,y,x,y+h,'#090d10','#272d31','#161b1f'));
}
function bezel(){
 const [light,dark,scale,accent]=bezels[opt.bezel??0];
 disc(225,'#111419');disc(222,metal(204));disc(219,lin(-165,-165,160,140,light,dark));
 around(60,i=>{
 const h=i%5===0;
 if(h)rect(-3.2,-218,6.4,12.5,i===0?accent:scale);
 else line(0,-218,0,-209,scale,1.9);
 if(h)rot(i>15&&i<45?180:0,()=>label(String(i||60).padStart(2,'0'),0,0,21,i===0?accent:scale,'Bahnschrift',700),0,-191)
 });
 if(layer==='bezel'){
   g.save();g.globalCompositeOperation='destination-out';disc(173,'#000');g.restore();
   grain(11)
 }
}
function dial(){
 disc(175,metal(175));disc(173.6,radial(174,theme[0],theme[1],theme[1],theme[2]));
 ring(170,'#fff8e450',1.2);
 around(60,i=>{if(i%5)line(0,-167,0,-160,ink,1.6)});
 logo(-110,ink);
 windowPlate(75,-18,88,36);
 rect(122,-15,38,29,'#fffae8');rect(122,-15,38,5,lin(0,-15,0,-10,'#0005','#0000'));
 windowPlate(-126,-18,74,36);
 rot(0,()=>{g.beginPath();g.moveTo(0,9);g.bezierCurveTo(-19,-3,-6,-14,0,-6);g.bezierCurveTo(6,-14,19,-3,0,9);fill('#ff3347')},-109,0);
 rot(0,()=>{for(let i=-1;i<=1;i++)poly(i===0?orange:ink,i*12-7,-6,i*12+1,-6,i*12+7,6,i*12-1,6)},0,110);
 grain(11)
}
function indices(){
 around(12,i=>{
 if(i===3)return;
 if(markers===2){
 rot(-30*i,()=>shade(()=>{label(String(i||12),0,0,23,'#0e1114','Bahnschrift',700);g.strokeStyle='#10161b';g.lineWidth=4;g.font='700 23px Bahnschrift, sans-serif';g.textAlign='center';g.strokeText(String(i||12),0,8);label(String(i||12),0,0,23,'#fffbea','Bahnschrift',700)},2,1),0,-147);
 return}
 if(markers===1){
 if(!i){poly('#0b1014',-13,-163,13,-163,0,-134);poly('#fffbea',-8,-160,8,-160,0,-142)}
 else{disc(11,'#181c1e',0,-149);disc(8,'#fffbea',0,-149)}
 return}
 const w=i%3?16:21;
 shade(()=>rect(-w/2,-168,w,36,'#111315'),2.6,1.6,'#0007');
 rect(-w/2+1,-167,w-2,34,lin(-w/2,-160,w/2,-160,'#505557','#222526','#0d1011'));
 if(i===0){rect(-7.5,-164,5.5,27,'#fffde9');rect(2,-164,5.5,27,'#fffde9')}
 else rect(4-w/2,-164,w-8,25,'#fffde9');
 rect(-w/2,-135,w,3,'#151616')
 })
}
const sy=layout?76:-69,wy=layout?-69:76;
function stepBox(){
 windowPlate(-55,sy-17,110,34);
 for(const side of [-1,1])rot(side*15,()=>{
 g.beginPath();g.ellipse(0,-2.5,3.8,6,0,0,2*pi);fill('#fff');
 rect(-2.7,5,5.4,4,'#fff')
 },-36+5.4*side,sy-2.5*side)
}
function pairBox(){
 windowPlate(-91,wy-17,182,34);line(0,wy-11,0,wy+11,'#9b9f9e',1);
 rect(9,wy-6,21,12,'#eaf1f2');rect(30,wy-3,2,6,'#eaf1f2');rect(10.5,wy-4.5,18,9,'#171c20')
}
function values(){
 const val=(str,x,y,size,scale=1)=>label(str,x,y,size,'#fff','Arial',700,scale);
 val(weekday,99,0,en?16:19,en?.88:1);
 label(String(day),141,0,23,'#151a1f','Arial',700,.92);
 val(missing?'—':String(pulse),-78,0,21,.93);
 val(missing?'—':steps.toLocaleString(en?'en-US':'ru-RU'),11,sy,21,.91);
 if(!missing){
 rot(0,()=>{g.scale(.77,.77);weatherAPI.drawWeatherIcon(g,weatherAPI.weatherIcon(condition),-16,-16)},-73,wy);
 rect(12,wy-3,15*battery/100,6,battery<=15?'#ff3e42':battery<=30?'#ffb74d':'#62e693');
 }
 val(missing?'—':weatherAPI.weatherText(temp),missing?-45:-33,wy,20,.89);
 val(missing?'—':battery+'%',60,wy,19,.89)
}
function turbo(hr,L){
 const w=hr?12:8.8,b=hr?8.7:6.5,end=hr?56:82;
 // The slot is a cutout in the hand path, so readings underneath remain visible.
 function blade(){
  g.beginPath();g.moveTo(-b,7);g.lineTo(-w,-L+20);g.lineTo(0,-L);
  g.lineTo(w,-L+20);g.lineTo(b,7);g.closePath();
  const hole=hr?4:2.9;
  g.moveTo(-hole,-20);g.lineTo(-hole,-end+7);g.lineTo(hole,-end+7);
  g.lineTo(hole,-20);g.closePath();
 }
 g.save();g.lineJoin='round';blade();
 shade(()=>{g.fillStyle=lin(-w,0,w,0,deep,tint,shine,tint,deep);g.fill('evenodd')},4,2.4,'#000a');
 stroke('#10151b',2.2);
 poly('#171e24',0,-L+6,-w+2.9,-L+21,-w+4,-end,w-4,-end,w-2.9,-L+21);
 poly(lin(0,-L,0,-end,shine,tint),0,-L+11,-w+5,-L+22,-w+6,-end-3,w-6,-end-3,w-5,-L+22);
 line(-w+1.6,-L+21,-b+1.5,-13,shine,1.05);
 line(-w+3,-end+2,w-3,-end+2,tint,2.1);
 g.restore()
}
function facet(hr,L){
 const w=hr?13.5:9,shoulder=hr?36:47;
 g.save();g.lineJoin='round';
 shade(()=>poly('#14191f',0,-L,-w,-shoulder,0,13,w,-shoulder),4,2.7,'#000b');
 stroke('#10151b',2.4);
 poly(lin(0,-L,0,10,tint,shine,tint,shine),0,-L,-w,-shoulder,0,12);
 poly(lin(0,-L,0,10,shine,deep,tint,deep),0,-L,w,-shoulder,0,12);
 line(0,-L+8,0,-10,shine,1.1);
 g.restore()
}
function hand(hr){
 const L=hr?121:179,w=(hr?11:7.7)*(!ambient && hands===2 ? .62 : 1);
 if(ambient){poly('#c6cec9',0,-L,-w*.6,-L+15,-w*.5,4,w*.5,4,w*.6,-L+15);disc(5,'#aaa');return}
 if(hands===1)return turbo(hr,L);
 if(hands===3)return facet(hr,L);
 const inset=lin(-w,0,w,0,deep,tint,shine,tint,deep);
 shade(()=>poly('#111317',-w,-L+9,0,-L,w,-L+9,w,15,-w,15),3.7,2.7,'#0008');
 rect(-w+1,-L+10,w*2-2,L+4,lin(-w,0,w,0,'#42464a','#191c20','#0f1215'));
 const pad=hands===2?2:3.4;
 rect(-w+pad,-L+13,w*2-pad*2,L-43,inset)
}
function second(){
  shade(()=>line(0,-214,0,32,'#111821',3.65),2,1.5,'#0008');
  line(0,-214,0,32,signal,2.35);
  poly('#10151a',0,-218,-3.6,-189,3.6,-189);
  poly(signal,0,-216,-2.5,-190,2.5,-190);
  disc(6.7,'#10151b',0,38,4.7);disc(6.7,signal,0,38,2.8);
  disc(10,'#10151b');disc(8,metal(8,[deep,shine,tint,deep]));
  disc(4.7,'#151c22');disc(2.7,signal);
}
const plate=all||layer==='plate';
if(all && opt.plate){
 g.drawImage(opt.plate,-225,-225,450,450)
}else if(ambient){
 if(plate||layer==='dial'){disc(225,'#000');around(12,i=>line(0,-185,0,-157,'#abafa9',i%3?5:10))}
}else{
 if(plate||layer==='bezel')bezel();
 if(plate||layer==='dial')dial();
 if(plate||layer==='markers')indices();
 if(plate||layer==='steps')stepBox();
 if(plate||layer==='pair')pairBox();
 if(plate)values()
}
if(all||layer==='hour')rot(all?(t%43200)/120:0,()=>hand(true));
if(all||layer==='minute')rot(all?t%3600/10:0,()=>hand(false));
if(!ambient&&(all||layer==='second'))rot(all?t%60*6:0,second);
g.restore()
}
if(typeof module==='object')module.exports={rally,finishes,bezels,handColors};

const card = document.querySelector('#nag-a5');
const modal = document.querySelector('#fitting-a5');
const trigger = card.querySelector('.try-on');
const link = card.querySelector('.dial');
const image = link.querySelector('img');
const gallery = [...card.querySelectorAll('.styles a')];
const en = document.documentElement.lang === 'en';
const canvas = modal.querySelector('canvas');
const level = modal.querySelector('input[type=range]');
const aod = modal.querySelector('input[type=checkbox]');
const status = modal.querySelector('[role=status]');
const sampleText = status.textContent;
const fields = [...modal.querySelectorAll('[data-key]')];
const custom = document.createElement('canvas');
custom.width = custom.height = canvas.width;
custom.setAttribute('role', 'img');
custom.hidden = true;
link.append(custom);

let selection;
let draft;


const presets = [{"background":0,"bezel":0,"hands":1,"handColor":0,"markers":0,"layout":0,"charge":78,"ambient":false},{"background":1,"bezel":8,"hands":3,"handColor":6,"markers":2,"layout":1,"charge":78,"ambient":false},{"background":2,"bezel":6,"hands":0,"handColor":3,"markers":1,"layout":0,"charge":78,"ambient":false},{"background":3,"bezel":3,"hands":2,"handColor":1,"markers":0,"layout":1,"charge":78,"ambient":false},{"background":4,"bezel":7,"hands":3,"handColor":7,"markers":2,"layout":0,"charge":78,"ambient":false},{"background":5,"bezel":5,"hands":1,"handColor":2,"markers":1,"layout":1,"charge":78,"ambient":false},{"background":0,"bezel":0,"hands":1,"handColor":0,"markers":0,"layout":0,"charge":78,"ambient":true}];
function preset(index) { return {...presets[index]}; }

function render() {
  const labels = [];
  for (const field of fields) {
    for (const button of field.querySelectorAll('button')) {
      const active = Number(button.value) === draft[field.dataset.key];
      button.setAttribute('aria-pressed', String(active));
      if (active) {
        labels.push(button.title || button.textContent);
        const output = field.querySelector('output');
        if (output) output.value = button.title;
      }
    }
  }
  level.value = draft.charge;
  level.disabled = aod.checked = draft.ambient;
  level.nextElementSibling.value = draft.ambient ? '—' : draft.charge + '%';
  const done = modal.querySelector('.done');
  done.disabled = true;
  try {
    rally(canvas, {...draft,en,battery:draft.charge});
    canvas.setAttribute('aria-label', 'NAG-A5 Rally · ' + labels.join(' · ') + (draft.ambient ? ' · AOD' : ''));
    status.textContent = sampleText;
    done.disabled = false;
  } catch {
    status.textContent = en ? 'Preview unavailable. Try another color.' : 'Не удалось загрузить фон. Выберите другой цвет.';
  }
}

function openPreview() {
  const index = gallery.findIndex(item => item.hasAttribute('aria-current'));
  draft = selection ? {...selection} : preset(Math.max(0, index));
  modal.showModal();
  modal.scrollTop = 0;
  render();
}

for (const field of fields) {
  field.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    draft[field.dataset.key] = Number(button.value);
    draft.ambient = false;
    render();
  });
}

level.addEventListener('input', () => { draft.charge = Number(level.value); render(); });
aod.addEventListener('change', () => { draft.ambient = aod.checked; render(); });
modal.querySelector('.dismiss').addEventListener('click', () => modal.close());
modal.querySelector('.done').addEventListener('click', () => {
  custom.getContext('2d').clearRect(0,0,custom.width,custom.height);
  custom.getContext('2d').drawImage(canvas, 0, 0);
  custom.setAttribute('aria-label', canvas.getAttribute('aria-label'));
  custom.hidden = false;
  image.hidden = true;
  selection = {...draft};
  for (const item of gallery) item.removeAttribute('aria-current');
  const label = fields.slice(0, 2).map(field => field.querySelector('output').value).join(' · ');
  card.querySelector('.selector span').textContent = draft.ambient ? gallery[6].title : label;
  modal.close();
});

card.addEventListener('click', event => {
  if (!event.target.closest('.styles a, [data-step]') || event.ctrlKey || event.metaKey || event.shiftKey) return;
  selection = null;
  custom.hidden = true;
  image.hidden = false;
});

if (modal.showModal && canvas.getContext('2d')?.roundRect) {
  trigger.hidden = false;
  trigger.addEventListener('click', openPreview);
}
