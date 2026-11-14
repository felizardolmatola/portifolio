(function(){
 const toggle=document.getElementById('langToggle');
 if(!toggle)return;
 const dict={
 "Experiência":"Experience","Engenheiro de software":"Software Engineer","Especialista em TI":"IT Specialist","Designer da web":"Web Designer","Desenvolvedor web":"Web Developer","Aprendiz":"Apprentice",
 "out. 2026 — Presente":"Oct 2026 — Present","jan. 2026 — Presente":"Jan 2026 — Present","mar. 2024 — Presente":"Mar 2024 — Present","out. 2026":"Oct 2026",
 "Moçambique · Remoto":"Mozambique · Remote","Moçambique · No local":"Mozambique · On-site",
 "Desenvolvimento full stack":"Full stack development","Design de software":"Software design","Sistemas de informação computacionais":"Computer information systems","Infraestrutura de tecnologia da informação":"Information technology infrastructure","Consultoria de design":"Design consulting","Tecnologias da web":"Web technologies",
 "Trabalhei freelance para desenvolvimento de interface responsiva e dinâmica.":"Worked freelance on responsive, dynamic interface development.",
 "Menu":"Menu","Início":"Home","Sobre":"About","Tecnologias":"Technologies","Projetos":"Projects","Contacto":"Contact",
 "Desenvolvedor":"Developer","Full-stack":"Full-stack",
 "Transformo regras de negócio em soluções reais e funcionais.":"I turn business rules into real, functional solutions.",
 "Baixar currículo":"Download CV","Entrar em contacto":"Get in touch","Olá, eu sou":"Hello, I'm",
 "Sou um desenvolvedor Full Stack focado na criação de aplicações web modernas, responsivas e funcionais — desde o design de interfaces de usuário até a implementação de funcionalidades back-end e integração com bancos de dados.":"I'm a Full Stack developer focused on building modern, responsive, and functional web applications — from user interface design to back-end features and database integration.",
 "Trabalho com tecnologias como Python, React, JavaScript, TypeScript, Node.js, SQL e PostgreSQL. Também tenho interesse em design de UI/UX, utilizando o Figma para criar interfaces intuitivas e aprimorar a experiência do usuário.":"I work with technologies such as Python, React, JavaScript, TypeScript, Node.js, SQL, and PostgreSQL. I'm also interested in UI/UX design, using Figma to create intuitive interfaces and improve user experience.",
 "Além das competências técnicas, valorizo o pensamento crítico, a resolução de problemas e uma sólida compreensão de modelos de negócio. Busco identificar oportunidades, transformar ideias em soluções digitais e desenvolver produtos que atendam às necessidades reais dos usuários.":"Beyond technical skills, I value critical thinking, problem-solving, and a solid understanding of business models. I aim to identify opportunities, turn ideas into digital solutions, and build products that meet real user needs.",
 "Habilidades e áreas de interesse":"Skills & Areas of Interest","Desenvolvimento Full Stack":"Full Stack Development","Design de UI/UX":"UI/UX Design","Engenharia de software":"Software Engineering",
 "Sobre mim":"About Me","Linguagens":"Languages","Front-end":"Front-end","Back-end":"Back-end","Bancos de dados":"Databases","Design e IA":"Design & AI","Ferramentas":"Tools",
 "Bases de dados":"Databases","Design responsivo":"Responsive Design","Autenticação e segurança":"Authentication & Security","Testes e depuração":"Testing & Debugging","Metodologias ágeis":"Agile Methodologies","Resolução de problemas":"Problem-solving","Inteligência Artificial":"Artificial Intelligence","Design UI/UX":"UI/UX Design",
 "Elace casamentos":"Elace Weddings","Centrar":"Center map","Abrir mapa maior ↗":"Open larger map ↗","Disponível agora":"Available now","Contacto":"Contact",
 "Desenvolvedor Full-stack · Beira, Moçambique":"Full-stack Developer · Beira, Mozambique",
 "Tem um projeto em mente? Fale comigo por um dos canais abaixo.":"Have a project in mind? Contact me through one of the channels below.",
 "Hora local · Beira":"Local time · Beira","Clima agora":"Current weather","Copiar":"Copy","Enviar mensagem":"Send message","Enviar email":"Send email",
 "Fora do horário":"Currently unavailable","Bom dia":"Good morning","Boa tarde":"Good afternoon","Boa noite":"Good evening",
 "Copiar Email":"Copy email","Copiar WhatsApp":"Copy WhatsApp",
 "Serviços":"Services",
 "Pedir orçamento":"Request a quote",
 "Desenvolvimento de software":"Software development",
 "Aplicações à medida, do front-end ao back-end, para resolver problemas reais do seu negócio.":"Custom applications, from front-end to back-end, built to solve real business problems.",
 "Aplicações web completas":"Complete web applications",
 "APIs e integrações com serviços externos":"APIs and third-party integrations",
 "Back-end e bases de dados (SQL, PostgreSQL, Supabase)":"Back-end and databases (SQL, PostgreSQL, Supabase)",
 "Painéis de administração":"Admin dashboards",
 "Autenticação e segurança":"Authentication and security",
 "Automatização de processos":"Process automation",
 "Desenvolvimento de sites":"Website development",
 "Sites rápidos, responsivos e fáceis de gerir, pensados para atrair e converter clientes.":"Fast, responsive, easy-to-manage websites designed to attract and convert customers.",
 "Sites institucionais e portfólios":"Corporate websites and portfolios",
 "Lojas online (e-commerce)":"Online stores (e-commerce)",
 "Páginas de aterragem (landing pages)":"Landing pages",
 "Sistemas de reservas e marcações":"Booking and appointment systems",
 "Design UI/UX no Figma":"UI/UX design in Figma",
 "Manutenção e melhorias contínuas":"Ongoing maintenance and improvements",
 "Modelos de negócios":"Business models",
 "Ajudo a transformar uma ideia num produto digital: da validação à estrutura do negócio.":"I help turn an idea into a digital product: from validation to business structure.",
 "Análise das necessidades do negócio":"Business needs analysis",
 "Validação de ideias e MVP":"Idea validation and MVP",
 "Plataformas e marketplaces":"Platforms and marketplaces",
 "Vendas online e modelos de subscrição":"Online sales and subscription models",
 "Mapeamento e digitalização de processos":"Process mapping and digitalization",
 "Estratégia de lançamento digital":"Digital launch strategy"
 };
 const nodes=[];
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 while(walker.nextNode()){
   const n=walker.currentNode, original=n.nodeValue.trim();
   if(original && dict[original]) nodes.push({n,original,translated:dict[original]});
 }
 let lang='pt';
 function setLang(next){
   lang=next;
   nodes.forEach(x=>{x.n.nodeValue=x.n.nodeValue.replace(x.n.nodeValue.trim(),lang==='en'?x.translated:x.original)});
   document.documentElement.lang=lang;
   document.getElementById('langLabel').textContent=lang==='pt'?'EN':'PT';
   toggle.setAttribute('aria-label',lang==='pt'?'Switch language to English':'Mudar idioma para português');
   toggle.title=lang==='pt'?'Português / English':'English / Português';
   document.querySelectorAll('.c-copy').forEach(b=>{if(!b.classList.contains('ok'))b.textContent=lang==='en'?'Copy':'Copiar'});
   const cv=document.getElementById('cvBtn');
   if(cv){const f='Felizardo-Matola-CV-'+(lang==='en'?'EN':'PT')+'.pdf';cv.setAttribute('href','assets/cv/'+f);cv.setAttribute('download',f)}
   window.portfolioLang=lang;
   window.dispatchEvent(new CustomEvent('portfolio-language-change',{detail:{lang}}));
 }
 toggle.addEventListener('click',()=>setLang(lang==='pt'?'en':'pt'));
})();
