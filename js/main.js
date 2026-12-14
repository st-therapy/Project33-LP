// FIRST VIEWから独立した成人版の固定相談導線です。
const heroConsultButton = document.querySelector('.hero-cta');
const floatingActions = document.querySelector('.floating-actions');
const isAdultHomepage = document.body.matches('.top-page:not(.children-page)');

function updateFloatingActions() {
  if (!floatingActions) return;
  const isDetailOpen = document.documentElement.classList.contains('service-modal-open');
  if (isAdultHomepage) {
    floatingActions.hidden = isDetailOpen;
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
  dialog.querySelector('.service-dialog-close').addEventListener('click', () => {
    dialog.close();
  });

  // 「× 閉じる」と Esc キーの両方で、同じ後片付けを行います。
  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('service-modal-open');
    window.scrollTo({ ...savedScrollPosition, behavior: 'instant' });
    const shouldRestoreFocus = dialog.dataset.skipReturnFocus !== 'true';
    delete dialog.dataset.skipReturnFocus;
    if (shouldRestoreFocus) openedFromCard?.focus({ preventScroll: true });
    openedFromCard = null;
    updateFloatingActions();
  });
});
