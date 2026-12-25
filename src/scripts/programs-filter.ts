/**
 * Filtro accesible de programas por categoría.
 * - Botones con aria-pressed.
 * - Oculta las tarjetas que no coinciden con el área elegida.
 * - Actualiza el conteo visible (región aria-live) y la descripción del área.
 */
export function initProgramFilters(): void {
  const root = document.querySelector<HTMLElement>('[data-programs-root]');
  if (!root) return;

  const buttons = Array.from(
    root.querySelectorAll<HTMLButtonElement>('[data-filter]')
  );
  const cards = Array.from(
    root.querySelectorAll<HTMLElement>('[data-program]')
  );
  const count = root.querySelector<HTMLElement>('[data-programs-count]');
  const description = root.querySelector<HTMLElement>(
    '[data-programs-description]'
  );
  const empty = root.querySelector<HTMLElement>('[data-programs-empty]');

  if (buttons.length === 0 || cards.length === 0) return;

  const plural = (amount: number): string =>
    amount === 1 ? '1 programa' : `${amount} programas`;

  const apply = (value: string): void => {
    let visible = 0;

    for (const card of cards) {
      const categories = (card.dataset.categories ?? '')
        .split(/\s+/)
        .filter(Boolean);
      const matches = value === 'todos' || categories.includes(value);
      card.hidden = !matches;
      if (matches) visible += 1;
    }

    let label = 'Todos';
    let desc = '';

    for (const button of buttons) {
      const pressed = button.dataset.filter === value;
      button.setAttribute('aria-pressed', String(pressed));

      if (pressed) {
        label = button.dataset.filterLabel ?? label;
        desc = button.dataset.filterDescription ?? desc;
      }
    }

    if (count) {
      count.textContent =
        value === 'todos'
          ? plural(visible)
          : `${plural(visible)} · ${label}`;
    }

    if (description && desc) description.textContent = desc;
    if (empty) empty.hidden = visible > 0;
  };

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const value = button.dataset.filter ?? 'todos';
      if (button.getAttribute('aria-pressed') === 'true') return;
      apply(value);
    });
  }

  apply('todos');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initProgramFilters, {
    once: true
  });
} else {
  initProgramFilters();
}
