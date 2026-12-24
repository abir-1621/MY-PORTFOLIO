import {load} from 'cheerio';
import {readFileSync,writeFileSync,readdirSync,existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
export function buildKnowledge(){
 const chunks=[];
 const add=(title,url,text)=>{
 text=text.replace(/\s+/g,' ').trim();
 if(text.length>35) chunks.push({title,url,text:text.slice(0,2400)});
 };
 const home=load(readFileSync('index.html','utf8'));
 for(const id of ['experience','profile','capabilities','contact']){
 const section=id==='capabilities' ? home('#capabilities-title').closest('section') : home('#'+id);
 section.find('form,script,button').remove();
 add('Md Abir — '+id,'/index.html#'+(id==='capabilities' ? 'capabilities-title' : id),section.text());
 }
 for(const file of readdirSync('work').filter(f=>f.endsWith('.html'))){
 const $=load(readFileSync('work/'+file,'utf8'));
 if(($('meta[name=robots]').attr('content')||'').includes('noindex'))continue;
 const title=$('h1').text();
 $('script,nav,.invoice-demo,noscript').remove();
 $('main section').each((i,el)=>add(title+' — '+($(el).find('h2').first().text()||'Overview'),'/work/'+file,$(el).text()));
 add(title,'/work/'+file,$('.case-study-hero').text());
 }
 for(const file of (existsSync('posts') ? readdirSync('posts') : []).filter(f=>f.endsWith('.md'))){
 const slug=file.slice(0,-3);
 const $=load(readFileSync('blog/'+slug+'.html','utf8'));
 add($('h1').text(),'/blog/'+slug+'.html',$('.article-content').text());
 }
 writeFileSync('js/knowledge.js','window.portfolioKnowledge = '+JSON.stringify(chunks,null,2)+';\n');
 return chunks;
}
if(process.argv[1]===fileURLToPath(import.meta.url))buildKnowledge();
