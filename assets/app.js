/* ==========================================================================
   MTIA Insurance — Interactive Engine (v2)
   1. Scroll Progress + Reveal Choreography + Subtle Hero Parallax
   2. Live Lexington Office Open/Closed Indicator (Eastern Time) + Copy Address
   3. Interactive Ohio Protection Blueprint Configurator -> Quote Handoff
   4. Visual Captive vs. MTIA Independent Scenario Comparator
   5. Interactive 4-Step Process Console
   6. Claims Search + Category Filters, Agents Community Filter, FAQ & Video Modal
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- 1. Scroll Progress & Reveal Choreography ---------- */
  const progressBar = document.querySelector('[data-scroll-progress]');
  const heroImg = document.querySelector('[data-hero-parallax]');

  const onScroll = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    if (progressBar && max > 0) {
      progressBar.style.width = `${Math.min(100, (window.scrollY / max) * 100)}%`;
    }
    if (heroImg && window.scrollY < 900) {
      heroImg.style.transform = `scale(1.04) translateY(${window.scrollY * 0.08}px)`;
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('reveal-ready');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
  }

  /* ---------- 2. Mobile Navigation Drawer ---------- */
  const menuBtn = document.querySelector('[data-menu-toggle]');
  const drawer = document.querySelector('[data-mobile-drawer]');

  if (menuBtn && drawer) {
    const closeDrawer = () => {
      drawer.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };

    menuBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });

    drawer.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeDrawer));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) closeDrawer();
    });
  }

  /* ---------- 3. Live Lexington Office Hours Status (Eastern Time) ---------- */
  const statusEls = document.querySelectorAll('[data-office-status]');
  if (statusEls.length) {
    try {
      const now = new Date();
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/New_York',
        weekday: 'short',
        hour: 'numeric',
        minute: 'numeric',
        hour12: false
      }).formatToParts(now);
      const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
      const day = map.weekday;
      const hour = Number(map.hour);
      const isWeekday = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].includes(day);
      const isOpen = isWeekday && hour >= 9 && hour < 17;

      statusEls.forEach((el) => {
        const dot = el.querySelector('.pulse-dot');
        const txt = el.querySelector('[data-office-status-text]');
        if (dot) dot.classList.toggle('is-closed', !isOpen);
        if (txt) {
          txt.textContent = isOpen
            ? 'Lexington Office Open Now · Closes 5 PM ET'
            : 'Lexington Office · Mon–Fri 9 AM–5 PM ET (Sat by Appt)';
        }
      });
    } catch {
      // keep static fallback text
    }
  }

  /* Copy Office Address Button */
  document.querySelectorAll('[data-copy-address]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const addr = '14 W Main St, Lexington, OH 44904';
      const orig = btn.textContent;
      try {
        await navigator.clipboard.writeText(addr);
        btn.textContent = 'Address copied ✓';
      } catch {
        btn.textContent = addr;
      }
      setTimeout(() => {
        btn.textContent = orig;
      }, 2200);
    });
  });

  /* ---------- 4. Interactive Module 1: Ohio Protection Blueprint Configurator ---------- */
  const cfgRoot = document.querySelector('[data-configurator]');
  if (cfgRoot) {
    const LINE_META = {
      home: {
        label: 'Homeowners / Condo',
        quoteVal: 'Home / Property',
        carriers: ['Erie', 'Travelers', 'Safeco', 'Grange', 'Westfield', 'Nationwide', 'Western Reserve']
      },
      auto: {
        label: 'Auto / Vehicles',
        quoteVal: 'Auto',
        carriers: ['Erie', 'Progressive', 'Safeco', 'Travelers', 'Liberty Mutual', 'Hagerty', 'Foremost']
      },
      boat: {
        label: 'Boat / Watercraft',
        quoteVal: 'Boat / RV',
        carriers: ['American Modern', 'Progressive', 'Foremost', 'Safeco']
      },
      umbrella: {
        label: 'Umbrella Liability',
        quoteVal: 'Umbrella',
        carriers: ['Erie', 'Travelers', 'Safeco', 'Westfield', 'Grange', 'The Hartford']
      },
      commercial: {
        label: 'Commercial / Business',
        quoteVal: 'Commercial',
        carriers: ['Westfield', 'Travelers', 'The Hartford', 'Grange', 'Donegal', 'AMTrust', 'Central']
      },
      life: {
        label: 'Life & Annuities',
        quoteVal: 'Life',
        carriers: ['Kansas City Life', 'Nationwide', 'Erie', 'Grange']
      }
    };

    const AGENTS_BY_TOWN = {
      Lexington: {
        name: 'Matthew Trittschuh',
        role: 'Owner / President · Lexington School District',
        email: 'matt@mtiainsurance.com',
        img: 'assets/img/agent-matthew.jpg'
      },
      Mansfield: {
        name: 'Kayla Cyrus',
        role: 'Licensed Agent · Mansfield Native & Former Realtor',
        email: 'kayla@mtiainsurance.com',
        img: 'assets/img/agent-kayla.jpg'
      },
      'Galion / Crestline': {
        name: 'Danielle Stamper',
        role: 'Licensed Agent · Crestline & Galion Specialist',
        email: 'danielle@mtiainsurance.com',
        img: 'assets/img/agent-danielle.jpg'
      },
      'Fredericktown / Knox': {
        name: 'Chas Thomas',
        role: 'Licensed Agent · Knox County & Business Owner',
        email: 'chas@mtiainsurance.com',
        img: 'assets/img/agent-chas.jpg'
      },
      'Other Ohio': {
        name: 'Ben Ramey',
        role: 'Licensed Agent · Ohio Personal & Multi-Line Desk',
        email: 'ben@mtiainsurance.com',
        img: 'assets/img/agent-ben.jpg'
      }
    };

    const DEDUCTIBLE_NOTES = {
      low: 'Lower deductible focus ($500–$1,000): minimizes out-of-pocket surprises after a claim. We will compare whether the slightly higher premium pays off across carriers.',
      balanced: 'Balanced deductible ($1,000–$2,500): the most common Ohio setup for homeowners and auto — we show both tiers side by side so you see the exact break-even.',
      high: 'Higher deductible ($2,500+): designed for households that self-insure minor wear and want stronger protection against major storm or liability losses.'
    };

    const state = {
      lines: new Set(['home', 'auto']),
      town: 'Lexington',
      goal: "Check if I'm overpaying",
      deductible: 'balanced'
    };

    const outCount = cfgRoot.querySelector('[data-bp-count]');
    const outBundle = cfgRoot.querySelector('[data-bp-bundle]');
    const outCarrierCount = cfgRoot.querySelector('[data-bp-carrier-count]');
    const outSelectedList = cfgRoot.querySelector('[data-bp-lines]');
    const outTown = cfgRoot.querySelector('[data-bp-town]');
    const outGoal = cfgRoot.querySelector('[data-bp-goal]');
    const outCarriers = cfgRoot.querySelector('[data-bp-carriers]');
    const outAgentImg = cfgRoot.querySelector('[data-bp-agent-img]');
    const outAgentName = cfgRoot.querySelector('[data-bp-agent-name]');
    const outAgentRole = cfgRoot.querySelector('[data-bp-agent-role]');
    const outDedNote = cfgRoot.querySelector('[data-bp-deductible-note]');
    const outQuoteLink = cfgRoot.querySelector('[data-bp-quote-link]');

    const renderBlueprint = () => {
      const selected = Array.from(state.lines);
      const count = selected.length;

      if (outCount) outCount.textContent = `${count} ${count === 1 ? 'Policy' : 'Policies'}`;

      if (outBundle) {
        if (count >= 2) {
          outBundle.textContent = 'Multi-Policy Bundle Eligible';
          outBundle.classList.remove('is-single');
        } else {
          outBundle.textContent = 'Single-Line Review';
          outBundle.classList.add('is-single');
        }
      }

      // Compute matched real carriers
      const carrierSet = new Set();
      selected.forEach((key) => {
        (LINE_META[key]?.carriers || []).forEach((c) => carrierSet.add(c));
      });
      const carriers = Array.from(carrierSet);

      if (outCarrierCount) {
        outCarrierCount.textContent = `${carriers.length} matched partners`;
      }

      if (outSelectedList) {
        outSelectedList.textContent = selected.map((k) => LINE_META[k].label).join(' + ');
      }
      if (outTown) outTown.textContent = `${state.town}, OH`;
      if (outGoal) outGoal.textContent = state.goal;

      if (outCarriers) {
        outCarriers.innerHTML = carriers
          .map((c) => `<span class="carrier-chip">${c}</span>`)
          .join('');
      }

      // Match real local agent by Ohio town (or Janet if Galion + single auto/home)
      const agent = AGENTS_BY_TOWN[state.town] || AGENTS_BY_TOWN.Lexington;
      if (outAgentImg) {
        outAgentImg.src = agent.img;
        outAgentImg.alt = agent.name;
      }
      if (outAgentName) outAgentName.textContent = agent.name;
      if (outAgentRole) outAgentRole.textContent = `${agent.role} · ${agent.email}`;

      if (outDedNote) {
        outDedNote.textContent = DEDUCTIBLE_NOTES[state.deductible] || DEDUCTIBLE_NOTES.balanced;
      }

      if (outQuoteLink) {
        const params = new URLSearchParams({
          lines: selected.join(','),
          town: state.town,
          goal: state.goal,
          deductible: state.deductible
        });
        outQuoteLink.setAttribute('href', `quote.html?${params.toString()}#quote-forms`);
      }
    };

    cfgRoot.querySelectorAll('[data-line-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.lineToggle;
        if (state.lines.has(key)) {
          if (state.lines.size === 1) return; // keep at least one selected
          state.lines.delete(key);
        } else {
          state.lines.add(key);
        }
        btn.classList.toggle('is-selected', state.lines.has(key));
        btn.setAttribute('aria-pressed', String(state.lines.has(key)));
        renderBlueprint();
      });
    });

    cfgRoot.querySelectorAll('[data-town-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.town = btn.dataset.townOpt;
        cfgRoot.querySelectorAll('[data-town-opt]').forEach((b) => {
          b.classList.toggle('is-selected', b === btn);
          b.setAttribute('aria-pressed', String(b === btn));
        });
        renderBlueprint();
      });
    });

    cfgRoot.querySelectorAll('[data-goal-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.goal = btn.dataset.goalOpt;
        cfgRoot.querySelectorAll('[data-goal-opt]').forEach((b) => {
          b.classList.toggle('is-selected', b === btn);
          b.setAttribute('aria-pressed', String(b === btn));
        });
        renderBlueprint();
      });
    });

    cfgRoot.querySelectorAll('[data-deductible-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.deductible = btn.dataset.deductibleOpt;
        cfgRoot.querySelectorAll('[data-deductible-opt]').forEach((b) => {
          b.classList.toggle('is-selected', b === btn);
          b.setAttribute('aria-pressed', String(b === btn));
        });
        renderBlueprint();
      });
    });

    renderBlueprint();
  }

  /* ---------- 5. Interactive Module 2: Captive vs. MTIA Comparator ---------- */
  const cmpRoot = document.querySelector('[data-comparator]');
  if (cmpRoot) {
    const SCENARIOS = {
      renewal: {
        captiveTitle: 'One carrier raises rates. You are stuck.',
        captiveMeter: '1 carrier option',
        captiveWidth: '8%',
        captivePoints: [
          'Your captive agent can only quote the single company on their door.',
          'To cut cost, they often suggest raising deductibles or stripping endorsements.',
          'If you leave for a better rate, you lose your agent and start over from scratch.'
        ],
        mtiaTitle: 'We re-shop 20+ carriers. You keep your agent.',
        mtiaMeter: '20+ Ohio partner carriers',
        mtiaWidth: '94%',
        mtiaPoints: [
          'Your Lexington agent compares regional mutuals and national carriers side by side.',
          'We keep your coverage limits intact first — never hollowing out protection just to drop a number.',
          'Even if you switch carriers at renewal, your local MTIA team and service stay the same.'
        ]
      },
      teen: {
        captiveTitle: 'One underwriting appetite for teen drivers & toys.',
        captiveMeter: '1 underwriting rulebook',
        captiveWidth: '10%',
        captivePoints: [
          'Some single-brand carriers heavily penalize newly licensed drivers or boats.',
          'Specialty vehicles (classic cars, ATVs, yachts) often require outside policies anyway.',
          'Harder to coordinate umbrella liability when policies live with different offices.'
        ],
        mtiaTitle: 'Matched to the carrier that welcomes your household.',
        mtiaMeter: 'Personal + Specialty markets',
        mtiaWidth: '92%',
        mtiaPoints: [
          'We match daily drivers, teen drivers, boats, RVs, and classic cars (Hagerty, American Modern, Erie, Safeco, Progressive).',
          'Multi-policy bundling and umbrella underlying limits stay aligned under one Lexington desk.',
          'One phone call when your family adds a vehicle, buys a boat, or changes drivers.'
        ]
      },
      claim: {
        captiveTitle: 'Navigating a storm or roof claim alone with a 1-800 desk.',
        captiveMeter: 'Corporate call center',
        captiveWidth: '14%',
        captivePoints: [
          'Strict roof-age rules or non-renewals after a claim leave you scrambling.',
          'Hard to get an unbiased opinion before deciding whether to open a small claim.',
          'If the carrier drops your home, the captive office cannot place you elsewhere.'
        ],
        mtiaTitle: 'Direct 24/7 carrier claims plus local Ohio advocacy.',
        mtiaMeter: '23 carrier desks + Lexington team',
        mtiaWidth: '96%',
        mtiaPoints: [
          'Instant access to 23 carrier 24/7 claims lines plus advice from our office before you file.',
          'We help you review your deductible and understand the adjuster estimate.',
          'If carrier underwriting tightens later, we have 20+ other partners ready to quote.'
        ]
      },
      business: {
        captiveTitle: 'Generic small-business package with coverage blind spots.',
        captiveMeter: 'Limited commercial classes',
        captiveWidth: '12%',
        captivePoints: [
          'Captive companies frequently decline contractors, trucking, restaurants, or manufacturing.',
          'Tools in transit (inland marine) or commercial umbrella layers get overlooked.',
          'Slow turnaround when a general contractor asks for a certificate of insurance.'
        ],
        mtiaTitle: '10+ commercial sectors placed with specialist carriers.',
        mtiaMeter: '8 commercial lines · SIAA access',
        mtiaWidth: '95%',
        mtiaPoints: [
          'Dedicated placement for contractors, manufacturers, retail, food service, auto dealers, apartments, and trucking.',
          'General liability, commercial auto, property, inland marine, product liability, and employment practices reviewed together.',
          'Fast local help from agents who own businesses in North Central Ohio themselves.'
        ]
      }
    };

    const cTitle = cmpRoot.querySelector('[data-cmp-captive-title]');
    const cMeter = cmpRoot.querySelector('[data-cmp-captive-meter]');
    const cFill = cmpRoot.querySelector('[data-cmp-captive-fill]');
    const cList = cmpRoot.querySelector('[data-cmp-captive-list]');

    const mTitle = cmpRoot.querySelector('[data-cmp-mtia-title]');
    const mMeter = cmpRoot.querySelector('[data-cmp-mtia-meter]');
    const mFill = cmpRoot.querySelector('[data-cmp-mtia-fill]');
    const mList = cmpRoot.querySelector('[data-cmp-mtia-list]');

    const renderScenario = (key) => {
      const s = SCENARIOS[key];
      if (!s) return;
      if (cTitle) cTitle.textContent = s.captiveTitle;
      if (cMeter) cMeter.textContent = s.captiveMeter;
      if (cFill) cFill.style.width = s.captiveWidth;
      if (cList) cList.innerHTML = s.captivePoints.map((p) => `<li>${p}</li>`).join('');

      if (mTitle) mTitle.textContent = s.mtiaTitle;
      if (mMeter) mMeter.textContent = s.mtiaMeter;
      if (mFill) mFill.style.width = s.mtiaWidth;
      if (mList) mList.innerHTML = s.mtiaPoints.map((p) => `<li>${p}</li>`).join('');
    };

    cmpRoot.querySelectorAll('[data-scenario-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        cmpRoot.querySelectorAll('[data-scenario-btn]').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
          b.setAttribute('aria-selected', String(b === btn));
        });
        renderScenario(btn.dataset.scenarioBtn);
      });
    });

    renderScenario('renewal');
  }

  /* ---------- 6. Interactive Module 3: 4-Step Process Console ---------- */
  const stepperRoot = document.querySelector('[data-stepper]');
  if (stepperRoot) {
    const STEPS = {
      '01': {
        bar: 'STEP 01 / INTAKE',
        tag: 'Canopy Connect or 5-Minute Call',
        title: 'Share your current declarations page.',
        rows: [
          ['Fastest method', 'Canopy Connect (~60 sec)', true],
          ['Alternative', 'Manual quote form or phone call', false],
          ['What we verify', 'Current limits, drivers, VINs & roof info', false],
          ['Obligation or fee', '$0.00 · Read-only review', true]
        ],
        ctaText: 'Upload via Canopy Connect →',
        ctaHref: 'https://app.usecanopy.com/c/mtia-insurance',
        external: true
      },
      '02': {
        bar: 'STEP 02 / MARKET SHOP',
        tag: '20+ Independent Carriers',
        title: 'True apples-to-apples rate comparison.',
        rows: [
          ['Carriers reviewed', 'Regional mutuals + national brands', true],
          ['Limits matched', 'Same or stronger dwelling & liability', false],
          ['Discounts checked', 'Home/auto/boat/umbrella bundles', true],
          ['Output', 'Clear side-by-side agent walkthrough', false]
        ],
        ctaText: 'Build your coverage blueprint ↑',
        ctaHref: '#blueprint',
        external: false
      },
      '03': {
        bar: 'STEP 03 / ZERO-GAP SWITCH',
        tag: 'Clean Effective-Date Handoff',
        title: 'We handle the switch paperwork.',
        rows: [
          ['Coverage gap risk', '0 days — dates synced cleanly', true],
          ['Mortgagee / lender', 'Updated directly by our office', false],
          ['Auto ID cards', 'Delivered ready for phone or glovebox', false],
          ['Certificates (COI)', 'Handled locally for commercial clients', true]
        ],
        ctaText: 'Start a quote request →',
        ctaHref: 'quote.html',
        external: false
      },
      '04': {
        bar: 'STEP 04 / ONGOING BACKING',
        tag: 'Lexington, Ohio Office · Est. 2011',
        title: 'Same local team at renewal & claim time.',
        rows: [
          ['Direct office line', '(419) 775-5758 (no national tree)', true],
          ['24/7 claims directory', '23 partner carrier numbers online', false],
          ['Renewal checkups', 'Re-shopped when carrier rates shift', true],
          ['In-person visits', '14 W Main St, Lexington, OH', false]
        ],
        ctaText: 'Meet our 6 local agents →',
        ctaHref: 'agents.html',
        external: false
      }
    };

    const outBar = stepperRoot.querySelector('[data-con-bar]');
    const outTag = stepperRoot.querySelector('[data-con-tag]');
    const outTitle = stepperRoot.querySelector('[data-con-title]');
    const outRows = stepperRoot.querySelector('[data-con-rows]');
    const outCta = stepperRoot.querySelector('[data-con-cta]');

    const renderStep = (num) => {
      const s = STEPS[num];
      if (!s) return;
      if (outBar) outBar.textContent = s.bar;
      if (outTag) outTag.textContent = s.tag;
      if (outTitle) outTitle.textContent = s.title;
      if (outRows) {
        outRows.innerHTML = s.rows
          .map(
            ([k, v, green]) =>
              `<div class="console-row"><span>${k}</span><strong class="${green ? 'is-green' : ''}">${v}</strong></div>`
          )
          .join('');
      }
      if (outCta) {
        outCta.textContent = s.ctaText;
        outCta.setAttribute('href', s.ctaHref);
        if (s.external) {
          outCta.setAttribute('target', '_blank');
          outCta.setAttribute('rel', 'noopener noreferrer');
        } else {
          outCta.removeAttribute('target');
          outCta.removeAttribute('rel');
        }
      }
    };

    stepperRoot.querySelectorAll('[data-step-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stepperRoot.querySelectorAll('[data-step-btn]').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
          b.setAttribute('aria-pressed', String(b === btn));
        });
        renderStep(btn.dataset.stepBtn);
      });
    });

    renderStep('01');
  }

  /* ---------- 7. FAQ Accordion ---------- */
  document.querySelectorAll('[data-faq-trigger]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const isOpen = item.getAttribute('data-open') === 'true';
      item.setAttribute('data-open', String(!isOpen));
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  /* ---------- 8. Canopy Walkthrough Video Modal ---------- */
  const videoModal = document.querySelector('[data-video-modal]');
  const videoFrame = videoModal ? videoModal.querySelector('iframe') : null;
  const videoSrc = 'https://www.youtube.com/embed/hxJgkqlzceE?si=DThyqeq0D7g1pUjA&autoplay=1';

  const openVideo = () => {
    if (!videoModal || !videoFrame) return;
    videoFrame.setAttribute('src', videoSrc);
    videoModal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  };

  const closeVideo = () => {
    if (!videoModal || !videoFrame) return;
    videoModal.classList.remove('is-open');
    videoFrame.setAttribute('src', '');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-open-video]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openVideo();
    });
  });

  if (videoModal) {
    videoModal.querySelectorAll('[data-close-video]').forEach((btn) => btn.addEventListener('click', closeVideo));
    videoModal.addEventListener('click', (e) => {
      if (e.target === videoModal) closeVideo();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && videoModal.classList.contains('is-open')) closeVideo();
    });
  }

  /* ---------- 9. Claims Directory Search + Category Filter (claims.html) ---------- */
  const claimSearch = document.querySelector('[data-claims-search]');
  const claimRows = Array.from(document.querySelectorAll('[data-claim-row]'));
  const claimCount = document.querySelector('[data-claims-count]');
  const claimEmpty = document.querySelector('[data-claims-empty]');
  const claimCatBtns = Array.from(document.querySelectorAll('[data-claim-cat]'));

  if (claimRows.length) {
    let activeCat = 'all';
    const filterClaims = () => {
      const q = (claimSearch ? claimSearch.value : '').trim().toLowerCase();
      let visible = 0;
      claimRows.forEach((row) => {
        const hay = (row.dataset.search || row.textContent || '').toLowerCase();
        const cats = (row.dataset.cats || '').toLowerCase();
        const matchQ = !q || hay.includes(q);
        const matchCat = activeCat === 'all' || cats.includes(activeCat);
        const show = matchQ && matchCat;
        row.style.display = show ? '' : 'none';
        if (show) visible += 1;
      });
      if (claimCount) claimCount.textContent = `${visible} of ${claimRows.length} carriers`;
      if (claimEmpty) claimEmpty.style.display = visible === 0 ? 'block' : 'none';
    };

    if (claimSearch) claimSearch.addEventListener('input', filterClaims);
    claimCatBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.claimCat;
        claimCatBtns.forEach((b) => b.classList.toggle('is-selected', b === btn));
        filterClaims();
      });
    });
  }

  /* ---------- 10. Agents Community Filter (agents.html) ---------- */
  const agentFilterBtns = Array.from(document.querySelectorAll('[data-agent-filter]'));
  const agentRows = Array.from(document.querySelectorAll('[data-agent-area]'));
  if (agentFilterBtns.length && agentRows.length) {
    agentFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const area = btn.dataset.agentFilter;
        agentFilterBtns.forEach((b) => b.classList.toggle('is-selected', b === btn));
        agentRows.forEach((row) => {
          const match = area === 'all' || (row.dataset.agentArea || '').includes(area);
          row.style.display = match ? '' : 'none';
        });
      });
    });
  }

  /* ---------- 11. Quote / Service Tabs + Blueprint URL Pre-Fill (quote.html) ---------- */
  const tabButtons = Array.from(document.querySelectorAll('[data-tab-target]'));
  const tabPanels = Array.from(document.querySelectorAll('[data-tab-panel]'));

  if (tabButtons.length && tabPanels.length) {
    const selectTab = (id) => {
      tabButtons.forEach((b) => {
        const active = b.dataset.tabTarget === id;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      tabPanels.forEach((p) => {
        p.style.display = p.dataset.tabPanel === id ? '' : 'none';
      });
    };

    tabButtons.forEach((btn) => btn.addEventListener('click', () => selectTab(btn.dataset.tabTarget)));

    const hash = window.location.hash.replace('#', '');
    if (hash && tabPanels.some((p) => p.dataset.tabPanel === hash)) {
      selectTab(hash);
    }
  }

  // Pre-fill quote form if arriving from Homepage Blueprint Configurator
  const urlParams = new URLSearchParams(window.location.search);
  const bpLines = urlParams.get('lines');
  if (bpLines) {
    const lineToValue = {
      home: 'Home / Condo / Renters',
      auto: 'Auto / Vehicles',
      commercial: 'Commercial / Business',
      life: 'Life / Annuities',
      boat: 'Watercraft / Toys',
      umbrella: 'Umbrella Liability'
    };
    const keys = bpLines.split(',').filter(Boolean);
    keys.forEach((k) => {
      const val = lineToValue[k];
      if (!val) return;
      const box = document.querySelector(`input[name="Coverage"][value="${val}"]`);
      if (box) box.checked = true;
    });

    const town = urlParams.get('town') || '';
    const goal = urlParams.get('goal') || '';
    const ded = urlParams.get('deductible') || '';
    const notesEl = document.getElementById('q-notes');
    if (notesEl && !notesEl.value) {
      const pieces = [];
      if (town) pieces.push(`Community: ${town}, OH`);
      if (goal) pieces.push(`Primary goal: ${goal}`);
      if (ded) pieces.push(`Deductible preference: ${ded}`);
      notesEl.value = pieces.join(' | ');
    }

    const banner = document.querySelector('[data-bp-imported]');
    if (banner) {
      banner.textContent = `Protection blueprint loaded (${keys.length} ${keys.length === 1 ? 'line' : 'lines'}${town ? ` · ${town}, OH` : ''}). Your coverages are pre-checked below.`;
      banner.classList.add('is-visible');
    }
  }

  document.querySelectorAll('[data-draft-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const lines = [];
      const seen = new Set();

      for (const [key] of fd.entries()) {
        if (seen.has(key)) continue;
        seen.add(key);
        const vals = fd.getAll(key).filter((v) => String(v).trim() !== '');
        if (vals.length) lines.push(`${key}: ${vals.join(', ')}`);
      }

      const subject = form.dataset.subject || 'MTIA Insurance Request';
      const bodyText = lines.join('\n');
      const box = form.parentElement.querySelector('[data-draft-box]');
      const pre = box ? box.querySelector('[data-draft-preview]') : null;
      const mailtoLink = box ? box.querySelector('[data-draft-mailto]') : null;

      if (pre) pre.textContent = bodyText;
      if (mailtoLink) {
        mailtoLink.setAttribute(
          'href',
          `mailto:info@mtiainsurance.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`
        );
      }
      if (box) {
        box.classList.add('is-visible');
        box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });

  /* ---------- 12. Native Dark Editorial Leaflet Map (CartoDB Dark Matter) ---------- */
  const mapNodes = document.querySelectorAll('[data-office-map]');
  if (mapNodes.length && typeof window.L !== 'undefined') {
    const coords = [40.678844, -82.584478];
    mapNodes.forEach((node) => {
      const map = window.L.map(node, {
        center: coords,
        zoom: 15,
        scrollWheelZoom: false
      });

      window.L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors'
      }).addTo(map);

      const pinIcon = window.L.divIcon({
        className: '',
        html: '<div class="mtia-map-pin"></div>',
        iconSize: [22, 22],
        iconAnchor: [11, 11],
        popupAnchor: [0, -14]
      });

      window.L.marker(coords, { icon: pinIcon })
        .addTo(map)
        .bindPopup(
          '<strong style="color:#eef1ec;display:block;margin-bottom:4px;">MTIA Insurance</strong>' +
            '<span style="color:#a6afa7;font-size:12px;">14 W Main St, Lexington, OH 44904<br>(419) 775-5758</span>'
        );
    });
  }
})();
