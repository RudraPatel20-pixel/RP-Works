const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s),many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),rand=Math.random
const projects=[
['Graphic Design','M24 22L141 11L152 117L34 126ZM38 34L130 26L135 74L43 82ZM43 78L66 53L88 69L109 42L135 65M54 46a6 6 0 1 0 12 0a6 6 0 1 0-12 0M46 94L136 85M48 105L101 100M158 96L174 23L186 26L170 99L160 114ZM158 96L170 99M171 33L184 36','A collection of illustrated posters.'],
['Smart Glasses','M14 57Q62 36 98 59Q119 54 174 69L172 81Q163 82 159 105Q156 122 125 115Q104 110 102 86Q95 73 87 84Q81 110 54 105T26 73L15 70ZM32 63Q55 53 82 65Q83 105 52 99Q34 96 32 63ZM110 73Q130 69 156 78Q154 115 129 109Q109 107 110 73ZM14 57L76 21Q86 16 110 37L105 42Q85 27 79 33L53 48M174 69L191 30Q190 21 160 19L159 26Q186 26 176 39L160 65M25 52L25 28H9M166 91L185 115H195M128 24q15 10 0 19m7-26q22 17 0 33','A wearable electronics prototype. My focus is the audio path, from a small amplifier to a single speaker, and how those components fit into a glasses frame.'],
['Blender Design','M100 8L159 39L158 100L100 129L41 99L40 39ZM40 39L100 69L159 39M100 69V129M70 24L129 54V113M70 113V54L129 24M41 69L100 99L158 69M18 31H30M24 25V37M169 80H187M178 71V89','Character, product and architectural design in Blender.']]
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
$('#menu').onclick=()=>show('<div class="navigation">'+['Home','The Gallery','Graphic Design','Blender Design','The Studio','Spoken Languages','Technical Skills','Contact Us'].map((t,i)=>'<button onclick="go('+[0,2,9,10,4,5,6,8][i]+')">'+t+'</button>').join('')+'<button onclick="toolkit()">My tools</button></div>')
$('#home').onclick=()=>{playing=!reduce;if(step===0)scheduleTour();else go(0,true)}
$('.person').onclick=()=>go(4)
let ctx,enabled=false
function tone(n){if(!enabled)return;let osc=ctx.createOscillator(),gain=ctx.createGain();osc.frequency.value=[330,392,494,523,587,622,659,784,880,988,880,784][n];gain.gain.value=.07;gain.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.75);osc.connect(gain).connect(ctx.destination);osc.start();osc.stop(ctx.currentTime+.8)}
sound.onclick=()=>{ctx??=new AudioContext();ctx.resume();enabled=!enabled;sound.setAttribute('aria-pressed',enabled);$('#waves').setAttribute('d',enabled?'M21 12q4 4 0 8m4-12q8 8 0 16':'M21 13l7 7m0-7-7 7');tone(step)}
const tourScenes=['intro','hall','gallery','hall','studio','spoken','technical','hall','sky']
const sequence=[...tourScenes,'prints','blender'],reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
let step=0,busy=false,printIndex=0
const inCollection=()=>step>=tourScenes.length
function labels(){
back.hidden=!step
back.textContent=inCollection()?'Back to projects':'Back'
next.hidden=step>=tourScenes.length-1
back.classList.toggle('returnGallery',inCollection())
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
const options={duration:reduce?1:(inCollection()||n>=tourScenes.length?310:630),easing:'cubic-bezier(.55,.02,.35,1)',fill:'both'}
await prev.animate([{opacity:1,transform:'none'},{transform:enter?'scale(4)':forward?'scale(1.95) translateX(-23%)':'scale(.42)',opacity:0}],options).finished
prev.hidden=true;door.classList.remove('open')
if(sequence[n]==='hall'){const room=sequence.slice(0,n).filter(x=>x==='hall').length;$('h1').textContent=['THE GALLERY','THE STUDIO','CONTACT US'][room];$('.wood').innerHTML='<b>'+sketch(room%3)+'</b><b>'+sketch((room+1)%3)+'</b>'}
step=n;dest.hidden=false;labels();syncGallery()
await dest.animate([{opacity:0,transform:forward?'translateX('+(sequence[n]==='hall'?'-24%':'0')+') scale(.4)':'scale(2)'},{opacity:1,transform:'none'}],options).finished
dest.getAnimations().forEach(a=>a.cancel());busy=false;scheduleTour()
}
next.onclick=door.onclick=()=>go(step+1);back.onclick=()=>go(inCollection()?2:step-1)
let last=-Infinity,startY,startX
function browse(direction){
 if(busy)return
 if(modal.open){
  if(document.querySelector('.largeRender'))inspectRender((featured+direction+3)%3)
  else if(document.querySelector('.printview'))enlarge((printIndex+direction+3)%3)
  return
 }
 if(inCollection()){
  if(sequence[step]==='blender')selectRender((featured+direction+3)%3)
  else enlarge(direction>0?0:2)
 }else if(step+direction<tourScenes.length)go(step+direction)
}
onwheel=e=>{
 if(modal.open||Math.abs(e.deltaY)<5)return
 const now=performance.now()
 if(now-last>350)browse(Math.sign(e.deltaY))
 last=now
}
ontouchstart=e=>{startY=e.touches[0].clientY;startX=e.touches[0].clientX}
ontouchend=e=>{
 const dx=startX-e.changedTouches[0].clientX,dy=startY-e.changedTouches[0].clientY
 const horizontal=Math.abs(dx)>Math.abs(dy)
 if(modal.open&&!horizontal)return
 const distance=horizontal?dx:dy
 if(Math.abs(distance)>45)browse(Math.sign(distance))
}
onkeydown=e=>{
 if(modal.open&&!document.querySelector('.largeRender,.printview'))return
 if(e.key==='Escape'&&!modal.open&&inCollection())return go(2)
 if(['ArrowDown','ArrowRight','PageDown'].includes(e.key))browse(1)
 if(['ArrowUp','ArrowLeft','PageUp'].includes(e.key))browse(-1)
}

const toolsUsed=[
 ['Graphics','Typography, colour and layout','Orbit, Drift and Echo explore how simple shapes and lettering can suggest movement.'],
 ['Electronics','ESP32, amplification and sensors','With smart glasses, I test the sound on the bench before fitting the speaker and wiring into the frame.'],
 ['3D modeling','Blender and reference sketches','I start with a simple silhouette and check it from several angles before adding textures and lighting.']
]
function toolkit(i=0){
 const tool=toolsUsed[i]
 show('<h2>My tools</h2><div class="skills">'+many(3,j=>'<button aria-pressed="'+(j===i)+'" onclick="toolkit('+j+')">'+toolsUsed[j][0]+'</button>')+'</div>'+sketch(i)+'<strong>'+tool[1]+'</strong><p>'+tool[2]+'</p><button class="view" onclick="project('+i+')">View '+projects[i][0]+'</button>')
}
function project(i){
 if(i===0)return go(9)
 if(i===2)return go(10)
 show(sketch(i)+'<h2>'+projects[i][0]+'</h2><p>'+projects[i][2]+'</p><div class="switcher"><button onclick="toolkit('+i+')">Tools used</button><button onclick="go(2)">Back to projects</button></div>')
}
const theme=$('#theme')
let playing=!reduce,timer
function scheduleTour(){
 clearTimeout(timer)
 const active=playing&&!document.hidden&&!modal.open
 
 if(!active||busy||inCollection())return
 const duration=[10500,3400,12500,3400,9000,8500,11000,3400,15000][step]
 timer=setTimeout(()=>{if(playing&&!document.hidden&&!modal.open)go((step+1)%tourScenes.length,true)},duration)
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

const renders=[
 ['character.webp','The wizard and the owl','Character modelling','A bespectacled wizard holding a white owl'],
 ['jewellery.webp','Jewellery collection','Product visualisation','Gold, pearl and gemstone jewellery arranged on cream display stands'],
 ['stadium.webp','Stadium architecture','Architectural modelling','Blender viewport showing the stadium roof, stands and exterior structure']
]
let featured=0,rotateTimer
$('#frames').innerHTML=renders.map(([file,title,category,alt],i)=>
 '<button class="render" aria-label="Enlarge '+title+'" onclick="inspectRender('+i+')"><img src="'+file+'" alt="'+alt+'"></button>').join('')
$('#choices').innerHTML=renders.map(([file,title,category],i)=>
 '<button onclick="selectRender('+i+')" aria-label="'+title+'"><img src="'+file+'" alt="">'+['Character','Jewellery','Stadium'][i]+'</button>').join('')
function displayRender(i){
 featured=i
 all('.render').forEach((card,n)=>{
  const position=(n-i+3)%3
  card.dataset.position=position
  card.disabled=position!==0
  card.setAttribute('aria-hidden',position!==0)
 })
 all('#choices button').forEach((b,n)=>b.setAttribute('aria-pressed',i===n))
 $('#caption').textContent=renders[i][1]
 if(!reduce)$('#caption').animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:450,easing:'ease-out'})
}
function syncGallery(){
 clearInterval(rotateTimer)
 if(sequence[step]!=='blender')return
 displayRender(0)
 if(!reduce)rotateTimer=setInterval(()=>{
  if(!document.hidden&&!modal.open&&!busy)displayRender((featured+1)%3)
 },5450)
}
function selectRender(i){
 stopTour()
 clearInterval(rotateTimer)
 displayRender(i)
}
function inspectRender(i){
 selectRender(i)
 const [file,title,category,alt]=renders[i]
 show('<div class="largeRender"><img src="'+file+'" alt="'+alt+'"><h2>'+title+'</h2><p>'+category+'</p><div class="switcher"><button onclick="inspectRender('+(i+2)%3+')">Previous</button><button onclick="inspectRender('+(i+1)%3+')">Next image</button></div></div>')
}
