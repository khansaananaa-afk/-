const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const arts=$$('article'),links=$$('nav a'),KEY='os-study-done';
let done=new Set();try{done=new Set(JSON.parse(localStorage.getItem(KEY))||[])}catch(e){}
$$('code.c').forEach(el=>{const re=/(\/\/.*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(^[ \t]*#[ \t]*\w+)|\b(int|char|void|long|if|else|for|while|return|pthread_t|NULL)\b|\b(\d+)\b/gm,
 src=el.textContent,esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');let out='',last=0;
 for(const m of src.matchAll(re)){const cls=['com','str','pre','kw','num'][m.slice(1).findIndex(x=>x!==undefined)];out+=esc(src.slice(last,m.index))+`<span class="${cls}">${esc(m[0])}</span>`;last=m.index+m[0].length}
 el.innerHTML=out+esc(src.slice(last))});
function paint(){arts.forEach(a=>{const d=done.has(a.dataset.n),b=$('.done',a);b.setAttribute('aria-pressed',d);$('span',b).textContent=d?'تمت دراسته':'أنهيت دراسته'});
 links.forEach(l=>l.classList.toggle('ok',done.has(l.dataset.n)));const n=arts.filter(a=>done.has(a.dataset.n)).length;
 $('#count').textContent=`أنهيتِ ${n} من ${arts.length}`;$('#fill').style.width=n/arts.length*100+'%'}
async function copy(t){try{await navigator.clipboard.writeText(t);return true}catch(e){const x=document.createElement('textarea');x.value=t;document.body.append(x);x.select();const ok=document.execCommand('copy');x.remove();return ok}}
document.addEventListener('click',async e=>{const b=e.target.closest('button'),a=e.target.closest('article');
 if(e.target.closest('nav a'))document.body.classList.remove('open');if(!b)return;
 if(b.id==='menu')document.body.classList.toggle('open');
 else if(b.id==='up')scrollTo({top:0,behavior:'smooth'});
 else if(b.classList.contains('copy')){const s=$('span',b),old=s.dataset.t||(s.dataset.t=s.textContent);s.textContent=await copy($('pre',b.closest('.term,.code')).textContent)?'تم النسخ':'تعذر النسخ، حددي النص يدوياً';setTimeout(()=>s.textContent=old,1600)}
 else if(b.classList.contains('done')){const n=a.dataset.n;done.has(n)?done.delete(n):done.add(n);try{localStorage.setItem(KEY,JSON.stringify([...done]))}catch(e){}paint()}
 else if(b.classList.contains('toggle')){const x=$('.explain',a);x.hidden=!x.hidden;b.setAttribute('aria-expanded',!x.hidden);$('span',b).textContent=x.hidden?'فتح الشرح':'إغلاق الشرح'}
 else if(b.matches('.prev,.next')){const t=arts[arts.indexOf(a)+(b.classList.contains('next')?1:-1)];t&&t.scrollIntoView()}});
$('.prev',arts[0]).disabled=true;$('.next',arts.at(-1)).disabled=true;
const q=$('#q');q.addEventListener('input',()=>{const v=q.value.trim().toLowerCase();let c=0;links.forEach(l=>{const hit=!v||(/^[\d-]+$/.test(v)?l.dataset.n.startsWith(v):l.dataset.s.toLowerCase().includes(v));l.hidden=!hit;c+=hit});$('#none').hidden=c>0});
q.addEventListener('keydown',e=>{const f=links.find(l=>!l.hidden);if(e.key==='Enter'&&f)f.click()});
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)links.forEach(l=>l.classList.toggle('on',l.dataset.n===x.target.dataset.n))}),{rootMargin:'-20% 0px -70%'});arts.forEach(a=>io.observe(a));
paint();
