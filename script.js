const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const burger=$('.burger'),links=$('.links');
burger.addEventListener('click',()=>{const o=links.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
$$('.links a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');burger.setAttribute('aria-expanded',false)}));
$('#yr').textContent=new Date().getFullYear();
$$('.card').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}));
const count=el=>{const t=+el.dataset.n;let i=0;const s=()=>{i++;el.textContent=i;if(i<t)setTimeout(s,160)};s()};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;
  $$('b[data-n]',e.target).forEach(count);
  io.unobserve(e.target)}),{threshold:.3});
io.observe($('.stats'));

const pg=$('.progress');addEventListener('scroll',()=>{const m=document.documentElement.scrollHeight-innerHeight;pg.style.transform='scaleX('+(m>0?scrollY/m:0)+')'},{passive:true});
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('.links a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
$$('main section[id]').forEach(s=>spy.observe(s));
