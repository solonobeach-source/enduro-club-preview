{
const clk=document.getElementById('clk');
if(clk){const f=()=>{try{clk.textContent='В Адыгее сейчас '+new Date().toLocaleTimeString('ru-RU',{timeZone:'Europe/Moscow',hour:'2-digit',minute:'2-digit'})}catch(e){}};f();setInterval(f,1000)}
const fb=document.querySelectorAll('.flt button'),cards=document.querySelectorAll('#tg .tc');
fb.forEach(b=>b.addEventListener('click',()=>{const v=b.dataset.f;fb.forEach(x=>x.setAttribute('aria-pressed',x===b));cards.forEach(c=>{const ok=v==='all'||c.dataset.k===v||(v==='new'&&/С нуля|Начинающий|Для всех/.test(c.dataset.l));c.hidden=!ok})}));
const bk=document.getElementById('bk');
if(bk)bk.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(bk);let m='Здравствуйте! Меня зовут '+(d.get('n')||'')+'. Хочу на тур «'+d.get('t')+'»';if(d.get('d'))m+=', дата '+new Date(d.get('d')+'T12:00').toLocaleDateString('ru-RU');m+=', нас '+(d.get('p')||1)+'.';const u='https://wa.me/79109553111?text='+encodeURIComponent(m);const a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove();try{ym(115070124,'reachGoal','lead')}catch(x){}});
}
{
const r=document.getElementById('tg'),pv=document.getElementById('pv'),nx=document.getElementById('nx'),cnt=document.getElementById('cnt');
const step=()=>{const c=r&&r.querySelector('.tc:not([hidden])');return c?c.getBoundingClientRect().width+12:340};
if(r&&pv&&nx){pv.addEventListener('click',()=>r.scrollBy({left:-step(),behavior:'smooth'}));nx.addEventListener('click',()=>r.scrollBy({left:step(),behavior:'smooth'}));
r.addEventListener('keydown',e=>{if(e.key==='ArrowRight')nx.click();if(e.key==='ArrowLeft')pv.click()});r.tabIndex=0}
document.querySelectorAll('.flt button').forEach(b=>b.addEventListener('click',()=>{setTimeout(()=>{if(cnt)cnt.textContent=r.querySelectorAll('.tc:not([hidden])').length;r.scrollTo({left:0})},0)}));
}
{
const fit=()=>document.querySelectorAll('.wm,.ft .big').forEach(el=>{el.style.fontSize='100px';const s=document.createElement('span');s.textContent=el.textContent;s.style.cssText='white-space:nowrap;display:inline-block';el.textContent='';el.appendChild(s);const w=s.getBoundingClientRect().width,cw=el.clientWidth;el.textContent=s.textContent;if(w&&cw)el.style.fontSize=Math.floor(100*cw/w*0.985)+'px'});
fit();(document.fonts&&document.fonts.ready||Promise.resolve()).then(fit);let t;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(fit,120)});
}
