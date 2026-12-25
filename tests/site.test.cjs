const {JSDOM}=require('jsdom'), fs=require('fs'), assert=require('node:assert/strict'),path=require('path');
function page(file){
 const dom=new JSDOM(fs.readFileSync(file,'utf8'),{runScripts:'outside-only',pretendToBeVisual:true});
 const w=dom.window,d=w.document;
 const $=q=>d.querySelector(q), all=q=>[...d.querySelectorAll(q)];
 for(let s of all('[type="application/ld+json"]')) JSON.parse(s.textContent);
 assert.equal(all('h1').length,1);
 assert.equal(new Set(all('[id]').map(x=>x.id)).size,all('[id]').length);
 for(const e of all('a[href],img[src],script[src],link[rel=stylesheet]')){
 let href=e.getAttribute('href')||e.getAttribute('src'); if(/^(http|mailto)/.test(href))continue;
 let [to,hash]=href.split('#');to=to?path.join(path.dirname(file),to):file;
 assert(fs.existsSync(to),to);
 if(hash)assert(fs.readFileSync(to,'utf8').includes('id="'+hash+'"'),to+hash);
 }
 return {w,d,$,all};
}
for(const f of ['work/med.html','work/project-vetting.html'])page(f);
{
 const {$,w,all}=page('work.html');
 w.eval(fs.readFileSync('js/gallery.js','utf8'));
 for(const [k,n] of Object.entries({automation:3,research:1,products:2,ux:3,all:8})){
 $('[data-filter='+k+']').click(); assert.equal(all('article:not([hidden])').length,n);assert.equal($('select').value,k);
 }
 $('select').value='research';$('select').dispatchEvent(new w.Event('change'));assert.equal(all('article:not([hidden])').length,1);$('.clear-filter').click();assert.equal(all('article:not([hidden])').length,8);
}
{
 const {$,w}=page('work/invoxai.html');
 w.eval(fs.readFileSync('js/invoice.js','utf8'));
 const click=q=>$(q).click(),message=()=>$('[role=status]').textContent;
 for(let i=0;i<2;i++){
 click('.invoice-demo .button');assert.match(message(),/Add/);
 for(const q of ['subtotal','vat']){click('[data-line='+q+']');assert.match(message(),/Try another/)}
 click('[data-line=total]');assert.match(message(),/952.*20/);click('.invoice-demo .button');assert.match(message(),/Nothing was sent/);
 click('.invoice-demo .button');assert.equal($('[data-line=total]').disabled,false);
 }
}
{
 const {w,d,all}=page('index.html');
 const motion={matches:true,addEventListener:(e,cb)=>w.addEventListener('motion',cb)};
 w.matchMedia=()=>motion;w.getComputedStyle=()=>({top:'88px'});d.fonts={ready:{then(){}}};
 let queue=[];w.requestAnimationFrame=f=>queue.push(f);w.cancelAnimationFrame=()=>{};
 w.scrollTo=({top})=>{w.scrollY=top;w.dispatchEvent(new w.Event('scroll'));queue.splice(0).forEach(f=>f())};
 let stories=all('.vetting');assert.equal(stories.length,2);
 stories.forEach((s,i)=>{s.getBoundingClientRect=()=>({height:1512,top:1087+1512*i-w.scrollY});Object.defineProperty(s.firstElementChild,'offsetHeight',{value:600})});
 w.eval(fs.readFileSync('js/vetting.js','utf8'));
 for(let s of stories){
 for(let i of [0,1,2,1,0,2]){s.querySelectorAll('button')[i].click();assert.equal(s.firstElementChild.style.getPropertyValue('--progress'),String(i/2))}
 }
 motion.matches=false;w.dispatchEvent(new w.Event('motion'));assert(stories.every(s=>!s.hasAttribute('data-motion')&&s.querySelector('.vetting-steps').hidden));
}
console.log('PASS page links, metadata, filters, invoice walkthrough, two story controls, reduced motion');
{
 const {w,$}=page('index.html');
 for(const name of ['knowledge','ask'])w.eval(fs.readFileSync('js/'+name+'.js','utf8'));
 for(const [question,expected] of [
  ['Research MED','MED'],['AI automation','InvoxAI'],
  ['Startup experience','RyoGas'],['zzzzzzunlisted','couldn’t']
  ,['What opportunities are you interested in?','working student roles']
  ,['What is your education?','North South University']
  ,['What salary do you want for AI automation?','haven’t published']
  ,['Do you need visa sponsorship for research?','haven’t published']
  ,['<img src=x onerror=alert(1)>','couldn’t']
 ]){
  $('#ask-question').value=question;
  $('#ask-about-me form').dispatchEvent(new w.Event('submit',{cancelable:true}));
  assert($('#ask-about-me [role=status]').textContent.includes(expected));
 }
 assert(!fs.readFileSync('js/knowledge.js','utf8').includes('What I learned building software for fuel station operations'));
 assert.equal($('#ask-about-me [role=status] img'),null);
 assert.equal(w.document.querySelectorAll('.ask-answer').length,8);
 console.log('PASS source search and draft exclusion');
}
