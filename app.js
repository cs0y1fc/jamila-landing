document.addEventListener('DOMContentLoaded', () => {
  
  // --- GLOBAL STATE ---
  let currentLanguage = 'ca'; // Catalan by default
  let currentTheme = 'light'; // Light theme by default
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --- LANGUAGE DICTIONARY ---
  const translations = {
    en: {
      "nav-cta": "Let's Talk",
      "hero-tag": "Senior Caregiver | Professional Home Cleaning",
      "hero-title": "Caring for Your Loved Ones with <span class='grad-text'>Heart & Dedication</span>",
      "hero-desc": "I am Jamila El Yaakoubi. A professional caregiver for the elderly and home cleaning specialist, offering warm companionship, reliable personal care and a spotless, organized home you can always trust.",
      "btn-chat": "Chat with AI",
      "btn-projects": "Try Terminal",
      "stat-proj-lbl": "Families Helped",
      "stat-exp-lbl": "Years Exp.",
      "stat-success-lbl": "Dedication",
      "sec-skills-title": "Core Skills",
      "skill-py-sql": "Elderly Care & Companionship",
      "skill-fs": "Professional Home Cleaning",
      "skill-ai": "Cooking & Meal Preparation",
      "sec-projects-title": "My Services",
      "p1-title": "Elderly Care",
      "p1-desc": "Personal hygiene assistance, medication reminders, mobility support and warm companionship, with patience, respect and genuine affection for every person.",
      "p1-tag": "Care & Companionship",
      "p2-title": "Home Cleaning",
      "p2-desc": "Thorough and detailed cleaning of every room, laundry, ironing and home organization, leaving your house fresh, healthy and impeccable.",
      "p2-tag": "Cleaning & Ironing",
      "p3-title": "Meals & Errands",
      "p3-desc": "Healthy home-cooked meals adapted to dietary needs, grocery shopping, pharmacy errands and accompaniment to medical appointments.",
      "p3-tag": "Cooking & Support",
      "sec-chatbot-title": "Jamila AI Assistant",
      "chat-placeholder": "Ask me about Jamila...",
      "sug-proj": "Services",
      "sug-stack": "Experience",
      "sug-contact": "Contact Info",
      "sug-hire": "Hire Me",
      "sec-terminal-title": "Interactive Terminal",
      "term-welcome": "Jamila El Yaakoubi Service Terminal (v1.0.0-stable)\nType 'help' to list available commands (e.g. 'services', 'about', 'clear').",
      "term-prompt-placeholder": "type command...",
      "chat-status": "Online & Ready",
      "about-desc": "Specialized in elderly care and professional home cleaning."
    },
    es: {
      "nav-cta": "Hablemos",
      "hero-tag": "Cuidadora de Personas Mayores | Limpieza del Hogar Profesional",
      "hero-title": "Cuidando a los Tuyos con <span class='grad-text'>Corazón y Dedicación</span>",
      "hero-desc": "Soy Jamila El Yaakoubi. Cuidadora profesional de personas mayores y especialista en limpieza del hogar, ofreciendo compañía cálida, un cuidado personal de confianza y un hogar impecable y organizado.",
      "btn-chat": "Chatear con IA",
      "btn-projects": "Prueba la Terminal",
      "stat-proj-lbl": "Familias Atendidas",
      "stat-exp-lbl": "Años Exp.",
      "stat-success-lbl": "Dedicación",
      "sec-skills-title": "Habilidades Clave",
      "skill-py-sql": "Cuidado de Mayores y Compañía",
      "skill-fs": "Limpieza Profesional del Hogar",
      "skill-ai": "Cocina y Preparación de Comidas",
      "sec-projects-title": "Mis Servicios",
      "p1-title": "Cuidado de Mayores",
      "p1-desc": "Ayuda con la higiene personal, recordatorio de la medicación, apoyo a la movilidad y compañía cálida, con paciencia, respeto y un cariño genuino por cada persona.",
      "p1-tag": "Cuidado y Compañía",
      "p2-title": "Limpieza del Hogar",
      "p2-desc": "Limpieza profunda y detallada de cada habitación, colada, plancha y organización del hogar, dejando tu casa fresca, sana e impecable.",
      "p2-tag": "Limpieza y Plancha",
      "p3-title": "Comidas y Recados",
      "p3-desc": "Comida casera saludable adaptada a cada dieta, compra, recados de farmacia y acompañamiento a citas médicas.",
      "p3-tag": "Cocina y Apoyo",
      "sec-chatbot-title": "Asistente Virtual de Jamila",
      "chat-placeholder": "Pregúntame sobre Jamila...",
      "sug-proj": "Servicios",
      "sug-stack": "Experiencia",
      "sug-contact": "Contacto",
      "sug-hire": "Contratar",
      "sec-terminal-title": "Terminal Interactiva",
      "term-welcome": "Terminal de Servicios de Jamila El Yaakoubi (v1.0.0-stable)\nEscribe 'help' para listar los comandos (ej. 'services', 'about', 'clear').",
      "term-prompt-placeholder": "escribe un comando...",
      "chat-status": "En línea y lista",
      "about-desc": "Especializada en cuidado de mayores y limpieza profesional del hogar."
    },
    ca: {
      "nav-cta": "Parlem",
      "hero-tag": "Cuidadora de Gent Gran | Neteja de la Llar Professional",
      "hero-title": "Cuidant els Teus amb <span class='grad-text'>Cor i Dedicació</span>",
      "hero-desc": "Sóc la Jamila El Yaakoubi. Cuidadora professional de gent gran i especialista en neteja de la llar, oferint companyia càlida, una cura personal de confiança i una llar impecable i organitzada.",
      "btn-chat": "Xateja amb la IA",
      "btn-projects": "Prova el Terminal",
      "stat-proj-lbl": "Famílies Ateses",
      "stat-exp-lbl": "Anys d'Exp.",
      "stat-success-lbl": "Dedicació",
      "sec-skills-title": "Habilitats Clau",
      "skill-py-sql": "Cura de Gent Gran i Companyia",
      "skill-fs": "Neteja Professional de la Llar",
      "skill-ai": "Cuina i Preparació de Menjars",
      "sec-projects-title": "Els Meus Serveis",
      "p1-title": "Cura de Gent Gran",
      "p1-desc": "Ajuda amb la higiene personal, recordatori de la medicació, suport a la mobilitat i companyia càlida, amb paciència, respecte i un afecte genuí per cada persona.",
      "p1-tag": "Cura i Companyia",
      "p2-title": "Neteja de la Llar",
      "p2-desc": "Neteja profunda i detallada de cada habitació, bugada, planxa i organització de la llar, deixant casa teva fresca, sana i impecable.",
      "p2-tag": "Neteja i Planxa",
      "p3-title": "Menjars i Encàrrecs",
      "p3-desc": "Menjar casolà saludable adaptat a cada dieta, compra, encàrrecs de farmàcia i acompanyament a cites mèdiques.",
      "p3-tag": "Cuina i Suport",
      "sec-chatbot-title": "Assistent Virtual de la Jamila",
      "chat-placeholder": "Pregunta'm sobre la Jamila...",
      "sug-proj": "Serveis",
      "sug-stack": "Experiència",
      "sug-contact": "Contacte",
      "sug-hire": "Contractar",
      "sec-terminal-title": "Terminal Interactiu",
      "term-welcome": "Terminal de Serveis de la Jamila El Yaakoubi (v1.0.0-stable)\nEscriu 'help' per llistar les ordres disponibles (p. ex. 'services', 'about', 'clear').",
      "term-prompt-placeholder": "escriu una ordre...",
      "chat-status": "En línia i a punt",
      "about-desc": "Especialitzada en cura de gent gran i neteja professional de la llar."
    }
  };

  // --- INTERACTIVE PARTICLE CANVAS ---
  const canvas = document.getElementById('particle-canvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let particlesArray = [];
    const colors = ['#f97316', '#fb923c', '#ea580c'];

    let mouse = {
      x: null,
      y: null,
      radius: 150
    };

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener('mouseout', () => {
      mouse.x = null;
      mouse.y = null;
    });

    function setCanvasSize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 0.6 - 0.3;
        this.speedY = Math.random() * 0.6 - 0.3;
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Bounce on boundaries
        if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
        if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;

        // Mouse attraction/repulsion
        if (mouse.x != null && mouse.y != null) {
          let dx = mouse.x - this.x;
          let dy = mouse.y - this.y;
          let distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < mouse.radius) {
            // Slight attraction physics
            this.x += dx * 0.01;
            this.y += dy * 0.01;
          }
        }
      }
      draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function initParticles() {
      particlesArray = [];
      const numberOfParticles = Math.floor((canvas.width * canvas.height) / 11000);
      for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
      }
    }
    initParticles();

    function connectParticles() {
      let opacityValue = 1;
      for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
          let dx = particlesArray[a].x - particlesArray[b].x;
          let dy = particlesArray[a].y - particlesArray[b].y;
          let distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 110) {
            opacityValue = 1 - distance / 110;
            // Line color is derived from CSS theme variables dynamically
            const lineOpacity = opacityValue * (currentTheme === 'dark' ? 0.15 : 0.1);
            ctx.strokeStyle = currentTheme === 'dark'
              ? `rgba(251, 146, 60, ${lineOpacity})`
              : `rgba(249, 115, 22, ${lineOpacity})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
            ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
            ctx.stroke();
          }
        }
      }
    }

    function animateParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
      }
      connectParticles();
      requestAnimationFrame(animateParticles);
    }
    animateParticles();
    window.addEventListener('resize', initParticles);
  }

  // --- PERSPECTIVE 3D CARD TILT ---
  const cards = document.querySelectorAll('.dash-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Rotate angle limits
      const rotateX = ((centerY - y) / centerY) * 7;
      const rotateY = ((x - centerX) / centerX) * 7;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      
      // internal depth movement
      const innerLayers = card.querySelectorAll('.layer-3d');
      innerLayers.forEach(layer => {
        layer.style.transform = 'translateZ(30px)';
      });
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
      
      const innerLayers = card.querySelectorAll('.layer-3d');
      innerLayers.forEach(layer => {
        layer.style.transform = 'translateZ(0px)';
      });
    });

    // Cleanup entrance animation so 3D tilt works without conflict
    card.addEventListener('animationend', (e) => {
      if (e.animationName === 'cardEntrance') {
        card.style.animation = 'none';
        card.style.transition = 'border-color 0.4s ease, box-shadow 0.4s ease, transform 0.15s ease-out';
      }
    });
  });

  // --- THEME SELECTOR SWITCH ---
  const themeBtn = document.getElementById('theme-toggle-btn');
  
  function applyTheme(theme) {
    document.body.setAttribute('data-theme', theme);
    currentTheme = theme;
    localStorage.setItem('portfolio-theme', theme);
  }

  // Initial Load Theme
  const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
  applyTheme(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
    });
  }

  // --- HERO TITLE WORD-BY-WORD REVEAL ANIMATION ---
  function animateHeroTitle() {
    const h1 = document.querySelector('.card-hero h1');
    if (!h1) return;
    
    const titleHTML = translations[currentLanguage]['hero-title'];
    if (!titleHTML) return;
    
    // Set raw translated HTML first
    h1.innerHTML = titleHTML;
    
    // Split text nodes into word spans, preserving HTML tags
    const segments = h1.innerHTML.split(/(<[^>]+>)/);
    let wordIndex = 0;
    let result = '';
    
    segments.forEach(segment => {
      if (segment.startsWith('<') && segment.endsWith('>')) {
        result += segment;
      } else {
        const words = segment.split(/(\s+)/);
        words.forEach(word => {
          if (word.trim()) {
            result += `<span class="word-reveal" style="animation-delay: ${0.15 + wordIndex * 0.04}s">${word}</span>`;
            wordIndex++;
          } else {
            result += word;
          }
        });
      }
    });
    
    h1.innerHTML = result;
  }

  // --- LANGUAGE INTERRUPTER SWITCH ---
  const langToggle = document.getElementById('lang-toggle-slider');
  
  function translatePage(lang) {
    currentLanguage = lang;
    document.querySelectorAll('[data-i18n]').forEach(element => {
      const key = element.getAttribute('data-i18n');
      if (translations[lang][key]) {
        // Handle placeholders and regular texts
        if (element.tagName === 'INPUT' && element.getAttribute('placeholder')) {
          element.setAttribute('placeholder', translations[lang][key]);
        } else {
          element.innerHTML = translations[lang][key];
        }
      }
    });

    // Update active tab visual selection
    const buttons = document.querySelectorAll('.lang-btn');
    buttons.forEach(btn => {
      if (btn.dataset.lang === lang) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    if (langToggle) {
      langToggle.classList.remove('es', 'ca');
      if (lang !== 'en') {
        langToggle.classList.add(lang);
      }
    }

    // Re-animate hero title with word reveal
    animateHeroTitle();
  }

  // Language buttons handling
  const langButtons = document.querySelectorAll('.lang-btn');
  langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      translatePage(btn.dataset.lang);
    });
  });

  // Initial translation trigger
  translatePage('ca');

  // --- SKILLS PROGRESS TRIGGER ---
  const skillFills = document.querySelectorAll('.skill-fill');
  setTimeout(() => {
    skillFills.forEach(fill => {
      const targetWidth = fill.parentElement.previousElementSibling.querySelector('.skill-val').textContent;
      fill.style.width = targetWidth;
    });
  }, 400);

  // --- STATS COUNTER ANIMATION ---
  function animateCounters() {
    const statNums = document.querySelectorAll('.stat-num');
    statNums.forEach(stat => {
      const text = stat.textContent;
      const match = text.match(/(\d+)/);
      if (!match) return;
      
      const target = parseInt(match[1]);
      const suffix = text.replace(/\d+/, '');
      let startTime = null;
      const duration = 1200;
      
      function update(timestamp) {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out quart for satisfying deceleration
        const eased = 1 - Math.pow(1 - progress, 4);
        const current = Math.round(target * eased);
        stat.textContent = current + suffix;
        if (progress < 1) requestAnimationFrame(update);
      }
      requestAnimationFrame(update);
    });
  }
  if (!prefersReducedMotion) {
    setTimeout(animateCounters, 300);
  }

  // --- BILINGUAL TERMINAL SIMULATOR ---
  const terminalInput = document.getElementById('terminal-input');
  const terminalBody = document.getElementById('terminal-body');

  const terminalDict = {
    en: {
      help: `Available commands:
  - <span class="term-prompt">about</span>      : Who Jamila is.
  - <span class="term-prompt">services</span>   : Care & cleaning services offered.
  - <span class="term-prompt">experience</span> : Work experience and references.
  - <span class="term-prompt">contact</span>    : Phone and email.
  - <span class="term-prompt">clear</span>      : Wipe console screen.
  - <span class="term-prompt">secret</span>     : Trigger Special Easter Egg.`,

      about: `Hello, I'm <span class="grad-text" style="font-weight:700">Jamila El Yaakoubi</span>.
Professional caregiver for the elderly and home cleaning specialist.
I treat every home and every person with the same respect, patience and affection I would give my own family.`,

      services: `Services offered:
  [Elderly Care] : Personal hygiene, medication reminders, mobility support, companionship
  [Cleaning]     : Deep home cleaning, laundry, ironing, organization
  [Meals]        : Healthy home cooking adapted to dietary needs
  [Errands]      : Grocery shopping, pharmacy, medical appointments`,

      experience: `Work Experience:
  1. <span class="term-prompt">8+ years</span> caring for elderly people at home, with day and night availability.
  2. <span class="term-prompt">30+ families</span> trusted Jamila with care and cleaning services.
  3. <span class="term-prompt">References</span> from previous families available on request.`,

      contact: `Contact details:
  - Email : <span class="term-prompt">jamila.elyaakoubi@gmail.com</span>
  - Phone : <span class="term-prompt">+34 600 000 000</span> (also WhatsApp)
  - Area  : Barcelona and surroundings`,

      error: `Command not found: "{cmd}". Type <span class="term-prompt">help</span> for a list of valid commands.`
    },
    es: {
      help: `Comandos válidos:
  - <span class="term-prompt">about</span>      : Quién es Jamila.
  - <span class="term-prompt">services</span>   : Servicios de cuidado y limpieza.
  - <span class="term-prompt">experience</span> : Experiencia laboral y referencias.
  - <span class="term-prompt">contact</span>    : Teléfono y correo.
  - <span class="term-prompt">clear</span>      : Limpiar consola.
  - <span class="term-prompt">secret</span>     : Activar Huevo de Pascua.`,

      about: `Hola, soy <span class="grad-text" style="font-weight:700">Jamila El Yaakoubi</span>.
Cuidadora profesional de personas mayores y especialista en limpieza del hogar.
Trato cada hogar y cada persona con el mismo respeto, paciencia y cariño que daría a mi propia familia.`,

      services: `Servicios ofrecidos:
  [Cuidado]  : Higiene personal, recordatorio de medicación, apoyo a la movilidad, compañía
  [Limpieza] : Limpieza profunda del hogar, colada, plancha, organización
  [Comidas]  : Cocina casera saludable adaptada a cada dieta
  [Recados]  : Compra, farmacia, acompañamiento a citas médicas`,

      experience: `Experiencia Laboral:
  1. <span class="term-prompt">8+ años</span> cuidando personas mayores a domicilio, con disponibilidad de día y de noche.
  2. <span class="term-prompt">30+ familias</span> han confiado en Jamila para cuidado y limpieza.
  3. <span class="term-prompt">Referencias</span> de familias anteriores disponibles bajo petición.`,

      contact: `Datos de contacto:
  - Correo   : <span class="term-prompt">jamila.elyaakoubi@gmail.com</span>
  - Teléfono : <span class="term-prompt">+34 600 000 000</span> (también WhatsApp)
  - Zona     : Barcelona y alrededores`,

      error: `Comando no reconocido: "{cmd}". Escribe <span class="term-prompt">help</span> para consultar el listado.`
    },
    ca: {
      help: `Ordres disponibles:
  - <span class="term-prompt">about</span>      : Qui és la Jamila.
  - <span class="term-prompt">services</span>   : Serveis de cura i neteja.
  - <span class="term-prompt">experience</span> : Experiència laboral i referències.
  - <span class="term-prompt">contact</span>    : Telèfon i correu.
  - <span class="term-prompt">clear</span>      : Netejar la consola.
  - <span class="term-prompt">secret</span>     : Activar l'ou de Pasqua.`,

      about: `Hola, sóc la <span class="grad-text" style="font-weight:700">Jamila El Yaakoubi</span>.
Cuidadora professional de gent gran i especialista en neteja de la llar.
Tracto cada llar i cada persona amb el mateix respecte, paciència i afecte que donaria a la meva pròpia família.`,

      services: `Serveis oferts:
  [Cura]      : Higiene personal, recordatori de medicació, suport a la mobilitat, companyia
  [Neteja]    : Neteja profunda de la llar, bugada, planxa, organització
  [Menjars]   : Cuina casolana saludable adaptada a cada dieta
  [Encàrrecs] : Compra, farmàcia, acompanyament a cites mèdiques`,

      experience: `Experiència Laboral:
  1. <span class="term-prompt">8+ anys</span> cuidant gent gran a domicili, amb disponibilitat de dia i de nit.
  2. <span class="term-prompt">30+ famílies</span> han confiat en la Jamila per a cura i neteja.
  3. <span class="term-prompt">Referències</span> de famílies anteriors disponibles si es demanen.`,

      contact: `Dades de contacte:
  - Correu  : <span class="term-prompt">jamila.elyaakoubi@gmail.com</span>
  - Telèfon : <span class="term-prompt">+34 600 000 000</span> (també WhatsApp)
  - Zona    : Barcelona i rodalies`,

      error: `Ordre no reconeguda: "{cmd}". Escriu <span class="term-prompt">help</span> per consultar el llistat.`
    }
  };

  const secretArt = `    _                 _ _
   (_) __ _ _ __ ___ (_) | __ _
   | |/ _\` | '_ \` _ \\| | |/ _\` |
   | | (_| | | | | | | | | (_| |
  _/ |\\__,_|_| |_| |_|_|_|\\__,_|
 |__/
Caring hands, spotless homes — Jamila El Yaakoubi!`;

  if (terminalInput && terminalBody) {
    terminalInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const value = terminalInput.value.trim().toLowerCase();
        terminalInput.value = '';

        // Render command prompt
        const promptLine = document.createElement('div');
        promptLine.className = 'term-line';
        promptLine.innerHTML = `<span class="term-prompt">guest@jamila:~$</span> ${value}`;
        terminalBody.appendChild(promptLine);

        if (value === 'clear') {
          terminalBody.innerHTML = '';
        } else if (value === '') {
          // Empty
        } else if (value === 'secret') {
          const res = document.createElement('div');
          res.className = 'term-line';
          res.style.color = '#d946ef';
          res.innerHTML = `<pre>${secretArt}</pre>`;
          terminalBody.appendChild(res);
        } else if (terminalDict[currentLanguage][value]) {
          const res = document.createElement('div');
          res.className = 'term-line';
          res.innerHTML = terminalDict[currentLanguage][value];
          terminalBody.appendChild(res);
        } else {
          const res = document.createElement('div');
          res.className = 'term-line';
          res.style.color = '#ef4444';
          const errMsg = terminalDict[currentLanguage].error.replace('{cmd}', value);
          res.innerHTML = errMsg;
          terminalBody.appendChild(res);
        }

        terminalBody.scrollTop = terminalBody.scrollHeight;
      }
    });

    // Focus on click
    terminalBody.parentElement.addEventListener('click', () => {
      terminalInput.focus();
    });
  }

  // --- BILINGUAL AI CHATBOT SIMULATION ---
  const chatBody = document.getElementById('chat-body');
  const chatInput = document.getElementById('chat-input');
  const chatSendBtn = document.getElementById('chat-send-btn');
  const chatSugContainer = document.querySelector('.chat-suggestions');

  const botResponses = {
    en: {
      hola: "Hello! I am Jamila's virtual assistant. I can answer questions about her elderly care services, home cleaning, experience and availability. What would you like to know?",
      services: "Jamila offers professional home services:<br>• <strong>Elderly Care</strong>: personal hygiene, medication reminders, mobility support and companionship.<br>• <strong>Home Cleaning</strong>: deep cleaning, laundry, ironing and organization.<br>• <strong>Meals & Errands</strong>: healthy home cooking, grocery shopping and accompaniment to appointments.",
      experience: "Jamila's background:<br>• <strong>8+ years</strong> of experience caring for elderly people at home.<br>• <strong>30+ families</strong> have trusted her care and cleaning services.<br>• <strong>References</strong> from previous families available on request.<br>She works with patience, discretion and full dedication.",
      contact: "You can reach Jamila at:<br>• <strong>Email:</strong> jamila.elyaakoubi@gmail.com<br>• <strong>Phone / WhatsApp:</strong> +34 600 000 000<br>• <strong>Area:</strong> Barcelona and surroundings",
      hire: "Wonderful! Jamila is available for full-time, part-time or hourly arrangements, day or night. Write to her at <strong>jamila.elyaakoubi@gmail.com</strong> or via WhatsApp: <strong>+34 600 000 000</strong>.",
      fallback: "Thank you for your interest! Jamila specializes in elderly care and professional home cleaning, always with warmth and dedication. Ask me something else or click one of the suggested buttons."
    },
    es: {
      hola: "¡Hola! Soy la asistente virtual de Jamila. Puedo responder dudas sobre sus servicios de cuidado de mayores, limpieza del hogar, experiencia y disponibilidad. ¿En qué te puedo ayudar?",
      services: "Jamila ofrece servicios profesionales a domicilio:<br>• <strong>Cuidado de Mayores</strong>: higiene personal, recordatorio de medicación, apoyo a la movilidad y compañía.<br>• <strong>Limpieza del Hogar</strong>: limpieza profunda, colada, plancha y organización.<br>• <strong>Comidas y Recados</strong>: cocina casera saludable, compra y acompañamiento a citas.",
      experience: "La trayectoria de Jamila:<br>• <strong>8+ años</strong> de experiencia cuidando personas mayores a domicilio.<br>• <strong>30+ familias</strong> han confiado en sus servicios de cuidado y limpieza.<br>• <strong>Referencias</strong> de familias anteriores disponibles bajo petición.<br>Trabaja con paciencia, discreción y plena dedicación.",
      contact: "Puedes contactar con Jamila en:<br>• <strong>Correo:</strong> jamila.elyaakoubi@gmail.com<br>• <strong>Teléfono / WhatsApp:</strong> +34 600 000 000<br>• <strong>Zona:</strong> Barcelona y alrededores",
      hire: "¡Genial! Jamila está disponible a jornada completa, parcial o por horas, de día o de noche. Escríbele a <strong>jamila.elyaakoubi@gmail.com</strong> o por WhatsApp: <strong>+34 600 000 000</strong>.",
      fallback: "¡Gracias por tu interés! Jamila está especializada en el cuidado de personas mayores y la limpieza profesional del hogar, siempre con cariño y dedicación. Pregúntame algo más o pulsa los botones de sugerencia."
    },
    ca: {
      hola: "Hola! Sóc l'assistent virtual de la Jamila. Puc respondre dubtes sobre els seus serveis de cura de gent gran, neteja de la llar, experiència i disponibilitat. En què et puc ajudar?",
      services: "La Jamila ofereix serveis professionals a domicili:<br>• <strong>Cura de Gent Gran</strong>: higiene personal, recordatori de medicació, suport a la mobilitat i companyia.<br>• <strong>Neteja de la Llar</strong>: neteja profunda, bugada, planxa i organització.<br>• <strong>Menjars i Encàrrecs</strong>: cuina casolana saludable, compra i acompanyament a cites.",
      experience: "La trajectòria de la Jamila:<br>• <strong>8+ anys</strong> d'experiència cuidant gent gran a domicili.<br>• <strong>30+ famílies</strong> han confiat en els seus serveis de cura i neteja.<br>• <strong>Referències</strong> de famílies anteriors disponibles si es demanen.<br>Treballa amb paciència, discreció i plena dedicació.",
      contact: "Pots contactar amb la Jamila a:<br>• <strong>Correu:</strong> jamila.elyaakoubi@gmail.com<br>• <strong>Telèfon / WhatsApp:</strong> +34 600 000 000<br>• <strong>Zona:</strong> Barcelona i rodalies",
      hire: "Genial! La Jamila està disponible a jornada completa, parcial o per hores, de dia o de nit. Escriu-li a <strong>jamila.elyaakoubi@gmail.com</strong> o per WhatsApp: <strong>+34 600 000 000</strong>.",
      fallback: "Gràcies pel teu interès! La Jamila està especialitzada en la cura de gent gran i la neteja professional de la llar, sempre amb afecte i dedicació. Pregunta'm alguna cosa més o prem els botons de suggeriment."
    }
  };

  function getBotReply(userText) {
    const text = userText.toLowerCase().trim();
    const lang = currentLanguage;

    if (text.includes('hire') || text.includes('contrat') || text.includes('contract') || text.includes('empleo') || text.includes('feina') || text.includes('disponib') || text.includes('avail')) {
      return botResponses[lang].hire;
    }
    if (text === 'hi' || text.includes('hola') || text.includes('hello') || text.includes('bon dia') || text.includes('buenos')) {
      return botResponses[lang].hola;
    }
    if (text.includes('servei') || text.includes('servicio') || text.includes('service') || text.includes('cuida') || text.includes('care') || text.includes('limpi') || text.includes('clean') || text.includes('neteja') || text.includes('planch') || text.includes('planxa') || text.includes('iron') || text.includes('cocin') || text.includes('cuina') || text.includes('comida') || text.includes('menjar') || text.includes('meal')) {
      return botResponses[lang].services;
    }
    if (text.includes('experien') || text.includes('experièn') || text.includes('referen') || text.includes('years') || text.includes('años') || text.includes('anys')) {
      return botResponses[lang].experience;
    }
    if (text.includes('contact') || text.includes('contacto') || text.includes('email') || text.includes('correo') || text.includes('correu') || text.includes('telefon') || text.includes('teléfono') || text.includes('phone') || text.includes('whatsapp')) {
      return botResponses[lang].contact;
    }
    return botResponses[lang].fallback;
  }

  function appendChatMessage(sender, text) {
    if (!chatBody) return;
    const msg = document.createElement('div');
    msg.className = `chat-msg msg-${sender}`;
    msg.innerHTML = text;
    chatBody.appendChild(msg);
    chatBody.scrollTop = chatBody.scrollHeight;
    return msg;
  }

  function showBotTyping() {
    if (!chatBody) return;
    const bubble = document.createElement('div');
    bubble.className = 'chat-msg msg-bot typing-bubble-wrapper';
    bubble.innerHTML = `
      <div class="typing-bubble">
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
      </div>
    `;
    chatBody.appendChild(bubble);
    chatBody.scrollTop = chatBody.scrollHeight;
    return bubble;
  }

  function handleChatSubmit(text) {
    if (!text.trim()) return;
    
    appendChatMessage('user', text);
    const typing = showBotTyping();

    // Random typewriter response delay
    const delay = 400 + Math.random() * 400;
    setTimeout(() => {
      if (typing) typing.remove();
      const reply = getBotReply(text);
      appendChatMessage('bot', reply);
    }, delay);
  }

  if (chatSendBtn && chatInput) {
    chatSendBtn.addEventListener('click', () => {
      const text = chatInput.value;
      if (text.trim()) {
        handleChatSubmit(text);
        chatInput.value = '';
      }
    });

    chatInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const text = chatInput.value;
        if (text.trim()) {
          handleChatSubmit(text);
          chatInput.value = '';
        }
      }
    });
  }

  // Handle Quick suggestion clicks
  if (chatSugContainer) {
    chatSugContainer.addEventListener('click', (e) => {
      if (e.target.classList.contains('sug-btn')) {
        const text = e.target.textContent;
        handleChatSubmit(text);
      }
    });
  }

  // Welcome Bot trigger
  if (chatBody) {
    setTimeout(() => {
      appendChatMessage('bot', botResponses[currentLanguage].hola);
    }, 600);
  }
});
