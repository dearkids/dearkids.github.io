/* Dear Kids: lively animated backgrounds for the menu pages.
   Usage: <body data-fun="home|language|math|science|maps|garden"> and
          <script src="dearkids-fun.js" defer></script>
   - things float in the background, themed to the page
   - tapping a tile throws a burst of its theme, then opens it
   - tapping the empty background makes a little burst too */
(function(){
  "use strict";
  var COLORS=["#ff5a5f","#ff9f1c","#ffc21a","#3ccf91","#4cc9f0","#4a86ff","#9b7bff","#ff6fb5"];
  /* t: text glyph (coloured), e: emoji. move: how things travel */
  var THEMES={
    home:    {t:"A B C a b c 1 2 3 अ அ".split(" "), e:["🎈","⭐","🌈","🎈","☁️","🧸","🌟","🦋"], move:["rise","rise","drift","twinkle"]},
    language:{t:"A B C D E a b c d e अ आ इ क ख அ ஆ இ க ங".split(" "), e:["🍎","🐱","✏️","📖"], move:["rise","rise","drift"], textShare:.85},
    math:    {t:"0 1 2 3 4 5 6 7 8 9 + − × = 10".split(" "), e:["🧮","⭐","🔺","🟦","🟡"], move:["fly","fly","rise"], textShare:.85},
    science: {t:[], e:["🪐","⭐","✨","🌙","☀️","🚀","☄️","🌍","🔭","🛸","💫","🌟"], move:["twinkle","twinkle","fly","drift"]},
    maps:    {t:[], e:["✈️","🌍","🌏","🧭","📍","⛵","☁️","🗺️","🚂","🏝️","🚢","🌎"], move:["drift","drift","fly","rise"]},
    garden:  {t:[], e:["🦋","🌸","🍃","🐝","🌼","🌻","🍀","🐞","🌷","🍂","🐛","🌱"], move:["fall","fall","flutter","flutter"]}
  };
  /* what a home-page tile throws, by where it goes */
  var BY_LINK={"language":"language","math":"math","science":"science","map":"maps","garden":"garden"};

  var body=document.body, page=body.getAttribute("data-fun")||"home", T=THEMES[page]||THEMES.home;
  var still=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  var layer=document.createElement("div"); layer.className="fun"; layer.setAttribute("aria-hidden","true");
  body.insertBefore(layer,body.firstChild);
  var burstLayer=document.createElement("div"); burstLayer.className="fun-burst"; burstLayer.setAttribute("aria-hidden","true");
  body.appendChild(burstLayer);

  function r(a,b){return a+Math.random()*(b-a)}
  function pick(a){return a[Math.floor(Math.random()*a.length)]}
  function W(){return window.innerWidth} function H(){return window.innerHeight}

  function make(theme,big){
    var el=document.createElement("span"), useText=theme.t.length&&Math.random()<(theme.textShare||.35);
    if(useText){el.textContent=pick(theme.t);el.className="fun-t";el.style.color=pick(COLORS);el.style.fontSize=Math.round(r(big?34:26,big?54:58))+"px"}
    else{el.textContent=pick(theme.e);el.className="fun-e";el.style.fontSize=Math.round(r(big?30:24,big?46:48))+"px"}
    return el;
  }

  /* ---- background drifters ---- */
  var alive=0, MAX=Math.min(16,Math.round(W()*H()/26000)+6);
  function spawn(first){
    if(alive>=MAX||document.hidden||!visible()) return;
    var el=make(T,false), mv=pick(T.move), w=W(), h=H(), x=r(0,w-40), dur=r(9,16)*1000, kf;
    el.style.left="0px";el.style.top="0px";
    var op=r(.3,.6), sw=r(20,60)*(Math.random()<.5?-1:1), rot=r(-25,25);
    if(mv==="rise"){var y0=first?r(0,h):h+40;
      kf=[{transform:"translate("+x+"px,"+y0+"px) rotate(0deg)",opacity:0},{opacity:op,offset:.12},
          {transform:"translate("+(x+sw)+"px,"+(y0-(y0+60)*.5)+"px) rotate("+rot+"deg)",offset:.5},
          {opacity:op,offset:.88},{transform:"translate("+(x-sw/2)+"px,-70px) rotate(0deg)",opacity:0}];
      dur*=first?y0/h:1;}
    else if(mv==="fall"||mv==="flutter"){var yf=first?r(0,h*.6):-60;
      kf=[{transform:"translate("+x+"px,"+yf+"px) rotate(0deg)",opacity:0},{opacity:op,offset:.1},
          {transform:"translate("+(x+sw)+"px,"+(yf+(h-yf)*.33)+"px) rotate("+(rot*2)+"deg)",offset:.33},
          {transform:"translate("+(x-sw)+"px,"+(yf+(h-yf)*.66)+"px) rotate("+(-rot*2)+"deg)",offset:.66},
          {opacity:op,offset:.9},{transform:"translate("+x+"px,"+(h+60)+"px) rotate(0deg)",opacity:0}];
      if(mv==="flutter") dur*=1.3;}
    else if(mv==="drift"||mv==="fly"){var ltr=Math.random()<.5, y=r(40,h-80), xa=ltr?-70:w+20, xb=ltr?w+20:-70;
      if(first){xa=r(0,w)} var dy=mv==="fly"?r(-h*.3,h*.3):r(-30,30);
      kf=[{transform:"translate("+xa+"px,"+y+"px) rotate(0deg)"+(ltr?"":" scaleX(-1)"),opacity:0},{opacity:op,offset:.08},
          {opacity:op,offset:.92},{transform:"translate("+xb+"px,"+(y+dy)+"px) rotate("+(mv==="fly"?rot*3:0)+"deg)"+(ltr?"":" scaleX(-1)"),opacity:0}];
      if(mv==="fly") dur*=.7; if(el.textContent==="✈️"&&!ltr) el.style.display="inline-block";}
    else { /* twinkle: appear, glow, fade, in place */
      var tx=x, ty=r(30,h-60);
      kf=[{transform:"translate("+tx+"px,"+ty+"px) scale(.3)",opacity:0},{transform:"translate("+tx+"px,"+ty+"px) scale(1)",opacity:op,offset:.3},
          {transform:"translate("+tx+"px,"+ty+"px) scale(.85) rotate(15deg)",opacity:op*.7,offset:.6},{transform:"translate("+tx+"px,"+ty+"px) scale(.3)",opacity:0}];
      dur=r(4,7)*1000;}
    layer.appendChild(el); alive++;
    var a=el.animate(kf,{duration:dur,easing:"linear",fill:"forwards"});
    a.onfinish=function(){el.remove();alive--};
  }
  function visible(){var m=document.querySelector("main");return !m||!m.hidden}

  function placeStill(){ /* reduced motion: a few quiet pictures, no movement */
    for(var i=0;i<8;i++){var el=make(T,false);el.style.transform="translate("+r(0,W()-40)+"px,"+r(60,H()-60)+"px)";el.style.opacity=".35";layer.appendChild(el)}
  }

  /* ---- bursts ---- */
  function burst(x,y,theme,n){
    if(still) return;
    for(var i=0;i<n;i++){(function(){
      var el=make(theme,true), ang=r(0,Math.PI*2), d=r(70,170), dx=Math.cos(ang)*d, dy=Math.sin(ang)*d-r(20,60);
      el.style.left="0px";el.style.top="0px";burstLayer.appendChild(el);
      var a=el.animate([
        {transform:"translate("+(x-20)+"px,"+(y-24)+"px) scale(.2)",opacity:1},
        {transform:"translate("+(x-20+dx*.85)+"px,"+(y-24+dy*.85)+"px) scale(1.15) rotate("+r(-40,40)+"deg)",opacity:1,offset:.45},
        {transform:"translate("+(x-20+dx)+"px,"+(y-24+dy+30)+"px) scale(1) rotate("+r(-60,60)+"deg)",opacity:1,offset:.75},
        {transform:"translate("+(x-20+dx)+"px,"+(y-24+dy+80)+"px) scale(.7) rotate("+r(-80,80)+"deg)",opacity:0}
      ],{duration:r(1000,1300),easing:"cubic-bezier(.2,.8,.3,1)",fill:"forwards"});
      a.onfinish=function(){el.remove()};
    })()}
  }
  function themeOfTile(tile){
    if(page!=="home") {var em=tile.querySelector(".em");return {t:T.t,e:T.e.concat(em?[em.textContent,em.textContent,em.textContent]:[]),textShare:T.textShare}}
    var h=(tile.getAttribute("href")||"").toLowerCase();
    for(var k in BY_LINK) if(h.indexOf(k)>=0) return THEMES[BY_LINK[k]];
    return T;
  }
  document.addEventListener("click",function(e){
    var tile=e.target.closest&&e.target.closest(".tile");
    var x=e.clientX, y=e.clientY;
    if(tile){
      var rc=tile.getBoundingClientRect(); if(!x&&!y){x=rc.left+rc.width/2;y=rc.top+rc.height/2}
      burst(x,y,themeOfTile(tile),still?0:14);
      tile.classList.remove("fun-hop");void tile.offsetWidth;tile.classList.add("fun-hop");
      var href=tile.getAttribute("href");
      if(href&&!tile.classList.contains("soon")&&!still&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&e.button===0){
        e.preventDefault(); setTimeout(function(){location.href=href},520);
      }
      return;
    }
    if(e.target.closest&&e.target.closest("a,button,input,label,[role=button],#intro")) return;
    burst(x,y,T,8);
  });

  /* tiles pop in one after another */
  [].forEach.call(document.querySelectorAll(".tiles .tile"),function(t,i){t.style.setProperty("--i",i)});
  body.classList.add("fun-on");

  if(still){placeStill();return}
  for(var i=0;i<Math.round(MAX*.6);i++) spawn(true);
  setInterval(spawn,850);
  /* back from a game with the browser's back button: show the menu fresh */
  window.addEventListener("pageshow",function(e){if(e.persisted)[].forEach.call(document.querySelectorAll(".fun-hop"),function(t){t.classList.remove("fun-hop")})});
})();
