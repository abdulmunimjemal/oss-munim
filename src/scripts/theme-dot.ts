/* The yellow dot is the light switch, as on www.munim.io.
   Stores the choice under Starlight's key so the landing page and the docs agree. */

const KEY = 'starlight-theme';
const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)');

const isDark = () => root.dataset.theme !== 'light';

function sync() {
  const dark = isDark();
  document.querySelectorAll<HTMLButtonElement>('button[data-theme-dot]').forEach((d) => {
    d.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    const tip = d.querySelector('.tip');
    if (tip) tip.textContent = dark ? 'Lights on' : 'Lights off';
  });
  document
    .querySelectorAll('meta[name="theme-color"]')
    .forEach((m) => m.setAttribute('content', dark ? '#121110' : '#FBFAF8'));
}

function setTheme(next: 'light' | 'dark', origin: Element | null) {
  const apply = () => {
    root.dataset.theme = next;
    try {
      localStorage.setItem(KEY, next);
    } catch {}
    (window as any).StarlightThemeProvider?.updatePickers?.(next);
    sync();
  };
  const doc = document as any;
  if (!doc.startViewTransition || reduce.matches) {
    apply();
    return;
  }
  const r = origin?.getBoundingClientRect() ?? { left: innerWidth / 2, top: 0, width: 0, height: 0 };
  const x = r.left + r.width / 2;
  const y = r.top + r.height / 2;
  const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const t = doc.startViewTransition(apply);
  t.ready
    .then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
        { duration: 640, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' },
      );
    })
    .catch(() => {});
}

document.querySelectorAll<HTMLButtonElement>('button[data-theme-dot]').forEach((b) => {
  b.addEventListener('click', () => setTheme(isDark() ? 'light' : 'dark', b));
});

// Starlight's own theme select (mobile menu) changes data-theme too: keep the dot's label honest.
new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
sync();
