/**
 * Genera public/og-image.png (1200×630) capturando la página interna /og-card.
 *
 * Requisitos:
 *  - Haber ejecutado `pnpm build` (necesita dist/og-card/index.html).
 *  - Google Chrome instalado (Playwright usa channel: 'chrome', sin descargar
 *    navegadores).
 *
 * Uso: pnpm build && pnpm generate:og
 */
import { createReadStream, existsSync } from 'node:fs';
import { copyFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { chromium } from '@playwright/test';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const cardFile = path.join(distDir, 'og-card', 'index.html');

if (!existsSync(cardFile)) {
  console.error(
    'No se encontró dist/og-card/index.html. Ejecuta primero: pnpm build'
  );
  process.exit(1);
}

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml'
};

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url ?? '/', 'http://127.0.0.1');
    let pathname = decodeURIComponent(url.pathname);
    if (pathname.endsWith('/')) pathname += 'index.html';

    let filePath = path.join(distDir, pathname);
    const normalizedDist = path.resolve(distDir);
    if (!path.resolve(filePath).startsWith(normalizedDist)) {
      res.writeHead(403).end('Forbidden');
      return;
    }

    if (!existsSync(filePath) || (await stat(filePath)).isDirectory()) {
      const dirIndex = path.join(filePath, 'index.html');
      if (existsSync(dirIndex)) filePath = dirIndex;
      else {
        res.writeHead(404).end('Not found');
        return;
      }
    }

    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': mime[ext] ?? 'application/octet-stream'
    });
    createReadStream(filePath).pipe(res);
  } catch (error) {
    res.writeHead(500).end(String(error));
  }
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const address = server.address();
const port = typeof address === 'object' && address ? address.port : 4321;

const browser = await chromium.launch({ channel: 'chrome' });

try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1
  });

  await page.goto(`http://127.0.0.1:${port}/og-card/`, {
    waitUntil: 'networkidle'
  });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(350);

  const output = path.join(root, 'public', 'og-image.png');
  await page.screenshot({ path: output, type: 'png' });
  await copyFile(output, path.join(distDir, 'og-image.png'));

  console.log('og-image.png generado (1200×630) en public/ y dist/.');
} finally {
  await browser.close();
  server.close();
}
