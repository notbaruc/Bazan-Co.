import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const distDir = resolve('dist');
const ssrDir = resolve('dist-ssr');

console.log('> Generando bundle SSR temporal para prerender...');
execFileSync(
  process.execPath,
  [
    resolve('./node_modules/vite/bin/vite.js'),
    'build',
    '--ssr',
    'src/entry-server.tsx',
    '--outDir',
    'dist-ssr',
  ],
  { stdio: 'inherit' }
);

const serverEntryPath = resolve(ssrDir, 'entry-server.js');
const { renderApp } = await import(pathToFileURL(serverEntryPath).href);

let templateHtml = readFileSync(resolve(distDir, 'index.html'), 'utf-8');

// Inline critical CSS to eliminate render-blocking network round-trip on mobile 4G
const cssLinkRegex = /<link rel="stylesheet"[^>]*href="\/assets\/(index-[^"]+\.css)"[^>]*>/;
const cssMatch = templateHtml.match(cssLinkRegex);
if (cssMatch && cssMatch[1]) {
  const cssFilePath = resolve(distDir, 'assets', cssMatch[1]);
  if (existsSync(cssFilePath)) {
    const rawCss = readFileSync(cssFilePath, 'utf-8').replace(/url\(\.\//g, 'url(/assets/');
    templateHtml = templateHtml.replace(cssLinkRegex, `<style>${rawCss}</style>`);
  }
}

const esHtml = renderApp('es');
const finalEsHtml = templateHtml.replace('<div id="root"></div>', `<div id="root">${esHtml}</div>`);
writeFileSync(resolve(distDir, 'index.html'), finalEsHtml, 'utf-8');

const enDir = resolve(distDir, 'en');
if (!existsSync(enDir)) {
  mkdirSync(enDir, { recursive: true });
}
const enHtml = renderApp('en');
const localeMeta = (lang) =>
  JSON.parse(readFileSync(resolve('src/i18n/locales', lang + '.json'), 'utf8')).meta;
const esMeta = localeMeta('es');
const enMeta = localeMeta('en');
const finalEnHtml = templateHtml
  .replace('<html lang="es">', '<html lang="en">')
  .replaceAll(esMeta.title, enMeta.title)
  .replaceAll(esMeta.description, enMeta.description)
  .replace(
    '<link rel="canonical" href="https://bazanconsultoria.netlify.app/" />',
    '<link rel="canonical" href="https://bazanconsultoria.netlify.app/en/" />'
  )
  .replace(
    '<meta property="og:url" content="https://bazanconsultoria.netlify.app/" />',
    '<meta property="og:url" content="https://bazanconsultoria.netlify.app/en/" />'
  )
  .replace(
    '<meta property="og:locale" content="es_MX" />',
    '<meta property="og:locale" content="en_US" />'
  )
  .replace(
    '<meta property="og:locale:alternate" content="en_US" />',
    '<meta property="og:locale:alternate" content="es_MX" />'
  )
  .replace('<div id="root"></div>', `<div id="root">${enHtml}</div>`);

writeFileSync(resolve(enDir, 'index.html'), finalEnHtml, 'utf-8');

rmSync(ssrDir, { recursive: true, force: true });
console.log(
  '> Prerender completado con CSS crítico inline: dist/index.html (ES) y dist/en/index.html (EN)'
);
