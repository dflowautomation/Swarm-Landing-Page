(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ========================================================================
     0. Interactive Particle Network Canvas Background (#bgCanvas)
        Faithful port of dflowautomation.com live particle network with
        DPI scaling (<=2), visibility pause, and reduced-motion static frame
     ======================================================================== */
  (function initBgCanvas() {
    const canvas = document.getElementById('bgCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const CONFIG = {
      particleCountDesktop: 90,
      particleCountMobile: 55,
      baseSpeed: 0.35,
      minRadius: 1.5,
      maxRadius: 3.5,
      connectionDist: 130,
      primaryColor: [168, 85, 247], // #a855f7 purple
      accentColor: [6, 182, 212],   // #06b6d4 cyan
      bgColor: [10, 10, 18]         // #0a0a12 canvas
    };

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let rafId = null;
    const mouse = { x: null, y: null, radius: 180 };

    function randomBetween(a, b) {
      return a + Math.random() * (b - a);
    }

    function targetCount() {
      return window.innerWidth < 640 ? CONFIG.particleCountMobile : CONFIG.particleCountDesktop;
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    class Particle {
      constructor(init = true) {
        this.reset(init);
      }

      reset(init = false) {
        this.x = randomBetween(0, width);
        this.y = init ? randomBetween(0, height) : randomBetween(-20, -5);
        this.vx = randomBetween(-CONFIG.baseSpeed, CONFIG.baseSpeed);
        this.vy = randomBetween(0.1, CONFIG.baseSpeed);
        this.r = randomBetween(CONFIG.minRadius, CONFIG.maxRadius);
        this.maxLife = randomBetween(300, 800);
        this.life = init ? randomBetween(60, this.maxLife - 60) : 0;
        this.colorIdx = Math.random() > 0.5 ? 0 : 1;
        this.alpha = randomBetween(0.3, 0.8);
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life += 1;

        if (mouse.x !== null && mouse.y !== null) {
          const dx = this.x - mouse.x;
          const dy = this.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius && dist > 0) {
            const force = (mouse.radius - dist) / mouse.radius;
            this.x += (dx / dist) * force * 3;
            this.y += (dy / dist) * force * 3;
          }
        }

        if (this.y > height + 10 || this.x < -50 || this.x > width + 50 || this.life > this.maxLife) {
          this.reset(false);
        }
      }

      draw(staticMode = false) {
        const c = this.colorIdx === 0 ? CONFIG.primaryColor : CONFIG.accentColor;
        const fade = staticMode
          ? 1
          : Math.min(this.life / 60, 1) * Math.min((this.maxLife - this.life) / 60, 1);
        const a = this.alpha * fade;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${a})`;
        ctx.fill();
      }
    }

    function drawBackground(alpha) {
      const bg = CONFIG.bgColor;
      ctx.fillStyle = `rgba(${bg[0]},${bg[1]},${bg[2]},${alpha})`;
      ctx.fillRect(0, 0, width, height);
    }

    function drawOrbs() {
      const orbs = [
        { x: width * 0.15, y: height * 0.2, r: 300, color: CONFIG.primaryColor, a: 0.04 },
        { x: width * 0.85, y: height * 0.7, r: 350, color: CONFIG.accentColor, a: 0.04 },
        { x: width * 0.5, y: height * 0.5, r: 200, color: CONFIG.primaryColor, a: 0.025 }
      ];
      orbs.forEach((o) => {
        const g = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r);
        g.addColorStop(0, `rgba(${o.color[0]},${o.color[1]},${o.color[2]},${o.a})`);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      });
    }

    function drawConnections() {
      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONFIG.connectionDist) {
            const opacity = (1 - dist / CONFIG.connectionDist) * 0.25;
            const ci = a.colorIdx === 0 ? CONFIG.primaryColor : CONFIG.accentColor;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${ci[0]},${ci[1]},${ci[2]},${opacity})`;
            ctx.lineWidth = 0.7;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
    }

    function renderStaticFrame() {
      drawBackground(1);
      drawOrbs();
      particles.forEach((p) => p.draw(true));
      drawConnections();
    }

    function animate() {
      if (document.hidden) {
        rafId = null;
        return;
      }
      drawBackground(0.18);
      drawOrbs();
      particles.forEach((p) => {
        p.update();
        p.draw(false);
      });
      drawConnections();
      rafId = requestAnimationFrame(animate);
    }

    function syncParticleCount() {
      const desired = targetCount();
      if (particles.length < desired) {
        while (particles.length < desired) particles.push(new Particle(true));
      } else if (particles.length > desired) {
        particles.length = desired;
      }
    }

    resize();
    syncParticleCount();

    if (prefersReducedMotion) {
      renderStaticFrame();
      window.addEventListener('resize', () => {
        resize();
        syncParticleCount();
        renderStaticFrame();
      });
      return;
    }

    drawBackground(1);
    rafId = requestAnimationFrame(animate);

    window.addEventListener('resize', () => {
      resize();
      syncParticleCount();
      drawBackground(1);
    });

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });

    window.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });

    window.addEventListener('touchmove', (e) => {
      if (e.touches[0]) {
        mouse.x = e.touches[0].clientX;
        mouse.y = e.touches[0].clientY;
      }
    }, { passive: true });

    window.addEventListener('touchend', () => {
      mouse.x = null;
      mouse.y = null;
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else if (rafId === null) {
        rafId = requestAnimationFrame(animate);
      }
    });
  })();

  /* ========================================================================
     1. Sticky Header Scroll State
     ======================================================================== */
  const header = document.getElementById('site-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 18);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ========================================================================
     2. Accessible Mobile Navigation Drawer
     ======================================================================== */
  const navToggle = document.getElementById('nav-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const drawerClose = document.getElementById('drawer-close');
  const drawerCloseTargets = document.querySelectorAll('[data-drawer-close]');

  function openDrawer() {
    if (!drawer || !drawerBackdrop || !navToggle) return;
    drawerBackdrop.hidden = false;
    requestAnimationFrame(() => {
      drawer.classList.add('is-open');
      drawerBackdrop.classList.add('is-open');
    });
    drawer.setAttribute('aria-hidden', 'false');
    navToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('nav-open');
    if (drawerClose) drawerClose.focus();
  }

  function closeDrawer(restoreFocus = false) {
    if (!drawer || !drawerBackdrop || !navToggle) return;
    drawer.classList.remove('is-open');
    drawerBackdrop.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('nav-open');
    setTimeout(() => {
      if (!drawer.classList.contains('is-open')) {
        drawerBackdrop.hidden = true;
      }
    }, 260);
    if (restoreFocus) navToggle.focus();
  }

  if (navToggle) {
    navToggle.addEventListener('click', () => {
      const isOpen = drawer && drawer.classList.contains('is-open');
      if (isOpen) {
        closeDrawer(true);
      } else {
        openDrawer();
      }
    });
  }

  if (drawerClose) {
    drawerClose.addEventListener('click', () => closeDrawer(true));
  }

  if (drawerBackdrop) {
    drawerBackdrop.addEventListener('click', () => closeDrawer(true));
  }

  drawerCloseTargets.forEach((el) => {
    el.addEventListener('click', () => closeDrawer(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
      closeDrawer(true);
    }
  });

  /* ========================================================================
     3. Interactive ROI & Time-Saved Calculator
     ======================================================================== */
  const hoursInput = document.getElementById('roi-hours');
  const teamInput = document.getElementById('roi-team');
  const rateInput = document.getElementById('roi-rate');
  const hoursValEl = document.getElementById('roi-hours-val');
  const teamValEl = document.getElementById('roi-team-val');
  const rateValEl = document.getElementById('roi-rate-val');

  const outWeeklyHours = document.getElementById('out-weekly-hours');
  const outAnnualHours = document.getElementById('out-annual-hours');
  const outAnnualSavings = document.getElementById('out-annual-savings');
  const outEstimatedFee = document.getElementById('out-estimated-fee');
  const outRecommendedTier = document.getElementById('out-recommended-tier');
  const outContextMsg = document.getElementById('out-context-msg');

  const coverageBtns = document.querySelectorAll('.coverage-btn');
  const presetBtns = document.querySelectorAll('.preset-btn');
  const roiApplyCta = document.getElementById('roi-cta-btn');

  const roiState = {
    hours: 15,
    team: 2,
    rate: 40,
    coverage: 0.7,
    weeklyHoursSaved: 21,
    annualHoursSaved: 1092,
    annualSavings: 43680,
    estimatedFee: 2180,
    recommendedBudget: 'Custom AI / CRM System ($1,000 – $5,000)',
    recommendedLabel: 'Full AI Agent & CRM System ($1,000 – $10,000+)'
  };

  function formatNumber(num) {
    return new Intl.NumberFormat('en-US').format(Math.round(num));
  }

  function formatCurrency(num) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(Math.round(num));
  }

  function updateSliderTrack(slider) {
    if (!slider) return;
    const min = Number(slider.min);
    const max = Number(slider.max);
    const val = Number(slider.value);
    const pct = ((val - min) / (max - min)) * 100;
    slider.style.background = `linear-gradient(90deg, #a855f7 0%, #06b6d4 ${pct}%, rgba(255,255,255,0.12) ${pct}%)`;
  }

  function clearActivePresets() {
    presetBtns.forEach((btn) => btn.classList.remove('is-active'));
  }

  function setCoverageUI(coverageVal) {
    coverageBtns.forEach((btn) => {
      const isMatch = Number(btn.dataset.coverage) === coverageVal;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });
  }

  function calculateROI() {
    if (!hoursInput || !teamInput || !rateInput) return;

    roiState.hours = Number(hoursInput.value);
    roiState.team = Number(teamInput.value);
    roiState.rate = Number(rateInput.value);

    const totalWeeklyManual = roiState.hours * roiState.team;
    const weeklySavedRaw = totalWeeklyManual * roiState.coverage;
    const weeklySavedDisplay = Math.round(weeklySavedRaw * 10) / 10;
    const annualHours = Math.round(weeklySavedRaw * 52);
    const annualSavings = Math.round(annualHours * roiState.rate);
    const estimatedFee = Math.max(500, Math.round((annualSavings * 0.05) / 10) * 10);

    roiState.weeklyHoursSaved = weeklySavedDisplay;
    roiState.annualHoursSaved = annualHours;
    roiState.annualSavings = annualSavings;
    roiState.estimatedFee = estimatedFee;

    if (hoursValEl) hoursValEl.textContent = `${roiState.hours} hrs/wk`;
    if (teamValEl) teamValEl.textContent = `${roiState.team} ${roiState.team === 1 ? 'person' : 'people'}`;
    if (rateValEl) rateValEl.textContent = `$${roiState.rate} /hr`;

    updateSliderTrack(hoursInput);
    updateSliderTrack(teamInput);
    updateSliderTrack(rateInput);

    if (outWeeklyHours) outWeeklyHours.textContent = `${weeklySavedDisplay} hrs/wk`;
    if (outAnnualHours) outAnnualHours.textContent = `${formatNumber(annualHours)} hrs/yr`;
    if (outAnnualSavings) outAnnualSavings.textContent = formatCurrency(annualSavings);
    if (outEstimatedFee) outEstimatedFee.textContent = formatCurrency(estimatedFee);

    let contextMessage = '';
    if (annualSavings < 15000) {
      roiState.recommendedLabel = 'Focused Automation Build (Starting at $500)';
      roiState.recommendedBudget = 'Focused Build ($500 – $1,000)';
      contextMessage = 'A focused automation build (starting at $500) could pay for itself in weeks and immediately free up your schedule.';
    } else if (annualSavings < 60000) {
      roiState.recommendedLabel = 'Full AI Agent & CRM System ($1,000 – $10,000+)';
      roiState.recommendedBudget = 'Custom AI / CRM System ($1,000 – $5,000)';
      contextMessage = "You're leaving significant time and margin on the table. Most DFlowAutomation clients in this range see full ROI payback within 30–60 days.";
    } else {
      roiState.recommendedLabel = 'Full-Scale AI Agent & CRM Overhaul ($5,000 – $10,000+)';
      roiState.recommendedBudget = 'Full-Scale Overhaul ($5,000 – $10,000+)';
      contextMessage = 'Manual operations are a major growth bottleneck for your team. A custom AI agent & CRM overhaul can unlock massive capacity without adding headcount.';
    }

    if (outRecommendedTier) {
      outRecommendedTier.textContent = `Recommended Tier: ${roiState.recommendedLabel}`;
    }
    if (outContextMsg) {
      outContextMsg.textContent = contextMessage;
    }
  }

  [hoursInput, teamInput, rateInput].forEach((input) => {
    if (!input) return;
    input.addEventListener('input', () => {
      clearActivePresets();
      calculateROI();
    });
  });

  coverageBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      clearActivePresets();
      roiState.coverage = Number(btn.dataset.coverage);
      setCoverageUI(roiState.coverage);
      calculateROI();
    });
  });

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      clearActivePresets();
      btn.classList.add('is-active');
      if (hoursInput) hoursInput.value = btn.dataset.presetHours;
      if (teamInput) teamInput.value = btn.dataset.presetTeam;
      if (rateInput) rateInput.value = btn.dataset.presetRate;
      roiState.coverage = Number(btn.dataset.presetCov);
      setCoverageUI(roiState.coverage);
      calculateROI();
    });
  });

  calculateROI();

  // Pre-fill Strategy Call Form from ROI Calculator CTA
  const leadBudget = document.getElementById('lead-budget');
  const leadNotes = document.getElementById('lead-notes');
  const formRoiBanner = document.getElementById('form-roi-banner');
  const formRoiBannerText = document.getElementById('form-roi-banner-text');
  const bookCallSection = document.getElementById('book-call');
  const leadName = document.getElementById('lead-name');

  if (roiApplyCta) {
    roiApplyCta.addEventListener('click', (event) => {
      event.preventDefault();
      const covPct = Math.round(roiState.coverage * 100);
      const summaryLine = `ROI Calculator Estimate: ${roiState.weeklyHoursSaved} hrs/wk (${formatNumber(roiState.annualHoursSaved)} hrs/yr) reclaimed — est. ${formatCurrency(roiState.annualSavings)}/yr saved | Estimated Automation Fee: ${formatCurrency(roiState.estimatedFee)} (${roiState.team} team member${roiState.team === 1 ? '' : 's'}, ${roiState.hours} manual hrs/wk each at $${roiState.rate}/hr, ${covPct}% automation target).`;

      if (leadBudget) {
        leadBudget.value = roiState.recommendedBudget;
      }

      if (leadNotes) {
        const existing = leadNotes.value.trim();
        const cleaned = existing.replace(/^ROI Calculator Estimate:.*(\r?\n)?/m, '').trim();
        leadNotes.value = cleaned ? `${summaryLine}\n\n${cleaned}` : summaryLine;
      }

      if (formRoiBanner && formRoiBannerText) {
        formRoiBannerText.textContent = `Attached ROI Estimate: ${roiState.weeklyHoursSaved} hrs/wk, ${formatCurrency(roiState.annualSavings)}/yr reclaimed (Est. Fee: ${formatCurrency(roiState.estimatedFee)}).`;
        formRoiBanner.classList.add('is-visible');
      }

      if (bookCallSection) {
        bookCallSection.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
      setTimeout(() => {
        if (leadName) leadName.focus({ preventScroll: true });
      }, 450);
    });
  }

  // Pricing tier CTA buttons pre-select budget option
  document.querySelectorAll('[data-select-budget]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (leadBudget && btn.dataset.selectBudget) {
        leadBudget.value = btn.dataset.selectBudget;
      }
    });
  });

  /* ========================================================================
     5. Accessible FAQ Accordion
     ======================================================================== */
  const faqTriggers = document.querySelectorAll('.faq-trigger');
  faqTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.contains('is-open');
      item.classList.toggle('is-open', !isOpen);
      trigger.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  /* ========================================================================
     6. Strategy Call & Audit Form Validation + One-Click Handoff Confirmation
     ======================================================================== */
  const strategyForm = document.getElementById('strategy-form');
  const formConfirm = document.getElementById('form-confirm');
  const confirmHeading = document.getElementById('confirm-heading');
  const confirmMessage = document.getElementById('confirm-message');
  const confirmSummary = document.getElementById('confirm-summary');
  const confirmWhatsappBtn = document.getElementById('confirm-whatsapp-btn');
  const confirmEmailBtn = document.getElementById('confirm-email-btn');
  const confirmEditBtn = document.getElementById('confirm-edit-btn');

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setFieldError(inputEl, errorElId, message) {
    const errEl = document.getElementById(errorElId);
    if (inputEl) {
      inputEl.setAttribute('aria-invalid', message ? 'true' : 'false');
    }
    if (errEl) {
      errEl.textContent = message || '';
    }
  }

  if (strategyForm) {
    const nameEl = document.getElementById('lead-name');
    const emailEl = document.getElementById('lead-email');
    const roleEl = document.getElementById('lead-role');
    const bottleneckEl = document.getElementById('lead-bottleneck');
    const toolsEl = document.getElementById('lead-tools');
    const budgetEl = document.getElementById('lead-budget');
    const notesEl = document.getElementById('lead-notes');

    // Clear errors on user interaction
    const clearPairs = [
      [nameEl, 'err-name'],
      [emailEl, 'err-email'],
      [roleEl, 'err-role'],
      [bottleneckEl, 'err-bottleneck']
    ];
    clearPairs.forEach(([el, errId]) => {
      if (!el) return;
      const evt = el.tagName === 'SELECT' ? 'change' : 'input';
      el.addEventListener(evt, () => setFieldError(el, errId, ''));
    });

    strategyForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const nameVal = nameEl ? nameEl.value.trim() : '';
      const emailVal = emailEl ? emailEl.value.trim() : '';
      const roleVal = roleEl ? roleEl.value : '';
      const bottleneckVal = bottleneckEl ? bottleneckEl.value : '';
      const toolsVal = toolsEl ? toolsEl.value.trim() : '';
      const budgetVal = budgetEl ? budgetEl.value : '';
      const notesVal = notesEl ? notesEl.value.trim() : '';

      let firstInvalid = null;

      if (!nameVal) {
        setFieldError(nameEl, 'err-name', 'Please enter your full name.');
        firstInvalid = firstInvalid || nameEl;
      } else {
        setFieldError(nameEl, 'err-name', '');
      }

      if (!emailVal || !emailPattern.test(emailVal)) {
        setFieldError(emailEl, 'err-email', 'Please enter a valid work email address.');
        firstInvalid = firstInvalid || emailEl;
      } else {
        setFieldError(emailEl, 'err-email', '');
      }

      if (!roleVal) {
        setFieldError(roleEl, 'err-role', 'Please select your role.');
        firstInvalid = firstInvalid || roleEl;
      } else {
        setFieldError(roleEl, 'err-role', '');
      }

      if (!bottleneckVal) {
        setFieldError(bottleneckEl, 'err-bottleneck', 'Please select your #1 manual bottleneck.');
        firstInvalid = firstInvalid || bottleneckEl;
      } else {
        setFieldError(bottleneckEl, 'err-bottleneck', '');
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const firstName = nameVal.split(/\s+/)[0];
      if (confirmHeading) {
        confirmHeading.textContent = `Thanks, ${firstName}! Your Audit Details Are Ready`;
      }
      if (confirmMessage) {
        confirmMessage.textContent = `Thanks, ${nameVal}! Your audit details are ready. Click below to lock in your exact time slot on Don's live calendar (or message directly on WhatsApp for a faster reply).`;
      }

      // Build clean summary text
      const summaryLines = [
        `Name: ${nameVal}`,
        `Email: ${emailVal}`,
        `Role: ${roleVal}`,
        `#1 Bottleneck: ${bottleneckVal}`,
        `Current Tools: ${toolsVal || 'Not specified'}`,
        `Budget Range: ${budgetVal || 'Exploring / Free Strategy Call first'}`
      ];
      if (notesVal) {
        summaryLines.push(`Notes: ${notesVal}`);
      }

      if (confirmSummary) {
        confirmSummary.textContent = '';
        summaryLines.forEach((line) => {
          const div = document.createElement('div');
          div.textContent = line;
          confirmSummary.appendChild(div);
        });
      }

      const handoffBody = `Hi Don, I'd like to book a Free 30-Min Strategy Call with DFlowAutomation.\n\n${summaryLines.join('\n')}`;

      if (confirmWhatsappBtn) {
        confirmWhatsappBtn.href = `https://wa.me/639954470799?text=${encodeURIComponent(handoffBody)}`;
      }
      if (confirmEmailBtn) {
        const subject = `Free 30-Min Strategy Call Request — ${nameVal}`;
        confirmEmailBtn.href = `mailto:dflowautomation@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(handoffBody)}`;
      }

      strategyForm.hidden = true;
      if (formRoiBanner) formRoiBanner.classList.remove('is-visible');
      if (formConfirm) {
        formConfirm.classList.add('is-visible');
        formConfirm.focus();
      }
    });

    if (confirmEditBtn && formConfirm) {
      confirmEditBtn.addEventListener('click', () => {
        formConfirm.classList.remove('is-visible');
        strategyForm.hidden = false;
        if (nameEl) nameEl.focus();
      });
    }
  }

  /* ========================================================================
     7. Progressive Scroll Reveal (Respects prefers-reduced-motion)
     ======================================================================== */
  const revealNodes = document.querySelectorAll('[data-reveal]');
  if (!prefersReducedMotion && 'IntersectionObserver' in window && revealNodes.length > 0) {
    document.documentElement.classList.add('js-ready');
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealNodes.forEach((node) => observer.observe(node));
  }
})();
