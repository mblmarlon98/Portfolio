const fs = require('node:fs');
const assert = require('node:assert/strict');
const {JSDOM} = require('jsdom');
const sitemap = fs.readFileSync('build/sitemap.xml','utf8');
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
const titles = new Set();
for(const url of urls) {
  const pathname = new URL(url).pathname;
  const html = fs.readFileSync('build' + (pathname === '/' ? '' : pathname) + '/index.html','utf8');
  const {document} = new JSDOM(html).window;
  assert.equal(document.querySelectorAll('h1').length,1,url);
  assert(document.querySelector('main').textContent.trim().length > 50,url);
  assert.equal(document.querySelectorAll('meta[name="description"]').length,1,url);
  assert(document.querySelector('meta[name="description"]').content.length > 30,url);
  assert.equal(document.querySelector('link[rel="canonical"]').href,url);
  assert.equal(document.querySelector('meta[property="og:url"]').content,url);
  assert.equal(document.querySelector('meta[property="og:title"]').content,document.title);
  assert(!titles.has(document.title),'Duplicate title: '+url); titles.add(document.title);
  assert.equal(document.querySelectorAll('iframe').length,0,'Game engine loaded eagerly: '+url);
  for(const image of document.querySelectorAll('img[src]')) {
    const src = image.getAttribute('src');
    if(src.startsWith('/')) assert(fs.existsSync('build'+src),'Missing image: '+src);
  }
}
const stewart = fs.readFileSync('build/my-portfolio/game/projects/stewart/index.html','utf8');
assert(stewart.includes('UOW Malaysia') && stewart.includes('AI-assisted') && stewart.includes('gamestudio.mblmodels.com'));
assert(!/\.zip|\.exe|\.pdf/.test(stewart),'No assessment material in the case study');
const missing = new JSDOM(fs.readFileSync('build/404.html','utf8')).window.document;
assert.equal(missing.querySelector('meta[name="robots"]').content,'noindex, follow');
assert(missing.querySelector('h1').textContent.includes('Not Found'));
assert(fs.readFileSync('build/robots.txt','utf8').includes('Sitemap: https://mblmarlon.com/sitemap.xml'));
console.log(`Passed static HTML, metadata, assets and no-eager-game checks for ${urls.length} routes.`);
