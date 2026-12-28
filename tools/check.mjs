// Run with node tools/check.mjs on the deployed static files. No network or third-party modules.
import assert from 'node:assert/strict';
import {readFileSync,existsSync,statSync} from 'node:fs';
import {resolve,join,dirname} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {business,services,gallery} from './catalogue.mjs';
const base=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const root=['website','dist','.'].map(d=>join(base,d)).find(p=>existsSync(join(p,'assets')));
const {default:quote}=await import(pathToFileURL(join(root,'assets/enquiry.js')).href);
const read=p=>readFileSync(join(root,p),'utf8');
const sitemap=read('sitemap.xml');
const orig=business.site+'/';
const pages=['',...services.map(s=>s.slug+'/'),'gallery/'];
const titles = new Set();
const bytes = new Set();
let nLinks=0,nContacts=0;
const fileFor = url=>decodeURIComponent(url.pathname).slice(1)+(url.pathname.endsWith('/')?'index.html':'');
for (const folder of pages) {
  const path=folder+'index.html', html=read(path);
  const svc=services.find(s=>s.slug+'/'===folder);
  const title=html.match(/<title>([^<]*)<\/title>/)[1];
  assert(!titles.has(title),title+' repeated');
  titles.add(title);
  assert.equal((html.match(/<h1[ >]/g)||[]).length,1,path);
  const ids=Array.from(html.matchAll(/ id="([^"]+)"/g),m=>m[1]);assert.equal(ids.length,new Set(ids).size,'Duplicate id');
  assert(html.includes('rel="canonical" href="'+orig+folder+'"'));
  assert(sitemap.includes('<loc>'+orig+folder+'</loc>'));
  const schema=JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)[1]);
  assert.equal(schema['@graph'][0].telephone,'+'+business.number);
  if(svc) {
    assert(html.includes('value="'+svc.slug+'" data-message='));
    assert(html.match(/<option [^>]* selected>/)[0].includes('value="'+svc.slug+'"'));
    assert.equal(schema['@graph'][1].url,orig+folder);
    assert(quote.examples[svc.slug].length>=3);
  }
  const social=html.match(/<meta property="og:image" content="([^"]+)"/)[1];
  const links=Array.from(html.matchAll(/ (?:src|href)="([^"]+)"/g),m=>m[1]);
  const candidates=Array.from(html.matchAll(/srcset="([^"]+)"/g),m=>m[1].split(', ').map(s=>s.split(' ')[0])).flat();
  for (const href of [...links,...candidates,social]) {
    nLinks++;
    const target=new URL(href,orig+folder);
    if(target.protocol==='tel:') {
      assert.equal(target.href,'tel:+'+business.number);
      nContacts++;continue;
    }
    if(target.hostname==='wa.me'){
      assert.equal(target.protocol,'https:');
      assert.equal(target.pathname,'/'+business.number);
      assert(target.searchParams.get('text').includes(svc?.message||'ROYALTY'));
      nContacts++;continue;
    }
    assert.equal(target.origin,business.site);
    const resolved=fileFor(target);
    assert(existsSync(join(root,resolved)),path+' missing '+resolved);
    if(target.hash) assert(read(resolved).includes('id="'+target.hash.slice(1)+'"'),path+' missing '+target.hash);
  }
  if(!folder) {
    bytes.add(path);
    for(const path of [...links,...candidates]){
      if(!path.includes('/assets/')||path.endsWith('/')||path.includes('-1440.')||path.includes('-1536.')||path.includes('-960.'))continue;
      bytes.add(fileFor(new URL(path,orig)));
    }
    bytes.add('assets/fonts/dm-400.woff');
  }
}
assert.equal(gallery.length,8);
assert.equal((read('gallery/index.html').match(/<article data-category=/g)||[]).length,8);
for(const network of ['ig','fb','instagram','facebook']) {
  const {attributes,suffix}=quote.campaignFrom('?utm_source='+network+'&utm_medium=paid_social&ref=AC01&fbclid=ignored');
  assert.equal(attributes.utm_source,network);assert(!('fbclid' in attributes));
  assert(suffix.includes(network.startsWith('i')?'Instagram':'Facebook'));
  assert(suffix.includes('AC01'));
  for(const svc of services){
    const text=quote.draft({service:svc.message,choices:[quote.examples[svc.slug][0]],area:' Marapong ',details:'Repair & install? #1 + 2.\n💡',suffix});
    const url=new URL(quote.whatsapp(business.number,text));
    assert.equal(url.searchParams.get('text'),text);
    assert.equal(url.origin+url.pathname,'https://wa.me/'+business.number);
    assert(text.includes(svc.message)&&text.includes('Area: Marapong')&&text.includes(quote.examples[svc.slug][0]));
  }
}
assert.equal(quote.campaignFrom('?utm_source=%3Cscript%3E&ref=invalid').suffix,'');
assert.equal(quote.draft({}),'Hi ROYALTY, could I get a quote?');
const script=read('assets/royalty.js');
assert(!script.includes("'Lead'"));assert(script.includes("'Contact'"));
assert(!script.includes('innerHTML'));assert(!script.includes('eval('));
console.log(pages.length+' pages, '+nLinks+' links and resources, '+nContacts+' phone and WhatsApp links, 24 ad drafts: all passed.');
console.log('Smallest mobile homepage candidates, fonts, scripts, all six photos, HTML and CSS, uncompressed:',[...bytes].reduce((total,p)=>total+statSync(join(root,p)).size,0),'bytes');
