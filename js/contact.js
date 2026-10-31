(function(){
 var sec=document.getElementById('contacto'),card=document.getElementById('c-card');if(!sec||!card)return;
 // ===== Configuração =====
 var LOCAL=[-19.8436,34.8389];          // a sua localização fixa
 var TZ='Africa/Maputo',ABRE=8,FECHA=20; // horário em que aparece "Disponível agora"
 var $=function(i){return document.getElementById(i)};

 // ---- relógio, data, saudação, disponibilidade e clima (dinâmicos) ----
 var pf=new Intl.DateTimeFormat('en-GB',{timeZone:TZ,hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false});
 var df=new Intl.DateTimeFormat('pt-PT',{timeZone:TZ,weekday:'short',day:'numeric',month:'short'});
 function parts(d){var o={};pf.formatToParts(d).forEach(function(x){o[x.type]=x.value});return{h:parseInt(o.hour,10)%24,m:parseInt(o.minute,10),s:parseInt(o.second,10)}}
 function pad(n){return(n<10?'0':'')+n}
 function dur(m){var h=Math.floor(m/60);return h?h+' h '+pad(m%60)+' min':m+' min'}
 function tick(){
  var d=new Date(),t=parts(d),mins=t.h*60+t.m,on=t.h>=ABRE&&t.h<FECHA;
  $('c-time').textContent=pad(t.h)+':'+pad(t.m)+':'+pad(t.s);
  $('c-date').textContent=new Intl.DateTimeFormat(window.portfolioLang==='en'?'en-GB':'pt-PT',{timeZone:TZ,weekday:'short',day:'numeric',month:'short'}).format(d).replace('.','');
  $('c-state').textContent=on?(window.portfolioLang==='en'?'Available now':'Disponível agora'):(window.portfolioLang==='en'?'Outside business hours':'Fora do horário');
  $('c-dotb').classList.toggle('off',!on);
  $('c-avail').classList.toggle('off',!on);
  var until=mins<ABRE*60?ABRE*60-mins:1440-mins+ABRE*60;
  $('c-av-txt').textContent=on?(window.portfolioLang==='en'?'Quick response · until '+pad(FECHA)+':00':'Resposta rápida · até às '+pad(FECHA)+':00'):(window.portfolioLang==='en'?'Back at '+pad(ABRE)+':00 · in '+dur(until):'Volta às '+pad(ABRE)+':00 · em '+dur(until));
  $('c-fill').style.width=on?Math.min(100,Math.max(0,(mins-ABRE*60)/((FECHA-ABRE)*60)*100))+'%':'0%';
  $('c-hi').textContent=(window.portfolioLang==='en'?(t.h<12?'Good morning':t.h<19?'Good afternoon':'Good evening'):(t.h<12?'Bom dia':t.h<19?'Boa tarde':'Boa noite'))+'! '+(window.portfolioLang==='en'?'Have a project in mind? Contact me through one of the channels below.':'Tem um projeto em mente? Fale comigo por um dos canais abaixo.');
 }
 var WC={0:'Céu limpo',1:'Pouco nublado',2:'Parcialmente nublado',3:'Nublado',45:'Nevoeiro',48:'Nevoeiro',51:'Garoa',53:'Garoa',55:'Garoa',61:'Chuva',63:'Chuva',65:'Chuva forte',80:'Aguaceiros',81:'Aguaceiros',82:'Aguaceiros fortes',95:'Trovoada',96:'Trovoada',99:'Trovoada'};
 function wx(){
  if(!window.fetch)return;
  fetch('https://api.open-meteo.com/v1/forecast?latitude='+LOCAL[0]+'&longitude='+LOCAL[1]+'&current=temperature_2m,weather_code&timezone=Africa%2FMaputo')
   .then(function(r){return r.json()}).then(function(j){var c=j.current;if(c)$('c-temp').textContent=Math.round(c.temperature_2m)+'°C · '+(window.portfolioLang==='en'?({'Céu limpo':'Clear sky','Pouco nublado':'Mainly clear','Parcialmente nublado':'Partly cloudy','Nublado':'Cloudy','Nevoeiro':'Fog','Garoa':'Drizzle','Chuva':'Rain','Chuva forte':'Heavy rain','Aguaceiros':'Showers','Aguaceiros fortes':'Heavy showers','Trovoada':'Thunderstorm'}[WC[c.weather_code]]||'—'):(WC[c.weather_code]||'—'))}).catch(function(){});
 }
 tick();setInterval(tick,1000);wx();setInterval(wx,600000);

 // ---- copiar email / WhatsApp ----
 document.querySelectorAll('.c-copy').forEach(function(b){
  b.addEventListener('click',function(){
   var v=b.getAttribute('data-copy');
   function ok(){b.textContent=window.portfolioLang==='en'?'Copied ✓':'Copiado ✓';b.classList.add('ok');setTimeout(function(){b.textContent=window.portfolioLang==='en'?'Copy':'Copiar';b.classList.remove('ok')},1800)}
   function alt(){var t=document.createElement('textarea');t.value=v;t.style.cssText='position:fixed;opacity:0';document.body.appendChild(t);t.select();try{document.execCommand('copy');ok()}catch(e){}document.body.removeChild(t)}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(v).then(ok,alt)}else{alt()}
  });
 });

 // ---- botão "Centrar": recarrega o mapa incorporado ----
 var centerBtn=$('c-center');
 if(centerBtn)centerBtn.addEventListener('click',function(){var frame=$('beiraMap');if(frame)frame.src=frame.src});

 // ---- minimizar / expandir o cartão ----
 var mb=$('c-min');
 mb.addEventListener('click',function(){
  var m=card.classList.toggle('is-min');
  mb.setAttribute('aria-expanded',String(!m));
  mb.setAttribute('aria-label',m?'Expandir cartão':'Minimizar cartão');
 });

 // ---- entrada animada quando a secção aparece ----
 sec.classList.add('pre');
 function show(){sec.classList.add('in')}
 if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){show();io.disconnect()}},{threshold:.2});io.observe(sec);
 }else{show()}
 setTimeout(function(){sec.classList.add('in')},10000);
})();
