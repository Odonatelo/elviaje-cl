import fs from 'node:fs';
const routes = ['consultoria', 'visitantes', 'comunidad', 'destinos-smart'];
const html = fs.readFileSync('dist/index.html', 'utf8');
for (const route of routes) {
  fs.mkdirSync(`dist/${route}`, {recursive:true});
  const page = route === 'destinos-smart'
    ? html.replaceAll('El Viaje — Consultoría en Interpretación del Patrimonio', 'Gestión de destinos inteligentes · El Viaje')
      .replace(/(<meta (?:name|property)="(?:og:)?description" content=")[^"]*/g, '$1Explora el mapa de calor del turismo interno de Chile y conecta la evaluación de viajeros con las decisiones de tu destino.')
    : html;
  fs.writeFileSync(`dist/${route}/index.html`, page);
}
fs.writeFileSync('dist/404.html', html);
fs.writeFileSync('dist/.nojekyll', '');
if (process.argv.includes('--preview')) fs.rmSync('dist/CNAME', {force:true});
fs.writeFileSync('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + ['', ...routes].map(route => `<url><loc>https://www.elviaje.cl/${route ? route + '/' : ''}</loc></url>`).join('') + '</urlset>\n');
console.log('Generadas las páginas, el sitemap y el fallback de GitHub Pages.');
