const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];

/* ---------- Apparitions au scroll ---------- */
const io = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('is-in');
      io.unobserve(e.target);
    }
  },
  { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
);
$$('[data-reveal], .img-reveal, [data-bars]').forEach((el) => (reduce ? el.classList.add('is-in') : io.observe(el)));

/* ---------- Compteur ---------- */
const fmt = new Intl.NumberFormat('fr-FR');
$$('[data-count]').forEach((el) => {
  const target = Number(el.dataset.count);
  if (reduce || !target) return;
  const run = () => {
    const t0 = performance.now();
    const dur = 1800;
    const tick = (t: number) => {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = fmt.format(Math.round(target * (1 - Math.pow(1 - p, 3)))).replace(/\s/g, ' ');
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  setTimeout(run, 900);
});

/* ---------- En-tête ---------- */
const header = document.querySelector<HTMLElement>('[data-header]');
if (header) {
  let lastY = scrollY;
  const onScroll = () => {
    const y = scrollY;
    header.toggleAttribute('data-scrolled', y > 40);
    // Masque l'en-tête en descendant, le réaffiche en remontant
    const busy = header.hasAttribute('data-drawer') || !!document.querySelector('[data-mega][data-open]');
    if (!busy && Math.abs(y - lastY) > 6) header.toggleAttribute('data-hidden', y > lastY && y > 400);
    lastY = y;
  };
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

  const items = $$('[data-menu-item]', header);
  const backdrop = document.querySelector<HTMLElement>('[data-backdrop]');
  const desktop = matchMedia('(min-width: 1100px)');
  let closeTimer: number | undefined;

  const closeAll = () => {
    items.forEach((it) => {
      it.dataset.open = 'false';
      it.querySelector('[data-menu-trigger]')?.setAttribute('aria-expanded', 'false');
      document.getElementById(it.querySelector('[data-menu-trigger]')?.getAttribute('aria-controls') ?? '')?.removeAttribute('data-open');
    });
    if (backdrop && !header.hasAttribute('data-drawer')) backdrop.removeAttribute('data-open');
  };
  const open = (it: HTMLElement) => {
    closeAll();
    const trig = it.querySelector('[data-menu-trigger]');
    if (!trig) return;
    it.dataset.open = 'true';
    trig.setAttribute('aria-expanded', 'true');
    document.getElementById(trig.getAttribute('aria-controls') ?? '')?.setAttribute('data-open', '');
    backdrop?.setAttribute('data-open', '');
  };

  items.forEach((it) => {
    const trig = it.querySelector<HTMLElement>('[data-menu-trigger]');
    if (!trig) return;
    it.addEventListener('pointerenter', (e) => {
      if (!desktop.matches || (e as PointerEvent).pointerType === 'touch') return;
      clearTimeout(closeTimer);
      open(it);
    });
    it.addEventListener('pointerleave', (e) => {
      if (!desktop.matches || (e as PointerEvent).pointerType === 'touch') return;
      closeTimer = window.setTimeout(closeAll, 180);
    });
    trig.addEventListener('click', () => (trig.getAttribute('aria-expanded') === 'true' ? closeAll() : open(it)));
  });
  document.querySelectorAll('[data-mega]').forEach((m) => {
    m.addEventListener('pointerenter', () => clearTimeout(closeTimer));
    m.addEventListener('pointerleave', () => desktop.matches && (closeTimer = window.setTimeout(closeAll, 180)));
  });
  addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    closeAll();
    setDrawer(false);
  });
  document.addEventListener('click', (e) => {
    if (!(e.target as Element).closest('[data-header], [data-mega]')) closeAll();
  });
  backdrop?.addEventListener('click', () => {
    closeAll();
    setDrawer(false);
  });

  /* Menu mobile */
  const burger = header.querySelector<HTMLElement>('[data-burger]');
  const drawer = document.querySelector<HTMLElement>('[data-drawer]');
  function setDrawer(on: boolean) {
    if (!burger || !drawer) return;
    burger.setAttribute('aria-expanded', String(on));
    header!.toggleAttribute('data-open', on);
    drawer.toggleAttribute('data-open', on);
    backdrop?.toggleAttribute('data-open', on);
    header!.toggleAttribute('data-drawer', on);
    document.documentElement.style.overflow = on ? 'hidden' : '';
  }
  burger?.addEventListener('click', () => setDrawer(burger.getAttribute('aria-expanded') !== 'true'));
  drawer?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setDrawer(false)));
  desktop.addEventListener('change', () => {
    closeAll();
    setDrawer(false);
  });
}

/* ---------- Solutions : aperçu au survol ---------- */
$$('[data-solutions]').forEach((root) => {
  const rows = $$('[data-row]', root);
  const previews = $$('[data-preview]', root);
  const activate = (i: number) => {
    rows.forEach((r, k) => (r.dataset.active = String(k === i)));
    previews.forEach((p, k) => (p.dataset.active = String(k === i)));
  };
  rows.forEach((r, i) => {
    r.addEventListener('pointerenter', () => activate(i));
    r.addEventListener('focusin', () => activate(i));
  });
});

/* ---------- Lecteur podcast (démo visuelle) ---------- */
document.querySelector<HTMLButtonElement>('[data-play]')?.addEventListener('click', (e) => {
  const b = e.currentTarget as HTMLButtonElement;
  b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
});

/* ---------- Newsletter (aucun envoi : à brancher) ---------- */
document.querySelector<HTMLFormElement>('[data-newsletter]')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.currentTarget as HTMLFormElement;
  const msg = f.querySelector<HTMLElement>('[data-msg]')!;
  if (!f.checkValidity()) {
    f.reportValidity();
    return;
  }
  msg.textContent = 'Merci ! Votre inscription a bien été prise en compte.';
  f.reset();
});

/* ---------- Parallaxe (repli JS si scroll-driven CSS absent) ---------- */
if (!reduce && !CSS.supports('animation-timeline: view()')) {
  const els = $$<HTMLElement>('.parallax');
  const upd = () => {
    for (const el of els) {
      const r = el.getBoundingClientRect();
      const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      el.style.transform = `translateY(${(p * -24).toFixed(1)}px) scale(1.1)`;
    }
  };
  addEventListener('scroll', upd, { passive: true });
  upd();
}
