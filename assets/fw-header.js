/**
 * FASWORLD header — sticky solid chrome, hide on scroll down / reveal on scroll up
 * Mobile drawer portals to document.body so sticky transform cannot trap fixed UI.
 */
(() => {
  const header = document.querySelector('[data-fw-header]');
  if (!header) return;

  const section = header.closest('.fw-header-section') || header;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stickyBehavior = header.dataset.stickyBehavior || 'scroll-up';
  const drawer = header.querySelector('[data-fw-drawer]');
  const openBtn = header.querySelector('[data-fw-drawer-open]');
  const closeBtn = header.querySelector('[data-fw-drawer-close]');
  const triggers = [...header.querySelectorAll('[data-fw-mega-trigger]')];
  const panels = [...header.querySelectorAll('[data-fw-mega-panel]')];

  let lastY = window.scrollY;
  let ticking = false;
  let drawerHome = null;
  let lastFocus = null;
  let focusTrapHandler = null;
  let drawerClosing = false;
  const DRAWER_MS = 420;

  const focusableSelector = [
    'a[href]',
    'button:not([disabled])',
    'textarea:not([disabled])',
    'input:not([disabled])',
    'select:not([disabled])',
    '[tabindex]:not([tabindex="-1"])',
  ].join(',');

  const setHeightVars = () => {
    const headerGroup = document.querySelector('#header-group');
    const headerHeight = header.offsetHeight || 0;
    let groupHeight = headerHeight;

    if (headerGroup) {
      groupHeight = 0;
      [...headerGroup.children].forEach((child) => {
        if (child instanceof HTMLElement) groupHeight += child.offsetHeight;
      });
      if (groupHeight <= 0) groupHeight = headerHeight;
    }

    document.body.style.setProperty('--header-height', `${headerHeight}px`);
    document.body.style.setProperty('--header-group-height', `${groupHeight}px`);
    document.body.style.setProperty('--transparent-header-offset-boolean', '0');
    setStickyOffset();
  };

  const isDrawerOpen = () =>
    Boolean(drawer && !drawer.hasAttribute('hidden') && drawer.classList.contains('is-open'));

  const isPinned = () => {
    if (header.matches(':focus-within')) return true;
    if (isDrawerOpen()) return true;
    if (triggers.some((t) => t.getAttribute('aria-expanded') === 'true')) return true;
    if (document.querySelector('dialog[open]')) return true;
    if (document.querySelector('[popover]:popover-open')) return true;
    if (document.documentElement.classList.contains('shopify-design-mode')) return true;
    return false;
  };

  /** Live top offset for sticky chrome below the header (0 when header is hidden). */
  const setStickyOffset = () => {
    const hidden = header.dataset.fwHeaderState === 'hidden';
    const height = section.offsetHeight || header.offsetHeight || 0;
    document.body.style.setProperty('--fw-sticky-offset', `${hidden ? 0 : height}px`);
  };

  const setState = (state) => {
    if (header.dataset.fwHeaderState === state) return;
    header.dataset.fwHeaderState = state;
    setStickyOffset();
  };

  const onScroll = () => {
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    header.classList.toggle('is-scrolled', y > 8);

    if (stickyBehavior !== 'scroll-up' || reduceMotion) {
      setState('visible');
      lastY = y;
      return;
    }

    if (isPinned() || y < 48) {
      setState('visible');
      lastY = y;
      return;
    }

    const delta = y - lastY;
    if (Math.abs(delta) < 6) return;

    setState(delta > 0 ? 'hidden' : 'visible');
    lastY = y;
  };

  const requestScroll = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      onScroll();
      ticking = false;
    });
  };

  let megaCloseTimer = null;
  const MEGA_CLOSE_MS = 140;
  const canHover = () => window.matchMedia('(hover: hover)').matches;

  const clearMegaClose = () => {
    if (megaCloseTimer == null) return;
    window.clearTimeout(megaCloseTimer);
    megaCloseTimer = null;
  };

  const closeMega = () => {
    clearMegaClose();
    triggers.forEach((t) => t.setAttribute('aria-expanded', 'false'));
    panels.forEach((panel) => {
      panel.hidden = true;
      panel.setAttribute('inert', '');
    });
  };

  const scheduleMegaClose = () => {
    if (!canHover()) return;
    clearMegaClose();
    megaCloseTimer = window.setTimeout(() => {
      megaCloseTimer = null;
      closeMega();
    }, MEGA_CLOSE_MS);
  };

  const openMega = (trigger) => {
    const id = trigger.getAttribute('aria-controls');
    const panel = id ? document.getElementById(id) : null;
    if (!panel) return;

    clearMegaClose();
    triggers.forEach((t) => {
      if (t !== trigger) t.setAttribute('aria-expanded', 'false');
    });
    panels.forEach((item) => {
      if (item === panel) return;
      item.hidden = true;
      item.setAttribute('inert', '');
    });

    trigger.setAttribute('aria-expanded', 'true');
    panel.hidden = false;
    panel.removeAttribute('inert');
    setState('visible');
  };

  const parents = [...header.querySelectorAll('[data-fw-mega-parent]')];

  parents.forEach((parent) => {
    const trigger = parent.querySelector('[data-fw-mega-trigger]');
    if (!(trigger instanceof HTMLElement)) return;

    parent.addEventListener('mouseenter', () => {
      if (canHover()) openMega(trigger);
    });

    parent.addEventListener('mouseleave', () => {
      scheduleMegaClose();
    });
  });

  panels.forEach((panel) => {
    panel.addEventListener('mouseenter', clearMegaClose);
    panel.addEventListener('mouseleave', () => {
      scheduleMegaClose();
    });
  });

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      const open = trigger.getAttribute('aria-expanded') === 'true';
      if (open) closeMega();
      else openMega(trigger);
    });
  });

  const getFocusable = () => {
    if (!drawer) return [];
    return [...drawer.querySelectorAll(focusableSelector)].filter(
      (el) => !el.hasAttribute('disabled') && el.getAttribute('aria-hidden') !== 'true'
    );
  };

  const detachFocusTrap = () => {
    if (!focusTrapHandler) return;
    document.removeEventListener('keydown', focusTrapHandler, true);
    focusTrapHandler = null;
  };

  const attachFocusTrap = () => {
    detachFocusTrap();
    focusTrapHandler = (event) => {
      if (event.key !== 'Tab' || !isDrawerOpen()) return;
      const nodes = getFocusable();
      if (!nodes.length) {
        event.preventDefault();
        return;
      }
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', focusTrapHandler, true);
  };

  const openDrawer = () => {
    if (!drawer || !openBtn || drawerClosing) return;
    closeMega();
    lastFocus = document.activeElement;

    if (!drawerHome) drawerHome = drawer.parentElement;
    if (drawer.parentElement !== document.body) {
      document.body.appendChild(drawer);
    }

    document.documentElement.classList.add('fw-drawer-open');
    section.classList.add('fw-header-section--drawer-open');
    drawer.hidden = false;
    drawer.classList.remove('is-closing');
    drawer.removeAttribute('inert');
    openBtn.setAttribute('aria-expanded', 'true');
    setState('visible');

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        drawer.classList.add('is-open');
      });
    });

    attachFocusTrap();
    (closeBtn || getFocusable()[0])?.focus();
  };

  const closeDrawer = () => {
    if (!drawer || !openBtn || drawerClosing) return;
    if (drawer.hidden && !drawer.classList.contains('is-open')) return;

    drawerClosing = true;
    drawer.classList.remove('is-open');
    drawer.classList.add('is-closing');
    drawer.setAttribute('inert', '');
    openBtn.setAttribute('aria-expanded', 'false');
    detachFocusTrap();

    const finish = () => {
      drawer.hidden = true;
      drawer.classList.remove('is-closing');
      document.documentElement.classList.remove('fw-drawer-open');
      section.classList.remove('fw-header-section--drawer-open');
      drawerClosing = false;

      if (drawerHome && drawer.parentElement !== drawerHome) {
        drawerHome.appendChild(drawer);
      }

      (lastFocus || openBtn)?.focus();
      lastFocus = null;
    };

    const panel = drawer.querySelector('.fw-header__drawer-panel');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !panel) {
      finish();
      return;
    }

    let done = false;
    const onEnd = (event) => {
      if (event.target !== panel || event.propertyName !== 'transform') return;
      if (done) return;
      done = true;
      panel.removeEventListener('transitionend', onEnd);
      finish();
    };
    panel.addEventListener('transitionend', onEnd);
    window.setTimeout(() => {
      if (done) return;
      done = true;
      panel.removeEventListener('transitionend', onEnd);
      finish();
    }, DRAWER_MS + 80);
  };

  openBtn?.addEventListener('click', openDrawer);
  closeBtn?.addEventListener('click', closeDrawer);
  drawer?.addEventListener('click', (event) => {
    if (event.target === drawer) closeDrawer();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (isDrawerOpen()) closeDrawer();
    else closeMega();
  });

  document.addEventListener('click', (event) => {
    if (!header.contains(event.target) && !(drawer && drawer.contains(event.target))) {
      closeMega();
    }
  });

  window.addEventListener('scroll', requestScroll, { passive: true });
  window.addEventListener('resize', setHeightVars);

  if ('ResizeObserver' in window) {
    new ResizeObserver(setHeightVars).observe(header);
  }

  section.setAttribute('data-fw-header-shell', '');

  setHeightVars();
  onScroll();
})();
