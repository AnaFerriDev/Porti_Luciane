//* script.js - interatividade expandida */
document.addEventListener('DOMContentLoaded', () => {
  /* PRELOADER */
  const preloader = document.getElementById('preloader');
  setTimeout(() => { 
    if(preloader) preloader.style.opacity = 0; 
    setTimeout(()=>preloader?.remove(), 400) 
  }, 600);

  /* ===== SLIDER (AUTO 3s) ===== */
  const slides = Array.from(document.querySelectorAll('.slide'));
  const dotsWrap = document.getElementById('dots');
  const prevBtn = document.getElementById('prevSlide');
  const nextBtn = document.getElementById('nextSlide');
  let idx = 0, sliderInterval;

  // safety
  if(slides.length === 0) return;

  // create dots
  slides.forEach((_, i) => {
    const s = document.createElement('span');
    if(i === 0) s.classList.add('active');
    s.addEventListener('click', () => show(i));
    dotsWrap?.appendChild(s);
  });
  const dots = Array.from(dotsWrap?.children || []);

  function show(i){
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    slides[i].classList.add('active');
    dots[i]?.classList.add('active');
    idx = i;
  }
  function next(){ show((idx + 1) % slides.length); }
  function prev(){ show((idx - 1 + slides.length) % slides.length); }

  nextBtn?.addEventListener('click', () => { next(); restartAuto(); });
  prevBtn?.addEventListener('click', () => { prev(); restartAuto(); });

  // pause on hover
  const sliderEl = document.getElementById('slider');
  sliderEl?.addEventListener('mouseenter', stopAuto);
  sliderEl?.addEventListener('mouseleave', startAuto);

  function startAuto(){ sliderInterval = setInterval(next, 3000); }
  function stopAuto(){ clearInterval(sliderInterval); }
  function restartAuto(){ stopAuto(); startAuto(); }

  startAuto();

  /* ===== GALLERY MODAL (ANTES/DEPOIS) ===== */
  const galleryModal = document.getElementById('galleryModal');
  const openGallery = document.getElementById('openGallery');
  const closeGallery = document.getElementById('closeGallery');
  const gTrack = document.getElementById('gTrack');
  const gThumbs = document.getElementById('gThumbs');
  const gPrev = document.getElementById('gPrev');
  const gNext = document.getElementById('gNext');
  let gIndex = 0;

  function showGallery(i){
    if(!gTrack) return;
    const imgs = Array.from(gTrack.querySelectorAll('img'));
    const w = imgs[0]?.clientWidth || 900;
    gTrack.style.transform = `translateX(-${i * (w + 12)}px)`;
    Array.from(gThumbs.querySelectorAll('img')).forEach(t => t.classList.remove('active'));
    gThumbs.querySelectorAll('img')[i]?.classList.add('active');
    gIndex = i;
  }

  openGallery?.addEventListener('click', () => {
    galleryModal?.classList.add('show');
    showGallery(0);
  });
  closeGallery?.addEventListener('click', () => galleryModal?.classList.remove('show'));
  galleryModal?.addEventListener('click', (e) => { if(e.target === galleryModal) galleryModal.classList.remove('show');});

  gPrev?.addEventListener('click', () => { const images = gTrack.querySelectorAll('img'); showGallery((gIndex - 1 + images.length) % images.length); });
  gNext?.addEventListener('click', () => { const images = gTrack.querySelectorAll('img'); showGallery((gIndex + 1) % images.length); });
  gThumbs?.addEventListener('click', (e) => {
    if(e.target.tagName === 'IMG') showGallery(Number(e.target.dataset.index));
  });

  /* handle resize for gallery track (reposition on resize) */
  window.addEventListener('resize', () => showGallery(gIndex));

  /* ===== FLIP CARDS (SERVIÇOS) ===== */
  document.querySelectorAll('.service-card').forEach(card => {
    const inner = card.querySelector('.card-inner');
    const actions = card.querySelectorAll('.card-action');
    actions.forEach(btn => btn.addEventListener('click', (e) => {
      e.stopPropagation();
      card.classList.toggle('flipped');
    }));
    card.addEventListener('keypress', (e) => {
      if(e.key === 'Enter' || e.key === ' ') { card.classList.toggle('flipped'); }
    });
  });

  /* ===== BACK TO TOP ===== */
  const backBtn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    if(window.scrollY > 200) backBtn.style.display = 'flex'; else backBtn.style.display = 'none';
  });
  backBtn?.addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));

  /* ===== RIPPLE EFFECT ===== */
  document.querySelectorAll('.ripple').forEach(btn => {
    btn.addEventListener('click', function(e){
      const circle = document.createElement('span');
      circle.className = 'ripple-effect';
      const rect = this.getBoundingClientRect();
      circle.style.left = (e.clientX - rect.left)+'px';
      circle.style.top = (e.clientY - rect.top)+'px';
      this.appendChild(circle);
      setTimeout(()=>circle.remove(), 600);
    });
  });

  /* ===== STATS COUNTER ===== */
  const counters = document.querySelectorAll('.stat-number');
  counters.forEach(counter => {
    const updateCount = () => {
      const target = +counter.getAttribute('data-target');
      const current = +counter.innerText;
      const increment = Math.ceil(target / 200);

      if (current < target) {
        counter.innerText = current + increment;
        setTimeout(updateCount, 20);
      } else {
        counter.innerText = target;
      }
    };
    updateCount();
  });

  /* ===== LANGUAGE SWITCH ===== */
  const translations = {
    pt: {
      "title": "Luciane Gonçalves - Personal Organizer",
      "profession": "Personal Organizer",
      "about": "Sobre Mim",
      "approach": "Minha Abordagem",
      "plans": "Planos",
      "services": "Serviços",
      "contact": "Contato",
      "heroSub": "Seu tempo é valioso — deixa a organização comigo e ganhe mais tempo para você!",
      "seePlans": "Conhecer Planos",
      "seeBeforeAfter": "Ver Antes / Depois",
      "projects": "Projetos",
      "satisfiedClients": "Clientes Satisfeitos (%)",
      "yearsExperience": "Anos de Experiência",
      "aboutText1": "Sou uma amiga leal e tenho na família meu alicerce, minha base de equilíbrio. Acredito no valor das conexões verdadeiras, no cuidado com quem amamos e na importância de viver com propósito e leveza.",
      "aboutText2": "Apaixonada por livros de suspense e amante da organização, encontro na leitura e na arte formas de inspiração e descanso. Amo cozinhar e aproveitar esses momentos ao lado das pessoas que amo.",
      "aboutText3": "A organização vai além do visual — transforma rotinas, traz clareza e praticidade. Para mim, organizar é um caminho para viver com mais significado.",
      "whyChoose": "Por que escolher meu serviço?",
      "why1": "Atendimento personalizado",
      "why2": "Soluções práticas e sustentáveis",
      "why3": "Manutenção simplificada",
      "scheduleConsultation": "Agendar Consulta",
      "approachIntro": "Minha metodologia é estruturada para transformar a organização em algo prático, elegante e duradouro:",
      "step1Title": "Diagnóstico",
      "step1Desc": "Escuto suas necessidades, estilo de vida e rotina.",
      "step2Title": "Planejamento",
      "step2Desc": "Crio soluções personalizadas que unem funcionalidade e beleza.",
      "step3Title": "Execução",
      "step3Desc": "Transformo o espaço com organização prática e elegante.",
      "step4Title": "Manutenção",
      "step4Desc": "Oriento como manter tudo em ordem no dia a dia.",
      "diferentials": "Meus Diferenciais",
      "differential1": "Atendimento personalizado",
      "differential2": "Soluções sustentáveis",
      "differential3": "Discrição e confiança",
      "differential4": "Resultados duradouros",
      "essentialPlan": "Plano Essencial",
      "essentialDesc": "Consultoria individual — 2h",
      "essential1": "Manual de descarte consciente",
      "essential2": "Lista de compra personalizada",
      "essential3": "Guia de organizadores",
      "premiumPlan": "Plano Premium - Gold",
      "premiumDesc": "Projeto completo & acompanhamento",
      "premium1": "Visita técnica",
      "premium2": "Execução completa",
      "premium3": "Checklist de manutenção",
      "consultPrice": "Sob consulta",
      "wantThis": "Quero Esse",
      "residentialTitle": "Organização Residencial",
      "residentialFront": "Closet, cozinha, despensa, áreas de serviço.",
      "residentialBack": "Estratégias para máximo aproveitamento do espaço, rotinas e etiquetas para manutenção.",
      "digitalTitle": "Organização Digital",
      "digitalFront": "Arquivos, e-mails e pastas organizados.",
      "digitalBack": "Técnicas de estrutura, nomenclatura e limpeza digital para ganhar produtividade.",
      "trainingTitle": "Treinamento",
      "trainingFront": "Como manter a organização com autonomia.",
      "trainingBack": "Workshops práticos e cronogramas simples de manutenção.",
      "onlineTitle": "Consultoria Online",
      "onlineFront": "Suporte e planejamento à distância.",
      "onlineBack": "Planos personalizados e acompanhamento remoto.",
      "more": "Mais",
      "hire": "Contratar",
      "talkToMe": "Fale comigo",
      "phone": "41 77 431 10 42",
      "email": "organizerluciane@gmail.com",
      "location": "Atendimento em domicílio (Lisboa e região)",
      "name": "Nome",
      "message": "Mensagem",
      "sendWhatsApp": "Enviar via WhatsApp",
      "clear": "Limpar",
      "links": "Links",
      "copyright": "© 2025 Saomi - Todos os direitos reservados"
    },
    en: {
      "title": "Luciane Gonçalves - Personal Organizer",
      "profession": "Personal Organizer",
      "about": "About Me",
      "approach": "My Approach",
      "plans": "Plans",
      "services": "Services",
      "contact": "Contact",
      "heroSub": "Your time is valuable — let me handle the organization so you have more time for yourself!",
      "seePlans": "See Plans",
      "seeBeforeAfter": "See Before / After",
      "projects": "Projects",
      "satisfiedClients": "Satisfied Clients (%)",
      "yearsExperience": "Years of Experience",
      "aboutText1": "I am a loyal friend and my family is my foundation, my balance base. I believe in the value of true connections, in caring for those we love, and in the importance of living with purpose and lightness.",
      "aboutText2": "Passionate about suspense books and a lover of organization, I find inspiration and rest in reading and art. I love cooking and enjoying these moments with the people I love.",
      "aboutText3": "Organization goes beyond appearance — it transforms routines, brings clarity and practicality. For me, organizing is a path to living with more meaning.",
      "whyChoose": "Why choose my service?",
      "why1": "Personalized service",
      "why2": "Practical and sustainable solutions",
      "why3": "Simplified maintenance",
      "scheduleConsultation": "Schedule Consultation",
      "approachIntro": "My methodology is structured to transform organization into something practical, elegant and lasting:",
      "step1Title": "Diagnosis",
      "step1Desc": "I listen to your needs, lifestyle and routine.",
      "step2Title": "Planning",
      "step2Desc": "I create personalized solutions that combine functionality and beauty.",
      "step3Title": "Execution",
      "step3Desc": "I transform the space with practical and elegant organization.",
      "step4Title": "Maintenance",
      "step4Desc": "I guide you on how to keep everything in order in your daily life.",
      "diferentials": "My Differentials",
      "differential1": "Personalized service",
      "differential2": "Sustainable solutions",
      "differential3": "Discretion and trust",
      "differential4": "Long-lasting results",
      "essentialPlan": "Essential Plan",
      "essentialDesc": "Individual consultation — 2h",
      "essential1": "Conscious disposal manual",
      "essential2": "Personalized shopping list",
      "essential3": "Organizers guide",
      "premiumPlan": "Premium Plan - Gold",
      "premiumDesc": "Complete project & follow-up",
      "premium1": "Technical visit",
      "premium2": "Complete execution",
      "premium3": "Maintenance checklist",
      "consultPrice": "Upon request",
      "wantThis": "I Want This",
      "residentialTitle": "Residential Organization",
      "residentialFront": "Closet, kitchen, pantry, service areas.",
      "residentialBack": "Strategies for maximum space utilization, routines and maintenance labels.",
      "digitalTitle": "Digital Organization",
      "digitalFront": "Files, emails and organized folders.",
      "digitalBack": "Structure techniques, naming and digital cleaning to gain productivity.",
      "trainingTitle": "Training",
      "trainingFront": "How to maintain organization with autonomy.",
      "trainingBack": "Practical workshops and simple maintenance schedules.",
      "onlineTitle": "Online Consultation",
      "onlineFront": "Support and remote planning.",
      "onlineBack": "Personalized plans and remote monitoring.",
      "more": "More",
      "hire": "Hire",
      "talkToMe": "Talk to me",
      "phone": "41 77 431 10 42",
      "email": "organizerluciane@gmail.com",
      "location": "Home service (Lisbon and region)",
      "name": "Name",
      "message": "Message",
      "sendWhatsApp": "Send via WhatsApp",
      "clear": "Clear",
      "links": "Links",
      "copyright": "© 2025 Saomi - All rights reserved"
    }
  };

  function applyTranslations(lang) {
    // Atualizar título da página
    document.title = translations[lang].title;
    
    // Atualizar todos os elementos com data-translate
    document.querySelectorAll('[data-translate]').forEach(element => {
      const key = element.getAttribute('data-translate');
      if (translations[lang][key]) {
        element.textContent = translations[lang][key];
      }
    });
    
    // Salvar preferência de idioma
    localStorage.setItem('preferredLanguage', lang);
  }

  // Adicionar event listeners aos botões de idioma
  const langButtons = document.querySelectorAll('.lang-switch button');
  langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      applyTranslations(lang);
    });
  });

  // Aplicar idioma salvo ao carregar a página
  const savedLang = localStorage.getItem('preferredLanguage') || 'pt';
  applyTranslations(savedLang);
});