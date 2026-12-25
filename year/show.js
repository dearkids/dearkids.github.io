"use strict";
/* The year show: a live landscape with a slider of 12 months. It starts by itself and goes round and round.
   Used by the Seasons app, and by the Dear Kids home page (which keeps its own copy in the "year" folder).
   YEAR_SHOW.mount(box,{set:"india",menu:fn})  -> menu() runs when the Menu button is tapped */
var YEAR_SHOW=(function(){
var css=`.ys{position:relative;flex:1;min-height:0;touch-action:none;font-family:"Baloo 2",system-ui,sans-serif;color:#1b1d3a;-webkit-user-select:none;user-select:none}
.ys canvas{position:fixed;inset:0;width:100%;height:100%;z-index:0;display:block}
.ys button{font-family:inherit;border:0;padding:0;cursor:pointer;color:#1b1d3a;touch-action:manipulation}
.ys-t{position:absolute;z-index:1;top:0;left:0;right:0;text-align:center;pointer-events:none;transition:color .5s}
.ys-t.dark{color:#fff}
.ys-n{font-size:clamp(38px,7.4vh,64px);font-weight:800;line-height:1}
.ys-n.in{animation:ysin .5s cubic-bezier(.2,1.6,.4,1)}
.ys-m{display:flex;gap:6px;justify-content:center;margin-top:4px}
.ys-m span{font-size:clamp(15px,2.3vh,19px);font-weight:700;line-height:1;padding:6px 9px 4px;border-radius:14px;background:rgba(255,255,255,.55);color:#1b1d3a;transition:transform .25s,background .25s}
.ys-m span.on{background:#fff;transform:scale(1.13);box-shadow:0 2px 0 rgba(0,0,0,.2)}
.ys-h{display:inline-block;margin-top:12px;padding:7px 16px 5px;border-radius:20px;background:#1b1d3a;color:#fff;font-size:17px;font-weight:700;line-height:1.1;animation:ysgo 1.4s infinite}
.ys-d{position:absolute;z-index:1;left:0;right:0;bottom:0;display:grid;gap:12px}
.ys-s{position:relative;height:46px;touch-action:none;cursor:grab;border-radius:16px}
.ys-s:active{cursor:grabbing}
.ys-s:focus-visible,.ys button:focus-visible{outline:4px solid #fff;outline-offset:2px;box-shadow:0 0 0 2px #1b1d3a}
.ys-c{position:absolute;inset:6px 0;display:grid;grid-template-columns:repeat(12,1fr);border-radius:14px;overflow:hidden;border:3px solid #fff;background:#fff;box-shadow:0 3px 0 rgba(0,0,0,.2)}
.ys-c span{display:flex;align-items:center;justify-content:center;font-size:15px;font-weight:800;line-height:1;padding-top:2px}
.ys-c span+span{border-left:1.5px solid rgba(255,255,255,.65)}
.ys-k{position:absolute;top:0;left:0;width:46px;height:46px;margin-left:-23px;border-radius:50%;background:#fff;border:3px solid #1b1d3a;font-size:25px;line-height:1;display:flex;align-items:center;justify-content:center;pointer-events:none}
.ys-b{display:grid;grid-template-columns:52px minmax(0,1fr) 52px;gap:12px;align-items:center;justify-items:center}
.ys .ys-o{width:52px;height:52px;border-radius:50%;background:#fff;font-size:26px;line-height:1;box-shadow:0 4px 0 rgba(0,0,0,.2);display:flex;align-items:center;justify-content:center}
.ys .ys-menu{width:100%;max-width:240px;height:54px;border-radius:28px;background:#ff3f73;color:#fff;font-size:23px;font-weight:800;line-height:1;box-shadow:0 5px 0 #b81f4c}
.ys .ys-o:active,.ys .ys-menu:active{transform:translateY(3px);box-shadow:0 1px 0 rgba(0,0,0,.2)}
.ys .hide{display:none!important}
@keyframes ysin{0%{transform:translateY(18px) scale(.6);opacity:0}}
@keyframes ysgo{50%{transform:scale(1.06)}}
@media (prefers-reduced-motion:reduce){.ys *{animation:none!important}}`;
var S=SEASONS,mod=S.mod,SPEED=1/3.1,WAIT=5; /* months a second; seconds to wait after a touch */
function mount(box,opt){
  if(!document.getElementById("ys-css")){var st=document.createElement("style");st.id="ys-css";st.textContent=css;document.head.appendChild(st)}
  box.classList.add("ys");
  box.innerHTML='<canvas aria-hidden="true"></canvas><div class="ys-t"><div class="ys-n"></div><div class="ys-m"></div><div class="ys-h">🎵 Tap for music</div></div>'+
   '<div class="ys-d"><div class="ys-s" tabindex="0" role="slider" aria-label="Month of the year" aria-valuemin="1" aria-valuemax="12"><div class="ys-c"></div><div class="ys-k"></div></div>'+
   '<div class="ys-b"><button type="button" class="ys-o ys-day"></button><button type="button" class="ys-menu">☰ Menu</button><button type="button" class="ys-o ys-play"></button></div></div>';
  var q=function(s){return box.querySelector(s)},cv=q("canvas"),bar=q(".ys-s"),cells=q(".ys-c"),knob=q(".ys-k"),tt=q(".ys-t"),nm=q(".ys-n"),mo=q(".ys-m"),hint=q(".ys-h"),dock=q(".ys-d"),dayB=q(".ys-day"),playB=q(".ys-play");
  var Z=S.Scene(cv),set=opt.set||"india",cur="",curM=-1,playing=true,wait=0,drag=null,sunTo=null,run=0,last=0,lastN=null,sayT=0,live=false,told={},heard=false;
  var calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
  function drawBar(){cells.innerHTML=S.MON.map(function(m,i){return'<span style="background:'+S.DATA[S.seasonOf(set,i+.5)].col+'">'+m[0]+"</span>"}).join("")}
  function layout(){var r=box.getBoundingClientRect(),W=innerWidth,H=innerHeight,flat=W>H*1.15&&H<560;Z.size();Z.topPx=nm.getBoundingClientRect().bottom+34;Z.gy=dock.getBoundingClientRect().top-(flat?16:66)*Math.min(1.5,Math.max(.7,H/740))}
  /* the voice tells each season once; after that only the music goes round */
  function tell(){clearTimeout(sayT);sayT=setTimeout(function(){if(live&&SOUND.ready()&&(!playing||wait>0||!told[cur])){told[cur]=1;SOUND.say(S.sentence(set,cur))}},wait>0||!playing?450:120)}
  function title(){var s=S.seasonOf(set,Z.y),m=Math.floor(mod(Z.y,12));
    if(s!==cur){cur=s;nm.textContent=S.DATA[s].n;nm.classList.remove("in");void nm.offsetWidth;nm.classList.add("in");mo.innerHTML=S.monthsOf(set,s).map(function(i){return'<span data-m="'+i+'">'+S.MON[i]+"</span>"}).join("");knob.textContent=S.DATA[s].e;curM=-1;tell()}
    if(m!==curM){curM=m;[].forEach.call(mo.children,function(e){e.classList.toggle("on",+e.dataset.m===m)});bar.setAttribute("aria-valuenow",m+1);bar.setAttribute("aria-valuetext",S.MON[m]+", "+S.DATA[s].n);if(drag==="bar")SOUND.tick(m)}}
  function icons(){playB.textContent=playing?"⏸":"▶️";playB.setAttribute("aria-label",playing?"Stop":"Play the year")}
  function touched(){wait=WAIT;sunTo=null}
  function frame(now){
    if(!live)return;var dt=Math.min(.05,(now-last)/1000||0),d;last=now;
    if(wait>0&&!drag)wait-=dt;
    if(playing&&!drag&&wait<=0){var a=S.SETS[set];Z.y=mod(Z.y+dt*SPEED,12);var s=S.seasonOf(set,Z.y),f=mod(Z.y-a.from[s],12)/a.len[s],to=f<.66?35+f/.66*145:180+(f-.66)/.34*215;
      d=mod(to-Z.sun+180,360)-180;Z.sun=mod(Z.sun+d*Math.min(1,dt*7),360);sunTo=null}
    else{if(sunTo!==null){d=mod(sunTo-Z.sun,360);var v=Math.min(d,Math.max(28,d*1.7)*dt);Z.sun=mod(Z.sun+v,360);if(d-v<.5||d>359)sunTo=null}
      if(!drag){var c=Math.floor(Z.y)+.5;Z.y+=(c-Z.y)*Math.min(1,dt*7)}}
    title();Z.draw(dt);knob.style.left=Z.y/12*100+"%";
    var dk=Z.night()>.55;tt.classList.toggle("dark",Z.dark()>.5);if(dk!==lastN){lastN=dk;dayB.textContent=dk?"☀️":"🌙";dayB.setAttribute("aria-label",dk?"Make it day":"Make it night")}
    var on=SOUND.ready();hint.classList.toggle("hide",on||!SOUND.isOn());if(on!==heard){heard=on;if(on&&!told[cur])tell()}
    run=requestAnimationFrame(frame)}
  playB.onclick=function(){playing=!playing;wait=0;icons()};
  dayB.onclick=function(){touched();sunTo=Z.night()>.55?125:305};
  q(".ys-menu").onclick=function(){if(opt.menu)opt.menu()};
  function toMonth(e){var r=bar.getBoundingClientRect();Z.y=S.clamp((e.clientX-r.left)/r.width,0,.9999)*12}
  bar.addEventListener("pointerdown",function(e){e.preventDefault();touched();drag="bar";try{bar.setPointerCapture(e.pointerId)}catch(x){}toMonth(e);if(Z.night()>.6)Z.sun=125});
  bar.addEventListener("pointermove",function(e){if(drag==="bar")toMonth(e)});
  ["pointerup","pointercancel","lostpointercapture"].forEach(function(k){[bar,cv].forEach(function(b){b.addEventListener(k,function(){drag=null})})});
  bar.addEventListener("keydown",function(e){var d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(d){e.preventDefault();touched();Z.y=mod(Math.floor(Z.y)+d,12)+.5}});
  cv.addEventListener("pointerdown",function(e){var r=cv.getBoundingClientRect(),k=Z.hit(e.clientX-r.left,e.clientY-r.top);if(!k)return;
    if(k==="sun"||k==="moon"){touched();drag=k;try{cv.setPointerCapture(e.pointerId)}catch(z){}}
    if(k==="tree"){Z.shakeTree();SOUND.tick(curM)}if(k==="kid"||k==="girl"){Z.jump(k);SOUND.say((k==="girl"?S.hold(set,cur):S.DATA[cur].wear[0][1])+"!")}});
  cv.addEventListener("pointermove",function(e){if(drag==="sun"||drag==="moon"){var r=cv.getBoundingClientRect();Z.pull(drag,e.clientX-r.left,e.clientY-r.top)}});
  addEventListener("resize",function(){if(live)layout()});
  return{open:function(s){if(s)set=s;live=true;told={};cur="";curM=-1;playing=!calm;wait=0;drag=null;sunTo=null;Z.set=set;Z.y=S.SETS[set].from.spring+(calm?.5:.01);Z.sun=calm?125:35;drawBar();icons();title();layout();
      SOUND.play(function(){return{season:cur,w:Z.weather(),night:Z.night()}});
      last=performance.now();cancelAnimationFrame(run);run=requestAnimationFrame(frame);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){if(live)layout()})},
    close:function(){live=false;cancelAnimationFrame(run);clearTimeout(sayT);SOUND.stop();SOUND.hush()},scene:Z};
}
return{mount:mount};
})();
