/* Generate actual route HTML for GitHub Pages; no SPA fallback rewrites required. */
process.env.NODE_ENV = 'production';
process.env.PUBLIC_URL = '';
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const { JSDOM } = require('jsdom');
// DOMPurify needs a DOM during build-time rendering only.
const dom = new JSDOM('', {url: 'https://mblmarlon.com'});
global.window = dom.window;
global.document = dom.window.document;
global.navigator = dom.window.navigator;
for (const ext of ['.ts', '.tsx']) require.extensions[ext] = (module, filename) => {
  const source = fs.readFileSync(filename, 'utf8');
  module._compile(ts.transpileModule(source, {compilerOptions: {module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2020, esModuleInterop: true}}).outputText, filename);
};
for (const ext of ['.scss', '.css']) require.extensions[ext] = () => {};
const React = require('react');
const { renderToString } = require('react-dom/server');
const { StaticRouter } = require('react-router-dom');
const { SiteContent } = require('../src/Router.tsx');
const { getPageMetadata, projectPath, siteUrl } = require('../src/utils/pageMetadata.ts');
const pages = require('../src/data/pageMetadata.json');
const { gameProjects } = require('../src/data/gameProjects.ts');
const routes = [...new Set([...Object.keys(pages), ...gameProjects.projectList.map(p => projectPath(p.title))])];
const template = fs.readFileSync('build/index.html', 'utf8');
const escape = s => s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function render(route, target) {
  const meta = getPageMetadata(route);
  let html = template.replace(/<title>.*?<\/title>/, `<title>${escape(meta.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?\s*>/, '')
    .replace('<div id="root"></div>', '<div id="root">' + renderToString(React.createElement(StaticRouter, {location: route}, React.createElement(SiteContent))) + '</div>');
  const tags = `<meta name="description" content="${escape(meta.description)}"><meta name="robots" content="${meta.noindex ? 'noindex, follow' : 'index, follow'}"><link rel="canonical" href="${meta.url}"><meta property="og:type" content="website"><meta property="og:title" content="${escape(meta.title)}"><meta property="og:description" content="${escape(meta.description)}"><meta property="og:url" content="${meta.url}"><meta property="og:image" content="${escape(meta.image)}"><meta name="twitter:card" content="summary"><meta name="twitter:title" content="${escape(meta.title)}"><meta name="twitter:description" content="${escape(meta.description)}"><meta name="twitter:image" content="${escape(meta.image)}">`;
  html = html.replace('</head>', tags + '</head>');
  fs.mkdirSync(path.dirname(target), {recursive: true});
  fs.writeFileSync(target, html);
}
for (const route of routes) render(route, path.join('build', route, 'index.html'));
render('/404', 'build/404.html');
fs.writeFileSync('build/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + routes.map(route => `  <url><loc>${getPageMetadata(route).url}</loc></url>`).join('\n') + '\n</urlset>\n');
fs.writeFileSync('build/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`);
fs.writeFileSync('build/.nojekyll', '');
dom.window.close();
console.log(`Rendered ${routes.length} routes and a useful 404, sitemap and robots.txt`);
