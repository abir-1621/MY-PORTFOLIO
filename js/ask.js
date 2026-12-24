(() => {
 const root=document.querySelector('#ask-about-me');
 if(!root)return;
 const form=root.querySelector('form'), input=root.querySelector('input'), output=root.querySelector('[role=status]');
 const stop=new Set('a an the i me my you your abir md what how is are do does did have has about tell can his he of in on for to and with experience work projects skills'.split(' '));
 const terms=text=>text.toLowerCase().match(/[\p{L}\p{N}]+/gu)||[];
 const aliases={ai:['automation','invoxai','llm'],ux:['interface','design','mobile'],education:['university','science','student'],research:['med','microexpressions','sensor'],startup:['ryogas','hilinkz','founder'],background:['university','founder','automation'],articles:['article','writing','blog'],skills:['automation','interface','engineering']};
 const corpus=window.portfolioKnowledge||[];
 function answer(question){
 output.replaceChildren();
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
