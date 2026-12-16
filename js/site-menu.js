(() => {
  const body = document.body;
  const isChildrenPage = body.classList.contains('children-page');
  const isTopPage = body.classList.contains('top-page');
  const header = document.querySelector('.header-bar');
  const existingNav = document.querySelector('.header-nav');
  const visibilityTarget = existingNav || header;

  const isAdultPage = !isChildrenPage && (isTopPage || body.classList.contains('faq-body') || body.classList.contains('sub-body'));
  if (isAdultPage) {
    const toggle = document.createElement('button');
    toggle.className = 'site-menu-toggle adult-menu-toggle';
    toggle.type = 'button';
    toggle.setAttribute('aria-label', 'メニューを開く');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', 'site-menu');
    toggle.innerHTML = '<span></span><span></span><span></span>';

    const menu = document.createElement('div');
    menu.className = 'adult-menu-overlay';
    menu.id = 'site-menu';
    menu.hidden = true;
    menu.setAttribute('role', 'dialog');
    menu.setAttribute('aria-modal', 'true');
    menu.setAttribute('aria-label', 'メインメニュー');
    menu.innerHTML = `
      <div class="adult-menu-panel">
        <div class="adult-menu-header">
          <a class="adult-menu-brand" href="#top"><img src="assets/logo.png" alt=""><span>在宅ケア自費サポート<small>おとなのご相談</small></span></a>
          <div class="adult-menu-heading"><span>MAIN MENU</span><span>メニュー</span></div>
          <button class="adult-menu-close" type="button" aria-label="メニューを閉じる"><span aria-hidden="true">×</span></button>
        </div>
        <div class="adult-menu-content">
          <nav class="adult-menu-main" aria-label="メインメニュー項目">
            <a href="index.html#top"><span class="adult-menu-arrow" aria-hidden="true">›</span><span>TOP<small>トップページ</small></span></a>
            <a href="index.html#wish"><span class="adult-menu-arrow" aria-hidden="true">›</span><span>WISH<small>ご相談内容・ご希望</small></span></a>
            <div class="adult-menu-branch"><a href="index.html#service"><span class="adult-menu-arrow" aria-hidden="true">›</span><span>SERVICE<small>サービス</small></span></a><button class="adult-menu-branch-toggle" type="button" aria-label="サービス詳細を開く" aria-expanded="false">⌄</button>
            <ol class="adult-menu-subitems" hidden>
              <li><a href="detail-1.html" data-menu-service="1"><span>01</span>ことば・コミュニケーション</a></li><li><a href="detail-2.html" data-menu-service="2"><span>02</span>食べること・飲み込むこと</a></li><li><a href="detail-3.html" data-menu-service="3"><span>03</span>からだの動き・働き・痛み</a></li><li><a href="detail-4.html" data-menu-service="4"><span>04</span>脳の機能・復職・家事・趣味</a></li><li><a href="detail-5.html" data-menu-service="5"><span>05</span>退院後の日常</a></li><li><a href="detail-6.html" data-menu-service="6"><span>06</span>家族の介護・ケア</a></li>
            </ol></div>
            <a href="index.html#about"><span class="adult-menu-arrow" aria-hidden="true">›</span><span>ABOUT<small>私について</small></span></a>
            <a href="index.html#price"><span class="adult-menu-arrow" aria-hidden="true">›</span><span>FLOW<small>ご利用の流れ</small></span></a>
            <div class="adult-menu-branch"><a href="index.html#faq"><span class="adult-menu-arrow" aria-hidden="true">›</span><span>FAQ<small>よくあるご質問</small></span></a><button class="adult-menu-branch-toggle" type="button" aria-label="よくある質問の詳細を開く" aria-expanded="false">⌄</button>
            <ol class="adult-menu-subitems" hidden>
              <li><a href="faq-1.html"><span>01</span>ご相談・お支払いについて</a></li><li><a href="faq-2.html"><span>02</span>ことば・コミュニケーションについて</a></li><li><a href="faq-3.html"><span>03</span>食べる・飲み込むことについて</a></li><li><a href="faq-4.html"><span>04</span>からだ・退院後の暮らしについて</a></li><li><a href="faq-5.html"><span>05</span>ご家族・介護について</a></li>
            </ol></div>
            <a href="index.html#contact"><span class="adult-menu-arrow" aria-hidden="true">›</span><span>CONTACT<small>お問い合わせ</small></span></a>
            <a class="adult-menu-children" href="children.html"><span class="adult-menu-arrow" aria-hidden="true">›</span><span>こども版ホームページ</span></a>
          </nav>
        </div>
        <div class="adult-menu-contact">
          <p class="adult-menu-contact-label">まずは20分無料で相談する</p>
          <a class="adult-menu-line" href="https://lin.ee/oxlg8wX"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5c-5.25 0-9.5 3.4-9.5 7.6 0 3.75 3.38 6.88 7.95 7.5.31.04.72.18.83.44.1.24.06.61.03.85l-.13.8c-.04.24-.19.92.82.5 1.01-.41 5.48-3.23 7.47-5.53 1.36-1.5 2.03-3.02 2.03-4.56 0-4.2-4.25-7.6-9.5-7.6Z"/><path d="M8.3 7.3v5.2m0 0h2.1m-2.1-2.6h1.7m3.5 2.6V7.3l2.9 5.2V7.3"/></svg><span>LINE</span></a>
          <a class="adult-menu-phone" href="tel:08060774094"><img src="assets/icon-phone.png" alt=""><span>電話</span></a>
        </div>
      </div>`;

    const closeButton = menu.querySelector('.adult-menu-close');
    menu.querySelectorAll('.adult-menu-branch-toggle').forEach((button) => button.addEventListener('click', () => {
      const list = button.parentElement.querySelector('.adult-menu-subitems');
      const expanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!expanded));
      button.setAttribute('aria-label', `${button.parentElement.querySelector('a span:nth-child(2)').childNodes[0].textContent.trim()}詳細を${expanded ? '開く' : '閉じる'}`);
      list.hidden = expanded;
    }));
    menu.querySelectorAll('[data-menu-service]').forEach((link) => link.addEventListener('click', (event) => {
      if (!isTopPage) return;
      const card = document.querySelector(`[data-service-dialog="service-detail-${link.dataset.menuService}"]`);
      if (!card) return;
      event.preventDefault(); closeAdultMenu({ restoreScroll: false }); card.click();
    }));
    const focusableSelector = 'a[href], button:not([disabled])';
    let savedScrollY = 0;
    let oldBodyPosition = '';
    let oldBodyTop = '';
    let oldBodyWidth = '';

    function closeAdultMenu({ restoreFocus = false, restoreScroll = true } = {}) {
      if (menu.hidden) return;
      menu.hidden = true;
      toggle.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'メニューを開く');
      document.documentElement.classList.remove('adult-menu-open');
      body.style.position = oldBodyPosition;
      body.style.top = oldBodyTop;
      body.style.width = oldBodyWidth;
      if (restoreScroll) window.scrollTo(0, savedScrollY);
      if (restoreFocus) toggle.focus({ preventScroll: true });
    }

    function openAdultMenu() {
      // A service dialog and the navigation modal must never be open together.
      document.querySelectorAll('.service-dialog[open]').forEach((dialog) => {
        dialog.dataset.skipReturnFocus = 'true';
        dialog.close();
      });
      savedScrollY = window.scrollY;
      oldBodyPosition = body.style.position;
      oldBodyTop = body.style.top;
      oldBodyWidth = body.style.width;
      body.style.position = 'fixed';
      body.style.top = `-${savedScrollY}px`;
      body.style.width = '100%';
      document.documentElement.classList.add('adult-menu-open');
      menu.hidden = false;
      toggle.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'メニューを閉じる');
      closeButton.focus({ preventScroll: true });
    }

    toggle.addEventListener('click', () => menu.hidden ? openAdultMenu() : closeAdultMenu({ restoreFocus: true }));
    closeButton.addEventListener('click', () => closeAdultMenu({ restoreFocus: true }));
    menu.addEventListener('click', (event) => {
      if (event.target === menu) closeAdultMenu({ restoreFocus: true });
      const link = event.target.closest('a[href]');
      if (!link) return;
      const destination = new URL(link.href, window.location.href);
      if (destination.origin === window.location.origin && destination.pathname === window.location.pathname && destination.hash) {
        event.preventDefault();
        const target = document.querySelector(destination.hash);
        closeAdultMenu({ restoreScroll: false });
        if (target) {
          history.pushState(null, '', destination.hash);
          target.scrollIntoView({ behavior: 'instant', block: 'start' });
          target.setAttribute('tabindex', '-1');
          target.focus({ preventScroll: true });
        }
      } else {
        closeAdultMenu({ restoreScroll: false });
      }
    });
    menu.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeAdultMenu({ restoreFocus: true });
      }
      if (event.key !== 'Tab') return;
      const items = Array.from(menu.querySelectorAll(focusableSelector));
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    toggle.classList.add('is-visible');
    body.append(toggle, menu);
    return;
  }
  const sectionLinks = existingNav
    ? Array.from(existingNav.querySelectorAll('a'), (link) => ({
        label: link.textContent.trim(),
        href: isTopPage ? link.getAttribute('href') : `index.html${link.hash}`,
      }))
    : [
        { label: 'ご相談内容', href: 'index.html#service' },
        { label: '私について', href: 'index.html#about' },
        { label: '料金・ご利用の流れ', href: 'index.html#price' },
        { label: 'よくあるご質問', href: 'index.html#faq' },
      ];

  const switchLink = document.querySelector('.header-consult.header-child');
  const switchHref = switchLink?.getAttribute('href') || (isChildrenPage ? 'index.html' : 'children.html');
  const switchLabel = switchLink
    ? switchLink.textContent.replace(/\s+/g, ' ').trim()
    : (isChildrenPage ? 'おとなのご相談はこちら' : 'お子さまのご相談はこちら');

  const toggle = document.createElement('button');
  toggle.className = 'site-menu-toggle';
  toggle.type = 'button';
  toggle.setAttribute('aria-label', 'メニューを開く');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', 'site-menu');
  toggle.innerHTML = '<span></span><span></span><span></span>';

  const menu = document.createElement('nav');
  menu.className = 'site-menu';
  menu.id = 'site-menu';
  menu.setAttribute('aria-label', 'ページメニュー');
  menu.hidden = true;

  [...sectionLinks, { label: switchLabel, href: switchHref, isSwitch: true }].forEach((item) => {
    const link = document.createElement('a');
    link.href = item.href;
    link.textContent = item.label;
    if (item.isSwitch) link.className = 'site-menu-switch';
    menu.append(link);
  });

  body.append(toggle, menu);

  function closeMenu({ restoreFocus = false } = {}) {
    menu.hidden = true;
    toggle.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'メニューを開く');
    if (restoreFocus) toggle.focus();
  }

  toggle.addEventListener('click', () => {
    const willOpen = menu.hidden;
    menu.hidden = !willOpen;
    toggle.classList.toggle('is-open', willOpen);
    toggle.setAttribute('aria-expanded', String(willOpen));
    toggle.setAttribute('aria-label', willOpen ? 'メニューを閉じる' : 'メニューを開く');
    if (willOpen) menu.querySelector('a')?.focus();
  });

  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });

  document.addEventListener('click', (event) => {
    if (!menu.hidden && !menu.contains(event.target) && !toggle.contains(event.target)) closeMenu();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !menu.hidden) closeMenu({ restoreFocus: true });
  });

  let updateScheduled = false;
  function updateVisibility() {
    updateScheduled = false;
    const shouldShow = !visibilityTarget || visibilityTarget.getBoundingClientRect().bottom <= 0;
    toggle.classList.toggle('is-visible', shouldShow);
    if (!shouldShow) closeMenu();
  }

  function scheduleVisibilityUpdate() {
    if (updateScheduled) return;
    updateScheduled = true;
    window.requestAnimationFrame(updateVisibility);
  }

  window.addEventListener('scroll', scheduleVisibilityUpdate, { passive: true });
  window.addEventListener('resize', scheduleVisibilityUpdate);
  window.addEventListener('pageshow', scheduleVisibilityUpdate);
  updateVisibility();
})();
