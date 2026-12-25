import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const pages = [
  { name: 'Inicio', path: '/' },
  { name: 'Programas', path: '/programas' },
  { name: 'Visítanos', path: '/visitanos' },
  { name: 'Donar', path: '/donar' },
  { name: 'Contacto', path: '/contacto' },
  { name: 'Privacidad', path: '/privacidad' }
];

test.describe('Accesibilidad (axe-core)', () => {
  for (const item of pages) {
    test(`${item.name}: sin violaciones críticas o serias`, async ({ page }) => {
      await page.goto(item.path, { waitUntil: 'networkidle' });

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();

      const serious = results.violations.filter((violation) =>
        ['critical', 'serious'].includes(violation.impact ?? '')
      );

      const report = serious.map((violation) => ({
        id: violation.id,
        impact: violation.impact,
        help: violation.help,
        nodes: violation.nodes.slice(0, 5).map((node) => ({
          target: node.target.join(' '),
          summary: node.failureSummary
        }))
      }));

      expect(serious, JSON.stringify(report, null, 2)).toEqual([]);
    });
  }

  test('el enlace de salto al contenido es el primer foco', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');

    const skip = page.locator('a[href="#contenido"]');
    await expect(skip).toBeFocused();
    await expect(skip).toBeVisible();

    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#contenido$/);
    await expect(page.locator('#contenido')).toBeFocused();
  });
});
