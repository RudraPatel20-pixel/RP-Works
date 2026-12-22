const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s),many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),rand=Math.random
const projects=[
['Service Robot','M52 86Q48 67 67 66H133Q152 67 148 86L141 111Q139 125 120 126H80Q61 125 59 111ZM80 67V56M120 67V56M61 56Q48 54 49 30Q50 8 74 8H126Q150 8 151 30Q152 54 139 56Z M62 34Q60 20 74 20H126Q141 20 138 34T122 45H78Q63 46 62 34ZM82 28v10m2-10v10m32-10v10m2-10v10M49 25h-8v17h9m101-17h8v17h-9M52 76Q29 70 29 96l-1 25 18 1 5-30M148 76Q171 70 171 96l1 25-18 1-5-30M83 80h34v22H83ZM90 90h5l4-5 5 11 4-6h4M20 15v17m-8-9h16m144 34h15m-8-8v16','A humanoid service robot concept. I’m exploring how a simple face, a speaker and a clear gesture could help the robot welcome someone and offer directions.'],
['Smart Glasses','M14 57Q62 36 98 59Q119 54 174 69L172 81Q163 82 159 105Q156 122 125 115Q104 110 102 86Q95 73 87 84Q81 110 54 105T26 73L15 70ZM32 63Q55 53 82 65Q83 105 52 99Q34 96 32 63ZM110 73Q130 69 156 78Q154 115 129 109Q109 107 110 73ZM14 57L76 21Q86 16 110 37L105 42Q85 27 79 33L53 48M174 69L191 30Q190 21 160 19L159 26Q186 26 176 39L160 65M25 52L25 28H9M166 91L185 115H195M128 24q15 10 0 19m7-26q22 17 0 33','A wearable electronics prototype. My focus is the audio path, from a small amplifier to a single speaker, and how those components fit into a glasses frame.'],
['Blender Studies','M14 93Q35 82 53 96T94 96T139 96T187 93M21 109q17-11 35 0t36 0t36 0t36 0M32 83L167 75L143 95M57 93L32 83M95 78L92 8L115 16L93 22M86 21Q53 49 44 75Q69 59 86 68ZM102 27Q135 42 150 70L103 68Q119 47 102 27ZM25 30q9-4 13 3 5-9 13-7M143 20q9-4 13 3 5-9 13-7M69 125l32-2m34-3h20','A collection of 3D modeling studies. I use front, side and back views to plan the silhouette before building a model in Blender. A sailing ship is one of my scene ideas.']]
const sketch=i=>'<svg class="sketch" viewBox="0 0 200 136"><path d="'+projects[i][1]+'"/></svg>'
function floor(){
let p='<svg viewBox="0 0 1600 350" preserveAspectRatio="none" stroke="#37342e" fill="none"><path d="M0 2H1600M0 6H1600"/>'
const x=(a,y)=>800+a*(.32+y/510)
for(let j=-22;j<22;j++){
let a=j*120+rand()*8
p+='<path stroke-width="1.6" d="M'+x(a,0)+' 0L'+x(a,350)+' 350"/>'
let y=25+rand()**2*320
p+='<path d="M'+x(a,y)+' '+y+'h'+120*(.32+y/510)+'"/>'
p+=many(23,()=>{let l=rand()*350,t=l+rand()*180,k=a+rand()*120;return '<path opacity="'+(.12+rand()*.42)+'" d="M'+x(k,l)+' '+l+'Q'+(x(k,(l+t)/2)+rand()*6-3)+' '+(l+t)/2+' '+x(k,t)+' '+t+'"/>'})
}return p+'</svg>'}
all('.room').forEach(e=>e.innerHTML=floor())
$('.skyline').innerHTML='<svg viewBox="0 0 1500 240" preserveAspectRatio="none" stroke="#45433d" fill="#e2e0d8">'+many(58,i=>{let h=20+rand()*117;return '<path d="M'+i*26+' 145v-'+h+'h32v'+h+'Z"/>'})+'<path d="M0 145H1500V240H0Z" fill="#f9f8ef"/>'+many(50,i=>'<path d="M'+i*30+' 240l30-82m-30 0 30 82M'+i*30+' 152v88"/>')+'<path d="M0 152H1500M0 158H1500"/></svg>'
$('.posters').innerHTML=many(3,i=>'<button onclick="project('+i+')">'+sketch(i)+projects[i][0]+'</button>')
$('.photos').innerHTML=many(12,i=>'<div style="left:'+(i%4*27+1)+'%;top:'+(Math.floor(i/4)*36+4)+'%;transform:rotate('+(rand()*30-15)+'deg)">'+sketch(i%3)+'</div>')
$('.clouds').innerHTML=many(12,i=>'<svg style="width:'+(12+rand()*15)+'%;left:'+(i%6*19-9)+'%;top:'+(i<6?10+rand()*17:65+rand()*16)+'%;animation-delay:-'+i+'s" viewBox="0 0 200 100"><path d="M9 78Q9 55 38 57Q41 28 64 39C82 -5 133 8 136 41Q161 30 168 58Q193 53 194 79Z" stroke="#635f56" fill="#e1dfd7"/></svg>')
const modal=$('dialog'),next=$('#next'),door=$('#door'),back=$('#back'),sound=$('#sound')
function show(html){stopTour();modal.scrollTop=0;$('#details').innerHTML=html;modal.showModal()}

$('#close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
$('#menu').onclick=()=>show('<div class="navigation">'+['Home','The Gallery','Graphic designs','The Studio','Spoken Languages','Technical Skills','Contact Us'].map((t,i)=>'<button onclick="go('+[0,2,4,6,7,8,10][i]+')">'+t+'</button>').join('')+'<button onclick="toolkit()">My tools</button></div>')
$('#home').onclick=()=>{playing=!reduce;if(step===0)scheduleTour();else go(0,true)}
$('.person').onclick=()=>go(6)
let ctx,enabled=false
function tone(n){if(!enabled)return;let osc=ctx.createOscillator(),gain=ctx.createGain();osc.frequency.value=[330,392,494,523,587,659,784,880,988,880,784][n];gain.gain.value=.07;gain.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.75);osc.connect(gain).connect(ctx.destination);osc.start();osc.stop(ctx.currentTime+.8)}
sound.onclick=()=>{ctx??=new AudioContext();ctx.resume();enabled=!enabled;sound.setAttribute('aria-pressed',enabled);$('#waves').setAttribute('d',enabled?'M21 12q4 4 0 8m4-12q8 8 0 16':'M21 13l7 7m0-7-7 7');tone(step)}
const sequence=['intro','hall','gallery','hall','prints','hall','studio','spoken','technical','hall','sky'],reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
let step=0,busy=false
function labels(){
back.hidden=!step;next.hidden=step===sequence.length-1
next.innerHTML=(sequence[step]==='hall'?'Open door':step? 'Continue':'<i></i>'+(matchMedia('(pointer:coarse)').matches?'Swipe up':'Scroll')+' to explore')
}
labels()
async function go(n,auto=false){
if(!auto){if(n===0)playing=!reduce;else stopTour()}
modal.close()
if(busy||n<0||n>=sequence.length||step===n)return
busy=true
const prev=$('#'+sequence[step]),dest=$('#'+sequence[n]),enter=sequence[step]==='hall'&&n===step+1,forward=n>step
tone(n)
if(enter&&!reduce){door.classList.add('open');await new Promise(r=>setTimeout(r,620))}
const options={duration:reduce?1:630,easing:'cubic-bezier(.55,.02,.35,1)',fill:'both'}
await prev.animate([{opacity:1,transform:'none'},{transform:enter?'scale(4)':forward?'scale(1.95) translateX(-23%)':'scale(.42)',opacity:0}],options).finished
prev.hidden=true;door.classList.remove('open')
if(sequence[n]==='hall'){const room=sequence.slice(0,n).filter(x=>x==='hall').length;$('h1').textContent=['THE GALLERY','PRINT ROOM','THE STUDIO','CONTACT US'][room];$('.wood').innerHTML='<b>'+sketch(room%3)+'</b><b>'+sketch((room+1)%3)+'</b>'}
step=n;dest.hidden=false;labels()
await dest.animate([{opacity:0,transform:forward?'translateX('+(sequence[n]==='hall'?'-24%':'0')+') scale(.4)':'scale(2)'},{opacity:1,transform:'none'}],options).finished
dest.getAnimations().forEach(a=>a.cancel());busy=false;scheduleTour()
}
next.onclick=door.onclick=()=>go(step+1);back.onclick=()=>go(step-1)
let last=0,startY
onwheel=e=>{if(modal.open||Math.abs(e.deltaY)<5)return;let now=performance.now();if(now-last>180)go(step+Math.sign(e.deltaY));last=now}
ontouchstart=e=>startY=e.touches[0].clientY
ontouchend=e=>{let dy=startY-e.changedTouches[0].clientY;if(!modal.open&&Math.abs(dy)>42)go(step+Math.sign(dy))}
onkeydown=e=>{if(modal.open)return;if(['ArrowDown','ArrowRight','PageDown'].includes(e.key))go(step+1);if(['ArrowUp','ArrowLeft','PageUp'].includes(e.key))go(step-1)}
$('#studio').onpointermove=e=>{e.currentTarget.style.setProperty('--x',e.clientX+'px');e.currentTarget.style.setProperty('--y',e.clientY+'px')}

const toolsUsed=[
 ['Robotics','Facial expressions, movement and audio','I sketch the face and gestures together. A slight head tilt can change how a greeting feels.'],
 ['Electronics','ESP32, amplification and sensors','With smart glasses, I test the sound on the bench before fitting the speaker and wiring into the frame.'],
 ['3D modeling','Blender and reference sketches','I start with a simple silhouette and check it from several angles before adding details like rigging.']
]
function toolkit(i=0){
 const tool=toolsUsed[i]
 show('<h2>My tools</h2><div class="skills">'+many(3,j=>'<button aria-pressed="'+(j===i)+'" onclick="toolkit('+j+')">'+toolsUsed[j][0]+'</button>')+'</div>'+sketch(i)+'<strong>'+tool[1]+'</strong><p>'+tool[2]+'</p><button class="view" onclick="project('+i+')">View '+projects[i][0]+'</button>')
}
function project(i){
 show(sketch(i)+'<h2>'+projects[i][0]+'</h2><p>'+projects[i][2]+'</p><div class="switcher"><button onclick="toolkit('+i+')">Tools used</button><button onclick="project('+(i+1)%3+')">Next project</button></div>')
}
const theme=$('#theme')
let playing=!reduce,timer
function scheduleTour(){
 clearTimeout(timer)
 const active=playing&&!document.hidden&&!modal.open
 
 if(!active||busy)return
 const duration=[10500,3400,9500,3400,10500,3400,9000,8500,11000,3400,15000][step]
 timer=setTimeout(()=>{if(playing&&!document.hidden&&!modal.open)go((step+1)%sequence.length,true)},duration)
}
function stopTour(){playing=false;scheduleTour()}
document.addEventListener('visibilitychange',scheduleTour)
document.addEventListener('keydown',e=>{if(e.key==='Tab'&&playing)stopTour()})
function setTheme(dark){
 document.documentElement.classList.toggle('night',dark)
 theme.setAttribute('aria-pressed',dark)
 theme.title=dark?'Switch to day':'Switch to night'
 theme.querySelector('path').setAttribute('d',dark?'M22 16a6 6 0 1 0-12 0 6 6 0 1 0 12 0M16 2v4m0 20v4M2 16h4m20 0h4M6 6l3 3m14 14 3 3M6 26l3-3M23 9l3-3':'M23 26A13 13 0 0 1 11 4Q9 20 27 20Z')
 try{localStorage.setItem('rp-night',String(dark))}catch{}
}
theme.onclick=()=>setTheme(!document.documentElement.classList.contains('night'))
try{setTheme(localStorage.getItem('rp-night')==='true')}catch{}
scheduleTour()

$('#reach').onclick=stopTour
