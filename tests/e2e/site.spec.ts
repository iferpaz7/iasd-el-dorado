import { test, expect } from '@playwright/test';

const routes = [
  {
    path: '/',
    heading: ['Hay un lugar', 'para ti', 'en El Dorado.'],
    title: /IASD El Dorado \| Iglesia Adventista del Séptimo Día en Quito/
  },
  {
    path: '/programas',
    heading: ['Una semana llena de', 'encuentros.'],
    title: /Programas y ministerios \| IASD El Dorado/
  },
  {
    path: '/visitanos',
    heading: ['Ven como estás.', 'Te esperamos.'],
    title: /Visítanos \| IASD El Dorado/
  },
  {
    path: '/donar',
    heading: ['Tu generosidad hace posible', 'la misión.'],
    title: /Donar \| IASD El Dorado/
  },
  {
    path: '/contacto',
    heading: ['Da el primer paso.', 'Hablemos.'],
    title: /Contacto \| IASD El Dorado/
  },
  {
    path: '/privacidad',
    heading: ['Política de', 'privacidad.'],
    title: /Política de privacidad \| IASD El Dorado/
  },
  {
    path: '/gracias',
    heading: ['¡Gracias por', 'escribirnos!'],
    title: /¡Gracias por escribirnos! \| IASD El Dorado/
  }
];

test.describe('Páginas y estructura', () => {
  for (const route of routes) {
    test(`${route.path} responde 200 con un solo h1 y título correcto`, async ({
      page
    }) => {
      const response = await page.goto(route.path);
      expect(response?.status()).toBe(200);
      await expect(page).toHaveTitle(route.title);

      const h1 = page.locator('h1');
      await expect(h1).toHaveCount(1);
      for (const fragment of route.heading) {
        await expect(h1).toContainText(fragment);
      }

      if (route.path === '/gracias') {
        await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
          'content',
          /noindex/
        );
      }
    });
  }

  test('la página 404 es amable y devuelve estado 404', async ({ page }) => {
    const response = await page.goto('/ruta-que-no-existe');
    expect(response?.status()).toBe(404);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toContainText(
      'Esta página se perdió entre las montañas.'
    );
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      /noindex/
    );
    for (const href of ['/', '/programas', '/visitanos', '/contacto']) {
      await expect(page.locator(`main a[href="${href}"]`).first()).toBeVisible();
    }
  });

  test('ninguna página principal tiene desbordamiento horizontal', async ({
    page
  }) => {
    for (const route of [...routes.map((item) => item.path), '/ruta-que-no-existe']) {
      await page.goto(route, { waitUntil: 'networkidle' });
      const metrics = await page.evaluate(() => ({
        doc: document.documentElement.scrollWidth,
        win: window.innerWidth
      }));
      expect(
        metrics.doc,
        `${route} desborda: ${metrics.doc}px > ${metrics.win}px`
      ).toBeLessThanOrEqual(metrics.win + 1);
    }
  });
});

test.describe('Marca oficial, créditos y SEO', () => {
  test('muestra logotipos oficiales, crédito de foto y metadatos sociales', async ({
    page,
    request
  }) => {
    await page.goto('/', { waitUntil: 'networkidle' });

    const headerLogo = page.locator(
      'header img[src="/brand/adventist-es--denim.svg"]'
    );
    await expect(headerLogo).toBeVisible();
    await expect
      .poll(() =>
        headerLogo.evaluate((img: HTMLImageElement) =>
          img.complete ? img.naturalWidth : 0
        )
      )
      .toBeGreaterThan(0);

    // El pie de página real es el único landmark contentinfo; las citas bíblicas
    // usan <footer> dentro de <blockquote> y no cuentan.
    const siteFooter = page.getByRole('contentinfo');
    const footerLogo = siteFooter.locator(
      'img[src="/brand/adventist-es--white.svg"]'
    );
    await expect(footerLogo).toHaveCount(1);
    await footerLogo.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        footerLogo.evaluate((img: HTMLImageElement) =>
          img.complete ? img.naturalWidth : 0
        )
      )
      .toBeGreaterThan(0);

    // Símbolo oficial solo en denim o blanco.
    const symbolSources = await page
      .locator('img[src*="adventist-symbol"]')
      .evaluateAll((images) =>
        images.map((image) => image.getAttribute('src') ?? '')
      );
    expect(symbolSources.length).toBeGreaterThan(0);
    for (const src of symbolSources) {
      expect(src).toMatch(/adventist-symbol--(denim|white)\.svg$/);
    }

    const licenseLink = siteFooter.locator(
      'a[href="https://creativecommons.org/licenses/by-sa/4.0/"]'
    );
    await expect(licenseLink).toContainText('CC BY-SA 4.0');
    await expect(
      siteFooter.locator(
        'a[href*="commons.wikimedia.org/wiki/File:Vista_de_Quito"]'
      )
    ).toContainText('Diego Delso');
    await expect(siteFooter).toContainText('Wikimedia Commons');

    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      /\/$/
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      /\/og-image\.png$/
    );
    await expect(
      page.locator('script[type="application/ld+json"]')
    ).toHaveCount(1);

    const ogImage = await request.get('/og-image.png');
    expect(ogImage.status()).toBe(200);
    expect(ogImage.headers()['content-type']).toContain('image/png');
    expect((await ogImage.body()).byteLength).toBeGreaterThan(20_000);
  });

  test('muestra la ubicación, los canales de contacto y Facebook oficiales', async ({
    page
  }) => {
    await page.goto('/visitanos');
    const place = page.locator('#ubicacion');
    await expect(place).toContainText(
      'Fray Vicente Solano y Equinoccio, esquina'
    );

    const mapLinks = [
      {
        name: /Abrir en Google Maps/,
        href: 'https://maps.app.goo.gl/LWp4U453mAKTDRbC9'
      },
      {
        name: /Abrir en Waze/,
        href: 'https://waze.com/ul?ll=-0.2179858%2C-78.4923501&navigate=yes'
      },
      {
        name: /OpenStreetMap/,
        href: 'https://www.openstreetmap.org/?mlat=-0.2180011&mlon=-78.4923320#map=18/-0.21800/-78.49233'
      }
    ];
    for (const expected of mapLinks) {
      const link = place.getByRole('link', { name: expected.name });
      await expect(link).toHaveAttribute('href', expected.href);
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', /noopener/);
    }

    await page.goto('/contacto');
    const channels = page.locator('#formulario');
    await expect(
      channels.locator('a[href^="https://wa.me/593984926693"]')
    ).toHaveCount(1);
    await expect(
      channels.locator('a[href="mailto:iglesiaeldoradouio@gmail.com"]')
    ).toHaveCount(1);
    await expect(
      channels.locator('a[href="tel:+593984926693"]')
    ).toHaveText(/\+593 98 492 6693/);
    const facebook = channels.locator(
      'a[href="https://www.facebook.com/profile.php?id=100090153173992"]'
    );
    await expect(facebook).toBeVisible();
    await expect(facebook).toHaveAttribute('target', '_blank');
    await expect(facebook).toHaveAttribute('rel', /noopener/);
    await expect(channels).toContainText(
      'Fray Vicente Solano y Equinoccio, esquina'
    );

    await page.goto('/');
    const jsonLdText = await page
      .locator('script[type="application/ld+json"]')
      .first()
      .textContent();
    const data = JSON.parse(jsonLdText ?? '{}');
    expect(data.address?.streetAddress).toBe(
      'Fray Vicente Solano y Equinoccio, esquina'
    );
    expect(data.geo).toMatchObject({
      '@type': 'GeoCoordinates',
      latitude: -0.2179858,
      longitude: -78.4923501
    });
    expect(data.hasMap).toBe('https://maps.app.goo.gl/LWp4U453mAKTDRbC9');
    expect(data.sameAs).toContain(
      'https://www.facebook.com/profile.php?id=100090153173992'
    );
    await expect(page.getByRole('contentinfo')).toContainText(
      'Fray Vicente Solano y Equinoccio, esquina'
    );
  });

  test('el sitemap incluye las páginas públicas y excluye gracias y og-card', async ({
    request
  }) => {
    const indexResponse = await request.get('/sitemap-index.xml');
    expect(indexResponse.status()).toBe(200);
    const indexXml = await indexResponse.text();
    const childMatch = indexXml.match(/sitemap-\d+\.xml/);
    expect(childMatch).not.toBeNull();

    const sitemapResponse = await request.get(`/${childMatch![0]}`);
    expect(sitemapResponse.status()).toBe(200);
    const sitemap = await sitemapResponse.text();

    for (const page of [
      '/programas',
      '/visitanos',
      '/donar',
      '/contacto',
      '/privacidad'
    ]) {
      expect(sitemap).toContain(`${page}/`);
    }
    expect(sitemap).not.toContain('/gracias');
    expect(sitemap).not.toContain('/og-card');
  });
});

test.describe('Navegación y filtros', () => {
  test('menú móvil accesible o navegación de escritorio según el viewport', async ({
    page
  }) => {
    await page.goto('/');
    const width = page.viewportSize()?.width ?? 0;

    if (width < 1024) {
      const toggle = page.locator('[data-menu-toggle]');
      const menu = page.locator('#menu-movil');

      await expect(toggle).toBeVisible();
      await expect(menu).toBeHidden();
      await expect(toggle).toHaveAttribute('aria-expanded', 'false');

      await toggle.click();
      await expect(toggle).toHaveAttribute('aria-expanded', 'true');
      await expect(toggle).toHaveAttribute('aria-label', 'Cerrar menú');
      await expect(menu).toBeVisible();
      await expect(page.locator('html')).toHaveClass(/menu-open/);
      await expect(menu.locator('a').first()).toBeFocused();

      await page.keyboard.press('Escape');
      await expect(toggle).toHaveAttribute('aria-expanded', 'false');
      await expect(menu).toBeHidden();
      await expect(toggle).toBeFocused();
      await expect(page.locator('html')).not.toHaveClass(/menu-open/);

      await toggle.click();
      await menu.locator('a[href="/programas"]').click();
      await expect(page).toHaveURL(/\/programas\/?$/);
      await expect(page.locator('html')).not.toHaveClass(/menu-open/);
    } else {
      const nav = page.getByRole('navigation', {
        name: 'Navegación principal'
      });
      await expect(nav).toBeVisible();
      await expect(page.locator('[data-menu-toggle]')).toBeHidden();
      await expect(nav.locator('a[href="/programas"]')).toBeVisible();

      await page.goto('/programas');
      await expect(nav.locator('a[href="/programas"]')).toHaveAttribute(
        'aria-current',
        'page'
      );
    }
  });

  test('los filtros de programas usan aria-pressed, conteo y anuncio', async ({
    page
  }) => {
    await page.goto('/programas');
    const cards = page.locator('[data-program]');
    const count = page.locator('[data-programs-count]');
    const description = page.locator('[data-programs-description]');

    await expect(cards).toHaveCount(10);
    await expect(page.locator('[data-program]:visible')).toHaveCount(10);
    await expect(count).toHaveText('10 programas');
    await expect(count).toHaveAttribute('aria-live', 'polite');

    const familias = page.locator('[data-filter="familias"]');
    await familias.click();
    await expect(familias).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('[data-filter="todos"]')).toHaveAttribute(
      'aria-pressed',
      'false'
    );
    await expect(page.locator('[data-program]:visible')).toHaveCount(2);
    await expect(count).toHaveText('2 programas · Familias');
    await expect(description).toContainText(
      'Formación y aventura para niños, adolescentes y sus hogares.'
    );
    await expect(
      page.locator('[data-program]:visible').first()
    ).toContainText('Club de Aventureros');
    await expect(
      page.locator('#escuela-sabatica')
    ).toBeHidden();

    const servicio = page.locator('[data-filter="servicio"]');
    await servicio.focus();
    await page.keyboard.press('Enter');
    await expect(servicio).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('[data-program]:visible')).toHaveCount(1);
    await expect(count).toHaveText('1 programa · Servicio');
    await expect(page.locator('#accion-social-y-adra')).toBeVisible();
    await expect(description).toContainText(
      'Compasión que se vuelve acción en favor de nuestra comunidad.'
    );

    await page.locator('[data-filter="todos"]').click();
    await expect(page.locator('[data-program]:visible')).toHaveCount(10);
    await expect(count).toHaveText('10 programas');
  });

  test('las preguntas frecuentes se abren y cierran con teclado', async ({
    page
  }) => {
    await page.goto('/visitanos');
    const details = page.locator('#preguntas details').first();
    const summary = details.locator('summary');

    await expect(details).not.toHaveAttribute('open', '');
    await summary.focus();
    await page.keyboard.press('Enter');
    await expect(details).toHaveAttribute('open', '');
    await expect(details.locator('div').last()).toBeVisible();
    await page.keyboard.press('Enter');
    await expect(details).not.toHaveAttribute('open', '');
  });

  test('los parámetros de URL prellenan contacto y donación', async ({
    page
  }) => {
    await page.goto(
      '/contacto?motivo=oracion&programa=Club%20de%20Aventureros'
    );
    await expect(page.locator('select[name="motivo"]')).toHaveValue('oracion');
    await expect(page.locator('textarea[name="mensaje"]')).toHaveValue(
      /Club de Aventureros/
    );
    await expect(page.locator('input[name="programa"]')).toHaveValue(
      'Club de Aventureros'
    );

    await page.goto('/donar?tipo=mision');
    await expect(page.locator('select[name="fondo"]')).toHaveValue('mision');
  });
});

test.describe('Seguridad y privacidad', () => {
  test('no hay campos de tarjeta, contraseñas ni rastreadores externos', async ({
    page
  }) => {
    await page.goto('/donar');
    await expect(
      page.locator(
        'input[autocomplete="cc-number"], input[autocomplete="cc-csc"], input[name*="tarjeta" i], input[name*="card" i], input[name*="cvv" i], input[name*="cvc" i], input[type="password"]'
      )
    ).toHaveCount(0);

    for (const route of ['/', '/visitanos', '/donar', '/contacto']) {
      await page.goto(route);
      const externalScripts = await page
        .locator('script[src]')
        .evaluateAll((scripts) =>
          scripts
            .map((script) => (script as HTMLScriptElement).src)
            .filter((src) => !src.startsWith(window.location.origin))
        );
      expect(externalScripts, `Scripts externos en ${route}`).toEqual([]);

      const bodyText = await page.locator('body').innerText();
      expect(bodyText).not.toMatch(/example\.com|555-0|123456789/i);
    }
  });
});
