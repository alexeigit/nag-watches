// NAG-A4 · Canvas preview. Dial textures are pre-tinted WebP files.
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

const hands = [
  {name:'Сталь', color:'#dae2ed', metal:['#4c494b','#aca9a6','#fafaff','#68bdca','#e8ffff','#accbdc']},
  {name:'Золото',color:'#f8c25d', metal:['#76380c','#dda138','#fff2c3','#f5bd4b','#fff5bb','#dbc590']},
  {name:'Розовое золото',color:'#eaa995',metal:['#723c30','#d58e76','#fff1e0','#ea957f','#ffe0d2','#e1b5a3']},
  {name:'Лёд',color:'#65c8ff',metal:['#24537b','#64aae0','#e0f6ff','#27b8ff','#bdefff','#78c5f6']},
  {name:'Мята',color:'#60e6bc',metal:['#16554a','#46c3aa','#e1fff6','#13c998','#aeffe7','#8adbbc']},
  {name:'Коралл',color:'#ff6f63',metal:['#812c26','#eb5c55','#ffeadd','#fc6446','#ffc6b3','#e2998d']}
];
const digits = [
  {name:'Гротеск',face:'"Segoe UI", Arial, sans-serif',size:59,w:33},
  {name:'Антиква',face:'"Times New Roman", serif',size:64,w:34},
  {name:'Узкие',face:'Arial, sans-serif',size:59,w:27}
];
const pi = Math.PI;
const rad = t=>t*pi/180;

export function drawA4(canvas,image,options={}) {
  const b = String(options.variant || 'a').toLowerCase()==='b';
  const {ambient=false,hands:handId=0,digits:digitId=0,markers:mark=1,
    charge=85,hour=10,minute=8,en=false,format12=false,steps=7432,pulse=72,temperature=18,day=23,
    condition=14,isDay=hour>=6 && hour<19,isError=false}=options;
  const ctx = canvas.getContext('2d');
  const scale=canvas.width/450;
  ctx.save();
  ctx.setTransform(scale,0,0,scale,0,0);
  ctx.clearRect(0,0,450,450);
  ctx.lineJoin='round';
  ctx.textAlign='center';
  ctx.textBaseline='alphabetic';
  const metal=hands[handId].metal, fontStyle=digits[digitId];
  const stroke=(color,width)=>{ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()};
  const fill=color=>{ctx.fillStyle=color;ctx.fill()};
  function gradient(g, stops) {
    stops.forEach((s,i)=>Array.isArray(s)?g.addColorStop(s[0],s[1]):g.addColorStop(i/(stops.length-1),s));
    return g;
  }
  const linear=(x,y,x2,y2,...colors)=>gradient(ctx.createLinearGradient(x,y,x2,y2), colors);
  const radial=(x,y,r,...colors)=>gradient(ctx.createRadialGradient(x,y,0,x,y,r), colors);
  const silver=(x,y,size)=>linear(x,y,x+size*.81,y+size,'#656974','#fbfcff','#d0cecc','#fff','#666368','#efefee','#8e8d8d');
  const shadow=(blur=2,dy=1,color='#000c',dx=.3)=>{
    ctx.shadowOffsetX=dx*scale;ctx.shadowOffsetY=dy*scale;
    ctx.shadowColor=color;ctx.shadowBlur=blur*scale;
  };
  const clearShadow=()=>shadow(0,0,'transparent',0);
  function circle(x,y,r,color) {
    ctx.beginPath();ctx.arc(x,y,r,0,pi*2); if(color)fill(color);
  }
  function rect(x,y,w,h,r,color) {
    ctx.beginPath();ctx.roundRect(x,y,w,h,r); if(color) fill(color);
  }
  function polygon(color,...points) {
    ctx.beginPath();ctx.moveTo(points[0],points[1]);
    for (let i=2;i<points.length;i+=2) ctx.lineTo(points[i],points[i+1]);
    ctx.closePath();fill(color);
  }
  function segment(x,y,x1,y1,color,weight) {
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x1,y1);stroke(color,weight);
  }
  function write(str,x,y,color,maxWidth,outline=0) {
    const m = ctx.measureText(str);
    const base = y + (m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)*.5;
    if(outline) {
      ctx.strokeStyle='#000615';ctx.lineWidth=outline;ctx.strokeText(str,x,base,maxWidth);
    }
    ctx.fillStyle=color;ctx.fillText(str,x,base,maxWidth);
  }

  // Внешний кант и сдержанная тень под ободом.
  circle(225,225,225,'#000');ctx.clip();
  if(!ambient) {
    circle(225,225,224.5,silver(30,40,360));
    circle(225,225,223.6,'#fafafa');
    circle(225,225,222.7,linear(12,90,447,351,'#16141a','#99999c','#09080f','#dbd9d4','#262329'));
    ctx.save();
    circle(225,225,221.5);ctx.clip();
    ctx.imageSmoothingQuality='high';
    ctx.drawImage(image,0,0,450,450);
    circle(225,225,222,radial(225,225,222,[0,'#00031200'],[.76,'#00031200'],[.949,'#00041003'],[.982,'#00010a54'],[1,'#000107e6']));
    ctx.restore();
  }

  // Накладные фасетные метки. Освещённая грань ориентирована к источнику сверху слева.
  for(let i=0;i<60;i++) {
    const major=i%5===0, cardinal=i%15===0;
    if(ambient && !major) continue;
    const a=rad(i*6);
    if(mark && cardinal) {
      const n=(mark===1?['12','3','6','9']:['XII','III','VI','IX'])[i/15];
      ctx.font=(ambient?'400 ':'700 ')+(mark===1?'29px "Segoe UI", Arial, sans-serif':'25px "Times New Roman", serif');
      const x=225+194*Math.sin(a),y=225-194*Math.cos(a);
      if(!ambient)shadow(2,1.3);
      write(n,x,y,ambient?'#85939e':linear(x,y-11,x,y+11,'#ffffff','#edeae8','#b9b8ba','#ffffff'),32);
      clearShadow();
      continue;
    }
    ctx.save();ctx.translate(225,225);ctx.rotate(a);
    const width=major?8.25:1.95;
    const height=major?(cardinal?36:32):9;
    if(ambient) {
      const w=cardinal?2.3:1.55,h=cardinal?13:7;
      rect(-w/2,-207,w,h,.4,'#74818c');
    } else {
      const y=-212;
      shadow(major?2.3:1,major?1.7:.6,'#000f',.75);
      rect(-width/2,y,width,height,.38,'#fffcf6');
      clearShadow();
      if(major) {
        const w=width/2,e=height+y;
        const illuminated=Math.cos(a)-Math.sin(a)>0;
        const left=illuminated?'#fafaf9':'#8d8a8b';
        const right=illuminated?'#8d8a8b':'#fafaf9';
        polygon(linear(0,y,0,e,left,illuminated?'#ffffff':'#696767'),-w+.4,y+.4,0,y+w,0,e-w,-w+.4,e-.4);
        polygon(linear(0,y,0,e,right,illuminated?'#767371':'#ffffff'),w-.4,y+.4,0,y+w,0,e-w,w-.4,e-.4);
        polygon(i>15&&i<45?'#747272':'#e2dfdd',-w+.4,y+.4,w-.4,y+.4,0,y+w);
        polygon(i>15&&i<45?'#e7e5df':'#545458',-w+.4,e-.4,w-.4,e-.4,0,e-w);
        segment(0,y+w,0,e-w,'#ffffffaa',.47);
      }
    }
    ctx.restore();
  }

  // Календарное окно на трёх или шести часах.
  const dateX=b?225:362,dateY=b?366:225;
  if(!ambient) {
    ctx.save();ctx.translate(dateX,dateY);
    shadow(3,2,'#000e');
    rect(-27,-22,54,44,.85,silver(-22,-18,38));stroke('#18161b',.6);
    clearShadow();
    polygon('#f9fafb',-26,-21,26,-21,24,-19,-24,-19);
    polygon('#807e80',-26,21,26,21,24,19,-24,19);
    polygon('#dedad6',-26,-21,-24,-19,-24,19,-26,21);
    polygon('#bdbbbc',26,-21,24,-19,24,19,26,21);
    rect(-24.6,-19.7,49.2,39.4,.4,'#1c1d20');stroke('#fcfafa',.58);
    rect(-23.5,-18.2,47,36.4,.4,linear(0,-18,0,18,'#8e8e91',[.16,'#e8e6e5'],[.6,'#fff'],'#e2e1de'));
    rect(-23.5,-18.2,47,36.4,.4,linear(-23.5,0,23.5,0,'#0006',[.1,'#06060600'],[.89,'#06060600'],'#0005'));
    ctx.font='bold 34px Arial, sans-serif';write(String(day),0,.45,'#0c0d13',43);
    ctx.restore();
  }

  function icon(type) {
    if(type==='pulse') {
      ctx.beginPath();ctx.moveTo(0,7.3);
      ctx.bezierCurveTo(-3.7,4.7,-9,.5,-9,-3);
      ctx.bezierCurveTo(-9,-7.7,-3.3,-9.6,0,-5);
      ctx.bezierCurveTo(3.3,-9.6,9,-7.7,9,-3);
      ctx.bezierCurveTo(9,.5,3.7,4.7,0,7.3);
      stroke('#23071b',1.45);
      fill(linear(0,-7,0,7,'#ff474d','#ff2037','#dc092a'));
    } else if(type==='steps') {
      ctx.save();ctx.rotate(-.27);
      ctx.beginPath();ctx.moveTo(-12.4,1.7);ctx.quadraticCurveTo(-12.4,-1,-9,-1);
      ctx.bezierCurveTo(-5.3,-1,-2.5,-3.4,1,-7.4);
      ctx.quadraticCurveTo(2.4,-8.6,3,-7.5);ctx.quadraticCurveTo(5.5,-3.6,9.5,-6.2);
      ctx.quadraticCurveTo(12,-5.7,12.4,3);
      ctx.lineTo(-6,3);ctx.quadraticCurveTo(-12.4,3,-12.4,1.7);fill('#fff');
      for(let i=0;i<3;i++)segment(-5.6+i*2.35,-3-i*1.55,-3+i*2.35,-.65-i*1.55,'#051324',1.14);
      ctx.beginPath();ctx.moveTo(-12.1,3.5);ctx.quadraticCurveTo(-10,6,-5,6.1);
      ctx.lineTo(12.4,6.1);ctx.lineTo(12.4,4.25);ctx.lineTo(-5,4.25);
      ctx.quadraticCurveTo(-11,4.25,-12.1,3.5);fill('#fff');ctx.restore();
    } else if(type==='battery') {
      const c=charge===null?'#b4bec5':charge<=15?'#ff3b47':charge<=30?'#ffbb36':'#55e992';
      rect(-12,-5.8,21,11.6,2.1);stroke(c,1.85);
      rect(10.3,-2.57,2.26,5.14,.75,c);
      if(charge>0)rect(-9.8,-3.65,Math.max(1.3,16.6*charge/100),7.3,.65,c);
    } else if(temperature!==null) {
      drawWeatherIcon(ctx,weatherIcon(condition,isDay,isError),-16,-16);
    }
  }
  // У заряда и погоды отдельные ячейки для значков.
  // Шаги и пульс центрируются вместе со значками в строке высотой 34.
  function metric(type,text,left,top,w) {
    const isPulse=type==='pulse', isWeather=type==='weather';
    const fixed=isWeather||type==='battery';
    const hasIcon=!isWeather||temperature!==null;
    const imageWidth=!hasIcon?0:isPulse||isWeather?32:type==='steps'?39:36;
    const gap=fixed&&hasIcon?2:0;
    const room=w-imageWidth-gap;
    ctx.save();ctx.translate(left,top+17);
    const fontSize=isPulse?23:24;
    ctx.font='700 '+fontSize+'px '+(isPulse||isWeather?'"Arial Narrow", ':'')+'"Segoe UI", Arial, sans-serif';
    const textWidth=fixed?room:Math.min(room,ctx.measureText(text).width);
    const start=(room-textWidth)/2;
    if(hasIcon) {
      ctx.save();ctx.translate(start+imageWidth/2,0);
      const zoom=isWeather?1:isPulse?4/3:type==='steps'?1.3:1.26;
      ctx.scale(zoom,zoom);
      shadow(1.6,.65,'#000d');icon(type);
      ctx.restore();
    }
    shadow(1.8,1);
    write(text,start+imageWidth+gap+textWidth/2,0,'#fff',textWidth,1.2);
    ctx.restore();
  }
  if(!ambient) {
    const empty='—';
    const total=steps===null?empty:String(steps).replace(/\B(?=(\d{3})+(?!\d))/g,en?',':' ');
    const rate=pulse===null?empty:pulse+(en?' bpm':' уд/мин');
    const weather=weatherText(temperature);
    const battery=charge===null?empty:charge+'%';
    if(b) {
      metric('weather',weather,109,94,108);metric('battery',battery,233,94,104);
      segment(225,102,225,120,'#ffffff74',.8);
      metric('steps',total,266,182,128);metric('pulse',rate,250,234,144);
      segment(308,225,376,225,'#ffffff61',.8);
    } else {
      metric('battery',battery,290,157,104);metric('weather',weather,286,259,108);
      metric('steps',total,86,324,128);metric('pulse',rate,222,324,144);
    }
  }
  function drawHand(deg,length,width,insertLength) {
    ctx.save();ctx.translate(225,225);ctx.rotate(rad(deg));
    const w=width/2;
    if(ambient) {
      ctx.lineCap='round';segment(0,0,0,4-length,metal[5],width*.28);
    } else {
      shadow(3,2,'#000e',1.3);
      rect(-w,-length,width,length+3,.3,metal[2]);stroke('#14141b',.8);
      clearShadow();
      polygon(linear(0,-length,0,-10,metal[2],metal[1],metal[2]),-w+.65,-length+.6,-.18,-length+.6,-.18,0,-w+.65,0);
      polygon(linear(0,-length,0,-10,metal[1],metal[0],metal[1]),.18,-length+.6,w-.65,-length+.6,w-.65,0,.18,0);
      segment(0,-length+.5,0,0,'#fff',.66);
      rect(-w+.28,-length+.28,width-.56,length,.3);stroke(metal[2],.54);
      const start=-length+16;
      rect(-w+1.5,start,width-3,insertLength,1.2,metal[3]);stroke('#222b37a0',.7);
      shadow(1.4,0,metal[3],0);
      rect(-w+2.2,start+.66,width-4.4,insertLength-1.32,1,metal[4]);
      clearShadow();
      segment(-w+2.4,start+2,-w+2.4,start+insertLength-2,'#ffffffc0',.53);
    }
    ctx.restore();
  }
  drawHand(30*(Number(hour)%12)+minute*.5,119,11.4,58);
  drawHand(minute*6,173,9.6,104);
  if(ambient) {
    circle(225,225,5,'#000');stroke(metal[5],1.6);
    ctx.font='600 23px "Segoe UI", Arial';
    write(String(day),dateX,dateY,'#84909b',36,2);
  } else {
    shadow(2.65,1.4,'#000c');circle(225,225,13,silver(214,214,21));
    stroke('#19191c',.66);clearShadow();
    circle(225,225,11.7,linear(220,214,230,236,'#fff','#888888','#d3d2d1'));stroke('#fff',.6);
    circle(225,225,9.9,silver(216,216,16));stroke('#333238',.7);
    circle(225,225,6.55,'#3a3737');circle(225,224.7,5.5,linear(224,220,226,230,'#fdfdfd','#fbfbfb',[.51,'#8b8886'],'#353338'));
    stroke('#f0efef',.7);
  }
  // Табличные позиции и верхний слой сохраняют читаемость времени при скрещивании стрелок.
  const h=format12?(Number(hour)%12||12):hour;
  const time=String(h).padStart(2,'0')+String(minute).padStart(2,'0');
  const midY=b?310:126;
  const {size,w,face}=fontStyle;
  ctx.font=(ambient?'400 ':'700 ')+size+'px '+face;
  const color=ambient?'#aab4bf':'#fdfdfa';
  const m=ctx.measureText('08');
  const baseline=midY+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)*.5;
  ctx.lineWidth=ambient?3.5:2.5;ctx.strokeStyle=ambient?'#000':'#020918';
  if(ambient) {
    rect(225-2*w-10,midY-24,4*w+20,48,4,'#000a');
  }
  ctx.fillStyle=color;
  if(!ambient)shadow(3,1.45,'#000e');
  for(let j=0;j<4;j++) {
    const x=225+(j<2?-1:1)*(9+w*(j===0||j===3?1.5:.5));
    ctx.strokeText(time[j],x,baseline,w);
    ctx.fillText(time[j],x,baseline,w);
  }
  for(const y of [midY-9.5,midY+9.5]) {
    circle(225,y,ambient?2.6:4.15);stroke(ambient?'#000':'#020918',2);fill(color);
  }
  ctx.restore();
}
