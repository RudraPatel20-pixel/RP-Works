const prints=[
 ['Orbit','A space poster built from intersecting ellipses and a single red sun.','#1933a3','#fff4db',
 '<circle cx="180" cy="216" r="135" fill="#f44827"/><g transform="rotate(-35 180 216)" stroke="#fff4db" stroke-width="2" fill="none">'+many(13,i=>'<ellipse cx="180" cy="216" rx="201" ry="'+(8+i*6)+'"/>')+'</g><circle cx="65" cy="81" r="19"/><circle cx="288" cy="326" r="11"/><path d="M300 58v48m-24-24h48" stroke="#fff4db" stroke-width="4"/>','CELESTIAL MECHANICS'],
 ['Drift','A travel print with layered mountains, a winding river and the last light of the day.','#f6dfb7','#212722',
 '<circle fill="#ff5426" cx="232" cy="167" r="94"/><path fill="#c67d49" d="M0 224L66 131L161 203L249 169L360 236V356H0Z"/><path fill="#316456" d="M0 240L156 167L246 227L360 134V361H0Z"/><path d="M0 181L166 258L360 207V365H0Z"/><path fill="#f6dfb7" d="M171 257C10 283 363 287 85 365H246C398 278 57 293 171 257Z"/><path d="M45 87q9-3 19 6 7-12 18-12m9 30q9-3 19 6 7-12 18-12" stroke="#212722" stroke-width="3" fill="none"/>','THE LONG WAY HOME'],
 ['Echo','A sound poster that repeats one curve to suggest a moving waveform.','#181821','#e1ff59',
 '<g fill="none" stroke-width="3">'+many(37,i=>'<path stroke="'+(i<18?'#c7adff':'#e1ff59')+'" d="M-10 '+(68+i*7.7)+' C100 '+(80+i*6)+' 80 '+(415-i*9)+' 180 '+(207+i*.7)+' S255 '+(45+i*10)+' 380 '+(80+i*7)+'"/>')+'</g>','SOUND IN MOTION']
]
function printArt(i){
 const [title,desc,bg,fg,art,sub]=prints[i]
 return '<svg class="print" role="img" aria-label="'+title+' poster" viewBox="0 0 360 500" fill="'+fg+'"><rect width="360" height="500" fill="'+bg+'"/><text x="19" y="33" font-size="14" letter-spacing="2">'+sub+'</text><text x="339" text-anchor="end" y="33" font-size="15">RP</text>'+art+'<text x="14" y="471" font-family="display,sans-serif" font-size="141" textLength="327" lengthAdjust="spacingAndGlyphs">'+title.toUpperCase()+'</text></svg>'
}
$('#wall').innerHTML=many(3,i=>'<button aria-label="View '+prints[i][0]+' poster" onclick="enlarge('+i+')">'+printArt(i)+'</button>')
function enlarge(i){
 printIndex=i
 show('<div class="printview">'+printArt(i)+'<p>'+prints[i][1]+'</p><div class="switcher"><button onclick="enlarge('+(i+2)%3+')">Previous</button><button onclick="enlarge('+(i+1)%3+')">Next print</button></div></div>')
}
function languages(){
 show(`<div class="profile"><h2>Languages &amp; skills</h2>
 <h3>Spoken languages</h3>
 <div class="langs"><p><span>English</span>Hello!</p><p><span>Hindi</span><b lang="hi">नमस्ते!</b></p><p><span>Gujarati</span><b lang="gu">નમસ્તે!</b></p></div>
 <h3>Programming languages</h3><p>Python · JavaScript</p>
 <h3>Web development</h3><p>HTML · CSS · React</p>
 <h3>3D design</h3><p>Blender</p></div>`)
}
const recipient='25bt04098@gsfcuniversity.ac.in'
let draft={name:'',email:'',message:''},delivery='idle'
function renderNote(){
 const f=$('#note')
 if(!f)return
 const fields=f.elements,button=f.querySelector('button'),out=f.querySelector('output')
 const pending=delivery==='sending',sent=delivery==='accepted'
 for(const key of Object.keys(draft)){
  fields[key].value=draft[key]
  fields[key].readOnly=pending
  fields[key].disabled=sent
 }
 f.querySelector('.contents').hidden=sent
 f.setAttribute('aria-busy',String(pending))
 button.disabled=pending
 button.textContent=pending?'Sending…':sent?'Write another message':'Send message'
 f.querySelector('a').hidden=pending||sent
 f.querySelector('a').href='mailto:'+recipient+'?subject=Portfolio%20message&body='+encodeURIComponent(draft.message+'\n\n'+draft.name+'\n'+draft.email)
 f.dataset.state=delivery
 out.textContent={
  idle:'',sending:'Sending your message. Please keep this page open.',
  accepted:'Thank you! FormSubmit accepted your message for Rudra.',
  activation:'Email forwarding isn’t active yet. Please use Email instead to send your message.',
  unknown:'We couldn’t confirm submission. Your text is still here. You can email Rudra directly or try again later.'
 }[delivery]
}
function contact(){
 show(`<form id="note" method="post">
 <h2>Write to Rudra</h2>
 <div class="contents">
 <input type="text" name="_honey" tabindex="-1" autocomplete="off" hidden>
 <label>Your name<input name="name" autocomplete="name" maxlength="80" required pattern=".*\\S.*"></label>
 <label>Your email<input name="email" type="email" autocomplete="email" maxlength="254" required></label>
 <label>Message<textarea name="message" rows="4" placeholder="Tell me about your idea…" required maxlength="3000"></textarea></label>
 <small>FormSubmit forwards your name, email and message to Rudra.</small>
 </div>
 <output role="status" aria-live="polite"></output>
 <div class="switcher"><a href="mailto:${recipient}">Email instead</a><button type="submit">Send message</button></div>
 </form>`)
 const f=$('#note'),fields=f.elements
 function capture(){
  for(const key of Object.keys(draft))draft[key]=fields[key].value
  fields.message.setCustomValidity(draft.message.trim()?'':'Please enter a message.')
 }
 f.oninput=()=>{
  capture()
  f.querySelector('a').href='mailto:'+recipient+'?subject=Portfolio%20message&body='+encodeURIComponent(draft.message+'\n\n'+draft.name+'\n'+draft.email)
 }
 f.onsubmit=async e=>{
  e.preventDefault()
  if(delivery==='sending')return
  if(delivery==='accepted'){delivery='idle';renderNote();fields.name.focus();return}
  capture()
  if(!f.reportValidity()||fields._honey.value)return
  delivery='sending';renderNote()
  const controller=new AbortController()
  const slow=setTimeout(()=>{const status=$('#note output');if(status)status.textContent='Still waiting for FormSubmit. Please keep this page open to avoid sending twice.'},15000)
  const timer=setTimeout(()=>controller.abort(),120000)
  try{
   const response=await fetch('https://formsubmit.co/ajax/'+recipient,{
    method:'POST',headers:{Accept:'application/json'},
    body:new URLSearchParams({...draft,_subject:'Portfolio message for Rudra Patel',_honey:''}),
    signal:controller.signal
   })
   const result=await response.json()
   if(/activat|confirm your email|check your email/i.test(result.message||''))delivery='activation'
   else if(response.ok&&(result.success===true||result.success==='true')){
    delivery='accepted'
    draft={name:'',email:'',message:''}
   }else delivery='unknown'
  }catch{delivery='unknown'}
  finally{
   clearTimeout(slow);clearTimeout(timer);renderNote()
   if(modal.open&&$('#note'))modal.scrollTop=delivery==='accepted'?0:modal.scrollHeight
  }
 }
 renderNote()
}
