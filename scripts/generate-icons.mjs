/**
 * Genera:
 *  - src/lib/icons.ts con los iconos Lucide usados por el sitio (ISC).
 *  - Iconos PNG a partir del símbolo oficial IASD en color denim.
 *
 * Uso: pnpm generate:icons
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();

const iconNames = [
  'arrow-down',
  'arrow-right',
  'arrow-up-right',
  'banknote',
  'book-open',
  'calendar-days',
  'check',
  'chevron-down',
  'church',
  'circle-alert',
  'circle-check',
  'clock',
  'compass',
  'copy',
  'external-link',
  'flag',
  'flower-2',
  'footprints',
  'gift',
  'hand-heart',
  'handshake',
  'heart',
  'heart-handshake',
  'home',
  'info',
  'landmark',
  'loader-circle',
  'mail',
  'map-pin',
  'menu',
  'message-circle',
  'music',
  'navigation',
  'phone',
  'quote',
  'send',
  'shield-check',
  'smartphone',
  'sparkles',
  'sun',
  'sunrise',
  'tent',
  'users',
  'x'
];

const sourceDir = path.join(root, 'node_modules', 'lucide-static', 'icons');
const icons = {};

for (const name of iconNames) {
  const raw = await readFile(path.join(sourceDir, `${name}.svg`), 'utf8');
  const inner = raw
    .replace(/^[\s\S]*?<svg[^>]*>/, '')
    .replace(/<\/svg>[\s\S]*$/, '')
    .replace(/\s*\n\s*/g, ' ')
    .trim();
  icons[name] = inner;
}

await mkdir(path.join(root, 'src', 'lib'), { recursive: true });
await writeFile(
  path.join(root, 'src', 'lib', 'icons.ts'),
  `// Archivo generado por scripts/generate-icons.mjs. No editar a mano.\n// Iconos: Lucide (https://lucide.dev), licencia ISC.\n\nexport const icons = ${JSON.stringify(icons, null, 2)} as const;\n\nexport type IconName = keyof typeof icons;\n`,
  'utf8'
);

const symbol = await readFile(
  path.join(root, 'public', 'brand', 'adventist-symbol--denim.svg')
);

await sharp(symbol, { density: 384 })
  .resize(180, 180)
  .png()
  .toFile(path.join(root, 'public', 'apple-touch-icon.png'));

await sharp(symbol, { density: 384 })
  .resize(32, 32)
  .png()
  .toFile(path.join(root, 'public', 'favicon-32.png'));

await sharp(symbol, { density: 384 })
  .resize(512, 512)
  .png()
  .toFile(path.join(root, 'public', 'icon-512.png'));

console.log(`Iconos generados: ${iconNames.length}. PNGs oficiales: 3.`);
