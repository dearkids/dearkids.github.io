"use strict";
/* Seasons: the facts and the painted landscape.
   To move a month to another season, change only SETS below. */
var SEASONS=(function(){
var MON=["January","February","March","April","May","June","July","August","September","October","November","December"];
/* what the girl holds */
var HOLD={spring:"Pinwheel",summer:"Watermelon",monsoon:"Paper boat",autumn:"Diwali lamp",winter:"Hot drink"};
function hold(set,s){return s==="autumn"&&set!=="india"?"Red leaf":HOLD[s]}
var DATA={
 spring:{n:"Spring",e:"🌸",col:"#ff9cc2",fact:"Flowers open!",wear:[["👕","T-shirt"]],eat:[["🍓","Strawberry"]],see:[["🌸","Flowers"],["🦋","Butterfly"]],
   obj:[["🌸","Flowers"],["🦋","Butterfly"],["🐝","Bee"],["🐣","Baby bird"],["🌷","Tulip"]]},
 summer:{n:"Summer",e:"☀️",col:"#ffc928",fact:"It is hot!",wear:[["🕶️","Sunglasses"]],eat:[["🥭","Mango"]],see:[["☀️","Hot sun"],["🏖️","Beach"]],
   obj:[["🥭","Mango"],["🍦","Ice cream"],["🍉","Watermelon"],["🕶️","Sunglasses"],["🏖️","Beach"],["👒","Sun hat"]]},
 monsoon:{n:"Monsoon",e:"🌧️",col:"#62b6f2",also:"the rainy season",fact:"Splash!",wear:[["☔","Umbrella"]],eat:[["🌽","Hot corn"]],see:[["🐸","Frog"],["🌈","Rainbow"]],
   obj:[["☔","Umbrella"],["🌧️","Rain"],["🐸","Frog"],["🌈","Rainbow"],["💦","Puddles"]]},
 autumn:{n:"Autumn",e:"🍂",col:"#f79a48",fact:"Leaves fall down!",wear:[["👖","Long pants"]],eat:[["🍎","Apple"]],see:[["🍂","Dry leaves"],["🍁","Red leaf"]],
   obj:[["🍂","Dry leaves"],["🍁","Red leaf"],["🌰","Nuts"],["🌾","Harvest"]]},
 winter:{n:"Winter",e:"❄️",col:"#bfe4f8",fact:"It is cold!",wear:[["🧣","Scarf"]],eat:[["🥕","Carrot"]],see:[["❄️","Snow"],["🔥","Warm fire"]],
   obj:[["🧣","Scarf"],["🧤","Gloves"],["⛄","Snowman"],["❄️","Snow"],["🧥","Warm coat"]]}
};
var SETS={
 india:{n:"🇮🇳 India",k:"5 seasons",order:["spring","summer","monsoon","autumn","winter"],from:{spring:1,summer:3,monsoon:6,autumn:9,winter:11},len:{spring:2,summer:3,monsoon:3,autumn:2,winter:2},extra:{autumn:[["🪔","Diwali lamp"]],spring:[["🎨","Holi colours"]]}},
 north:{n:"🌍 USA, UK",k:"4 seasons",order:["spring","summer","autumn","winter"],from:{spring:2,summer:5,autumn:8,winter:11},len:{spring:3,summer:3,autumn:3,winter:3},extra:{autumn:[["🎃","Pumpkin"]]}}
};
var TAU=Math.PI*2;
function mod(a,n){return((a%n)+n)%n}
function clamp(v,a,b){a=a===undefined?0:a;b=b===undefined?1:b;return Math.min(b,Math.max(a,v))}
function step(a,b,v){v=clamp((v-a)/(b-a));return v*v*(3-2*v)}
function monthsOf(set,s){var S=SETS[set],o=[];for(var i=0;i<S.len[s];i++)o.push((S.from[s]+i)%12);return o}
function seasonOf(set,y){var S=SETS[set];y=mod(y,12);for(var i=0;i<S.order.length;i++){var s=S.order[i];if(mod(y-S.from[s],12)<S.len[s])return s}}
function weights(set,y){var S=SETS[set],o={spring:0,summer:0,monsoon:0,autumn:0,winter:0},b=.32;
  S.order.forEach(function(s){var u=mod(y-S.from[s]+3,12)-3,L=S.len[s];o[s]=step(-b,b,u)*(1-step(L-b,L+b,u))});return o}
function objs(set,s){return DATA[s].obj.concat(SETS[set].extra[s]||[])}
function sentence(set,s){var m=monthsOf(set,s).map(function(i){return MON[i]}),d=DATA[s];return d.n+(d.also?", "+d.also:"")+". "+m.slice(0,-1).join(", ")+" and "+m[m.length-1]+". "+d.fact}

/* ---------- colour ---------- */
function rgb(h){return[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]}
function hex(p){return"#"+p.map(function(v){return("0"+Math.round(clamp(v,0,255)).toString(16)).slice(-2)}).join("")}
function mix(a,b,t){var p=rgb(a),q=rgb(b);return hex(p.map(function(v,i){return v+(q[i]-v)*t}))}
var PAL={ /* sky top, sky low, far hill, near hill, ground, ground edge, leaf dark, leaf light, mountain */
 spring:["#63c0f5","#ffe3ee","#bfe6ab","#a0d980","#7fcd5c","#69bb49","#ff9cc4","#ffc4dc","#a9b8dc"],
 summer:["#2fabf3","#fff0b0","#dcd888","#c9cf64","#bccb50","#a6b83e","#3d9a45","#5cb854","#b9b3cf"],
 monsoon:["#8099ad","#ccd9df","#74b48b","#53a467","#3f9a52","#318746","#23803f","#37994f","#8296ab"],
 autumn:["#76bdea","#ffe0ad","#dfbd78","#d3a853","#cb9f48","#b6883a","#e67d28","#f5ac3d","#b4a9c4"],
 winter:["#9fc6e3","#f1f4f6","#bccfbd","#a8c1a4","#a1b98f","#8fa97e","#a9a07a","#c2b98c","#a7b9d2"],
 snow:["#94c0e2","#f3f7fa","#e2ecf4","#eaf2f8","#f4f8fb","#d9e6f0","#dbe7f0","#ffffff","#a7b9d2"]};
function rr(c,x,y,w,h,r,f){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();c.fillStyle=f;c.fill()}
function dot(c,x,y,r,f){if(r<=0)return;c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=f;c.fill()}
function oval(c,x,y,a,b,f,r){if(a<=0||b<=0)return;c.beginPath();c.ellipse(x,y,a,b,r||0,0,TAU);c.fillStyle=f;c.fill()}
function poly(c,p,f){c.beginPath();p.forEach(function(q,i){i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])});c.closePath();c.fillStyle=f;c.fill()}
function line(c,p,col,w){c.beginPath();p.forEach(function(q,i){i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])});c.strokeStyle=col;c.lineWidth=w;c.lineCap=c.lineJoin="round";c.stroke()}
function arc(c,x,y,r,a,b,col,w){c.beginPath();c.arc(x,y,r,a,b);c.strokeStyle=col;c.lineWidth=w;c.lineCap="round";c.stroke()}
function leaf(c,x,y,r,a,f){c.save();c.translate(x,y);c.rotate(a);c.beginPath();c.moveTo(-r,0);c.quadraticCurveTo(0,-r*.95,r,0);c.quadraticCurveTo(0,r*.95,-r,0);c.fillStyle=f;c.fill();c.restore()}
function seed(i,k){return mod(Math.sin(i*127.1+k*311.7)*43758.5453,1)}

/* ---------- the child; feet at 0,0 and about 100 tall ---------- */
var SKIN="#c98a5b",HAIR="#2b1d1a";
function child(c,s,t,N,night){
  var wave=Math.sin(t*3)*4,A={spring:"#ffd23f",summer:"#ff5d5d",monsoon:"#ffd21f",autumn:"#d8572a",winter:"#3f6fd8"}[s],
    P={spring:"#4a9d8e",summer:"#3d7fd1",monsoon:"#ffd21f",autumn:"#3f5f94",winter:"#2f3f66"}[s],
    F={spring:"#ffffff",summer:"#7a4a2a",monsoon:"#e23b4e",autumn:"#7a4a2a",winter:"#8a4b2d"}[s],long=s==="autumn"||s==="winter"||s==="monsoon";
  oval(c,0,1,26,5,"rgba(20,30,40,.2)");
  if(s==="monsoon"){line(c,[[25,-50],[16,-128]],N("#6b4a35"),3);}
  [-8,8].forEach(function(x){line(c,[[x,-30],[x,-6]],N(long?P==="#ffd21f"?SKIN:P:SKIN),8);if(!long)line(c,[[x,-30],[x,-19]],N(P),11);
    if(s==="monsoon"||s==="winter")rr(c,x-6,-17,12,15,4,N(F));oval(c,x+(x<0?-2:2),-3,8,4.5,N(F))});
  /* arms */
  var sl=N(long?A:SKIN),hand=N(s==="winter"?"#e23b4e":SKIN);
  line(c,[[-14,-54],[-27,-44-wave]],sl,8);dot(c,-28,-44-wave,5,hand);
  line(c,[[14,-54],[25,-52]],sl,8);
  if(!long){line(c,[[-14,-54],[-19,-50-wave*.4]],N(A),10);line(c,[[14,-54],[19,-53]],N(A),10)}
  /* body */
  var bw=s==="monsoon"||s==="winter"?21:17,bl=s==="monsoon"?-18:s==="winter"?-22:-27;
  c.beginPath();c.moveTo(-14,-62);c.lineTo(14,-62);c.quadraticCurveTo(18,-60,bw,bl);c.lineTo(-bw,bl);c.quadraticCurveTo(-18,-60,-14,-62);c.fillStyle=N(A);c.fill();
  if(s==="autumn"){c.fillStyle=N("#ffd08a");c.fillRect(-16.5,-47,33,6)}
  if(s==="monsoon"||s==="winter"){line(c,[[0,-58],[0,bl+3]],N(s==="winter"?"#2c51a6":"#e0b000"),1.6);[-52,-42,-32].forEach(function(y){dot(c,5,y,1.9,N("#fff"))})}
  if(s==="spring")dot(c,0,-46,6,N("#ff7fae"));
  if(s==="summer")[-50,-42,-34].forEach(function(y){c.fillStyle=N("#fff");c.fillRect(-16,y,32,3)});
  /* head */
  if(s==="monsoon")dot(c,0,-80,21,N("#ffd21f"));else if(s!=="winter"){dot(c,0,-83,18.5,N(HAIR));}
  dot(c,-16,-78,4,N(SKIN));dot(c,16,-78,4,N(SKIN));dot(c,0,-79,16.5,N(SKIN));
  if(s!=="winter"&&s!=="monsoon"){c.beginPath();c.arc(0,-81,17.5,Math.PI*1.03,Math.PI*1.97);c.quadraticCurveTo(4,-90,-4,-86);c.quadraticCurveTo(-12,-84,-17,-80);c.fillStyle=N(HAIR);c.fill()}
  if(s==="monsoon"){c.beginPath();c.arc(0,-83,14,Math.PI*1.08,Math.PI*1.92);c.quadraticCurveTo(0,-88,-13,-86);c.fillStyle=N(HAIR);c.fill()}
  if(s==="summer"&&!night){[-7,7].forEach(function(x){rr(c,x-6,-84,12,9,4,"#1b1d3a");line(c,[[x-2.5,-81],[x-.5,-82.5]],"#7fb4ff",1.6)});line(c,[[-2,-81],[2,-81]],"#1b1d3a",2)}
  else{var bl2=mod(t,3.7)<.13;[-6.5,6.5].forEach(function(x){if(bl2)line(c,[[x-2.5,-79],[x+2.5,-79]],"#1b1d3a",1.8);else{dot(c,x,-79,2.7,"#1b1d3a");dot(c,x+.9,-80,1,"#fff")}})}
  c.globalAlpha=.45;dot(c,-10.5,-73,3,"#ff6f6f");dot(c,10.5,-73,3,"#ff6f6f");c.globalAlpha=1;arc(c,0,-75,5.5,.25,Math.PI-.25,"#7a2b2b",2);
  /* the thing in the hand, and what is worn */
  if(s==="spring"){[[-5,-78,"#ff6fa5"],[2,-83,"#fff"],[8,-77,"#b77bff"]].forEach(function(f){line(c,[[26,-52],[26+f[0],f[1]]],N("#3f9a45"),2);for(var i=0;i<5;i++)dot(c,26+f[0]+Math.cos(i*TAU/5)*3.6,f[1]+Math.sin(i*TAU/5)*3.6,3,N(f[2]));dot(c,26+f[0],f[1],2.3,N("#ffd23f"))})}
  if(s==="summer"){oval(c,0,-91,27,5.5,N("#f3d48a"));c.beginPath();c.arc(0,-92,16,Math.PI,TAU);c.fillStyle=N("#f7dd9c");c.fill();c.fillStyle=N("#ff5d5d");c.fillRect(-16,-96,32,4);
    poly(c,[[20,-62],[32,-62],[26,-44]],N("#e0a254"));dot(c,26,-66,7.5,N("#ff9cc4"));dot(c,26,-75,6.5,N("#fff3d6"));dot(c,27,-82,2.4,N("#e23b4e"))}
  if(s==="autumn"){leaf(c,28,-66,13,-1,N("#f2a531"));line(c,[[22,-53],[32,-76]],N("#a85f1e"),1.6)}
  if(s==="winter"){c.beginPath();c.arc(0,-83,18,Math.PI*1.02,Math.PI*1.98);c.fillStyle=N("#e23b4e");c.fill();rr(c,-19,-89,38,8,4,N("#fff"));dot(c,0,-103,6,N("#fff"));
    rr(c,-15,-66,30,8,4,N("#ffc928"));rr(c,5,-62,8,20,3,N("#f0b400"))}
  dot(c,26,-52,5,hand);
  if(s==="monsoon"){c.save();c.translate(16,-124);c.rotate(-.12+Math.sin(t*1.7)*.04);var R=50;["#ff5d73","#fff","#ff5d73","#fff","#ff5d73"].forEach(function(k,i){var a=-R+i*R*.4,b=a+R*.4;c.beginPath();c.moveTo(0,-R*.72);c.quadraticCurveTo(a*1.02,-R*.62,a,0);c.quadraticCurveTo((a+b)/2,-9,b,0);c.quadraticCurveTo(b*1.02,-R*.62,0,-R*.72);c.fillStyle=N(k);c.fill()});dot(c,0,-R*.74,2.6,N("#6b4a35"));c.restore()}
}

/* the girl: her own clothes, two plaits, and something different to hold each season */
function girl(c,s,t,N,night,india){
  var wave=Math.sin(t*2.6+1)*4,SK="#d79a6a",HR="#33201b",A={spring:"#a06be0",summer:"#17a9a0",monsoon:"#ff6fa8",autumn:"#3f8f5b",winter:"#8a4fc4"}[s],B={spring:"#ffd23f",summer:"#ff5d8f",monsoon:"#ffd23f",autumn:"#ff5d5d",winter:"#19b5b0"}[s],
    long=s==="autumn"||s==="winter"||s==="monsoon",i;
  oval(c,0,1,26,5,"rgba(20,30,40,.2)");
  [-7,7].forEach(function(x){line(c,[[x,-30],[x,-6]],N(s==="autumn"?"#7a3f5c":s==="winter"?"#4b3a7a":SK),7.5);if(s==="monsoon"||s==="winter")rr(c,x-6,-17,12,15,4,N(s==="monsoon"?"#7a4fd0":"#6b3f2a"));oval(c,x+(x<0?-2:2),-3,7.5,4.3,N({spring:"#ff6fa5",summer:"#ff5d8f",monsoon:"#7a4fd0",autumn:"#6b3f2a",winter:"#6b3f2a"}[s]))});
  /* plaits, behind */
  if(s!=="monsoon")[-1,1].forEach(function(k){for(i=0;i<4;i++)dot(c,k*(17+i*1.2),-72+i*7,5-i*.4,N(HR));oval(c,k*21,-46,4.6,3,N(B),k*.5);dot(c,k*21,-41,3,N(HR))});
  /* arms: one waves, one holds */
  var sl=N(long?A:SK),hand=N(s==="winter"?B:SK);
  line(c,[[13,-54],[26,-46-wave]],sl,7.5);dot(c,27,-46-wave,4.7,hand);line(c,[[-13,-54],[-25,-51]],sl,7.5);
  if(!long){line(c,[[13,-54],[18,-51-wave*.3]],N(A),10);line(c,[[-13,-54],[-18,-53]],N(A),10)}
  /* dress */
  c.beginPath();c.moveTo(-13,-62);c.lineTo(13,-62);c.quadraticCurveTo(14,-46,24,-22);c.quadraticCurveTo(0,-15,-24,-22);c.quadraticCurveTo(-14,-46,-13,-62);c.fillStyle=N(A);c.fill();
  if(s==="monsoon"||s==="winter"){line(c,[[0,-58],[0,-21]],N(mix(A,"#000000",.2)),1.5);[-52,-42,-32].forEach(function(y){dot(c,4.5,y,1.9,N("#fff"))})}
  else{line(c,[[-14.5,-46],[14.5,-46]],N(B),4);[[-13,-28],[0,-25],[13,-28],[-7,-36],[7,-36]].forEach(function(p){dot(c,p[0],p[1],s==="autumn"?1.8:2.3,N(s==="autumn"?"#ffd08a":"#fff"))})}
  /* head */
  if(s==="monsoon")dot(c,0,-80,21,N(A));else dot(c,0,-82,18.8,N(HR));
  dot(c,-16,-78,3.8,N(SK));dot(c,16,-78,3.8,N(SK));dot(c,0,-79,16.3,N(SK));
  c.beginPath();c.arc(0,-81,s==="monsoon"?14.5:17.4,Math.PI*1.02,Math.PI*1.98);c.quadraticCurveTo(11,-92,0,-92);c.quadraticCurveTo(-11,-92,s==="monsoon"?-14:-17,-80);c.fillStyle=N(HR);c.fill();
  var bl=mod(t+1.6,4.1)<.13;[-6.5,6.5].forEach(function(x){if(bl)line(c,[[x-2.5,-79],[x+2.5,-79]],"#1b1d3a",1.8);else{dot(c,x,-79,2.8,"#1b1d3a");dot(c,x+.9,-80,1,"#fff");line(c,[[x+(x<0?-2:2),-80.5],[x+(x<0?-4.4:4.4),-82.3]],"#1b1d3a",1.3)}});
  c.globalAlpha=.5;dot(c,-10.5,-73,3.1,"#ff6f6f");dot(c,10.5,-73,3.1,"#ff6f6f");c.globalAlpha=1;arc(c,0,-75,5.5,.2,Math.PI-.2,"#7a2b2b",2);dot(c,-16.5,-73.5,1.4,N("#ffd23f"));dot(c,16.5,-73.5,1.4,N("#ffd23f"));
  if(s==="spring"||s==="summer"||s==="autumn"){oval(c,6,-98,6,4,N(B),-.5);oval(c,16,-94,6,4,N(B),.9);dot(c,11,-96.5,2.6,N(mix(B,"#000000",.15)))}
  if(s==="winter"){c.beginPath();c.arc(0,-83,18,Math.PI*1.02,Math.PI*1.98);c.fillStyle=N(B);c.fill();rr(c,-19,-89,38,8,4,N("#fff"));dot(c,0,-103,6,N("#ffd23f"));rr(c,-15,-66,30,8,4,N("#ff6fa5"));rr(c,-13,-62,8,18,3,N("#e8558d"))}
  /* what she holds */
  c.save();c.translate(-27,-53);dot(c,1,0,4.7,hand);
  if(s==="spring"){line(c,[[0,2],[-3,-22]],N("#8a5a3a"),2.4);c.translate(-3,-24);c.rotate(t*2.4);["#ff5d73","#ffd23f","#4aa8ff","#58c96b"].forEach(function(k){c.rotate(TAU/4);poly(c,[[0,0],[0,-14],[8,-8]],N(k))});dot(c,0,0,2.4,"#fff")}
  if(s==="summer"){c.translate(-3,-5);c.rotate(-.25);c.beginPath();c.arc(0,0,14,0,Math.PI);c.closePath();c.fillStyle=N("#2f9a4a");c.fill();c.beginPath();c.arc(0,0,11,0,Math.PI);c.closePath();c.fillStyle=N("#ff4f62");c.fill();[[-5,4],[0,7],[5,4]].forEach(function(p){oval(c,p[0],p[1],1,1.7,"#2b1d1a")})}
  if(s==="monsoon"){c.translate(-3,-3);poly(c,[[-14,-5],[14,-5],[8,3],[-8,3]],N("#ffffff"));poly(c,[[-6,-5],[0,-17],[6,-5]],N("#dfe9f5"))}
  if(s==="autumn"){if(india){c.globalAlpha=night?.35:.15;dot(c,-2,-11,17,"#ffb020");c.globalAlpha=1;c.beginPath();c.arc(-2,-6,9,0,Math.PI);c.closePath();c.fillStyle=N("#b5532a");c.fill();oval(c,-2,-12,2.8,6+Math.sin(t*10)*.8,"#ffb020");oval(c,-2,-10.5,1.4,3.4,"#fff3a0")}
    else{leaf(c,-2,-12,12,-1.9,N("#d8432a"));line(c,[[0,0],[-1,-18]],N("#8a2a1a"),1.5)}}
  if(s==="winter"){rr(c,-10,-11,13,13,3,N("#ffd23f"));arc(c,-11,-4.5,3.6,Math.PI*.5,Math.PI*1.5,N("#ffd23f"),2.4);for(i=0;i<2;i++){var q=mod(t*.5+i*.5,1);c.globalAlpha=.6*(1-q);dot(c,-4+Math.sin(q*7+i)*2.5,-14-q*15,2.4+q*2.5,"#fff")}c.globalAlpha=1}
  c.restore();
}

/* ---------- a scene that can be drawn again and again ----------
   y: place in the year 0..12, sun: angle, 0 = sunrise, 90 = noon, 180 = sunset, 270 = midnight */
var BOY=.7,GIRL=.49; /* where they stand, from left 0 to right 1 */
function Scene(canvas,opt){
  var c=canvas.getContext("2d"),Z={y:1.5,sun:125,set:"india",t:0,shake:0,hop:0,hopG:0,gyF:.62,top:.1,bits:[],kid:"",kidT:9},w=1,h=1;
  Object.assign(Z,opt||{});
  Z.size=function(){var d=Math.min(2,window.devicePixelRatio||1),r=canvas.getBoundingClientRect();w=Math.max(1,r.width);h=Math.max(1,r.height);if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}c.setTransform(d,0,0,d,0,0)};
  function geo(){var gy=Z.gy||h*Z.gyF,top=Z.topPx===undefined?h*Z.top:Z.topPx,s=Math.min(Math.max(w/352,.62),(gy-top)/235,1.7);if(s<.3)s=.3;
    var mid=Math.min(w,980),l=(w-mid)/2;return{gy:gy,top:top,s:s,X:function(f){return l+mid*f},R:clamp(27*s,14,44)}}
  function body(g,a,W){var k=a*Math.PI/180,alt=.9+.1*W.summer-.1*W.winter,ry=(g.gy-g.top-g.R*1.5)*alt;return{x:w/2-Math.cos(k)*Math.min(w*.4,430),y:g.gy+6-Math.sin(k)*ry,ry:ry}}
  Z.night=function(){return 1-step(-.38,.22,Math.sin(Z.sun*Math.PI/180))};
  Z.dark=function(){return 1-step(-.5,.02,Math.sin(Z.sun*Math.PI/180))};
  Z.weather=function(){return weights(Z.set,Z.y)};
  /* what is under the finger? */
  Z.hit=function(x,y){var g=geo(),W=Z.weather(),a=body(g,Z.sun,W),b=body(g,Z.sun+180,W),r=Math.max(38,g.R*1.5);
    if(a.y<g.gy+10&&Math.hypot(x-a.x,y-a.y)<r)return"sun";if(b.y<g.gy+10&&Math.hypot(x-b.x,y-b.y)<r)return"moon";
    if(y>g.gy-90*g.s&&y<g.gy+48*g.s){var bx=Math.abs(x-g.X(BOY)),gx=Math.abs(x-g.X(GIRL));if(Math.min(bx,gx)<34*g.s+8)return gx<bx?"girl":"kid"}
    if(Math.abs(x-g.X(.2))<82*g.s&&y>g.gy-185*g.s&&y<g.gy+30*g.s)return"tree";return""};
  Z.pull=function(what,x,y){var g=geo(),a=body(g,Z.sun,Z.weather());var k=Math.atan2((g.gy+6-y)/a.ry,-(x-w/2)/Math.min(w*.4,430))*180/Math.PI;Z.sun=mod(what==="moon"?k-180:k,360)};
  Z.shakeTree=function(){var g=geo(),s=seasonOf(Z.set,Z.y);Z.shake=1;for(var i=0;i<(s==="summer"?3:12);i++)Z.bits.push({k:s,x:g.X(.2)+(seed(i,Z.t)-.5)*120*g.s,y:g.gy-(75+seed(i,Z.t+1)*85)*g.s,v:s==="summer"?0:20,g:s==="summer"?420:s==="monsoon"?500:26,p:seed(i,3)*6,l:s==="summer"?3:4,e:g.gy+(14+seed(i,5)*16)*g.s})};
  Z.jump=function(who){if(who!=="girl")Z.hop=1;if(who!=="kid")Z.hopG=1};
  Z.draw=function(dt){
    dt=dt||0;Z.t+=dt;var t=Z.t,W=Z.weather(),g=geo(),s=g.s,gy=g.gy,n=Z.night(),sn=Math.sin(Z.sun*Math.PI/180),snow=Z.set==="north",cur=seasonOf(Z.set,Z.y),x,y;
    if(cur!==Z.kid){Z.kid=cur;Z.kidT=0}Z.kidT+=dt;
    function P(i){var o=[0,0,0];for(var k in W)if(W[k]){var q=rgb(PAL[k==="winter"&&snow?"snow":k][i]);o[0]+=q[0]*W[k];o[1]+=q[1]*W[k];o[2]+=q[2]*W[k]}return hex(o)}
    function N(d,k){return n?mix(d,"#142452",n*(k===undefined?.62:k)):d}
    function K(d){return N(d,.3)}
    /* sky */
    var dk=Z.dark(),dusk=Math.exp(-Math.pow((sn-.02)/.3,2))*(1-W.monsoon*.45),a=mix(mix(P(0),"#e8697a",dusk*.62),"#0d1a45",dk),b=mix(mix(P(1),"#ffb45e",dusk*.85),"#3a4d8f",dk*(1-dusk*.5));
    var G=c.createLinearGradient(0,0,0,gy);G.addColorStop(0,a);G.addColorStop(1,b);c.fillStyle=G;c.fillRect(0,0,w,h);
    if(n>.15){for(var i=0;i<70;i++){c.globalAlpha=(n-.15)*(1-W.monsoon*.75)*(.55+.45*Math.sin(t*2+i*1.7));dot(c,seed(i,1)*w,seed(i,2)*gy*.85,.8+seed(i,3)*1.5,"#fff")}c.globalAlpha=1}
    /* rainbow near the end of the rain */
    var rb=W.monsoon*(1-n)*step(.55,.75,mod(Z.y-6,12)/3);if(rb>.02){c.globalAlpha=rb*.6;["#ff5d5d","#ff9f45","#ffe14d","#58c96b","#4aa8ff","#8a6bff"].forEach(function(k,i){arc(c,w*.5,gy+20*s,(178-i*8)*s,Math.PI,TAU,k,8.5*s)});c.globalAlpha=1}
    function clouds(from,to){var cc=N(mix("#ffffff","#64788c",W.monsoon*.85),.55);for(var i=from;i<to;i++){var al=i<3?.9:W.monsoon+.0;if(al<.03)continue;c.globalAlpha=al*(i<3?1-n*.35:1);var k=(.6+seed(i,4)*.6)*s*(1+W.monsoon*.45),X=mod(seed(i,1)+(i<3?.62:0)+t*.008*(1+seed(i,2)),1.4)*w*1.1-w*.25,Y=g.top+(gy-g.top)*(.06+seed(i,6)*.36);
      [[0,0,20],[24,-11,26],[52,-3,22],[74,4,14]].forEach(function(q){dot(c,X+q[0]*k,Y+q[1]*k,q[2]*k,cc)});rr(c,X-4*k,Y+2*k,84*k,16*k,8*k,cc)}c.globalAlpha=1;}
    clouds(0,3);
    /* sun and moon on one big wheel */
    var A=body(g,Z.sun,W),M=body(g,Z.sun+180,W),R=g.R*(1+.22*W.summer);
    if(A.y<gy+R*2.2){var sc=mix("#ffd21f","#ff7038",clamp(dusk*1.1));c.globalAlpha=(1-W.monsoon*.45);
      c.save();c.translate(A.x,A.y);c.rotate(t*.18);for(i=0;i<12;i++){c.rotate(TAU/12);c.beginPath();c.moveTo(-R*.2,-R*1.18);c.lineTo(0,-R*(1.55+.1*Math.sin(t*3+i*2)));c.lineTo(R*.2,-R*1.18);c.closePath();c.fillStyle=sc;c.fill()}c.restore();
      c.globalAlpha*=.3;dot(c,A.x,A.y,R*1.9,"#fff2b0");c.globalAlpha=1;dot(c,A.x,A.y,R,W.monsoon?mix(sc,"#f3e6b0",W.monsoon*.5):sc);
      [-1,1].forEach(function(k){dot(c,A.x+k*R*.33,A.y-R*.1,R*.1,"#7a3b00");c.globalAlpha=.4;dot(c,A.x+k*R*.58,A.y+R*.16,R*.15,"#ff5a3a");c.globalAlpha=1});arc(c,A.x,A.y+R*.08,R*.36,.3,Math.PI-.3,"#7a3b00",R*.1)}
    if(M.y<gy+R*2){var r=g.R*1.05;c.globalAlpha=.16;dot(c,M.x,M.y,r*1.7,"#fff7d6");c.globalAlpha=.3+.7*n;dot(c,M.x,M.y,r,"#fff4cf");[[-.35,-.45,.17],[.45,-.35,.12],[.5,.35,.16],[-.55,.3,.1]].forEach(function(q){dot(c,M.x+q[0]*r,M.y+q[1]*r,q[2]*r,"#eadcae")});
      [-1,1].forEach(function(k){arc(c,M.x+k*r*.33,M.y-r*.08,r*.14,.2,Math.PI-.2,"#6a5a86",r*.08)});arc(c,M.x,M.y+r*.2,r*.2,.3,Math.PI-.3,"#6a5a86",r*.08);c.globalAlpha=1}
    /* mountains with snow caps */
    var mc=N(P(8));[[.48,120,120],[.78,150,150],[1.04,105,120]].forEach(function(q){var x=g.X(q[0]),H=q[1]*s,B=q[2]*s;poly(c,[[x-B,gy],[x,gy-H],[x+B,gy]],mc);var k=.2+.45*W.winter+.05*W.spring;
      if(k>.02)poly(c,[[x-B*k,gy-H*(1-k)],[x,gy-H],[x+B*k,gy-H*(1-k)],[x+B*k*.45,gy-H*(1-k*.8)],[x,gy-H*(1-k*1.12)],[x-B*k*.45,gy-H*(1-k*.8)]],N("#ffffff",.5))});
    /* clouds */
    clouds(3,8);
    /* hills */
    function hill(base,amp,len,ph,col){c.beginPath();c.moveTo(0,h);for(var x=0;x<=w+14;x+=14)c.lineTo(x,gy-s*(base+amp*Math.sin(x/s/len+ph)+amp*.4*Math.sin(x/s/len*2.3+ph)));c.lineTo(w,h);c.fillStyle=col;c.fill()}
    hill(34,18,92,.6,N(P(2)));
    /* house */
    (function(){var x=g.X(.86),y=gy+2,u=s*.92,L=step(.35,.75,n);if(L){c.globalAlpha=.16*L;dot(c,x,y-30*u,74*u,"#ffd23f");c.globalAlpha=1}
      rr(c,x+16*u,y-86*u,11*u,26*u,2,N("#a24b3b"));if(W.winter>.1)for(var i=0;i<4;i++){var q=mod(t*.22+i/4,1);c.globalAlpha=W.winter*.55*(1-q);dot(c,x+(22+Math.sin(q*6)*7)*u,y-(90+q*52)*u,(4+q*10)*u,N("#ffffff",.3))}c.globalAlpha=1;
      c.fillStyle=N("#fff3dc");c.fillRect(x-35*u,y-50*u,70*u,54*u);poly(c,[[x-45*u,y-48*u],[x,y-86*u],[x+45*u,y-48*u]],N("#e25a3f"));if(snow&&W.winter>.05){c.globalAlpha=W.winter;poly(c,[[x-45*u,y-48*u],[x,y-86*u],[x+45*u,y-48*u],[x+31*u,y-51*u],[x,y-75*u],[x-31*u,y-51*u]],N("#ffffff",.4));c.globalAlpha=1}
      var win=mix(N("#8fc3da"),"#ffe07a",L);[-21,10].forEach(function(a){rr(c,x+a*u,y-41*u,15*u,15*u,2,win)});rr(c,x-7*u,y-27*u,14*u,30*u,3,N("#2d6f86"));
      if(!snow&&W.autumn>.05)for(i=0;i<7;i++){var X=x+(-39+i*13)*u,Y=y+4*u;c.globalAlpha=W.autumn*(.25+.75*n)*.35;dot(c,X,Y-5*u,(8+Math.sin(t*9+i*2))*u,"#ffb020");c.globalAlpha=W.autumn;oval(c,X,Y,4.6*u,2.6*u,"#b5532a");oval(c,X,Y-5*u,1.9*u,(3.6+.7*Math.sin(t*11+i))*u,"#ffe14d")}c.globalAlpha=1})();
    hill(4,7,70,1.4,N(P(3)));
    G=c.createLinearGradient(0,gy,0,h);G.addColorStop(0,N(P(4)));G.addColorStop(1,N(P(5)));c.fillStyle=G;c.beginPath();c.moveTo(0,h);for(var x=0;x<=w+14;x+=14)c.lineTo(x,gy+10*s+4*s*Math.sin(x/s/55));c.lineTo(w,h);c.fill();
    /* flowers and grass */
    for(i=0;i<34;i++){var fx=seed(i,11)*w,fy=gy+(22+seed(i,12)*150)*s;if(fy>h)continue;var sw=Math.sin(t*2+i)*1.6*s;
      if(i%2){var gr=(1-W.winter*(snow?1:.5));if(gr>.05){c.globalAlpha=gr*.8;line(c,[[fx-3*s,fy],[fx-5*s+sw,fy-7*s]],N(P(3)),1.8*s);line(c,[[fx,fy],[fx+sw,fy-9*s]],N(P(3)),1.8*s);line(c,[[fx+3*s,fy],[fx+5*s+sw,fy-7*s]],N(P(3)),1.8*s);c.globalAlpha=1}}
      else if(W.spring>.03){var z=W.spring*s,col=["#ff6fa5","#ffffff","#b77bff","#ffd23f"][i%4];line(c,[[fx,fy],[fx+sw,fy-13*z]],N("#3f9a45"),1.8*z);for(var j=0;j<5;j++)dot(c,fx+sw+Math.cos(j*TAU/5)*3.4*z,fy-15*z+Math.sin(j*TAU/5)*3.4*z,2.8*z,K(col));dot(c,fx+sw,fy-15*z,2.1*z,K("#ff9f1a"))}}
    /* puddles, a paper boat and a frog */
    if(W.monsoon>.05){var pz=W.monsoon;[[.31,50,42],[.85,46,30]].forEach(function(q,i){var x=g.X(q[0]),y=gy+q[1]*s;oval(c,x,y,q[2]*s*pz,8*s*pz,N("#8cc4e6"));for(var j=0;j<3;j++){var r=mod(t*.9+j/3+i*.2,1);c.globalAlpha=(1-r)*pz;c.beginPath();c.ellipse(x+(seed(j,i+7)-.5)*50*s*pz,y,r*12*s,r*3*s,0,0,TAU);c.strokeStyle="#fff";c.lineWidth=1.4;c.stroke();c.globalAlpha=1}});
      c.save();c.translate(g.X(.31)+Math.sin(t*.8)*14*s,gy+48*s);c.rotate(Math.sin(t*2)*.08);c.scale(s*pz,s*pz);poly(c,[[-15,-8],[15,-8],[9,0],[-9,0]],K("#ffffff"));poly(c,[[-7,-8],[0,-22],[7,-8]],K("#e8eef5"));c.restore();
      var fj=Math.max(0,Math.sin(t*2.2))*18*s;c.save();c.translate(g.X(.93),gy+44*s-fj);c.scale(s*pz,s*pz);oval(c,0,-6,12,8,K("#3fae4f"));[-6,6].forEach(function(x){dot(c,x,-14,4.4,K("#3fae4f"));dot(c,x,-14.5,2.8,"#fff");dot(c,x,-14.5,1.4,"#111")});arc(c,0,-8,6,.3,Math.PI-.3,"#1c5a2a",1.6);oval(c,-10,0,6,2.6,K("#359a44"));oval(c,10,0,6,2.6,K("#359a44"));c.restore()}
    /* tree */
    c.save();c.translate(g.X(.2),gy+22*s);Z.shake=Math.max(0,Z.shake-dt*1.2);c.rotate(Math.sin(t*1.1)*.012*(1+W.monsoon*2+W.autumn)+Math.sin(t*28)*.03*Z.shake);c.scale(s,s);
    var tr=N("#7d5237"),lf=W.spring+W.summer*1.06+W.monsoon*1.1+W.autumn*(.95-.3*clamp(mod(Z.y-SETS[Z.set].from.autumn,12)/3)),lw=lf+W.winter*0;
    poly(c,[[-15,2],[-8,-50],[-9,-92],[9,-92],[8,-50],[17,2]],tr);[[[0,-80],[-26,-112],[-48,-134]],[[0,-84],[26,-114],[46,-140]],[[0,-88],[-3,-130],[4,-166]],[[-26,-112],[-22,-142]],[[26,-114],[24,-150]],[[-14,-96],[-44,-104]],[[14,-98],[48,-108]]].forEach(function(p,i){line(c,p,tr,i<3?9:5)});
    if(W.winter>.05&&snow){c.globalAlpha=W.winter;[[[-24,-116],[-46,-138]],[[26,-119],[44,-144]],[[-16,-101],[-43,-108]],[[16,-103],[46,-112]]].forEach(function(p){line(c,p,N("#ffffff",.4),5)});c.globalAlpha=1}
    var CL=[[-48,-122,32],[50,-124,32],[-34,-98,26],[36,-100,27],[-22,-150,35],[22,-156,36],[0,-122,38]];
    CL.forEach(function(q,i){dot(c,q[0],q[1]+4,q[2]*lw,N(P(6)))});CL.forEach(function(q,i){dot(c,q[0]-3,q[1]-5,q[2]*.78*lw,N(P(7)))});
    if(W.spring>.03)for(i=0;i<26;i++){var q=CL[i%7],an=seed(i,21)*TAU,d=seed(i,22)*q[2]*.85;dot(c,q[0]+Math.cos(an)*d,q[1]+Math.sin(an)*d,(3+seed(i,23)*2)*W.spring,K(i%3?"#fff":"#ff7fae"))}
    if(W.autumn>.03)for(i=0;i<22;i++){q=CL[i%7];an=seed(i,31)*TAU;d=seed(i,32)*q[2]*.8*lw;c.globalAlpha=W.autumn;leaf(c,q[0]+Math.cos(an)*d,q[1]+Math.sin(an)*d,6,an,K(["#d8432a","#ffd04d","#c9611d"][i%3]))}c.globalAlpha=1;
    if(W.summer>.03)[[-50,-104],[-20,-112],[14,-108],[46,-104],[-32,-134],[30,-136],[2,-142]].forEach(function(q,i){line(c,[[q[0],q[1]-9],[q[0],q[1]]],N("#2f7a38"),1.6);oval(c,q[0]+1,q[1]+6*W.summer,6.4*W.summer,8.6*W.summer,K("#ffb01f"),.3);oval(c,q[0]-1,q[1]+3,2*W.summer,3*W.summer,K("#ff7a3a"),.3)});
    c.restore();
    /* leaf pile */
    if(W.autumn>.03){c.globalAlpha=W.autumn;for(i=0;i<34;i++)leaf(c,g.X(.24)+(seed(i,41)-.5)*150*s,gy+(26+seed(i,42)*22)*s,6*s,seed(i,43)*6,K(["#e67d28","#d8432a","#f5ac3d","#a85f1e"][i%4]));c.globalAlpha=1}
    /* winter: a fire in India, a snowman in snowy places */
    if(W.winter>.05){c.save();c.translate(g.X(.3),gy+46*s);c.scale(s*W.winter,s*W.winter);
      if(snow){oval(c,0,1,26,5,"rgba(20,40,80,.15)");dot(c,0,-17,20,N("#fff",.35));dot(c,0,-46,14,N("#fff",.35));[-5,5].forEach(function(x){dot(c,x,-49,2,"#222")});poly(c,[[0,-46],[14,-43],[0,-42]],K("#ff8a2a"));rr(c,-14,-37,28,6,3,K("#e23b4e"));c.fillStyle=K("#2b2f4a");c.fillRect(-9,-75,18,15);rr(c,-14,-62,28,4,2,K("#2b2f4a"));line(c,[[18,-22],[33,-34]],K("#6b4a35"),3);line(c,[[-18,-22],[-33,-36]],K("#6b4a35"),3);[-24,-15].forEach(function(y){dot(c,0,y,2,"#222")})}
      else{c.globalAlpha=.2+.15*n;dot(c,0,-14,44+Math.sin(t*8)*2,"#ffb020");c.globalAlpha=1;line(c,[[-18,0],[16,-7]],"#6b4026",7);line(c,[[18,0],[-16,-7]],"#7d5033",7);[["#ff6a2a",16,36],["#ffa62a",11,26],["#ffe45a",6,16]].forEach(function(f,i){var k=f[2]+Math.sin(t*10+i*2)*3,x=Math.sin(t*7+i)*2;c.beginPath();c.moveTo(-f[1],-5);c.quadraticCurveTo(-f[1],-k*.6,x,-k-5);c.quadraticCurveTo(f[1],-k*.6,f[1],-5);c.quadraticCurveTo(0,2,-f[1],-5);c.fillStyle=f[0];c.fill()})}
      c.restore()}
    if(W.winter>.03&&!snow)for(i=0;i<4;i++){var fY=gy-(66-i*26)*s,H2=34*s,fX=mod(t*.012*(i%2?1:-1)+i*.3,1)*w;G=c.createLinearGradient(0,fY-H2,0,fY+H2);var fc="rgba("+(n>.5?"150,170,215":"255,255,255")+",";G.addColorStop(0,fc+"0)");G.addColorStop(.5,fc+(.42*W.winter)+")");G.addColorStop(1,fc+"0)");c.fillStyle=G;[fX-w,fX].forEach(function(x){c.beginPath();c.ellipse(x+w*.5,fY,w*.62,H2,0,0,TAU);c.fill()})}
    /* the two children */
    Z.hop=Math.max(0,Z.hop-dt*1.7);Z.hopG=Math.max(0,Z.hopG-dt*1.7);
    [[BOY,Z.hop,0,child],[GIRL,Z.hopG,.12,girl]].forEach(function(q){var k=Z.kidT-q[2],pop=k>0&&k<.45?Math.sin(k/.45*Math.PI)*.22:0,up=Math.sin(q[1]*Math.PI)*34+Math.abs(Math.sin(t*2.4+q[2]*12))*1.6;c.save();c.translate(g.X(q[0]),gy+44*s-up*s);c.scale(s*(1.08+pop),s*(1.08-pop));q[3](c,cur,t,K,n>.6,!snow);c.restore()});
    /* butterflies, fireflies, birds */
    if(W.spring>.05&&n<.8)[["#ff8a3a",.5,.0],["#8a6bff",.4,2]].forEach(function(q){c.globalAlpha=W.spring*(1-n);var x=g.X(q[1])+Math.sin(t*.7+q[2])*60*s,y=gy-(34+Math.sin(t*1.3+q[2])*26)*s,f=Math.abs(Math.sin(t*9+q[2]));[-1,1].forEach(function(k){oval(c,x+k*5*s*f,y-3*s,6*s*f+.5,7*s,q[0],k*.4);oval(c,x+k*4*s*f,y+5*s,4*s*f+.5,5*s,q[0],-k*.4)});line(c,[[x,y-6*s],[x,y+7*s]],"#3a2a3a",2*s);c.globalAlpha=1});
    var ff=(W.summer+W.monsoon*.5)*n;if(ff>.05)for(i=0;i<16;i++){c.globalAlpha=ff*(.5+.5*Math.sin(t*2.4+i*2.1));x=seed(i,51)*w+Math.sin(t*.5+i)*18;y=gy-40*s+seed(i,52)*90*s+Math.cos(t*.7+i)*10;dot(c,x,y,5*s,"rgba(220,255,90,.35)");dot(c,x,y,2*s,"#eaff7a")}c.globalAlpha=1;
    if(W.winter*(1-n)>.1)for(i=0;i<5;i++){x=mod(t*.03,1.4)*w-w*.2-Math.abs(i-2)*17*s;y=g.top+(gy-g.top)*.4+(i-2)*9*s;c.globalAlpha=W.winter*(1-n);var fl=Math.sin(t*6+i)*4*s;line(c,[[x-7*s,y-fl],[x,y],[x+7*s,y-fl]],"#4a5a72",2*s)}c.globalAlpha=1;
    /* what falls from the sky */
    if(W.monsoon>.03){c.strokeStyle="rgba(235,246,255,.75)";c.lineWidth=1.8;c.beginPath();for(i=0;i<130*W.monsoon;i++){x=mod(seed(i,61)*1.2-t*.12,1.2)*w-w*.05;y=mod(seed(i,62)+t*(1.25+seed(i,63)*.5),1)*h;c.moveTo(x,y);c.lineTo(x-3,y+13)}c.stroke()}
    if(W.spring>.03)for(i=0;i<14*W.spring;i++){y=mod(seed(i,71)+t*.06,1);leaf(c,mod(seed(i,72)+t*.03,1)*w+Math.sin(t+i)*16,y*(gy+60*s),4.4*s,t+i,K("#ffb3cf"))}
    if(W.autumn>.03)for(i=0;i<22*W.autumn;i++){y=mod(seed(i,81)+t*.1*(1+seed(i,83)),1);leaf(c,mod(seed(i,82)+t*.04,1)*w+Math.sin(t*1.5+i)*24,y*(gy+70*s),6.5*s,Math.sin(t*2+i)*2+i,K(["#e67d28","#d8432a","#f5b93d"][i%3]))}
    if(W.winter>.03&&snow){for(i=0;i<90*W.winter;i++){y=mod(seed(i,91)+t*.09*(1+seed(i,93)),1);dot(c,mod(seed(i,92)+Math.sin(t*.6+i)*.02,1)*w,y*h,(1.4+seed(i,94)*2.6)*Math.max(.8,s),"rgba(255,255,255,.95)")}}
    /* things shaken from the tree */
    Z.bits=Z.bits.filter(function(b){b.l-=dt;if(b.y<b.e){b.v+=b.g*dt;b.y=Math.min(b.e,b.y+b.v*dt);if(b.k!=="summer"&&b.k!=="monsoon")b.x+=Math.sin(t*3+b.p)*.7}c.globalAlpha=clamp(b.l);
      if(b.k==="summer")oval(c,b.x,b.y,7*s,9*s,K("#ffb01f"),.5);else if(b.k==="monsoon")oval(c,b.x,b.y,2.5*s,4*s,"#cfeaff");else if(b.k==="winter")dot(c,b.x,b.y,3.5*s,snow?"#fff":"#b9a06a");else leaf(c,b.x,b.y,(b.k==="spring"?5:7)*s,b.p+t*2*(b.y<b.e),K(b.k==="spring"?"#ff9cc4":"#e67d28"));c.globalAlpha=1;return b.l>0});
  };
  return Z;
}
return{MON:MON,DATA:DATA,SETS:SETS,mod:mod,clamp:clamp,monthsOf:monthsOf,seasonOf:seasonOf,weights:weights,objs:objs,sentence:sentence,hold:hold,Scene:Scene,mix:mix};
})();
