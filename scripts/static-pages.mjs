import fs from 'node:fs';
const routes = ['consultoria', 'visitantes', 'comunidad', 'destinos-smart', 'tourmaps', 'ediciones', 'perfiles'];
const html = fs.readFileSync('dist/index.html', 'utf8');
for (const route of routes) {
  fs.mkdirSync(`dist/${route}`, {recursive:true});
  const page = route === 'destinos-smart'
    ? html.replaceAll('El Viaje — Consultoría en Interpretación del Patrimonio', 'Gestión de destinos inteligentes · El Viaje')
      .replace(/(<meta (?:name|property)="(?:og:)?description" content=")[^"]*/g, '$1Explora el mapa de calor del turismo interno de Chile y conecta la evaluación de viajeros con las decisiones de tu destino.')
    : html;
  const output = route === 'tourmaps'
    ? html.replaceAll('El Viaje — Consultoría en Interpretación del Patrimonio', 'El Viaje y Tourmaps · Mapas turísticos y marketing de destinos')
      .replace(/(<meta (?:name|property)="(?:og:)?description" content=")[^"]*/g, '$1Conoce la colaboración entre El Viaje y Tourmaps en cartografía ilustrada, interpretación del patrimonio y promoción de destinos en Chile.')
      .replace('</head>', '<meta property="og:image" content="https://www.elviaje.cl/tourmaps/reloncavi.webp" /></head>')
    : page;
  const document = route === 'ediciones'
    ? html.replaceAll('El Viaje — Consultoría en Interpretación del Patrimonio', 'El Viaje Ediciones · Proyectos y asesorías editoriales')
      .replace(/(<meta (?:name|property)="(?:og:)?description" content=")[^"]*/g, '$1Guías de campo, juegos y publicaciones de El Viaje. Asesoría editorial para universidades y gremios de la industria turística.')
      .replace('</head>', '<meta property="og:image" content="https://www.elviaje.cl/ediciones/memorice.webp" /></head>')
    : output;
  const profiles = route === 'perfiles'
    ? html.replaceAll('El Viaje — Consultoría en Interpretación del Patrimonio', 'Perfiles de turistas que visitan Chile · El Viaje')
      .replace(/(<meta (?:name|property)="(?:og:)?description" content=")[^"]*/g, '$1Combina cinco perfiles de viajeros internacionales y explora sus motivaciones, desafíos y mercados de origen en el mapa de empatía de Chile.')
      .replace('</head>', '<meta property="og:image" content="https://www.elviaje.cl/perfiles-chile.webp" /></head>')
    : document;
  fs.writeFileSync(`dist/${route}/index.html`, profiles);
}
fs.writeFileSync('dist/404.html', html);
fs.writeFileSync('dist/.nojekyll', '');
if (process.argv.includes('--preview')) fs.rmSync('dist/CNAME', {force:true});
fs.writeFileSync('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + ['', ...routes].map(route => `<url><loc>https://www.elviaje.cl/${route ? route + '/' : ''}</loc></url>`).join('') + '</urlset>\n');
console.log('Generadas las páginas, el sitemap y el fallback de GitHub Pages.');
