const IMG='https://www.fazendajotace.com.br/cdn/shop/';
const nav=document.getElementById('nav');
if(nav){addEventListener('scroll',()=>nav.classList.toggle('solid',scrollY>30),{passive:true});nav.classList.toggle('solid',scrollY>30);}
const burger=document.getElementById('burger');
if(burger)burger.onclick=()=>document.getElementById('links').classList.toggle('open');
const showAll=()=>document.querySelectorAll('.reveal,.sensor').forEach(el=>el.classList.add('is-in'));
if(!('IntersectionObserver' in window)){showAll()}else{
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  document.querySelectorAll('.reveal').forEach((el,i)=>{el.style.transitionDelay=(i%4*60)+'ms';io.observe(el)});
  document.querySelectorAll('.sensor').forEach(el=>io.observe(el));
  setTimeout(()=>{if(![...document.querySelectorAll('.reveal')].some(el=>el.classList.contains('is-in')))showAll()},900);
}
/* abas de perfil */
document.querySelectorAll('[data-tabs]').forEach(bar=>{
  const target=document.querySelector(bar.dataset.tabs),cnt=document.querySelector(bar.dataset.count||'.js-count');
  bar.addEventListener('click',e=>{
    const b=e.target.closest('.tab');if(!b)return;
    bar.querySelectorAll('.tab').forEach(t=>t.classList.toggle('on',t===b));
    const f=b.dataset.f;let n=0;
    target.querySelectorAll('[data-perfil]').forEach(c=>{const ok=f==='all'||c.dataset.perfil.split(' ').includes(f);c.classList.toggle('hide',!ok);if(ok)n++});
    document.querySelectorAll('[data-rowset] tbody tr').forEach(r=>{const ok=f==='all'||r.dataset.perfil.split(' ').includes(f);r.classList.toggle('hide',!ok)});
    if(cnt)cnt.textContent=n+(n===1?' produto':' produtos');
  });
});
/* ordenação da tabela */
document.querySelectorAll('table.cmp').forEach(tb=>{
  tb.querySelectorAll('th[data-sort]').forEach(th=>th.addEventListener('click',()=>{
    const i=[...th.parentNode.children].indexOf(th),num=th.dataset.sort==='num',dir=th.classList.contains('asc')?-1:1;
    tb.querySelectorAll('th[data-sort]').forEach(o=>o.classList.remove('asc','desc'));
    th.classList.add(dir===1?'asc':'desc');
    const body=tb.tBodies[0],rows=[...body.rows];
    rows.sort((a,b)=>{const x=a.cells[i].dataset.v??a.cells[i].textContent.trim(),y=b.cells[i].dataset.v??b.cells[i].textContent.trim();
      return num?(parseFloat(x)-parseFloat(y))*dir:x.localeCompare(y,'pt-BR')*dir});
    rows.forEach(r=>body.appendChild(r));
  }));
});
/* galeria do produto */
document.querySelectorAll('[data-gal]').forEach(g=>{
  const main=g.querySelector('.gal__main img');
  g.querySelectorAll('.gal__thumbs button').forEach(b=>b.onclick=()=>{
    g.querySelectorAll('.gal__thumbs button').forEach(o=>o.classList.toggle('on',o===b));
    main.src=b.dataset.src;main.classList.toggle('wide',b.dataset.wide==='1');
  });
});
/* seletores (moagem, tamanho) */
document.querySelectorAll('.seg').forEach(s=>s.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||b.tagName==='A')return;
  s.querySelectorAll('button').forEach(o=>o.classList.toggle('on',o===b));
}));
/* parallax leve no hero */
const bag=document.getElementById('heroBag');
if(bag)addEventListener('scroll',()=>{bag.style.transform='translateY('+(Math.min(scrollY,900)*-0.06)+'px)'},{passive:true});
