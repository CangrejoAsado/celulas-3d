// Junta todo en un solo index.html que se abre con doble clic.
// Uso: node construir.mjs   (usa el three y el esbuild de ../obsidian-sistema-solar)
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
const mod = new URL('../obsidian-sistema-solar/node_modules/', import.meta.url);
const esbuild = createRequire(mod)('esbuild');
const r = await esbuild.build({ entryPoints: ['src/main.js'], bundle: true, minify: true, write: false, format: 'iife', target: 'es2022', charset: 'utf8', nodePaths: [decodeURIComponent(mod.pathname).replace(/^\/([A-Z]:)/i, '$1')] });
const js = r.outputFiles[0].text.replaceAll('</script', '<\\/script');
const html = readFileSync('src/index.html', 'utf8').replace('/*CSS*/', () => readFileSync('src/estilo.css', 'utf8')).replace('/*JS*/', () => js);
writeFileSync('index.html', html); console.log((html.length / 1024).toFixed(0) + ' KB');
