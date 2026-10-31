(function(){
 const rnd=(a,b)=>a+Math.random()*(b-a);
 const q=s=>[...document.querySelectorAll(s)];
 if(matchMedia('(prefers-reduced-motion:reduce)').matches){window.__ok=true;return}

 /* ---- pedrinhas e pó (camada fixa por cima da página) ---- */
 const layer=document.createElement('div');layer.className='pebbles';layer.setAttribute('aria-hidden','true');document.body.appendChild(layer);
 const greys=['#4d4d4d','#6b6b6b','#808080','#9a9a9a','#5a5a5a'];
 function dust(x,y,sz){
  const d=document.createElement('div');d.className='dust';
  d.style.cssText='left:'+(x-sz/2)+'px;top:'+(y-sz/2)+'px;width:'+sz+'px;height:'+sz+'px';
  layer.appendChild(d);
  d.animate([{transform:'scale(.4)',opacity:.7},{transform:'scale(2.4)',opacity:0}],{duration:520,easing:'ease-out',fill:'forwards'}).onfinish=()=>d.remove();
 }
 function chips(x,y,n,spread){
  for(let k=0;k<n;k++){
   const el=document.createElement('div');el.className='pebble';
   const sz=rnd(3,8);
   el.style.cssText='left:'+(x-sz/2+rnd(-spread,spread))+'px;top:'+(y-sz/2)+'px;width:'+sz+'px;height:'+sz*rnd(.7,1)+'px;background:'+greys[Math.floor(Math.random()*greys.length)]+';border-radius:'+Math.round(rnd(30,60))+'% '+Math.round(rnd(40,70))+'% '+Math.round(rnd(30,60))+'% '+Math.round(rnd(40,70))+'%';
   layer.appendChild(el);
   const dx=rnd(-45,45),vy=-rnd(8,34),g=rnd(260,480),rot=rnd(-540,540),fr=[];
   for(let j=0;j<=10;j++){const t=j/10;fr.push({offset:t,transform:'translate('+(dx*t)+'px,'+(vy*t+.5*g*t*t)+'px) rotate('+(rot*t)+'deg)',opacity:t<.7?1:1-(t-.7)/.3})}
   el.animate(fr,{duration:rnd(700,1200),easing:'linear',fill:'forwards'}).onfinish=()=>el.remove();
  }
 }
 function impact(x,y,n,spread){
  const nd=Math.min(5,Math.max(1,Math.round(spread/45)));
  for(let k=0;k<nd;k++)dust(x+(nd>1?rnd(-spread,spread):0),y,rnd(14,22));
  chips(x,y,n,spread);
 }

 /* ---- "construção": cada bloco entra na página (sem pedrinhas nem pó) ---- */
 function place(el,o){
  setTimeout(()=>{
   if(!el.getClientRects().length){el.classList.add('in');return}
   const d=o.dist||50,from=o.from||'bottom';
   const sx=from==='left'?-d:0,sy=from==='top'?-d:from==='bottom'?d:0;
   const rot=o.rot==null?0:o.rot,dur=o.dur||560;
   const ox=-Math.sign(sx)*5,oy=-Math.sign(sy)*5;
   const a=el.animate([
    {opacity:0,transform:'translate('+sx+'px,'+sy+'px) rotate('+rot+'deg) scale(.97)',offset:0},
    {opacity:1,transform:'translate('+ox+'px,'+oy+'px) rotate('+(-rot/4)+'deg) scale(1.015)',offset:.72},
    {opacity:1,transform:'none',offset:1}
   ],{duration:dur,easing:'cubic-bezier(.3,.7,.4,1)',fill:'both'});
   a.onfinish=()=>{el.classList.add('in');a.cancel()};
  },o.delay||0);
 }
 let t=0;
 function seq(els,o,gap){els.forEach((e,i)=>place(e,Object.assign({},o,{delay:t+i*gap})));t+=els.length*gap}
 function buildHero(){
  t=150;
  seq(q('.logo,.menu-btn'),{from:'top',dist:40,rot:-2,n:3},0);t+=120;
  seq(q('nav a'),{from:'top',dist:36,rot:2,n:2},110);t+=120;
  seq(q('.left .role'),{from:'left',dist:70,rot:-1.5,n:5,dur:640},0);t+=260;
  seq(q('.left .line'),{from:'bottom',dist:34,rot:1,n:3},0);t+=200;
  seq(q('.left .btn'),{from:'bottom',dist:36,rot:-1.5,n:3},140);t+=100;
  seq(q('.social li'),{from:'bottom',dist:30,rot:3,n:2},100);t+=180;
  seq(q('.banner img'),{from:'bottom',dist:110,rot:0,n:9,spread:240,dur:900},0);
 }

 /* ---- o resto da página constrói-se ao fazer scroll ---- */
 const lower=['.a-right h2','.a-left p','.a-left h3','.a-left .chips','.t-left h2','.skills','.cat','.projects h2','.p-card','.exp h2','.x-card'].join(',');
 if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>{
   let k=0;
   es.forEach(en=>{if(en.isIntersecting){io.unobserve(en.target);place(en.target,{from:'bottom',dist:46,rot:rnd(-1.5,1.5),delay:k++*140,n:4})}});
  },{threshold:.1,rootMargin:'0px 0px -8% 0px'});
  q(lower).forEach(e=>io.observe(e));
 }else{q(lower).forEach(e=>e.classList.add('in'))}

 /* ---- máquina de escrever: nome escavado na rocha ---- */
 const el=document.getElementById('tw');
 if(!el||!el.getClientRects().length){buildHero();window.__ok=true;return}
 const lines=['Felizardo','Lázaro','Matola'];
 el.textContent='';
 const sr=document.createElement('span');sr.className='sr';sr.textContent=lines.join(' ');el.appendChild(sr);
 const chars=[];
 lines.forEach((l,i)=>{
  [...l].forEach(c=>{const x=document.createElement('span');x.className='ch';x.setAttribute('aria-hidden','true');x.textContent=c;el.appendChild(x);chars.push(x)});
  if(i<lines.length-1){const b=document.createElement('br');b.setAttribute('aria-hidden','true');el.appendChild(b)}
 });
 const caret=document.createElement('span');caret.className='caret';caret.setAttribute('aria-hidden','true');
 el.insertBefore(caret,chars[0]);
 function spawn(c){const r=c.getBoundingClientRect();impact(r.left+r.width/2,r.top+r.height*.72,3+Math.floor(Math.random()*4),r.width/3)}
 let i=0;
 function tick(){
  if(i>=chars.length){setTimeout(buildHero,650);return}
  const c=chars[i++];c.classList.add('on');c.after(caret);
  c.classList.remove('hit');void c.offsetWidth;c.classList.add('hit');
  spawn(c);
  setTimeout(tick,130+Math.random()*110+(i===9||i===15?300:0));
 }
 setTimeout(tick,500);
 window.__ok=true;
})();