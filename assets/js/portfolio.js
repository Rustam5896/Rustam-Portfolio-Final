document.addEventListener('DOMContentLoaded', function () {

  // ===== AOS =====
  if (typeof AOS !== 'undefined') {
    AOS.init({ duration: 850, once: true, offset: 60, easing: 'ease-out-cubic' });
  }

  // ===== SMOOTH SCROLL =====
  var navbar = document.getElementById('navbar');
  var navLinksList = document.querySelector('.nav-links');

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var href = this.getAttribute('href');
      if (!href || href === '#') {
        e.preventDefault();
        return;
      }
      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        var navH = navbar ? navbar.offsetHeight : 0;
        var top = target.getBoundingClientRect().top + window.pageYOffset - navH - 10;
        window.scrollTo({ top: top, behavior: 'smooth' });
        if (navLinksList) navLinksList.classList.remove('open');
      }
    });
  });

  // ===== NAVBAR SCROLL + ACTIVE LINK + PROGRESS =====
  var backToTop = document.getElementById('backToTop');
  var scrollProgress = document.getElementById('scrollProgress');
  var sections = document.querySelectorAll('section[id]');

  function updateScrollState() {
    if (navbar) {
      if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
    if (backToTop) {
      backToTop.classList.toggle('visible', window.scrollY > 60);
    }
    if (scrollProgress) {
      var docH = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
      scrollProgress.style.width = pct.toFixed(2) + '%';
    }
    var navH = navbar ? navbar.offsetHeight : 0;
    var current = sections.length ? sections[0].id : '';
    sections.forEach(function (sec) {
      if (window.scrollY >= sec.offsetTop - navH - 20) {
        current = sec.id;
      }
    });
    document.querySelectorAll('.nav-links a').forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  }

  window.addEventListener('scroll', updateScrollState);
  updateScrollState();

  // ===== HAMBURGER =====
  var hamburger = document.getElementById('hamburger');
  if (hamburger && navLinksList) {
    hamburger.addEventListener('click', function () {
      var isOpen = navLinksList.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // ===== DARK / LIGHT MODE TOGGLE =====
  var toggle = document.getElementById('darkModeToggle');
  var html   = document.documentElement;

  // Load saved theme (default: dark)
  var savedTheme = localStorage.getItem('theme') || 'dark';
  html.setAttribute('data-theme', savedTheme);
  updateToggleIcon(savedTheme);

  if (toggle) {
    toggle.addEventListener('click', function () {
      var current = html.getAttribute('data-theme');
      var next    = current === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      updateToggleIcon(next);
    });
  }

  function updateToggleIcon(theme) {
    if (!toggle) return;
    toggle.innerHTML = theme === 'dark'
      ? '<i class="fas fa-sun"></i>'
      : '<i class="fas fa-moon"></i>';
    toggle.title = theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
  }

  // ===== TYPING EFFECT =====
  var roles = [
    'Full-Stack MERN Developer',
    'Software Engineer',
    'React & Node.js Developer',
    'Java & DSA Enthusiast'
  ];
  var ri = 0, ci = roles[0].length, deleting = true;
  var typedEl = document.getElementById('typed-text');
  if (typedEl) {
    typedEl.textContent = roles[0];
  }

  function type() {
    if (!typedEl) return;
    var word = roles[ri];
    if (!deleting) {
      typedEl.textContent = word.slice(0, ci + 1);
      ci++;
      if (ci === word.length) {
        deleting = true;
        setTimeout(type, 2200);
        return;
      }
    } else {
      typedEl.textContent = word.slice(0, ci - 1);
      ci--;
      if (ci === 0) {
        deleting = false;
        ri = (ri + 1) % roles.length;
        setTimeout(type, 180);
        return;
      }
    }
    setTimeout(type, deleting ? 45 : 85);
  }
  setTimeout(type, 2200);

  // ===== SKILL BARS =====
  var skillsSection = document.getElementById('skills');
  if (skillsSection) {
    var triggered = false;
    var checkBars = function () {
      if (triggered) return;
      var rect = skillsSection.getBoundingClientRect();
      if (rect.top < window.innerHeight - 80) {
        triggered = true;
        document.querySelectorAll('.skill-fill').forEach(function (bar) {
          bar.style.width = bar.dataset.width + '%';
        });
      }
    };
    window.addEventListener('scroll', checkBars);
    checkBars(); // run once on load too
  }

  // ===== BACK TO TOP =====
  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ===== NUMBER COUNTER ANIMATION =====
  function animateCounter(el, duration) {
    var raw = el.textContent.trim();
    var match = raw.match(/^([\d.]+)(.*)$/);
    if (!match) return;
    var target = parseFloat(match[1]);
    var suffix = match[2] || '';
    var decimals = (match[1].split('.')[1] || '').length;
    var startTime = null;

    function tick(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var value = target * eased;
      el.textContent = (decimals > 0 ? value.toFixed(decimals) : Math.round(value)) + suffix;
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = raw;
      }
    }
    requestAnimationFrame(tick);
  }

  // Trigger counters when hero is in view
  var heroStats = document.querySelectorAll('.hero-stat-num');
  var heroSection = document.getElementById('home');
  if (heroSection && heroStats.length && typeof IntersectionObserver !== 'undefined') {
    var heroObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          heroStats.forEach(function (stat) {
            animateCounter(stat, 900);
          });
          heroObserver.disconnect();
        }
      });
    }, { threshold: 0.3 });
    heroObserver.observe(heroSection);
  }

  // Trigger counters when about section enters view
  var aboutSection = document.getElementById('about');
  var aboutStats = document.querySelectorAll('.about-pro-num');
  if (aboutSection && aboutStats.length && typeof IntersectionObserver !== 'undefined') {
    var aboutObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          aboutStats.forEach(function (stat) {
            animateCounter(stat, 850);
          });
          aboutObserver.disconnect();
        }
      });
    }, { threshold: 0.25 });
    aboutObserver.observe(aboutSection);
  }

  // ===== 3D TILT & PARALLAX EFFECTS =====
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var coarsePointer = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

  function attachTilt3D(card, maxAngle, liftPx) {
    if (!card || reduceMotion || coarsePointer || card.dataset.tiltBound === '1') return;
    card.dataset.tiltBound = '1';
    card.classList.add('tilt-3d');

    var angle = typeof maxAngle === 'number' ? maxAngle : 5.5;
    var lift = typeof liftPx === 'number' ? liftPx : 4;
    var rafId = null;

    card.addEventListener('mousemove', function (e) {
      var rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;
      var nx = (x / rect.width) - 0.5;
      var ny = (y / rect.height) - 0.5;

      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(function () {
        var rx = (-ny * angle * 2).toFixed(2);
        var ry = (nx * angle * 2).toFixed(2);
        card.style.setProperty('--mx', ((x / rect.width) * 100).toFixed(1) + '%');
        card.style.setProperty('--my', ((y / rect.height) * 100).toFixed(1) + '%');
        card.style.transform = 'perspective(1000px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg) translateY(-' + lift + 'px)';
        card.classList.add('is-tilting');
      });
    });

    card.addEventListener('mouseleave', function () {
      if (rafId) cancelAnimationFrame(rafId);
      card.style.transform = '';
      card.classList.remove('is-tilting');
    });
  }

  window.attachTilt3D = attachTilt3D;

  if (!reduceMotion && !coarsePointer) {
    document.querySelectorAll('.project-card, .service-pro-card, .skill-pro-card, .exp-card, .edu-timeline-card, .cert-pro-card')
      .forEach(function (card) {
        attachTilt3D(card, 5, 4);
      });

    // Hero 3D portrait parallax
    var heroStage = document.querySelector('.hero-img-ring-outer');
    if (heroSection && heroStage) {
      var heroRaf = null;
      heroSection.addEventListener('mousemove', function (e) {
        var rect = heroSection.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        var nx = ((e.clientX - rect.left) / rect.width) - 0.5;
        var ny = ((e.clientY - rect.top) / rect.height) - 0.5;
        if (heroRaf) cancelAnimationFrame(heroRaf);
        heroRaf = requestAnimationFrame(function () {
          heroStage.style.transform = 'rotateX(' + (-ny * 12).toFixed(2) + 'deg) rotateY(' + (nx * 14).toFixed(2) + 'deg)';
        });
      });
      heroSection.addEventListener('mouseleave', function () {
        if (heroRaf) cancelAnimationFrame(heroRaf);
        heroStage.style.transform = '';
      });
    }

    // About 3D portrait parallax + specular glare
    var aboutBox = document.getElementById('aboutCard3D') || document.querySelector('.about-img-container');
    var aboutTilt = aboutBox ? aboutBox.querySelector('.about-card-tilt') : null;
    if (aboutBox && aboutTilt) {
      var aboutRaf = null;
      aboutBox.addEventListener('mousemove', function (e) {
        if (aboutBox.classList.contains('is-flipped')) {
          aboutBox.classList.remove('is-tilting');
          aboutTilt.style.transform = '';
          return;
        }
        var rect = aboutBox.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        var nx = (x / rect.width) - 0.5;
        var ny = (y / rect.height) - 0.5;
        if (aboutRaf) cancelAnimationFrame(aboutRaf);
        aboutRaf = requestAnimationFrame(function () {
          var rx = (-ny * 12).toFixed(2);
          var ry = (nx * 14).toFixed(2);
          aboutBox.style.setProperty('--ax', ((x / rect.width) * 100).toFixed(1) + '%');
          aboutBox.style.setProperty('--ay', ((y / rect.height) * 100).toFixed(1) + '%');
          aboutBox.classList.add('is-tilting');
          aboutTilt.style.transform = 'rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)';
        });
      });
      aboutBox.addEventListener('mouseleave', function () {
        if (aboutRaf) cancelAnimationFrame(aboutRaf);
        aboutBox.classList.remove('is-tilting');
        aboutTilt.style.transform = '';
      });
    }
  }

  // About 3D card click / button flip (works on desktop & touch)
  var aboutFlipCard = document.getElementById('aboutCard3D') || document.querySelector('.about-img-container');
  if (aboutFlipCard) {
    var aboutFrontBtn = aboutFlipCard.querySelector('.about-card-front .about-flip-hint');
    var aboutBackBtn = aboutFlipCard.querySelector('.about-card-back .about-flip-hint');
    var aboutTiltEl = aboutFlipCard.querySelector('.about-card-tilt');

    function toggleAboutFlip(e) {
      if (e && e.target && e.target.closest('a, button:not(.about-flip-hint)')) return;
      var flipped = aboutFlipCard.classList.toggle('is-flipped');
      aboutFlipCard.classList.remove('is-tilting');
      if (aboutTiltEl) aboutTiltEl.style.transform = '';
      if (aboutFrontBtn) aboutFrontBtn.setAttribute('aria-expanded', String(flipped));
      if (e && e.target && e.target.closest('.about-flip-hint')) {
        setTimeout(function () {
          var targetBtn = flipped ? aboutBackBtn : aboutFrontBtn;
          if (targetBtn) targetBtn.focus();
        }, 120);
      }
    }
    aboutFlipCard.addEventListener('click', toggleAboutFlip);
  }

  // ===== MODAL HELPERS =====
  var lastFocusedEl = null;

  function openModal(modal) {
    if (!modal) return;
    lastFocusedEl = document.activeElement;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    var closeBtn = modal.querySelector('.pf-modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modal, restoreFocus) {
    if (!modal || !modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    if (!document.querySelector('.pf-modal.open')) {
      document.body.classList.remove('modal-open');
    }
    if (restoreFocus !== false && lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll('.pf-modal').forEach(function (modal) {
    modal.querySelectorAll('[data-close-modal]').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var isAnchorLink = trigger.tagName === 'A' && (trigger.getAttribute('href') || '').charAt(0) === '#';
        closeModal(modal, !isAnchorLink);
      });
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      document.querySelectorAll('.pf-modal.open').forEach(closeModal);
    }
  });

  // ===== PROJECT DETAIL MODAL =====
  var PROJECT_DETAILS = {
    'urban-pulse': {
      title: 'UrbanPulse Detector — Smart City Environmental Command',
      category: 'Full-Stack MERN · Smart City AI',
      date: 'Apr 2026 – Jun 2026',
      image: 'images/urbanpulse.png',
      description: 'Built a full-stack MERN smart city environmental intelligence and eco-community platform so travelers and residents visiting a new city or state can check live AQI, safe hours to step outside, and lowest-exposure 3D routes—while earning and claiming Eco-Coins for verified tree-planting snaps and clean-city community drives.',
      highlights: [
        'Safe Outdoor Timing for New Visitors: Live AQI, PM2.5, Urban Heat Island, acoustic noise, and Personal AI Health Risk Advisor calibrated to age, health profile, and commute hours',
        '3D Metro Pulse Core & Multi-Layer Safe Map: Real-time telemetry across 7 Indian cities (Bhopal, Delhi, Mumbai, Bangalore, Chennai, Kolkata, Hyderabad) with lowest-exposure route computation',
        'Tree-Planting Snap Rewards & Claimable Eco-Coins: Plant trees, verify green drives with photo snaps, claim Eco-Coins, and climb the live city leaderboard',
        'Citizen Community & Clean-City Network: Join local environmental drives, report pollution hotspots (+25 pts), and promote cleaner, greener urban neighborhoods',
        'Full-Stack MERN Backend + Live APIs: React.js, Node.js, Express.js & MongoDB powering authentication, rewards claiming, community posts, What-If Policy Sim, and Open-Meteo / NASA MODIS / CPCB / WHO feeds'
      ],
      tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', '3D Safe Map', 'Open-Meteo API', 'NASA MODIS', 'AI Policy Simulator', 'Eco-Rewards'],
      github: 'https://github.com/RUSTAM5896'
    },
    'safe-tourist-360': {
      title: 'SafeTour360° — Smart Tourist Safety Monitoring System',
      category: 'Full-Stack MERN · AI Safety Shield',
      date: 'Dec 2025 – Mar 2026',
      image: 'images/safetour360.jpg',
      description: 'Architected a full-stack MERN tourist safety monitoring platform featuring tamper-proof Digital Tourist IDs, live AI geo-fencing, a real-time Command HUD with zone telemetry, and instant SOS emergency dispatch across India.',
      highlights: [
        'Real-time Command HUD displaying zone telemetry, Safety Index scores, Police ETA, and crowd density across major tourist hubs',
        'Tamper-proof KYC-ready Digital Tourist Pass generation with registered and active trip tracking',
        'Live AI geo-fencing alerts, one-tap SOS Emergency dispatch, incident reporting, and HelpAI assistance',
        'Full-stack MERN architecture (MongoDB, Express.js, React.js, Node.js) with 22+ languages and dark/light theme support'
      ],
      tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'AI Geo-fencing', 'Digital Tourist ID', 'Command HUD'],
      github: 'https://github.com/RUSTAM5896'
    }
  };

  var projectModal = document.getElementById('projectModal');
  var projectModalMedia = document.getElementById('projectModalMedia');
  var projectModalCategory = document.getElementById('projectModalCategory');
  var projectModalDate = document.getElementById('projectModalDate');
  var projectModalTitle = document.getElementById('projectModalTitle');
  var projectModalHeading = document.getElementById('projectModalHeading');
  var projectModalDesc = document.getElementById('projectModalDesc');
  var projectModalFeatures = document.getElementById('projectModalFeatures');
  var projectModalTags = document.getElementById('projectModalTags');
  var projectModalGithub = document.getElementById('projectModalGithub');

  function openProjectModal(projectId) {
    var data = PROJECT_DETAILS[projectId];
    if (!data || !projectModal) return;

    if (projectModalMedia) {
      projectModalMedia.innerHTML = '';
      if (data.image) {
        var img = document.createElement('img');
        img.src = data.image;
        img.alt = data.title;
        projectModalMedia.appendChild(img);
      } else {
        var wrap = document.createElement('div');
        wrap.className = 'project-modal-placeholder';
        var icon = document.createElement('i');
        icon.className = data.icon || 'fas fa-laptop-code';
        var label = document.createElement('span');
        label.textContent = data.placeholderLabel || data.title;
        wrap.appendChild(icon);
        wrap.appendChild(label);
        projectModalMedia.appendChild(wrap);
      }
    }

    if (projectModalCategory) projectModalCategory.textContent = data.category;
    if (projectModalDate) projectModalDate.textContent = data.date;
    if (projectModalTitle) projectModalTitle.textContent = data.title;
    if (projectModalHeading) projectModalHeading.textContent = data.title;
    if (projectModalDesc) projectModalDesc.textContent = data.description;

    if (projectModalFeatures) {
      projectModalFeatures.innerHTML = '';
      data.highlights.forEach(function (item) {
        var li = document.createElement('li');
        var i = document.createElement('i');
        i.className = 'fas fa-check-circle';
        li.appendChild(i);
        li.appendChild(document.createTextNode(' ' + item));
        projectModalFeatures.appendChild(li);
      });
    }

    if (projectModalTags) {
      projectModalTags.innerHTML = '';
      data.tags.forEach(function (tag) {
        var span = document.createElement('span');
        span.textContent = tag;
        projectModalTags.appendChild(span);
      });
    }

    if (projectModalGithub) {
      projectModalGithub.href = data.github || 'https://github.com/RUSTAM5896';
    }

    openModal(projectModal);
  }

  function bindProjectCardEvents(card) {
    if (!card || card.dataset.modalBound === '1') return;
    card.dataset.modalBound = '1';
    var projectId = card.getAttribute('data-project');
    card.addEventListener('click', function (e) {
      if (e.target.closest('a[href^="http"]') || e.target.closest('.project-remove-btn')) return;
      e.preventDefault();
      openProjectModal(projectId);
    });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProjectModal(projectId);
      }
    });
  }

  document.querySelectorAll('.project-card[data-project]').forEach(bindProjectCardEvents);

  // ===== ADD NEW PROJECT (with localStorage persistence) =====
  var PROJECTS_STORAGE_KEY = 'rustam_custom_projects_v1';
  var ALLOWED_PROJECT_ICONS = [
    'fas fa-laptop-code',
    'fas fa-shield-alt',
    'fas fa-robot',
    'fas fa-database',
    'fas fa-mobile-alt',
    'fas fa-cloud',
    'fas fa-chart-line'
  ];

  var projectsGrid = document.getElementById('projects-grid');
  var addProjectBox = document.getElementById('addProjectBox');
  var toggleAddProjectBtn = document.getElementById('toggleAddProjectBtn');
  var closeAddProjectBtn = document.getElementById('closeAddProjectBtn');
  var cancelAddProjectBtn = document.getElementById('cancelAddProjectBtn');
  var addProjectForm = document.getElementById('addProjectForm');
  var projFormStatus = document.getElementById('proj-form-status');

  function sanitizeHttpUrl(url) {
    var trimmed = (url || '').trim();
    if (!trimmed) return 'https://github.com/RUSTAM5896';
    try {
      var parsed = new URL(trimmed);
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        return parsed.href;
      }
    } catch (err) {
      return 'https://github.com/RUSTAM5896';
    }
    return 'https://github.com/RUSTAM5896';
  }

  function updateProjectCounts() {
    if (!projectsGrid) return;
    var count = projectsGrid.querySelectorAll('.project-card').length;
    ['projects-count', 'hero-proj-count', 'about-proj-count', 'exp-proj-count'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.textContent = String(count);
    });
  }

  function loadCustomProjects() {
    try {
      var raw = localStorage.getItem(PROJECTS_STORAGE_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      return [];
    }
  }

  function saveCustomProjects(list) {
    try {
      localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(list));
    } catch (err) {
      // Ignore storage quota errors
    }
  }

  function setAddProjectOpen(isOpen) {
    if (!addProjectBox || !toggleAddProjectBtn) return;
    addProjectBox.classList.toggle('open', isOpen);
    toggleAddProjectBtn.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) {
      var titleInput = document.getElementById('proj-title');
      if (titleInput) titleInput.focus();
      addProjectBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function removeCustomProject(projectId, cardEl) {
    delete PROJECT_DETAILS[projectId];
    var list = loadCustomProjects().filter(function (item) {
      return item && item.id !== projectId;
    });
    saveCustomProjects(list);
    if (cardEl && cardEl.parentNode) {
      cardEl.parentNode.removeChild(cardEl);
    }
    updateProjectCounts();
  }

  function createProjectCardElement(proj) {
    var safeIcon = ALLOWED_PROJECT_ICONS.indexOf(proj.icon) !== -1 ? proj.icon : 'fas fa-laptop-code';
    var safeUrl = sanitizeHttpUrl(proj.github);

    var card = document.createElement('div');
    card.className = 'project-card';
    card.setAttribute('data-project', proj.id);
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', 'Open ' + proj.title + ' details');

    var media = document.createElement('div');
    media.className = 'project-img project-img-placeholder';

    var badge = document.createElement('span');
    badge.className = 'project-badge-float';
    badge.textContent = proj.category || 'Custom Project';

    var removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'project-remove-btn';
    removeBtn.setAttribute('aria-label', 'Remove ' + proj.title);
    removeBtn.title = 'Remove project';
    removeBtn.innerHTML = '<i class="fas fa-trash-alt"></i>';
    removeBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      removeCustomProject(proj.id, card);
    });

    var placeholder = document.createElement('div');
    placeholder.className = 'placeholder-icon';
    var pIcon = document.createElement('i');
    pIcon.className = safeIcon;
    var pLabel = document.createElement('span');
    pLabel.textContent = proj.title;
    placeholder.appendChild(pIcon);
    placeholder.appendChild(pLabel);

    var overlay = document.createElement('div');
    overlay.className = 'project-overlay';
    var detailsBtn = document.createElement('button');
    detailsBtn.type = 'button';
    detailsBtn.className = 'btn btn-sm btn-primary';
    detailsBtn.innerHTML = '<i class="fas fa-expand-alt"></i> View Details';
    var githubLink = document.createElement('a');
    githubLink.href = safeUrl;
    githubLink.target = '_blank';
    githubLink.rel = 'noopener';
    githubLink.className = 'btn btn-sm btn-outline-white';
    githubLink.innerHTML = '<i class="fab fa-github"></i> GitHub';
    overlay.appendChild(detailsBtn);
    overlay.appendChild(githubLink);

    media.appendChild(badge);
    media.appendChild(removeBtn);
    media.appendChild(placeholder);
    media.appendChild(overlay);

    var info = document.createElement('div');
    info.className = 'project-info';

    var tagsWrap = document.createElement('div');
    tagsWrap.className = 'project-tags';
    (proj.tags || []).forEach(function (t) {
      var span = document.createElement('span');
      span.textContent = t;
      tagsWrap.appendChild(span);
    });

    var h3 = document.createElement('h3');
    h3.textContent = proj.title;

    var descP = document.createElement('p');
    descP.textContent = proj.description;

    var featUl = document.createElement('ul');
    featUl.className = 'project-features';
    (proj.highlights || []).slice(0, 3).forEach(function (f) {
      var li = document.createElement('li');
      var check = document.createElement('i');
      check.className = 'fas fa-check-circle';
      li.appendChild(check);
      li.appendChild(document.createTextNode(' ' + f));
      featUl.appendChild(li);
    });

    var foot = document.createElement('div');
    foot.className = 'project-card-foot';
    var dateSpan = document.createElement('span');
    dateSpan.className = 'project-date';
    dateSpan.innerHTML = '<i class="fas fa-calendar-alt"></i> ';
    dateSpan.appendChild(document.createTextNode(proj.date || String(new Date().getFullYear())));
    var tapHint = document.createElement('span');
    tapHint.className = 'project-tap-hint';
    tapHint.innerHTML = 'Tap for details <i class="fas fa-arrow-right"></i>';
    foot.appendChild(dateSpan);
    foot.appendChild(tapHint);

    info.appendChild(tagsWrap);
    info.appendChild(h3);
    info.appendChild(descP);
    if (featUl.children.length) info.appendChild(featUl);
    info.appendChild(foot);

    card.appendChild(media);
    card.appendChild(info);
    return card;
  }

  function addCustomProjectToDom(proj, shouldScroll) {
    if (!projectsGrid || !proj || !proj.id) return;
    PROJECT_DETAILS[proj.id] = {
      title: proj.title,
      category: proj.category || 'Custom Project',
      date: proj.date || String(new Date().getFullYear()),
      icon: ALLOWED_PROJECT_ICONS.indexOf(proj.icon) !== -1 ? proj.icon : 'fas fa-laptop-code',
      placeholderLabel: proj.title,
      description: proj.description,
      highlights: (proj.highlights && proj.highlights.length) ? proj.highlights : ['Built and added directly in portfolio'],
      tags: proj.tags || [],
      github: sanitizeHttpUrl(proj.github)
    };
    var card = createProjectCardElement(proj);
    projectsGrid.appendChild(card);
    bindProjectCardEvents(card);
    if (typeof window.attachTilt3D === 'function') {
      window.attachTilt3D(card, 5, 4);
    }
    updateProjectCounts();
    if (shouldScroll) {
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  if (toggleAddProjectBtn) {
    toggleAddProjectBtn.addEventListener('click', function () {
      var willOpen = addProjectBox ? !addProjectBox.classList.contains('open') : false;
      setAddProjectOpen(willOpen);
    });
  }
  if (closeAddProjectBtn) {
    closeAddProjectBtn.addEventListener('click', function () {
      setAddProjectOpen(false);
    });
  }
  if (cancelAddProjectBtn) {
    cancelAddProjectBtn.addEventListener('click', function () {
      if (addProjectForm) addProjectForm.reset();
      if (projFormStatus) {
        projFormStatus.textContent = '';
        projFormStatus.className = 'proj-form-status';
      }
      setAddProjectOpen(false);
    });
  }

  if (addProjectForm) {
    addProjectForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (projFormStatus) {
        projFormStatus.textContent = '';
        projFormStatus.className = 'proj-form-status';
      }

      var titleEl = document.getElementById('proj-title');
      var catEl = document.getElementById('proj-category');
      var dateEl = document.getElementById('proj-date');
      var iconEl = document.getElementById('proj-icon-select');
      var tagsEl = document.getElementById('proj-tags');
      var githubEl = document.getElementById('proj-github');
      var descEl = document.getElementById('proj-desc');
      var featEl = document.getElementById('proj-features');

      var title = titleEl ? titleEl.value.trim() : '';
      var tagsRaw = tagsEl ? tagsEl.value.trim() : '';
      var desc = descEl ? descEl.value.trim() : '';

      if (!title || !tagsRaw || !desc) {
        if (projFormStatus) {
          projFormStatus.textContent = 'Please fill in Project Title, Tech Stack, and Description.';
          projFormStatus.className = 'proj-form-status error';
        }
        return;
      }

      var tags = tagsRaw.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
      var featuresRaw = featEl ? featEl.value.trim() : '';
      var highlights = featuresRaw
        ? featuresRaw.split(',').map(function (s) { return s.trim(); }).filter(Boolean)
        : ['Clean modular architecture', 'Responsive cross-device UI'];

      var proj = {
        id: 'custom-project-' + Date.now(),
        title: title,
        category: catEl && catEl.value.trim() ? catEl.value.trim() : 'Featured Project',
        date: dateEl && dateEl.value.trim() ? dateEl.value.trim() : String(new Date().getFullYear()),
        icon: iconEl ? iconEl.value : 'fas fa-laptop-code',
        tags: tags,
        github: sanitizeHttpUrl(githubEl ? githubEl.value : ''),
        description: desc,
        highlights: highlights
      };

      var list = loadCustomProjects();
      list.push(proj);
      saveCustomProjects(list);
      addCustomProjectToDom(proj, true);

      addProjectForm.reset();
      if (projFormStatus) {
        projFormStatus.textContent = 'Project added!';
        projFormStatus.className = 'proj-form-status';
      }
      setAddProjectOpen(false);
    });
  }

  loadCustomProjects().forEach(function (proj) {
    addCustomProjectToDom(proj, false);
  });
  updateProjectCounts();

  // ===== INTERACTIVE RESUME VIEWER MODAL =====
  var resumeModal = document.getElementById('resumeModal');
  var resumeFrame = document.getElementById('resumeFrame');
  var RESUME_PDF_URL = 'images/Rustam-Resume.pdf#view=FitH';

  function openResumeViewer() {
    if (!resumeModal) return;
    if (resumeFrame && !resumeFrame.getAttribute('src')) {
      resumeFrame.setAttribute('src', RESUME_PDF_URL);
    }
    openModal(resumeModal);
  }

  document.querySelectorAll('[data-open-resume]').forEach(function (trigger) {
    trigger.addEventListener('click', function (e) {
      e.preventDefault();
      if (navLinksList) navLinksList.classList.remove('open');
      openResumeViewer();
    });
  });

});

// ===== ADD CERTIFICATE =====
function addCertificate() {
  var nameInput  = document.getElementById('cert-name');
  var descInput  = document.getElementById('cert-desc');
  var badgeInput = document.getElementById('cert-badge-input');
  var iconSelect = document.getElementById('cert-icon-select');
  if (!nameInput || !descInput || !badgeInput || !iconSelect) return;

  var name  = nameInput.value.trim();
  var desc  = descInput.value.trim();
  var badge = badgeInput.value.trim();
  var icon  = iconSelect.value;

  if (!name || !desc || !badge) {
    alert('Please fill in all fields before adding a certificate.');
    return;
  }

  var allowedIcons = [
    'fas fa-code', 'fab fa-java', 'fas fa-database', 'fas fa-microchip',
    'fas fa-globe', 'fas fa-shield-alt', 'fas fa-mobile-alt', 'fas fa-brain',
    'fab fa-python', 'fas fa-certificate'
  ];
  if (allowedIcons.indexOf(icon) === -1) {
    icon = 'fas fa-certificate';
  }

  var grid         = document.getElementById('cert-grid');
  var countEl      = document.getElementById('cert-count');
  var aboutCountEl = document.getElementById('about-cert-count');
  if (!grid || !countEl) return;

  var card = document.createElement('div');
  card.className = 'cert-pro-card';

  var left = document.createElement('div');
  left.className = 'cert-pro-left';
  var iconWrap = document.createElement('div');
  iconWrap.className = 'cert-pro-icon';
  var iconEl = document.createElement('i');
  iconEl.className = icon;
  iconWrap.appendChild(iconEl);
  var line = document.createElement('div');
  line.className = 'cert-pro-line';
  left.appendChild(iconWrap);
  left.appendChild(line);

  var body = document.createElement('div');
  body.className = 'cert-pro-body';

  var header = document.createElement('div');
  header.className = 'cert-pro-header';
  var titleWrap = document.createElement('div');
  var tag = document.createElement('span');
  tag.className = 'cert-pro-tag';
  var tagIcon = document.createElement('i');
  tagIcon.className = 'fas fa-check-circle';
  tag.appendChild(tagIcon);
  tag.appendChild(document.createTextNode(' Verified'));
  var h3 = document.createElement('h3');
  h3.textContent = name;
  titleWrap.appendChild(tag);
  titleWrap.appendChild(h3);

  var badgeEl = document.createElement('span');
  badgeEl.className = 'cert-pro-badge';
  badgeEl.textContent = badge;

  header.appendChild(titleWrap);
  header.appendChild(badgeEl);

  var descEl = document.createElement('p');
  descEl.className = 'cert-pro-desc';
  descEl.textContent = desc;

  var meta = document.createElement('div');
  meta.className = 'cert-pro-meta';
  var yearSpan = document.createElement('span');
  yearSpan.innerHTML = '<i class="fas fa-calendar-check"></i> ';
  yearSpan.appendChild(document.createTextNode(String(new Date().getFullYear())));
  var certSpan = document.createElement('span');
  certSpan.innerHTML = '<i class="fas fa-award"></i> Certified';
  meta.appendChild(yearSpan);
  meta.appendChild(certSpan);

  body.appendChild(header);
  body.appendChild(descEl);
  body.appendChild(meta);

  card.appendChild(left);
  card.appendChild(body);
  grid.appendChild(card);
  if (typeof window.attachTilt3D === 'function') {
    window.attachTilt3D(card, 5, 4);
  }

  var newCount = (parseInt(countEl.textContent, 10) || 0) + 1;
  countEl.textContent = newCount;
  if (aboutCountEl) aboutCountEl.textContent = newCount + '+';

  nameInput.value = '';
  descInput.value = '';
  badgeInput.value = '';
  iconSelect.selectedIndex = 0;

  card.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
