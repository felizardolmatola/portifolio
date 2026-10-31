(function(){
 var pages={};document.querySelectorAll('.pg').forEach(function(e){pages[e.getAttribute('data-pg')]=e});
 var links=document.querySelectorAll('nav a,.logo');
 function go(id){
  var h=typeof id==='string'?id:(location.hash||'#inicio').slice(1);
  if(!pages[h]){if(document.querySelector('.pg.active'))return;h='inicio'}
  Object.keys(pages).forEach(function(k){pages[k].classList.toggle('active',k===h)});
  links.forEach(function(a){if(a.getAttribute('href')==='#'+h&&a.tagName==='A'&&!a.classList.contains('logo'))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  window.scrollTo(0,0);
 }
 window.addEventListener('hashchange',function(){go()});go();
 /* navegação direta: funciona mesmo quando a mudança de #hash é bloqueada (ex.: pré-visualização dentro de iframe) */
 document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href^="#"]');
  if(!a)return;
  var id=a.getAttribute('href').slice(1);
  if(!pages[id])return;
  e.preventDefault();
  try{location.hash=id}catch(_){}
  go(id);
 });
})();
