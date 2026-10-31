(function(){
const mb=document.getElementById('mb'),nv=document.getElementById('nav');
function closeNav(){if(!nv.classList.contains('open')||nv.classList.contains('closing'))return;mb.setAttribute('aria-expanded',false);if(matchMedia('(prefers-reduced-motion:reduce)').matches){nv.classList.remove('open');return}nv.classList.add('closing');setTimeout(()=>nv.classList.remove('open','closing'),260)}
mb.addEventListener('click',()=>{if(nv.classList.contains('closing'))return;if(nv.classList.contains('open'))closeNav();else{nv.classList.add('open');mb.setAttribute('aria-expanded',true)}});
nv.addEventListener('click',e=>{if(e.target.tagName==='A')closeNav()});
const h=document.querySelector('h1'),pg=document.querySelector('.page');
if(h&&matchMedia('(hover:hover)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
 pg.addEventListener('mousemove',e=>{const r=pg.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;h.style.setProperty('--ry',(-12+x*16)+'deg');h.style.setProperty('--rx',(4-y*12)+'deg')});
 pg.addEventListener('mouseleave',()=>{h.style.removeProperty('--ry');h.style.removeProperty('--rx')});
}

if(matchMedia('(hover:hover)').matches){
 document.querySelectorAll('.p-card,.x-card').forEach(c=>c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')}));
}
})();
