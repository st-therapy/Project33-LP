// ファーストビューの相談ボタンと、画面下部の追従ボタンを取得します。
const heroConsultButton = document.querySelector('.hero-cta');
const floatingActions = document.querySelector('.floating-actions');

function updateFloatingActions() {
  if (heroConsultButton && floatingActions) {
    // 元の相談ボタン全体が画面の上へ出たら、追従ボタンを表示します。
    const hasScrolledPastButton = heroConsultButton.getBoundingClientRect().bottom <= 0;
    const isDetailOpen = document.documentElement.classList.contains('service-modal-open');
    floatingActions.hidden = !hasScrolledPastButton || isDetailOpen;
  }
}

if (heroConsultButton && floatingActions) {
  // スクロール中の更新を、画面の描画に合わせてまとめます。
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
  // 詳細ページから「戻る」で帰った場合も、現在の位置に合わせます。
  window.addEventListener('pageshow', scheduleUpdate);
  document.fonts.ready.then(scheduleUpdate);
  updateFloatingActions();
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
    openedFromCard?.focus({ preventScroll: true });
    openedFromCard = null;
    updateFloatingActions();
  });
});
