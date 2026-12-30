/* ==========================================================================
   MTIA Insurance — Interactive Controls
   Mobile menu, Coverage Explorer Ledger, FAQ Accordion, Claims Search,
   Canopy Video Modal, and Honest Quote/Service Mailto Draft Builder
   ========================================================================== */

(function () {
  'use strict';

  /* 1. Mobile Navigation Drawer */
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

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });
  }

  /* 2. Interactive Coverage Ledger (Home) */
  const ledgerRoot = document.querySelector('[data-coverage-ledger]');
  if (ledgerRoot) {
    const rows = Array.from(ledgerRoot.querySelectorAll('[data-ledger-row]'));
    const outName = ledgerRoot.querySelector('[data-ledger-name]');
    const outDetail = ledgerRoot.querySelector('[data-ledger-detail]');
    const outTag = ledgerRoot.querySelector('[data-ledger-tag]');
    const outGiant = ledgerRoot.querySelector('[data-ledger-giant]');
    const outSummary = ledgerRoot.querySelector('[data-ledger-summary]');
    const outCarriers = ledgerRoot.querySelector('[data-ledger-carriers]');

    const activateRow = (row) => {
      rows.forEach((r) => {
        const active = r === row;
        r.classList.toggle('is-active', active);
        r.setAttribute('aria-pressed', String(active));
      });

      if (outName) outName.textContent = row.dataset.name || '';
      if (outDetail) outDetail.textContent = row.dataset.detail || '';
      if (outTag) outTag.textContent = row.dataset.tag || '';
      if (outGiant) outGiant.textContent = row.dataset.giant || '';
      if (outSummary) outSummary.textContent = row.dataset.summary || '';

      if (outCarriers) {
        const list = (row.dataset.carriers || '').split('|').filter(Boolean);
        outCarriers.innerHTML = list
          .map((item) => `<span class="carrier-chip">${item.trim()}</span>`)
          .join('');
      }
    };

    rows.forEach((row) => {
      row.addEventListener('click', () => activateRow(row));
    });
  }

  /* 3. FAQ Accordion */
  document.querySelectorAll('[data-faq-trigger]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const isOpen = item.getAttribute('data-open') === 'true';
      item.setAttribute('data-open', String(!isOpen));
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  /* 4. Canopy Walkthrough Video Modal */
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
    videoModal.querySelectorAll('[data-close-video]').forEach((btn) => {
      btn.addEventListener('click', closeVideo);
    });
    videoModal.addEventListener('click', (e) => {
      if (e.target === videoModal) closeVideo();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && videoModal.classList.contains('is-open')) {
        closeVideo();
      }
    });
  }

  /* 5. Live Claims Directory Search (claims.html) */
  const claimSearch = document.querySelector('[data-claims-search]');
  const claimRows = Array.from(document.querySelectorAll('[data-claim-row]'));
  const claimCount = document.querySelector('[data-claims-count]');
  const claimEmpty = document.querySelector('[data-claims-empty]');

  if (claimSearch && claimRows.length) {
    const filterClaims = () => {
      const q = claimSearch.value.trim().toLowerCase();
      let visible = 0;
      claimRows.forEach((row) => {
        const hay = (row.dataset.search || row.textContent || '').toLowerCase();
        const match = !q || hay.includes(q);
        row.style.display = match ? '' : 'none';
        if (match) visible += 1;
      });
      if (claimCount) {
        claimCount.textContent = `${visible} of ${claimRows.length} carriers`;
      }
      if (claimEmpty) {
        claimEmpty.style.display = visible === 0 ? 'block' : 'none';
      }
    };
    claimSearch.addEventListener('input', filterClaims);
  }

  /* 6. Quote / Service Tabs & Honest Email Draft Composer (quote.html) */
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

    tabButtons.forEach((btn) => {
      btn.addEventListener('click', () => selectTab(btn.dataset.tabTarget));
    });

    // Support URL hash e.g. quote.html#service
    const hash = window.location.hash.replace('#', '');
    if (hash && tabPanels.some((p) => p.dataset.tabPanel === hash)) {
      selectTab(hash);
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
        if (vals.length) {
          lines.push(`${key}: ${vals.join(', ')}`);
        }
      }

      const subject = form.dataset.subject || 'MTIA Insurance Request';
      const bodyText = lines.join('\n');
      const box = form.parentElement.querySelector('[data-draft-box]');
      const pre = box ? box.querySelector('[data-draft-preview]') : null;
      const mailtoLink = box ? box.querySelector('[data-draft-mailto]') : null;

      if (pre) pre.textContent = bodyText;
      if (mailtoLink) {
        const href = `mailto:info@mtiainsurance.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
        mailtoLink.setAttribute('href', href);
      }
      if (box) {
        box.classList.add('is-visible');
        box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });
})();
