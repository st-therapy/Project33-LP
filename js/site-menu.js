(() => {
  const body = document.body;
  const isChildrenPage = body.classList.contains('children-page');
  const isTopPage = body.classList.contains('top-page');
  const header = document.querySelector('.header-bar');
  const existingNav = document.querySelector('.header-nav');
  const visibilityTarget = existingNav || header;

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
