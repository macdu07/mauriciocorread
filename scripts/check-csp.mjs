/*
 * Comprueba que security-headers.conf autoriza todos los scripts en línea de dist/.
 * La CSP está activa: con un hash viejo el navegador bloquearía el script sin avisar.
 * Se ejecuta al final de `pnpm build`.
 */

import { createHash } from 'node:crypto';
import { glob, readFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const policy = (await readFile(join(root, 'security-headers.conf'), 'utf8')).match(/^add_header Content-Security-Policy "([^"]+)"/m)?.[1];
if (!policy) throw new Error('No se encuentra Content-Security-Policy en security-headers.conf');
const allowed = new Set(policy.match(/(?:^|;)\s*script-src ([^;]+)/)?.[1].match(/'sha256-[^']+'/g));

const used = new Map();
for await (const file of glob('**/*.html', { cwd: join(root, 'dist') })) {
  const html = await readFile(join(root, 'dist', file), 'utf8');
  for (const [, attrs, code] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    // Los datos JSON-LD no se ejecutan y los scripts con src los cubre 'self'.
    if (/\bsrc=/.test(attrs) || attrs.includes('application/ld+json')) continue;
    const hash = `'sha256-${createHash('sha256').update(code).digest('base64')}'`;
    if (!used.has(hash)) used.set(hash, file);
  }
}

const missing = [...used].filter(([hash]) => !allowed.has(hash));
const stale = [...allowed].filter((hash) => !used.has(hash));
for (const [hash, file] of missing) console.error(`CSP: falta ${hash} en security-headers.conf (${file})`);
for (const hash of stale) console.error(`CSP: sobra ${hash} en security-headers.conf`);
if (!used.size) console.error('CSP: no hay scripts en línea en dist/; ¿se generó el sitio?');
if (missing.length || stale.length || !used.size) process.exit(1);
console.log(`CSP: ${used.size} scripts en línea autorizados`);
