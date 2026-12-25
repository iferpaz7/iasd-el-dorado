/** Menú móvil accesible: aria-expanded, Escape, clic fuera y bloqueo de scroll. */
export function initNav(): void {
  const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const menu = document.querySelector<HTMLElement>('[data-mobile-menu]');

  if (!toggle || !menu) return;

  const openIcon = toggle.querySelector<HTMLElement>('[data-menu-icon-open]');
  const closeIcon = toggle.querySelector<HTMLElement>('[data-menu-icon-close]');

  const setOpen = (open: boolean, focusToggle = false): void => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    menu.hidden = !open;
    openIcon?.classList.toggle('hidden', open);
    closeIcon?.classList.toggle('hidden', !open);
    document.documentElement.classList.toggle('menu-open', open);

    if (open) {
      const firstLink = menu.querySelector<HTMLElement>('a, button');
      firstLink?.focus({ preventScroll: true });
    } else if (focusToggle) {
      toggle.focus();
    }
  };

  const isOpen = (): boolean => toggle.getAttribute('aria-expanded') === 'true';

  toggle.addEventListener('click', () => {
    setOpen(!isOpen());
  });

  menu
    .querySelectorAll<HTMLElement>('[data-menu-link]')
    .forEach((link) => link.addEventListener('click', () => setOpen(false)));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      event.preventDefault();
      setOpen(false, true);
    }
  });

  document.addEventListener('click', (event) => {
    if (!isOpen()) return;

    const target = event.target as Node | null;
    if (target && (menu.contains(target) || toggle.contains(target))) return;

    setOpen(false);
  });

  const desktop = window.matchMedia('(min-width: 1024px)');
  desktop.addEventListener('change', (event) => {
    if (event.matches && isOpen()) setOpen(false);
  });
}
