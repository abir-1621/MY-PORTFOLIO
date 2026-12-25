(() => {
 const root=document.querySelector('#ask-about-me');
 if(!root)return;
 const form=root.querySelector('form'), input=root.querySelector('input'), output=root.querySelector('[role=status]');
 const stop=new Set('a an the i me my you your abir md what how is are do does did have has about tell can his he of in on for to and with experience work projects skills'.split(' '));
 const terms=text=>text.toLowerCase().match(/[\p{L}\p{N}]+/gu)||[];
 const aliases={ai:['automation','invoxai','llm'],ux:['interface','design','mobile'],education:['university','science','student'],research:['med','microexpressions','sensor'],startup:['ryogas','hilinkz','founder'],background:['university','founder','automation'],articles:['article','writing','blog'],skills:['automation','interface','engineering']};
 const corpus=window.portfolioKnowledge||[];
 const normalize=text=>terms(text).join(' ');
 const curated=[...root.querySelectorAll('.ask-answer')];
 const privateTerms=/\b(salary|compensation|visa|sponsorship|authorization|authorisation|notice period|start date|available|availability|relocat\w*|citizenship|phone|age|married)\b/i;
 function answer(question){
 output.replaceChildren();
 if(privateTerms.test(question)){
 const p=document.createElement('p'),a=document.createElement('a');
 p.textContent='I haven’t published a confirmed answer about that here. Please contact me to discuss the details.';
 a.textContent='Contact me ↗';a.href='index.html#contact';output.append(p,a);return;
 }
 const query=normalize(question);
 const matches=curated.filter(item=>normalize(item.querySelector('summary').textContent)===query ||
 item.dataset.phrases.split('|').some(phrase=>{
 const key=normalize(phrase);
 return query===key || (key.includes(' ') && (' '+query+' ').includes(' '+key+' ')) ||
 /^(invoxai|ryogas|hilinkz|med|microexpressions|resume|résumé|cv|education)$/.test(key) && terms(question).includes(key);
 }));
 if(matches.length){
 const label=document.createElement('p');label.textContent='From my curated answers:';output.append(label);
 for(const item of matches.slice(0,2)){
 const block=document.createElement('blockquote'),heading=document.createElement('strong');
 heading.textContent=item.querySelector('summary').textContent;
 block.append(heading,item.querySelector('p').cloneNode(true),item.querySelector('ul').cloneNode(true));output.append(block);
 }
 return;
 }
 const base=terms(question).filter(t=>!stop.has(t));
 if (!base.length && /experience|background|about/i.test(question)) base.push('background');
 const expanded=[...new Set(base.flatMap(t=>[t,...(aliases[t]||[])]))];
 const ranked=corpus.map(source=>{
 const words=new Set(terms(source.title+' '+source.text));
 return {source,score:expanded.reduce((score,t)=>score+(words.has(t)?1:0),0)};
 }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score);
 const intro=document.createElement('p');
 intro.textContent=ranked.length?'Relevant passages from my published portfolio.':'I couldn’t find a reliable source for that. Try a project name, research topic or skill.';
 output.append(intro);
 for(const {source} of ranked.slice(0,3)){
 const block=document.createElement('blockquote'),p=document.createElement('p'),a=document.createElement('a');
 p.textContent=source.text;
 a.textContent=source.title+' ↗';
 a.href=source.url.startsWith('/')?source.url.slice(1):source.url;
 block.append(p,a);output.append(block);
 }
 }
 form.addEventListener('submit',e=>{e.preventDefault();if(input.value.trim())answer(input.value)});
 root.querySelectorAll('[data-question]').forEach(button=>button.addEventListener('click',()=>{input.value=button.dataset.question;answer(input.value)}));
 form.hidden=false;
 root.querySelector('.ask-prompts').hidden=false;
})();
