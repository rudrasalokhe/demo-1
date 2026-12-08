from pathlib import Path
import base64
import json
import re

root = Path(__file__).resolve().parent
dist = root / 'dist'
html = (dist / 'index.html').read_text(encoding='utf-8')
css = (dist / 'style.css').read_text(encoding='utf-8')
js = (dist / 'app.js').read_text(encoding='utf-8')
for font in (dist / 'fonts').glob('*.ttf'):
    css = css.replace('fonts/' + font.name, 'data:font/ttf;base64,' + base64.b64encode(font.read_bytes()).decode())
images = {f.name: 'data:image/jpeg;base64,' + base64.b64encode(f.read_bytes()).decode() for f in (dist / 'images').glob('*.jpg')}
js = 'const previewImages=' + json.dumps(images) + ';\n' + js
js = js.replace('images/studio-${s.image}.jpg', "${previewImages['studio-'+s.image+'.jpg']}")
html = re.sub(r'<link rel="preload"[^>]+>', '', html)
css = css.replace('100svh', '900px').replace('90dvh', '760px')
html = re.sub(r'<link rel="stylesheet"[^>]+>', '<style>' + css + 'body{background:transparent!important}.preview-frame{background:#0e0e0d;padding:16px;border-radius:16px;overflow:hidden}</style>', html)
html = re.sub(r'<script src="vendor/([^"]+)" defer></script>', lambda m: '<script>' + (dist / 'vendor' / m.group(1)).read_text(encoding='utf-8') + '</script>', html)
html = re.sub(r'<script src="app.js[^>]+></script>', '', html)
html = re.sub(r'src="images/([^"]+)"', lambda m: 'src="' + images[m.group(1)] + '"', html)
html = html.replace('<body>', '<body><article class="preview-frame">')
html = html.replace('</body>', '</article><script>' + js + '</script></body>')
(root / 'pitch-preview.html').write_text(html, encoding='utf-8')
checks = '''
function check(value,message){if(!value)throw new Error('CHECK FAILED: '+message)}
document.fonts.ready.then(()=>{
check(window.gsap&&window.ScrollTrigger,'local GSAP and ScrollTrigger loaded');
check(document.querySelectorAll('[data-scene]').length===7,'seven scene selectors');
featuredStart=1;renderFeatured(false);check(document.querySelector('#scene-title').textContent===sets[1].name,'scene change');
featuredStart=0;renderFeatured(false);
check(document.body.textContent.includes('Charter Street'),'verified address');check(document.querySelector('a[href*=maps]'),'directions');
const prior=paused;paused=true;syncMotion();check(!ScrollTrigger.getAll().some(t=>t.vars.pin),'pause releases pinned sections');paused=prior;syncMotion();
openSet(sets[1]);document.querySelector('#set-book').click();check(form.elements.set.value===sets[1].name,'set preference');
form.requestSubmit();check(step===1,'session advances');data.date='2027-01-15';form.elements.date.value=data.date;renderSlots();
check([...document.querySelectorAll('.slot')].filter(b=>!b.disabled).length===6,'half-day bounds');
form.requestSubmit();check(step===1&&error.textContent.includes('start time'),'time required');
document.querySelectorAll('.slot')[1].click();form.requestSubmit();check(step===2,'date advances');
form.requestSubmit();check(step===2,'contact details required');form.elements.name.value='Demo Client';form.elements.email.value='demo@example.com';
form.requestSubmit();check(step===2,'acknowledgement required');form.elements.ack.checked=true;form.requestSubmit();check(step===3&&document.querySelector('#download'),'summary');dialog.close();
check(document.documentElement.scrollWidth<=innerWidth,'no horizontal document overflow');
if(innerWidth>=900&&!paused){
const pin=ScrollTrigger.getAll().find(t=>t.vars.pin);check(pin,'pinned scene reveal configured');
pin.scroll(pin.start+(pin.end-pin.start)*.94);ScrollTrigger.update();if(pin.getTween())pin.getTween().progress(1);
check(pin.animation.progress()>.85,'scroll drives scene timeline');
check(Number(gsap.getProperty('.portal-final','opacity'))>.5,'scroll reveals final copy');
pin.scroll(0);ScrollTrigger.update();if(pin.getTween())pin.getTween().progress(1);
}

check(document.fonts.check('16px Display'),'display font loaded');
gsap.globalTimeline.getChildren(false,true,true).forEach(a=>{if(!a.scrollTrigger)a.totalProgress(1)});
ScrollTrigger.getAll().forEach(t=>{if(t.vars.once&&t.animation)t.animation.progress(1)});
console.log('CHECKS PASSED: GSAP, scene selection, pause releases pins, scroll-scrubbed mask, address, booking validation, summary, overflow and display font');
});
'''
(root / 'booking-check.html').write_text(html.replace('</body>', '<script>' + checks + '</script></body>'), encoding='utf-8')
print('Self-contained GSAP preview and interaction checks built')
