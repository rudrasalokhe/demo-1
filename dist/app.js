const sets=[
  {
    "name": "White Infinity Cove",
    "image": 3,
    "type": "Clean commercials / Product & masterclasses",
    "tagline": "A seamless canvas for your next campaign.",
    "description": "A clean white infinity cove, 3.6m deep with 2.8m headroom. For commercial product showcases, masterclasses and talking-head content. For specific clearance requirements, confirm the current dimensions with the studio before booking."
  },
  {
    "name": "The Luxe Set",
    "image": 2,
    "type": "Lifestyle & fashion / Relaxed conversations",
    "tagline": "An at-home feel. A studio-ready setting.",
    "description": "A styled lifestyle set for beauty, fashion, vlog content and intimate conversations. Ask the studio about couch or bed styling, props and the setup that best fits your project."
  },
  {
    "name": "Executive Panel Room",
    "image": 11,
    "type": "Corporate & B2B / Courses & interviews",
    "tagline": "Give your expertise the right setting.",
    "description": "Architectural wainscoting and a clean panelled backdrop for corporate founders, business consultants, courses and B2B interviews. Ask about the executive desk setup."
  },
  {
    "name": "The Tiled Corner",
    "image": 5,
    "type": "Beauty & wellness / Kitchen & bathroom",
    "tagline": "One corner. A different world of possibilities.",
    "description": "A versatile tiled set with two panelled walls and an Italian ceramic tiled floor. Style it for beauty, kitchen demonstrations, bathroom scenes or wellness content. Ask about a kitchen island, dressing table or optional freestanding bath."
  },
  {
    "name": "Red Brick Lounge",
    "image": 10,
    "type": "Warm & conversational / Podcasts & interviews",
    "tagline": "Put your next conversation in good company.",
    "description": "A textured red brick backdrop, cream sofa and a warm lounge setting for lifestyle podcasts, founder interviews and informal conversations. The brick wall measures 5m wide and 3m tall."
  },
  {
    "name": "The Future Set",
    "image": 8,
    "type": "Industrial & geometric / Tech & modern culture",
    "tagline": "A sharper look for a different perspective.",
    "description": "Metallic accents, geometric lines and steel checker flooring create an industrial setting for technology shows, gaming podcasts and modern culture discussions. Change the mood through lighting."
  },
  {
    "name": "Chroma Key",
    "image": 0,
    "type": "Green & blue screen / Video & compositing",
    "tagline": "Let your next backdrop be anything.",
    "description": "Green and blue chroma key backdrops are available for use in the studio. Ask about the 2.7m-wide Colorama support setup and confirm the required backdrop length before your session."
  }
];

let featuredStart=0;
const tabs=document.querySelector('#scene-tabs');
tabs.innerHTML=sets.map((s,i)=>`<button type="button" data-scene="${i}" aria-pressed="${i===0}">${s.name.replace('The ','')}</button>`).join('');
function renderFeatured(animate=true){
 const s=sets[featuredStart],image=document.querySelector('#scene-image'),title=document.querySelector('#scene-title'),desc=document.querySelector('#scene-description');
 const update=()=>{image.src=`images/studio-${s.image}.jpg`;image.alt=s.name+' at City Studio Manchester';title.textContent=s.name;desc.textContent=s.tagline+' '+s.description.split('. ').slice(0,2).join('. ')+(s.description.split('. ').length>2?'.':'');document.querySelector('#scene-type').textContent=s.type;document.querySelector('#set-count').textContent=String(featuredStart+1).padStart(2,'0')+' / 07';document.querySelector('#scene-watermark').textContent=['COVE','LUXE','PANEL','TILED','BRICK','FUTURE','CHROMA'][featuredStart];tabs.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===featuredStart)))};
 if(animate&&!paused&&window.gsap){gsap.killTweensOf([image,title,desc]);gsap.to(image,{opacity:0,x:35,duration:.22,onComplete:()=>{update();gsap.fromTo(image,{opacity:0,x:-40,scale:1.04},{opacity:1,x:0,scale:1,duration:.75,ease:'power3.out'});gsap.fromTo([title,desc],{opacity:0,y:18},{opacity:1,y:0,duration:.65,stagger:.08,ease:'power2.out'})}})}else{update();if(window.gsap)gsap.set([image,title,desc],{clearProps:'all'})}
}
tabs.querySelectorAll('button').forEach(b=>b.onclick=()=>{featuredStart=Number(b.dataset.scene);renderFeatured()});
document.querySelector('#previous').onclick=()=>{featuredStart=(featuredStart+sets.length-1)%sets.length;renderFeatured()};
document.querySelector('#next').onclick=()=>{featuredStart=(featuredStart+1)%sets.length;renderFeatured()};
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
renderFeatured(false);
const motion=document.querySelector('#motion');
function syncMotion(){document.body.classList.toggle('motion-paused',paused);motion.textContent=paused?'Play motion':'Pause motion';motion.setAttribute('aria-label',paused?'Play animation':'Pause animation');motion.setAttribute('aria-pressed',String(paused));if(paused){if(motionMedia){motionMedia.revert();motionMedia=null}if(motionContext){motionContext.revert();motionContext=null}if(window.gsap){gsap.killTweensOf('#scene-image,#scene-title,#scene-description');renderFeatured(false)}}else if(motionReady){initMotion()}if(window.ScrollTrigger)ScrollTrigger.refresh();}
motion.onclick=()=>{paused=!paused;syncMotion()};
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',e=>{paused=e.matches;syncMotion()});
const setDialog=document.querySelector('#set-dialog');let chosenSet='Any set / decide later';
function openSet(s){chosenSet=s.name;document.querySelector('#set-title').textContent=s.name;document.querySelector('#set-photo').src=`images/studio-${s.image}.jpg`;document.querySelector('#set-photo').alt=s.name;document.querySelector('#set-description').textContent=s.description;setDialog.showModal()}
document.querySelector('#set-book').onclick=()=>{setDialog.close();openBooking()};
document.querySelectorAll('dialog .close').forEach(b=>b.onclick=()=>b.closest('dialog').close());document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}));
const dialog=document.querySelector('#booking-dialog'),form=document.querySelector('#booking-form'),content=document.querySelector('#step-content'),error=document.querySelector('#form-error'),back=document.querySelector('#back'),next=document.querySelector('#continue');
const services=[['Photography','Fashion, product, editorial & content'],['Podcast recording','Your next conversation starts here'],['Video & film','Campaigns, interviews & social content']];
let step=0,data={},summaryText='';
const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/London',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
function escapeHtml(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function dateLabel(s){return new Date(s+'T12:00:00').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'long',year:'numeric'})}
function openBooking(){step=0;data={service:'Photography',duration:'4',set:chosenSet,date:'',time:'',name:'',email:'',notes:''};renderStep();dialog.showModal()}
document.querySelectorAll('[data-book]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();chosenSet='Any set / decide later';openBooking()}));
function renderStep(){error.textContent='';document.querySelectorAll('.progress span').forEach((s,i)=>s.classList.toggle('active',i<=step));back.style.visibility=step===0?'hidden':'visible';next.hidden=false;form.querySelector('.demo-note').hidden=false;
 if(step===0){next.textContent='Choose date & time';content.innerHTML=`<h2 id="booking-title">What are we creating?</h2><p>Choose a session to start planning your studio visit.</p><div class="service-options">${services.map(([name,desc])=>`<label class="service-option"><input type="radio" name="service" value="${name}" ${data.service===name?'checked':''}><span><strong>${name}</strong><small>${desc}</small></span></label>`).join('')}</div><div class="field-row"><label class="field">Session length<select name="duration"><option value="2">2 hours</option><option value="4">Half day · 4 hours</option><option value="8">Full day · 8 hours</option></select></label><label class="field">Preferred set<select name="set"><option>Any set / decide later</option>${sets.map(s=>`<option>${s.name}</option>`).join('')}</select></label></div><p class="demo-note">Pricing will be confirmed by the studio. Sets are preferences, subject to setup and availability.</p>`;form.elements.duration.value=data.duration;form.elements.set.value=data.set}
 if(step===1){next.textContent='Your details';content.innerHTML=`<h2 id="booking-title">Make time to create.</h2><p>${escapeHtml(data.service)} · ${data.duration} hours · Europe/London</p><label class="field">Choose a date<input type="date" name="date" min="${today()}" value="${data.date}" required></label><p class="demo-note">Sample start times — these do not represent live availability.</p><div class="slots" role="group" aria-label="Sample start times"></div><p class="muted" style="font-size:12px">Sessions in this demo finish by 18:00. Actual opening hours will be confirmed by the studio.</p>`;form.elements.date.onchange=()=>{data.date=form.elements.date.value;data.time='';renderSlots()};renderSlots()}
 if(step===2){next.textContent='Create demo booking';content.innerHTML=`<h2 id="booking-title">Your next big idea.</h2><div class="booking-summary">${escapeHtml(data.service)} · ${data.duration} hours<br>${dateLabel(data.date)} · ${data.time} (Europe/London)<br>${escapeHtml(data.set)}<br><span class="muted">Price: to be confirmed by the studio</span></div><div class="field-row"><label class="field">Your name<input name="name" autocomplete="name" maxlength="100" value="${escapeHtml(data.name)}" required></label><label class="field">Email address<input type="email" name="email" autocomplete="email" maxlength="254" value="${escapeHtml(data.email)}" required></label></div><label class="field">Tell us about your project <span class="muted">(optional)</span><textarea name="notes" rows="2" maxlength="1500">${escapeHtml(data.notes)}</textarea></label><label class="check-label"><input type="checkbox" name="ack" required><span>I understand this creates a demo summary only. No slot is reserved and my details are not sent to City Studio.</span></label>`}
 if(step===3){back.style.visibility='hidden';next.hidden=true;form.querySelector('.demo-note').hidden=true;content.innerHTML=`<div class="success-mark">✓</div><h2 id="booking-title">Your session, imagined.</h2><p>Your demo booking summary is ready, ${escapeHtml(data.name)}. Contact the studio to confirm pricing and availability.</p><div class="booking-summary">${escapeHtml(data.service)} · ${data.duration} hours<br>${dateLabel(data.date)} · ${data.time} (Europe/London)<br>${escapeHtml(data.set)}<br>Not reserved · No payment taken</div><button class="button" type="button" id="download">Download summary</button><p style="margin-top:24px;font-size:13px">2-16 Charter Street, Manchester M3 1LY.<br>For a confirmed booking, call <a class="text-link" href="tel:+441614254192">0161 425 4192</a>.</p>`;document.querySelector('#download').onclick=downloadSummary}
}
function renderSlots(){const slots=form.querySelector('.slots');slots.innerHTML='';for(let h=9;h<=16;h++){const time=String(h).padStart(2,'0')+':00',b=document.createElement('button');b.type='button';b.className='slot';b.textContent=time;b.disabled=!data.date||h+Number(data.duration)>18||new Date(`${data.date}T${time}:00${londonOffset(data.date)}`).getTime()<=Date.now();b.setAttribute('aria-pressed',String(data.time===time));b.onclick=()=>{data.time=time;error.textContent='';renderSlots()};slots.append(b)}}
function londonOffset(date){const value=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',timeZoneName:'shortOffset'}).format(new Date(date+'T12:00:00Z'));return value.includes('GMT+1')?'+01:00':'+00:00'}
function remember(){if(step===0){data.service=form.elements.service.value;if(data.duration!==form.elements.duration.value)data.time='';data.duration=form.elements.duration.value;data.set=form.elements.set.value}if(step===1)data.date=form.elements.date.value;if(step===2){data.name=form.elements.name.value.trim();data.email=form.elements.email.value.trim();data.notes=form.elements.notes.value.trim()}}
back.onclick=()=>{remember();step=Math.max(0,step-1);renderStep()};
form.onsubmit=e=>{e.preventDefault();remember();if(step===1){if(!data.date||data.date<today()){error.textContent='Choose today or a future date.';return}if(!data.time||Number(data.time.split(':')[0])+Number(data.duration)>18||new Date(`${data.date}T${data.time}:00${londonOffset(data.date)}`).getTime()<=Date.now()){error.textContent='Choose a future sample start time.';renderSlots();return}}if(step===2&&!data.name){error.textContent='Please enter your name.';return}step++;renderStep();dialog.scrollTop=0};
function downloadSummary(){summaryText=`CITY STUDIO MANCHESTER — DEMO BOOKING\n\nThis is a design concept. No reservation or payment has been made.\n\nSession: ${data.service}\nLength: ${data.duration} hours\nDate: ${dateLabel(data.date)}\nStart: ${data.time} (Europe/London)\nPreferred set: ${data.set}\nName: ${data.name}\nEmail: ${data.email}\nProject: ${data.notes||'Not specified'}\nPrice: to be confirmed by studio\n\nReal booking enquiries: 0161 425 4192\nhttps://citystudiomanchester.com/\n`;const url=URL.createObjectURL(new Blob([summaryText],{type:'text/plain;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download='city-studio-demo-booking.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
document.querySelector('#year').textContent=new Date().getFullYear();


document.querySelector('#scene-book').onclick=()=>{chosenSet=sets[featuredStart].name;openBooking()};
document.querySelector('#scene-more').onclick=()=>openSet(sets[featuredStart]);
const header=document.querySelector('.site-header');
window.addEventListener('scroll',()=>header.classList.toggle('scrolled',scrollY>25),{passive:true});
let motionContext=null,motionMedia=null,motionReady=false;
function initMotion(){
 if(!window.gsap||!window.ScrollTrigger||paused)return;
 gsap.registerPlugin(ScrollTrigger);
 if(motionMedia)motionMedia.revert();if(motionContext)motionContext.revert();
 motionContext=gsap.context(()=>{
 const mm=motionMedia=gsap.matchMedia();
 gsap.from('.hero-word',{yPercent:110,rotation:3,duration:1.65,stagger:.13,ease:'expo.out'});
 gsap.from('.hero-shot',{opacity:0,y:65,scale:.92,duration:1.6,stagger:.12,delay:.25,ease:'power3.out'});
 gsap.from('.hero-bottom>div',{opacity:0,y:25,duration:1.2,stagger:.1,delay:.8,ease:'power2.out'});
 mm.add('(min-width: 900px)',()=>{
  const hero=gsap.timeline({scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}});
  hero.to('.hero-shot-left',{y:-160,rotation:-18,ease:'none'},0).to('.hero-shot-right',{y:-110,rotation:16,ease:'none'},0).to('.hero-shot-main',{y:80,scale:1.12,ease:'none'},0).to('#hero-title',{y:-80,opacity:.3,ease:'none'},0).to('.hero-bottom',{opacity:0,y:70,ease:'none'},0);
  const portal=gsap.timeline({scrollTrigger:{trigger:'.portal',start:'top top',end:'+=950',pin:'.portal-stage',scrub:1,anticipatePin:1}});
  portal.to('.portal-side,.portal-heading',{opacity:0,y:-40,duration:.3},0).to('.portal-image',{clipPath:'inset(0% 0% 0% 0% round 0px)',scale:1,duration:1,ease:'power2.inOut'},.12).to('.portal-image img',{scale:1.12,duration:1},.12).fromTo('.portal-final',{opacity:0,y:35},{opacity:1,y:0,duration:.35},.8);
 });
 mm.add('(max-width: 899px)',()=>{
  gsap.fromTo('.portal-image',{clipPath:'inset(12% 8% 12% 8% round 160px)'},{clipPath:'inset(0% 0% 0% 0% round 0px)',ease:'none',scrollTrigger:{trigger:'.portal',start:'top 75%',end:'bottom 30%',scrub:1}});
 });
 document.querySelectorAll('.reveal-heading').forEach(el=>gsap.from(el,{y:45,opacity:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%',once:true}}));
 gsap.utils.toArray('.collage-image').forEach((el,i)=>gsap.from(el,{y:45+(i*15),opacity:0,duration:1.2,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 92%',once:true}}));
 gsap.from('.detail-line',{y:25,opacity:0,duration:.9,stagger:.15,scrollTrigger:{trigger:'.details-copy',start:'top 80%',once:true}});
 });
}
document.fonts.ready.then(()=>{motionReady=true;document.body.classList.toggle('motion-paused',paused);initMotion();if(window.ScrollTrigger)ScrollTrigger.refresh()});
window.addEventListener('load',()=>{if(window.ScrollTrigger)ScrollTrigger.refresh()},{once:true});
