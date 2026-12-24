"use strict";
/* Sound for Seasons: voice, beeps, and a tune that changes with the season and the time of day.
   All notes are made here by the browser. There are no music files. */
var SOUND=(function(){
var on=true;try{on=localStorage.getItem("mykids-sound")!=="false"}catch(e){}
var AC=null,out,duck,rain,wind,timer=0,next=0,beat=0,want=null,watch=[];
var T={ /* notes: steps of the scale, "." is a rest */
 spring:{root:72,sc:[0,2,4,7,9],bpm:150,w:"triangle",v:.13,d:.32,m:"0.24.42.35.4320.",b:[-24,-19]},
 summer:{root:67,sc:[0,2,4,7,9],bpm:112,w:"sine",v:.2,d:.5,m:"4.3.2.0.1.2.4...",b:[-24,-17]},
 monsoon:{root:62,sc:[0,2,5,7,10],bpm:128,w:"triangle",v:.15,d:.4,m:"0.2.3.2.4.3.2.1.",b:[-12,-5]},
 autumn:{root:69,sc:[0,3,5,7,10],bpm:92,w:"sine",v:.18,d:.8,m:"4..3..2.3..1..0.",b:[-24,-17]},
 winter:{root:76,sc:[0,2,4,7,11],bpm:84,w:"bell",v:.11,d:1.5,m:"0...2...4.3.2...",b:[-24,-20]}};
function hz(n){return 440*Math.pow(2,(n-69)/12)}
function boot(){
  if(!on)return false;
  try{if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();out=AC.createGain();out.gain.value=.9;out.connect(AC.destination);duck=AC.createGain();duck.gain.value=1;duck.connect(out);
    var b=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),d=b.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    var air=function(type,f,q){var s=AC.createBufferSource(),F=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;s.loop=true;F.type=type;F.frequency.value=f;F.Q.value=q;g.gain.value=0;s.connect(F);F.connect(g);g.connect(duck);s.start();return{g:g.gain,f:F.frequency}};
    rain=air("lowpass",2600,.3);wind=air("bandpass",420,1.4)}
  if(AC.state!=="running")AC.resume();return true}catch(e){return false}}
function note(f,t,d,v,type,to){var o=AC.createOscillator(),g=AC.createGain();o.type=type==="bell"?"sine":type;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(to||duck);o.start(t);o.stop(t+d+.05);if(type==="bell")note(f*2.76,t,d*.4,v*.25,"sine",to)}
function chirp(t){for(var i=0;i<3;i++){var o=AC.createOscillator(),g=AC.createGain(),a=t+i*.11,f=2400+Math.random()*900;o.frequency.setValueAtTime(f,a);o.frequency.exponentialRampToValueAtTime(f*1.35,a+.06);g.gain.setValueAtTime(.0001,a);g.gain.linearRampToValueAtTime(.03,a+.02);g.gain.exponentialRampToValueAtTime(.0001,a+.08);o.connect(g);g.connect(duck);o.start(a);o.stop(a+.1)}}
function cricket(t){for(var i=0;i<4;i++)note(4300,t+i*.055,.04,.012,"square")}
function pump(){
  if(!want||!AC)return;var now=AC.currentTime,q=want(),s=T[q.season],W=q.w;
  rain.g.setTargetAtTime(.13*W.monsoon,now,.4);wind.g.setTargetAtTime((.16*W.autumn+.12*W.winter)*(.6+.4*Math.sin(now*.7)),now,.4);wind.f.setTargetAtTime(400+180*Math.sin(now*.5),now,.4);
  if(next<now)next=now+.05;
  while(next<now+.25){
    var i=beat%16,ch=s.m[i],half=60/s.bpm/2*(1+.25*q.night),lap=Math.floor(beat/16);
    if(ch!=="."){var k=+ch;if(lap%4===3&&i>8)k=Math.abs(4-k);if(lap%2&&i===4)k=(k+1)%5;var pit=s.root+s.sc[k%5]+(k>4?12:0);note(hz(pit-(q.night>.6?12:0)),next,s.d,s.v*(1-.3*q.night),s.w);if(lap%2&&i%8===0&&s.w!=="bell")note(hz(pit+12),next+half,s.d*.6,s.v*.3,"sine")}
    if(i%8===0)note(hz(s.root+s.b[i/8]+(s.root+s.b[i/8]<46?12:0)),next,half*7,.12,"sine");
    if(i%8===5&&q.night<.4&&(q.season==="spring"||q.season==="summer")&&Math.random()<.6)chirp(next);
    if(i%4===2&&q.night>.6&&q.season!=="winter")cricket(next);
    next+=half;beat++}
}
function play(fn){want=fn;if(!boot())return;if(!timer){next=0;timer=setInterval(pump,60)}}
function stop(){want=null;clearInterval(timer);timer=0;if(AC&&rain){rain.g.setTargetAtTime(0,AC.currentTime,.15);wind.g.setTargetAtTime(0,AC.currentTime,.15)}}
var voice=null;function pick(){try{var v=speechSynthesis.getVoices(),f=function(r){return v.filter(function(x){return r.test(x.lang)})[0]};voice=f(/en[-_]IN/i)||f(/en[-_]GB/i)||f(/^en/i)||null}catch(e){}}
try{pick();speechSynthesis.onvoiceschanged=pick}catch(e){}
function low(v){if(duck)duck.gain.setTargetAtTime(v,AC.currentTime,.12)}
var sayN=0;
function hush(){sayN++;try{speechSynthesis.cancel()}catch(e){}low(1)}
function say(t,rate){if(!on||!("speechSynthesis"in window))return;try{hush();var my=sayN,u=new SpeechSynthesisUtterance(t),back=function(){if(my===sayN)low(1)};if(voice)u.voice=voice;u.lang=voice?voice.lang:"en-IN";u.rate=rate||.85;u.onend=u.onerror=back;setTimeout(back,1200+t.length*110);low(.3);speechSynthesis.speak(u)}catch(e){}}
function beep(good){if(!boot())return;var t=AC.currentTime;(good?[523,659,784]:[220,180]).forEach(function(f,i){note(f,t+i*.1,.16,.12,"sine",out)})}
function tick(m){if(!boot())return;note(hz(72+[0,2,4,5,7,9,11,12,14,16,17,19][m]),AC.currentTime,.18,.12,"triangle",out)}
function set(v){on=v;try{localStorage.setItem("mykids-sound",v)}catch(e){}if(!v){hush();clearInterval(timer);timer=0;if(AC)AC.suspend()}else{boot();if(want)play(want)}watch.forEach(function(f){f(on)})}
/* phones only allow sound after a tap; stay quiet when the page is hidden */
["pointerup","touchend","click"].forEach(function(e){addEventListener(e,function(){if(on&&(want||AC)&&!(AC&&AC.state==="running")){if(want&&!timer)play(want);else boot()}},true)});
document.addEventListener("visibilitychange",function(){if(!AC)return;if(document.hidden){hush();AC.suspend()}else if(on)AC.resume()});
return{say:say,hush:hush,beep:beep,tick:tick,play:play,stop:stop,set:set,ready:function(){return on&&!!AC&&AC.state==="running"},isOn:function(){return on},onChange:function(f){watch.push(f);f(on)}};
})();
