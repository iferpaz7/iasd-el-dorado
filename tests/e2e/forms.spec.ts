import { test, expect } from '@playwright/test';

const DEMO_KEY = 'iasd-eldorado-demo-submissions';

async function demoSubmissions(page: import('@playwright/test').Page) {
  return page.evaluate((key) => {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as Array<{ form: string; data: Record<string, string> }>) : [];
  }, DEMO_KEY);
}

function localISODate(offsetDays = 0): string {
  const now = new Date();
  now.setDate(now.getDate() + offsetDays);
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

test.describe('Formulario de contacto', () => {
  test('valida, enfoca el primer error y confirma en modo demostración', async ({
    page
  }) => {
    await page.goto('/contacto?motivo=programas');
    await page.evaluate((key) => window.localStorage.removeItem(key), DEMO_KEY);

    const root = page.locator('[data-form-root="contacto"]');
    const form = root.locator('form[data-form="contacto"]');
    const alert = form.locator('[data-form-alert]');

    await form.locator('button[type="submit"]').click();

    await expect(alert).toBeVisible();
    await expect(alert).toContainText('campos por revisar');
    await expect(form.locator('#pagina-contacto-nombre')).toBeFocused();
    await expect(form.locator('#pagina-contacto-nombre')).toHaveAttribute(
      'aria-invalid',
      'true'
    );
    await expect(page.locator('#pagina-contacto-nombre-error')).toBeVisible();
    await expect(page.locator('#pagina-contacto-nombre-error')).toContainText(
      'obligatorio'
    );

    await form.locator('#pagina-contacto-nombre').fill('María Fernanda');
    await expect(form.locator('#pagina-contacto-nombre')).not.toHaveAttribute(
      'aria-invalid',
      'true'
    );
    await form.locator('#pagina-contacto-email').fill('maria@correo.com');
    await form.locator('#pagina-contacto-telefono').fill('+593 99 123 4567');
    await form.locator('#pagina-contacto-motivo').selectOption('oracion');
    await form
      .locator('#pagina-contacto-mensaje')
      .fill('Por favor, oren por mi familia.');
    await form.locator('#pagina-contacto-consentimiento').check();

    await form.locator('button[type="submit"]').click();

    const success = page.locator('#pagina-contacto-exito');
    await expect(success).toBeVisible();
    await expect(success).toContainText('Gracias, María.');
    await expect(success.locator('[data-demo-note]')).toBeVisible();
    await expect(success).toBeFocused();
    await expect(form).toBeHidden();

    const stored = await demoSubmissions(page);
    expect(stored).toHaveLength(1);
    expect(stored[0]?.form).toBe('contacto');
    expect(stored[0]?.data.nombre).toBe('María Fernanda');
    expect(stored[0]?.data.email).toBe('maria@correo.com');
    expect(stored[0]?.data.motivo).toBe('oracion');
    expect(stored[0]?.data.telefono).toBe('+593 99 123 4567');
    expect(stored[0]?.data['bot-field']).toBeUndefined();

    await success.locator('[data-form-reset]').click();
    await expect(form).toBeVisible();
    await expect(success).toBeHidden();
    await expect(form.locator('#pagina-contacto-nombre')).toHaveValue('');
    await expect(form.locator('#pagina-contacto-nombre')).toBeFocused();
  });

  test('muestra errores específicos de correo y teléfono', async ({ page }) => {
    await page.goto('/contacto');
    const form = page.locator('form[data-form="contacto"]');

    await form.locator('#pagina-contacto-nombre').fill('Ana');
    await form.locator('#pagina-contacto-email').fill('correo-invalido');
    await form.locator('#pagina-contacto-telefono').fill('123');
    await form.locator('#pagina-contacto-motivo').selectOption('visitar');
    await form
      .locator('#pagina-contacto-mensaje')
      .fill('Hola, quiero visitarlos este sábado.');
    await form.locator('#pagina-contacto-consentimiento').check();
    await form.locator('button[type="submit"]').click();

    await expect(page.locator('#pagina-contacto-email-error')).toContainText(
      'correo válido'
    );
    await expect(page.locator('#pagina-contacto-telefono-error')).toContainText(
      'teléfono válido'
    );
    await expect(form.locator('#pagina-contacto-email')).toHaveAttribute(
      'aria-invalid',
      'true'
    );
    await expect(form.locator('#pagina-contacto-email')).toBeFocused();
    await expect(page.locator('#pagina-contacto-exito')).toBeHidden();

    await form.locator('#pagina-contacto-email').fill('ana@correo.com');
    await form.locator('#pagina-contacto-telefono').fill('0991234567');
    await form.locator('button[type="submit"]').click();
    await expect(page.locator('#pagina-contacto-exito')).toBeVisible();
  });

  test('el formulario de contacto de la página de inicio también funciona', async ({
    page
  }) => {
    await page.goto('/');
    const form = page.locator('[data-form-root="contacto"] form[data-form="contacto"]');

    await form.locator('#inicio-contacto-nombre').fill('Luis');
    await form.locator('#inicio-contacto-email').fill('luis@correo.com');
    await form.locator('#inicio-contacto-motivo').selectOption('biblia');
    await form
      .locator('#inicio-contacto-mensaje')
      .fill('Quiero estudiar la Biblia, ¿me pueden ayudar?');
    await form.locator('#inicio-contacto-consentimiento').check();
    await form.locator('button[type="submit"]').click();

    const success = page.locator('#inicio-contacto-exito');
    await expect(success).toBeVisible();
    await expect(success).toContainText('Gracias, Luis.');
    await expect(success.locator('[data-demo-note]')).toBeVisible();
  });

  test('el honeypot descarta envíos automatizados sin guardar datos', async ({
    page
  }) => {
    await page.goto('/contacto');
    await page.evaluate((key) => window.localStorage.removeItem(key), DEMO_KEY);

    const form = page.locator('form[data-form="contacto"]');
    await form.locator('#pagina-contacto-nombre').fill('Bot');
    await form.locator('#pagina-contacto-email').fill('bot@correo.com');
    await form.locator('#pagina-contacto-motivo').selectOption('otro');
    await form
      .locator('#pagina-contacto-mensaje')
      .fill('Mensaje automatizado de prueba.');
    await form.locator('#pagina-contacto-consentimiento').check();

    await form.locator('input[name="bot-field"]').evaluate((element) => {
      const input = element as HTMLInputElement;
      input.value = 'spam';
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });

    await form.locator('button[type="submit"]').click();
    await expect(page.locator('#pagina-contacto-exito')).toBeVisible();

    const stored = await demoSubmissions(page);
    expect(stored).toHaveLength(0);
  });
});

test.describe('Formulario de plan de visita', () => {
  test('ofrece solo sábados próximos, valida y confirma la visita', async ({ page }) => {
    await page.goto('/visitanos#planifica');
    const form = page.locator('form[data-form="plan-visita"]');
    const fecha = form.locator('select[name="fecha_preferida"]');
    const today = localISODate(0);

    const values = await fecha
      .locator('option')
      .evaluateAll((options) => options.map((o) => (o as HTMLOptionElement).value));
    expect(values[0]).toBe('');
    const dates = values.slice(1);
    expect(dates.length).toBeGreaterThanOrEqual(8);
    for (const value of dates) {
      expect(value >= today).toBe(true);
      expect(new Date(`${value}T12:00:00`).getDay()).toBe(6);
    }
    const chosen = dates[1] as string;

    await form.locator('button[type="submit"]').click();
    await expect(form.locator('[data-form-alert]')).toBeVisible();
    await expect(form.locator('#visita-nombre')).toBeFocused();

    await form.locator('#visita-nombre').fill('Daniel');
    await form.locator('#visita-email').fill('daniel@correo.com');
    await form.locator('#visita-primera-vez').selectOption('Sí, será mi primera vez');
    await fecha.selectOption(chosen);
    await form.locator('#visita-consentimiento').check();
    await form.getByLabel('Asistiré con niños').check();
    await form.locator('button[type="submit"]').click();

    const success = page.locator('#visita-exito');
    await expect(success).toBeVisible();
    await expect(success).toContainText('Daniel');
    await expect(success.locator('[data-success-date]')).not.toBeEmpty();
    await expect(success.locator('[data-success-date]')).toContainText(
      chosen.slice(0, 4)
    );
    await expect(success.locator('[data-demo-note]')).toBeVisible();

    const stored = await demoSubmissions(page);
    expect(stored[0]?.form).toBe('plan-visita');
    expect(stored[0]?.data.nombre).toBe('Daniel');
    expect(stored[0]?.data.fecha_preferida).toBe(chosen);
    expect(stored[0]?.data.primera_visita).toBe('Sí, será mi primera vez');
    expect(stored[0]?.data.necesidades).toContain('Asistiré con niños');
  });
});

test.describe('Formulario de compromiso de donación', () => {
  test('se prellena por URL, valida el monto y confirma sin cobrar', async ({
    page
  }) => {
    await page.goto('/donar?tipo=mision#compromiso');
    const form = page.locator('form[data-form="compromiso-donacion"]');
    const success = page.locator('#donacion-exito');

    await expect(form.locator('select[name="fondo"]')).toHaveValue('mision');
    await expect(
      page.locator(
        'input[name*="tarjeta" i], input[autocomplete="cc-number"], input[type="password"]'
      )
    ).toHaveCount(0);

    await form.locator('#donacion-nombre').fill('Carla');
    await form.locator('#donacion-email').fill('carla@correo.com');
    await form.locator('#donacion-frecuencia').selectOption('Mensual');
    await form.locator('#donacion-metodo').selectOption('Transferencia bancaria');
    await form.locator('#donacion-monto').fill('abc');
    await form.locator('#donacion-consentimiento').check();
    await form.locator('button[type="submit"]').click();

    await expect(page.locator('#donacion-monto-error')).toContainText(
      'monto mayor a 0'
    );
    await expect(form.locator('#donacion-monto')).toBeFocused();
    await expect(success).toBeHidden();

    await form.locator('#donacion-monto').fill('25');
    await form.locator('button[type="submit"]').click();

    await expect(success).toBeVisible();
    await expect(success).toContainText('Carla');
    await expect(success.locator('[data-success-fund]')).toHaveText(
      'Misión y ayuda social'
    );
    await expect(success.locator('[data-success-frequency]')).toHaveText(
      'mensual'
    );
    await expect(success).toContainText('Aún no se ha realizado ningún cobro');
    await expect(success.locator('[data-demo-note]')).toBeVisible();

    const stored = await demoSubmissions(page);
    expect(stored[0]?.form).toBe('compromiso-donacion');
    expect(stored[0]?.data.fondo).toBe('mision');
    expect(stored[0]?.data.frecuencia).toBe('Mensual');
    expect(stored[0]?.data.monto).toBe('25');
    expect(stored[0]?.data.metodo).toBe('Transferencia bancaria');
  });
});
