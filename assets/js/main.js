
(() => {
  const translations = {
    en: {
      title: 'Rodrigo Santos Monteiro | Mathematics',
      description: "Rodrigo Santos Monteiro — Master's student in Mathematics at the University of São Paulo, with experience in General Topology and Infinite Combinatorics and current interests in Convergence Spaces and Infinite Graph Theory.",
      'nav.about': 'About',
      'nav.preprints': 'Research',
      'nav.writings': 'Other writings',
      'hero.lede': "Master's student in Mathematics at the Institute of Mathematics and Computer Sciences, University of São Paulo.",
      'hero.email': 'Email me',
      'hero.lattes': 'Lattes CV',
      'about.title': 'About me',
      'about.body': "I am a Master's student in Mathematics at the Institute of Mathematics and Computer Sciences of the University of São Paulo. I hold a Bachelor's degree in Mathematics from the State University of Santa Cruz (UESC). I have experience in Mathematics, with an emphasis on General Topology and Infinite Combinatorics. My current interests focus on Convergence Spaces, approached through nets, and Infinite Graph Theory. Outside mathematics, I am a Flamengo supporter, I enjoy acarajé and making coxinhas, and in my spare time I help my girlfriend at her plant nursery.",
      'preprints.title': 'Research manuscripts',
      'preprints.status': 'Preprint',
      'writings.title': 'Other writings',
      'writings.thesisStatus': "Bachelor's thesis",
      'footer.back': 'Back to top ↑',
      openNav: 'Open navigation',
      closeNav: 'Close navigation',
      navLabel: 'Primary navigation',
      langLabel: 'Language'
    },
    pt: {
      title: 'Rodrigo Santos Monteiro | Matemática',
      description: 'Rodrigo Santos Monteiro — mestrando em Matemática pela Universidade de São Paulo, com experiência em Topologia Geral e Combinatória Infinita e interesses atuais em Espaços de Convergência e Teoria de Grafos Infinitos.',
      'nav.about': 'Sobre',
      'nav.preprints': 'Pesquisa',
      'nav.writings': 'Outros textos',
      'hero.lede': 'Mestrando em Matemática pelo Instituto de Ciências Matemáticas e de Computação da Universidade de São Paulo.',
      'hero.email': 'E-mail',
      'hero.lattes': 'Currículo Lattes',
      'about.title': 'Sobre mim',
      'about.body': 'Sou mestrando em Matemática pelo Instituto de Ciências Matemáticas e de Computação da Universidade de São Paulo. Sou bacharel em Matemática pela Universidade Estadual de Santa Cruz (UESC). Tenho experiência na área de Matemática, com ênfase em Topologia Geral e Combinatória Infinita. Atualmente, concentro meus interesses em Espaços de Convergência, com abordagem via redes, e Teoria de Grafos Infinitos. Fora da matemática, torço para o Flamengo, gosto de acarajé e de fazer coxinhas e, nas horas vagas, ajudo minha namorada no viveiro.',
      'preprints.title': 'Pesquisa',
      'preprints.status': 'Preprint',
      'writings.title': 'Outros textos',
      'writings.thesisStatus': 'Trabalho de conclusão de curso',
      'footer.back': 'Voltar ao topo ↑',
      openNav: 'Abrir navegação',
      closeNav: 'Fechar navegação',
      navLabel: 'Navegação principal',
      langLabel: 'Idioma'
    }
  };

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  const langButtons = [...document.querySelectorAll('.lang-button')];
  const metaDescription = document.querySelector('meta[name="description"]');
  const languageSwitch = document.querySelector('.language-switch');
  let currentLang = localStorage.getItem('site-language') === 'pt' ? 'pt' : 'en';

  const applyLanguage = (lang) => {
    currentLang = lang;
    const dict = translations[lang];
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.title = dict.title;
    if (metaDescription) metaDescription.setAttribute('content', dict.description);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    if (nav) nav.setAttribute('aria-label', dict.navLabel);
    if (languageSwitch) languageSwitch.setAttribute('aria-label', dict.langLabel);
    if (toggle) {
      const open = nav && nav.classList.contains('open');
      toggle.setAttribute('aria-label', open ? dict.closeNav : dict.openNav);
    }

    langButtons.forEach((button) => {
      const active = button.dataset.lang === lang;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    localStorage.setItem('site-language', lang);
  };

  langButtons.forEach((button) => {
    button.addEventListener('click', () => applyLanguage(button.dataset.lang));
  });
  applyLanguage(currentLang);

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.classList.toggle('active', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? translations[currentLang].closeNav : translations[currentLang].openNav);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', translations[currentLang].openNav);
    }));
  }

  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  reveals.forEach((el, i) => {
    el.style.transitionDelay = `${Math.min((i % 4) * 55, 165)}ms`;
    revealObserver.observe(el);
  });

  const navLinks = [...document.querySelectorAll('.site-nav a')];
  const sections = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
    });
  }, { rootMargin: '-30% 0px -60% 0px', threshold: 0 });
  sections.forEach(section => sectionObserver.observe(section));

  const canvas = document.getElementById('ambient');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!canvas || reducedMotion) return;

  const ctx = canvas.getContext('2d');
  let width = 0, height = 0, dpr = 1, dots = [], raf;

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.max(18, Math.min(38, Math.floor((width * height) / 38000)));
    dots = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - .5) * .12,
      vy: (Math.random() - .5) * .12,
      r: Math.random() * 1.2 + .55
    }));
  };

  const drawGraph = () => {
    ctx.clearRect(0, 0, width, height);
    const linkDistance = Math.min(170, Math.max(110, width / 10));

    for (const d of dots) {
      d.x += d.vx; d.y += d.vy;
      if (d.x < -30) d.x = width + 30;
      if (d.x > width + 30) d.x = -30;
      if (d.y < -30) d.y = height + 30;
      if (d.y > height + 30) d.y = -30;
    }

    for (let i = 0; i < dots.length; i++) {
      for (let j = i + 1; j < dots.length; j++) {
        const a = dots[i], b = dots[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < linkDistance) {
          const alpha = (1 - dist / linkDistance) * 0.16;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(239,35,60,${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    for (const d of dots) {
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,.14)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r * 0.72, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(239,35,60,.33)';
      ctx.fill();
    }

    raf = requestAnimationFrame(drawGraph);
  };

  window.addEventListener('resize', () => { cancelAnimationFrame(raf); resize(); drawGraph(); }, { passive: true });
  document.addEventListener('visibilitychange', () => {
    cancelAnimationFrame(raf);
    if (!document.hidden) drawGraph();
  });

  resize();
  drawGraph();
})();
