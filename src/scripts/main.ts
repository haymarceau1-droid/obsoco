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
  { rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
);
/* Éléments collés au bas de page : pas de marge, sinon ils ne s'affichent jamais */
const ioEnd = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('is-in');
      ioEnd.unobserve(e.target);
    }
  },
  { threshold: 0.1 },
);
$$('.credit').forEach((el) => ioEnd.observe(el));
/* Découpe des titres en mots */
const splitWords = (root: HTMLElement) => {
  let i = 0;
  const walk = (node: Node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        (n.textContent ?? '').split(/([ \t\n]+)/).forEach((t) => {
          if (!t) return;
          if (/^[ \t\n]+$/.test(t)) return void frag.append(' ');
          const w = document.createElement('span');
          w.className = 'w';
          const inner = document.createElement('span');
          inner.style.setProperty('--wi', String(i++));
          inner.textContent = t;
          w.append(inner);
          frag.append(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) walk(n);
    });
  };
  walk(root);
};
if (!reduce) $$('h2[data-reveal]').forEach((h) => { h.setAttribute('data-split', ''); splitWords(h); });

$$('[data-reveal], .img-reveal, [data-bars], .block').forEach((el) => (reduce ? el.classList.add('is-in') : io.observe(el)));

/* ---------- Compteur ---------- */
const fmt = new Intl.NumberFormat('fr-FR');
$$('[data-count]').forEach((el) => {
  const target = Number(el.dataset.count);
  if (reduce || !target) return;
  el.textContent = '0';
  const run = () => {
    const t0 = performance.now();
    const dur = 2800;
    const tick = (t: number) => {
      const p = Math.min(Math.max((t - t0) / dur, 0), 1);
      el.textContent = fmt.format(Math.round(target * (1 - Math.pow(1 - p, 3)))).replace(/\s/g, ' ');
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  setTimeout(run, 1600);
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


/* ---------- Barres du footer : respiration + réaction au curseur ---------- */
const barsEl = document.querySelector<HTMLElement>('[data-bars]');
if (barsEl && !reduce) {
  const bars = $$<HTMLElement>('i', barsEl);
  let visible = false;
  let started = false;
  let mouseX = -1;
  let influence = 0;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0 }).observe(barsEl);
  const zone = barsEl.closest<HTMLElement>('[data-footer]') ?? barsEl;
  zone.addEventListener('pointermove', (e) => {
    const r = barsEl.getBoundingClientRect();
    mouseX = (e as PointerEvent).clientX - r.left;
    influence = 1;
  });
  zone.addEventListener('pointerleave', () => (influence = 0));
  let smooth = 0;
  const loop = (t: number) => {
    requestAnimationFrame(loop);
    if (!visible || !started) return;
    smooth += (influence - smooth) * 0.05;
    bars.forEach((b, i) => {
      if (getComputedStyle(b).display === 'none') return;
      const wave = Math.sin(t * 0.0009 + i * 0.6) * 0.5 + Math.sin(t * 0.0005 + i * 1.3) * 0.5;
      const cx = b.offsetLeft + b.offsetWidth / 2;
      const d = Math.abs(cx - mouseX) / 180;
      const near = Math.exp(-d * d) * smooth;
      b.style.setProperty('--s', (1 + wave * 0.06 + near * 0.26).toFixed(4));
      b.style.setProperty('--a', (near).toFixed(3));
    });
  };
  requestAnimationFrame(loop);
  // démarre la respiration une fois l'entrée terminée
  new MutationObserver(() => {
    if (barsEl.classList.contains('is-in')) setTimeout(() => (started = true), 3200);
  }).observe(barsEl, { attributes: true, attributeFilter: ['class'] });
}

/* ---------- Publications : filtre par type ---------- */
document.querySelectorAll<HTMLElement>('[data-filterable]').forEach((root) => {
  const pills = $$<HTMLButtonElement>('[data-filter]', root);
  const items = $$<HTMLElement>('[data-rowlist] > li', root);
  const empty = root.querySelector<HTMLElement>('[data-empty]');
  pills.forEach((p) =>
    p.addEventListener('click', () => {
      const f = p.dataset.filter ?? 'Tout';
      pills.forEach((x) => x.setAttribute('aria-pressed', String(x === p)));
      let n = 0;
      items.forEach((li) => {
        const show = f === 'Tout' || li.dataset.type === f;
        li.hidden = !show;
        if (show) n++;
      });
      if (empty) empty.hidden = n > 0;
    }),
  );
});

/* ---------- Formulaire de contact (aucun envoi : à brancher) ---------- */
document.querySelector<HTMLFormElement>('[data-contact]')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.currentTarget as HTMLFormElement;
  if (!f.checkValidity()) return void f.reportValidity();
  f.querySelector<HTMLElement>('[data-msg]')!.textContent = 'Merci ! Votre message a bien été pris en compte.';
  f.reset();
});


/* ---------- Vidéo du hero : pause hors écran / mouvement réduit ---------- */
const heroVideo = document.querySelector<HTMLVideoElement>('[data-hero-video]');
if (heroVideo) {
  if (reduce) {
    heroVideo.removeAttribute('autoplay');
    heroVideo.pause();
  } else {
    new IntersectionObserver(([e]) => (e.isIntersecting ? heroVideo.play().catch(() => {}) : heroVideo.pause()), { threshold: 0.05 }).observe(heroVideo);
  }
}
