// FIRST VIEWから独立した成人版の固定相談導線です。
const heroConsultButton = document.querySelector('.hero-cta');
const floatingActions = document.querySelector('.floating-actions');
const isAdultHomepage = document.body.matches('.top-page:not(.children-page)');
const backToTop = isAdultHomepage ? document.querySelector('.back-to-top') : null;

if (backToTop) {
  backToTop.addEventListener('click', () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.querySelector('.header-bar .brand-link')?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, left: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
  });
}

function updateFloatingActions() {
  if (!floatingActions) return;
  const isDetailOpen = document.documentElement.classList.contains('service-modal-open');
  if (isAdultHomepage) {
    floatingActions.hidden = isDetailOpen;
    // Reserve only the CTA's actual height in the adult first view.
    // Keep the last measured space while a modal temporarily hides the CTA.
    const hero = document.querySelector('.hero');
    if (hero && !floatingActions.hidden && floatingActions.offsetHeight > 0) {
      hero.style.setProperty('--hero-cta-space', `${Math.ceil(floatingActions.offsetHeight) + 16}px`);
    }
    if (backToTop) {
      backToTop.hidden = window.scrollY < 300 || isDetailOpen ||
        document.documentElement.classList.contains('adult-menu-open');
      if (floatingActions.offsetHeight > 0) {
        backToTop.style.setProperty('--back-to-top-offset', `${Math.ceil(floatingActions.offsetHeight) + 12}px`);
      }
    }
    return;
  }
  if (heroConsultButton) {
    const hasScrolledPastButton = heroConsultButton.getBoundingClientRect().bottom <= 0;
    floatingActions.hidden = !hasScrolledPastButton || isDetailOpen;
  }
}

if (floatingActions) {
  let updateScheduled = false;
  function scheduleUpdate() {
    if (updateScheduled) return;
    updateScheduled = true;
    window.requestAnimationFrame(() => {
      updateFloatingActions();
      updateScheduled = false;
    });
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('pageshow', scheduleUpdate);
  document.fonts.ready.then(scheduleUpdate);
  if (isAdultHomepage && typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(scheduleUpdate).observe(floatingActions);
  }
  updateFloatingActions();
}
if (isAdultHomepage) {
  const fixedLine = floatingActions?.querySelector('.floating-line');
  if (fixedLine) {
    const motionAllowed = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (motionAllowed) {
      fixedLine.addEventListener('pointerenter', () => {
        fixedLine.classList.remove('has-initial-glow');
      });

      // One initial glow, then two more at ten-second intervals. Menu and modal
      // open/close events do not restart this page-load schedule.
      [10000, 20000, 30000].forEach((delay) => {
        window.setTimeout(() => {
          if (fixedLine.matches(':hover')) return;
          fixedLine.classList.remove('has-initial-glow');
          void fixedLine.offsetWidth;
          fixedLine.classList.add('has-initial-glow');
        }, delay);
      });
    }
  }
}
// カードの data-service-dialog と、詳細枠の id を同じ名前で結び付けます。
const serviceCards = document.querySelectorAll('[data-service-dialog]');
const serviceDialogs = document.querySelectorAll('.service-dialog');
let openedFromCard = null;
let savedScrollPosition = { left: 0, top: 0 };
let pendingServiceDialog = null;

serviceCards.forEach((card) => {
  const dialog = document.getElementById(card.dataset.serviceDialog);
  // 対応していないブラウザーでは、従来の詳細ページへのリンクを使います。
  if (!dialog || typeof dialog.showModal !== 'function') return;

  card.addEventListener('click', (event) => {
    // Ctrl / Command + クリックなど「別タブで開く」の操作はそのまま使えます。
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    openedFromCard = card;
    savedScrollPosition = { left: window.scrollX, top: window.scrollY };
    dialog.showModal();
    document.documentElement.classList.add('service-modal-open');
    dialog.querySelector('.service-dialog-content').scrollTop = 0;
    updateFloatingActions();
  });
});

serviceDialogs.forEach((dialog) => {
  const closeButton = dialog.querySelector('.service-dialog-close');
  closeButton.setAttribute('aria-label', '閉じる');
  closeButton.innerHTML = '<span aria-hidden="true">×</span>';
  const current = Number(dialog.id.split('-').pop());
  const article = dialog.querySelector('.detail-panel');
  const nav = document.createElement('nav');
  nav.className = 'service-dialog-pagination';
  nav.setAttribute('aria-label', 'サービスの移動');
  nav.innerHTML = `<button type="button" data-service-index="${current === 1 ? 6 : current - 1}" aria-label="前のサービス">← <span></span></button><button type="button" data-service-index="${current === 6 ? 1 : current + 1}" aria-label="次のサービス"><span></span> →</button>`;
  nav.querySelectorAll('button').forEach((button) => {
    const targetIndex = Number(button.dataset.serviceIndex);
    const title = document.querySelector(`#service-detail-${targetIndex} .banner-title h2`);
    button.querySelector('span').textContent = title?.textContent.replace(/\s+/g, ' ').trim() || '';
    button.addEventListener('click', () => {
      const targetDialog = document.getElementById(`service-detail-${targetIndex}`);
      pendingServiceDialog = targetDialog;
      dialog.close();
    });
  });
  article.append(nav);
  closeButton.addEventListener('click', () => {
    dialog.close();
  });

  // 「× 閉じる」と Esc キーの両方で、同じ後片付けを行います。
  dialog.addEventListener('close', () => {
    if (pendingServiceDialog) {
      const nextDialog = pendingServiceDialog;
      pendingServiceDialog = null;
      nextDialog.showModal();
      document.documentElement.classList.add('service-modal-open');
      nextDialog.querySelector('.service-dialog-content').scrollTop = 0;
      nextDialog.querySelector('.service-dialog-close').focus({ preventScroll: true });
      updateFloatingActions();
      return;
    }
    document.documentElement.classList.remove('service-modal-open');
    window.scrollTo({ ...savedScrollPosition, behavior: 'instant' });
    const shouldRestoreFocus = dialog.dataset.skipReturnFocus !== 'true';
    delete dialog.dataset.skipReturnFocus;
    if (shouldRestoreFocus) openedFromCard?.focus({ preventScroll: true });
    openedFromCard = null;
    updateFloatingActions();
  });
});

document.querySelectorAll('.faq-question').forEach((button) => {
  button.addEventListener('click', () => {
    const answer = document.getElementById(button.getAttribute('aria-controls'));
    const expanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!expanded));
    answer.hidden = expanded;
    button.querySelector('.faq-disclosure').textContent = expanded ? '＋' : '－';
  });
});
