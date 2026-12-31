// Regenerate all static pages with Node 18+. No packages or build step required to serve them.
import {mkdirSync,readFileSync,writeFileSync,existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve,dirname,join} from 'node:path';
import {business as biz,services,gallery,questions} from './catalogue.mjs';
const base=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const out = ['website', 'dist', '.'].map(dir=>join(base,dir)).find(path=>existsSync(join(path,'assets')));
if (!out) throw Error('Keep the assets folder with your website files.');
const icons=JSON.parse(readFileSync(new URL('./icons.json',import.meta.url),'utf8'));
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const svg=(name)=> {
  if(!icons[name]) throw Error('Missing icon '+name);
  return `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
};
const mark=`<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M4 18 20 4l16 14M9 15v20h22V15" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M23 10 11.7 24h7l-1.9 9L29 17h-8z" fill="currentColor"/></svg>`;
const favicon=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 54 54"><rect width="54" height="54" rx="12" fill="#ffbf24"/><g transform="translate(7 7)" color="#1c2124">${mark.replace('<svg ','<svg width="40" height="40" ')}</g></svg>`;
writeFileSync(join(out,'assets/icon.svg'),favicon);
const telephone='tel:+'+biz.number;
const phone=(where,label='Call now',cls='btn outline')=>`<a class="${cls}" data-contact="phone" data-location="${where}" href="${telephone}">${svg('Phone')}${label}</a>`;
const chat=(where,svc,label='WhatsApp us',cls='btn primary')=>{
  const message=svc?`Hi ROYALTY, could I get a quote for ${svc.message} in the Lephalale area?`:'Hi ROYALTY, could I get a quote for a job in the Lephalale area?';
  return `<a class="${cls}" data-contact="whatsapp" data-location="${where}" data-service="${svc?.slug||'general'}" href="https://wa.me/${biz.number}?text=${encodeURIComponent(message)}" rel="noreferrer">${svg('Whatsapp')}${label}</a>`;
};
const list=items=>items.map(x=>`<li>${svg('Check')}${esc(x)}</li>`).join('');
const save=(relative,contents)=>{const file=join(out,relative);mkdirSync(dirname(file),{recursive:true});writeFileSync(file,contents.replace(/^[ \t]+$/gm,'')+'\n')};

const pages = {
  home: ['Home', 'Electrician & Home Repairs in Lephalale',
    'Need an electrician in Lephalale? ROYALTY handles electrical repairs, aircon, gate motors, garage doors, electric fencing and CCTV. Call '+biz.display+'.'],
  services: ['Services', 'Repair & Installation Services in Lephalale',
    'Choose electrical work, aircon, gate motors, garage doors, electric fencing or CCTV for your home or business in Lephalale. Small jobs welcome.'],
  gallery: ['Gallery', 'Electrical, Aircon & Security Gallery in Lephalale',
    'See examples of the aircons, gate motors, garage doors, electric fences, electrical boards and CCTV systems we work with in Lephalale.'],
  faq: ['FAQs', 'Quotes, Call-outs & Service Areas in Lephalale',
    'Find out how ROYALTY quotes for repairs, which areas we cover around Lephalale and what to send us on WhatsApp.'],
  contact: ['Contact', 'Contact ROYALTY in Lephalale',
    'Call or WhatsApp '+biz.display+' for home and business repairs in Lephalale, Onverwacht and Marapong. Speak directly to the owner.'],
  quote: ['Get a quote', 'Get a Repair or Installation Quote in Lephalale',
    'Request a quote from ROYALTY in Lephalale. Choose one or more services, share your area and add a photo on WhatsApp.']
};
const routes = [...Object.keys(pages), ...services.map(s=>s.slug)];
const pathFor = route => route==='home' ? '' : route+'/';
const absolute = route => biz.site+'/'+pathFor(route);
const cid = biz.site+'/#business';
const wid = biz.site+'/#website';
const company = {
  '@type':'Organization','@id':cid, name:biz.name, url:absolute('home'), telephone:'+'+biz.number,
  image:biz.site+'/assets/photos/local-social.jpg', logo:biz.site+'/assets/icon.svg',
  areaServed:biz.areas,
  hasOfferCatalog:{'@type':'OfferCatalog',name:'Repairs and installations',itemListElement:services.map(s=>({
    '@type':'Offer', itemOffered:{'@type':'Service','@id':absolute(s.slug)+'#service',name:s.title,url:absolute(s.slug)}
  }))}
};
const website = {'@type':'WebSite','@id':wid, name:biz.name, url:absolute('home'), inLanguage:'en-ZA',publisher:{'@id':cid}};

function page(route) {
  const svc=services.find(s=>s.slug===route);
  const isHome=route==='home';
  const root=isHome?'./':'../';
  const url=absolute(route);
  const link=id=>root+pathFor(id);
  const quoteLink=link('quote')+(svc?'?service='+svc.slug:'');
  const logo=`<a class="brand" href="${link('home')}" aria-label="ROYALTY home"><span class="mark">${mark}</span><span>ROYALTY<small>Repairs &amp; Installations</small></span></a>`;
  const picture=(name,alt,sizes,priority=false)=>{
    const im=root+'assets/photos/'+name+'-';
    const technician=name==='technician'||name==='local';
    const sizesList=technician?[640,960,1536]:[480,960,1440];
    const photo=w=>im+w+'.webp';
    return `<img width="1536" height="1024" src="${photo(priority?960:sizesList[0])}" srcset="${sizesList.map(w=>photo(w)+' '+w+'w').join(', ')}" sizes="${sizes}" alt="${esc(alt)}" ${priority?'fetchpriority="high"':'loading="lazy"'} decoding="async">`;
  };
  const localAlt='ROYALTY electrician outside a home in Lephalale';
  const heroName=svc?(svc.image==='electrical'?'technician':svc.image):'local';
  const heroAlt=heroName==='technician'?'ROYALTY electrician beside a distribution board':svc?.alt||localAlt;
  const shareImage=biz.site+'/assets/photos/'+heroName+'-social.jpg';
  const [name,subject,desc]=svc?[svc.name,svc.title+' in Lephalale',svc.intro]:pages[route];
  const title=route==='contact'?subject+' | '+biz.display:subject+' | ROYALTY';
  const trail=[['Home','home']];
  if(svc) trail.push(['Services','services']);
  if(!isHome) trail.push([name,route]);
  const crumbs=`<ol class="crumbs" aria-label="Breadcrumb">${trail.map(([text,id])=>id===route?
    `<li aria-current="page">${esc(text)}</li>`:`<li><a href="${link(id)}">${text}</a>${svg('ChevronRight')}</li>`).join('')}</ol>`;
  const pageInfo={
    '@type':route==='contact'?'ContactPage':['services','gallery'].includes(route)?'CollectionPage':'WebPage',
    '@id':url+'#page',url,name:title,description:desc,inLanguage:'en-ZA',isPartOf:{'@id':wid},
    about:{'@id':svc?url+'#service':cid}
  };
  const graph=[company,website,pageInfo];
  if (route==='services') pageInfo.mainEntity={'@type':'ItemList',itemListElement:services.map((s,i)=>({
    '@type':'ListItem', position:i+1, name:s.title, url:absolute(s.slug)
  }))};
  if(!isHome) {
    pageInfo.breadcrumb={'@id':url+'#breadcrumb'};
    graph.push({'@type':'BreadcrumbList','@id':url+'#breadcrumb',itemListElement:trail.map(([name,id],idx)=>({
      '@type':'ListItem',position:idx+1,name,item:absolute(id)
    }))});
  }
  if(svc) graph.push({'@type':'Service','@id':url+'#service',name:svc.title,serviceType:svc.title,
    description:desc,areaServed:biz.areas,url,provider:{'@id':cid}});
  const head=`<!doctype html>
<html lang="en-ZA">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <meta name="theme-color" content="#ffffff">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <link rel="canonical" href="${url}">
  <link rel="icon" href="${root}assets/icon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${url}">
  <meta property="og:locale" content="en_ZA">
  <meta property="og:site_name" content="${esc(biz.name)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:image" content="${shareImage}">
  <meta property="og:image:alt" content="${esc(heroAlt)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="800">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="preload" href="${root}assets/fonts/dm-700.woff" as="font" type="font/woff" crossorigin>
  <link rel="stylesheet" href="${root}assets/style.css?v=3">
  <script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph})}</script>
  <noscript><style>#menu{display:none}@media(max-width:930px){nav{display:flex;position:static;flex-wrap:wrap;gap:.7rem;padding:0;box-shadow:none}nav>a{width:auto;min-height:44px}.top{height:auto;padding-block:.5rem;flex-wrap:wrap}.actions{order:-1}header{position:static}.top .brand{order:-2}}</style></noscript>
  <script src="${root}assets/settings.js" defer></script>
  <script src="${root}assets/enquiry.js?v=3" defer></script>
  <script src="${root}assets/royalty.js?v=3" defer></script>
</head>`;
  const header=`<button type="button" class="skip" hidden>Skip to content</button>
<header>
  <div class="wrap top">
    ${logo}
    <nav id="navigation" aria-label="Main navigation">
      ${Object.keys(pages).filter(id=>id!=='quote').map(id=>
        `<a href="${link(id)}"${id===route?' aria-current="page"':svc&&id==='services'?' class="active"':''}>${pages[id][0]}</a>`
      ).join('\n      ')}
    </nav>
    <div class="actions">
      ${route==='quote'?phone('header','<span>Call<span class="long-label"> now</span></span>','btn ink'):phone('header',biz.display,'telephone')+`<a class="btn ink" href="${quoteLink}" data-quote><span class="long-label">Get a quote</span><span class="short-label">Quote</span></a>`}
      <button id="menu" type="button" aria-expanded="false" aria-controls="navigation" aria-label="Open menu">${svg('Menu')}${svg('X')}</button>
    </div>
  </div>
</header>`;

  const location=`<span class="location">${svg('MapPin')}Lephalale, Limpopo</span>`;
  const underline=`<svg aria-hidden="true" class="stroke" viewBox="0 0 390 23" fill="currentColor" preserveAspectRatio="none">
    <path d="M2 15Q138 -5 292 4C328 5 362 10 388 16Q393 19 384 20C293 9 116 6 6 22Q-3 23 2 15Z"/>
    <path d="M65 18Q211 0 349 14Q238 6 65 18Z"/>
  </svg>`;
  const home=`<section class="hero" aria-labelledby="headline">
    <div class="portrait">${picture('local',localAlt,'(max-width: 700px) 100vw, 65vw',true)}</div>
    <div class="wrap">
      <div class="pitch">
        ${location}
        <h1 id="headline">Small repairs.<br>Big <span>installations.${underline}</span></h1>
        <p>Electrical work, aircon and security for your home or business. We come to you.</p>
        <div class="hero-links">
          ${chat('hero',null,'<span>WhatsApp<span class="wide"> for a</span> quote</span>')}
          ${phone('hero')}
        </div>
        <ul class="assurances">${list(['Speak to the owner','Price agreed upfront'])}</ul>
      </div>
    </div>
  </section>`;

  const homeServices=`<section class="home-services wrap">
    <div class="section-head">
      <h2>Our services</h2>
      <a href="${link('gallery')}" class="text-link">${svg('Images')}View gallery</a>
    </div>
    <div class="tiles">
      ${services.map(s=>`<a href="${link(s.slug)}" class="tile">
        ${picture(s.image,'','(max-width: 550px) 47vw, (max-width: 1050px) 32vw, 220px')}
        <span class="tile-symbol">${svg(s.icon)}</span>
        <span class="tile-name">${s.name}</span>
      </a>`).join('\n      ')}
    </div>
  </section>`;

  const howTo=`<section class="how">
    <div class="wrap help-grid">
      <div class="help-photo">${picture('technician','Electrician in a ROYALTY work shirt beside an electrical board','(max-width:700px) 95vw, 500px')}</div>
      <div class="help-copy">
        <h2>Show us the job.</h2>
        <p>Send a photo and tell us what needs fixing or fitting. We’ll let you know if we can quote from the photo or need to pop in.</p>
        <a class="btn ink" href="${quoteLink}">${svg('ClipboardPenLine')}Get a quote</a>
      </div>
    </div>
  </section>`;

  const directory=`<section class="wrap page directory">
    ${crumbs}
    <div class="section-head">
      <div><h1>What do you need help with?</h1>
        <p>From one faulty plug to a full installation, we cover Lephalale and nearby areas.</p></div>
      <a href="${link('gallery')}" class="text-link">${svg('Images')}View gallery</a>
    </div>
    <div class="catalogue">
      ${services.map((s,i)=>`<article>
        <a href="${link(s.slug)}" class="catalogue-link">
          <div class="catalogue-photo">${picture(s.image,'','(max-width:580px) 94vw, (max-width:930px) 46vw, 390px',i===0)}</div>
          <div class="summary"><h2>${svg(s.icon)}${s.name}</h2>
          <p>${esc(s.summary)}</p></div>
        </a>
        <div class="catalogue-actions">
          <a class="small-link" href="${link(s.slug)}" aria-label="Details for ${s.name}">Details</a>
          <a class="btn mini" href="${link('quote')}?service=${s.slug}" aria-label="Get a quote for ${s.name}">Get a quote</a>
        </div>
      </article>`).join('\n      ')}
    </div>
  </section>`;

  const invitation=`<section class="invitation">
    <div class="wrap"><div><h2>More than one job?</h2><p>Choose the services you need and send one request.</p></div>
      <a class="btn ink" href="${quoteLink}">${svg('ClipboardPenLine')}Get a quote</a>
    </div>
  </section>`;

  const servicePage=svc?`<div class="wrap page service">
    ${crumbs}
    <section class="service-intro">
      <div class="service-photo">${picture(heroName,heroAlt,'(max-width:700px) 95vw, 50vw',true)}</div>
      <div class="service-copy">
        <h1>${esc(svc.headline[0])}<br>${esc(svc.headline[1])}</h1>
        <p>${esc(svc.intro)}</p>
        <ul class="job-list">${list(svc.help)}</ul>
        <div class="hero-links">
          ${chat('hero',svc,'<span>WhatsApp<span class="wide"> for a</span> quote</span>')}
          ${phone('hero')}
        </div>
      </div>
    </section>
    <section class="job-advice">
      <div><h2>${esc(svc.faq[0])}</h2><p>${esc(svc.faq[1])}</p></div>
      <div><h2>What to send</h2><p>${esc(svc.tip)}</p>
        <a href="${quoteLink}" class="text-link">${svg('ClipboardPenLine')}Get a quote</a></div>
    </section>
    <section class="other">
      <h2>Other services</h2>
      <div class="related">${services.filter(s=>s!==svc).map(s=>`<a href="${link(s.slug)}">${svg(s.icon)}${s.name}</a>`).join('')}</div>
    </section>
  </div>`:'';
  const quote=`<section class="wrap page quotation">
    ${crumbs}
    <h1>Get a quote</h1>
    <p>Choose one or more jobs. Add photos in WhatsApp.</p>
    <form id="request" aria-label="WhatsApp quote" hidden>
      <div class="fields">
        <fieldset>
          <legend>What do you need?</legend>
          <div class="job-options">${services.map(s=>`<label>
            <input type="checkbox" name="service" value="${s.slug}" data-message="${esc(s.message)}" data-hint="${esc(s.hint)}" data-tip="${esc(s.tip)}">
            <span>${svg(s.icon)}${s.short}${svg('Check')}</span>
          </label>`).join('')}</div>
        </fieldset>
        <fieldset id="suggestions" hidden>
          <legend>More about the job <span>(optional)</span></legend>
          <div class="choices"></div>
        </fieldset>
        <label for="area">Your area <span>(optional)</span></label>
        <input type="text" id="area" maxlength="80" autocomplete="address-level2" placeholder="e.g. Onverwacht">
        <label for="details">Job details <span>(optional)</span></label>
        <textarea rows="3" id="details" maxlength="600" placeholder="Tell us what needs fixing or fitting."></textarea>
      </div>
      <div class="quote-side">
        <div class="draft">
          <div class="draft-head">${svg('Whatsapp')}<h2>Your message</h2></div>
          <p id="draft-text" dir="auto"></p>
          <button class="copy" id="copy-message" type="button">${svg('Copy')}<span>Copy message</span></button>
          <p id="copy-note" class="sr-only" role="status"></p>
        </div>
        <p id="advice" aria-live="polite"></p>
        <div class="submit-zone">
          <button class="btn primary" type="submit">${svg('Whatsapp')}Continue to WhatsApp</button>
          <p class="fine">Tap Send in WhatsApp to finish.</p>
        </div>
        <div class="alternative">Prefer to call? ${phone('quote',biz.display,'telephone')}</div>
      </div>
    </form>
    <noscript><div class="hero-links">${chat('quote',null,'Ask on WhatsApp')}${phone('quote',biz.display)}</div></noscript>
  </section>`;

  const faqs=`<section class="wrap page faq">
    ${crumbs}
    <div class="faq-grid">
      <div><h1>Common questions</h1>
      <p>Need a hand with something else?</p>
      ${chat('faq',null,'Ask on WhatsApp','btn primary')}</div>
      <div class="answers">
        ${questions.map(([q,a],i)=>`<details${i===0?' open':''}>
          <summary>${esc(q)}${svg('Plus')}</summary>
          <p>${esc(a).replace(biz.display,`<a data-contact="phone" data-location="answer" href="${telephone}">${biz.display}</a>`).replace('quote page',`<a href="${quoteLink}">quote page</a>`)}</p>
        </details>`).join('\n        ')}
      </div>
    </div>
  </section>`;

  const contact=`<section class="wrap page contact">
    ${crumbs}
    <div class="contact-grid">
      <div class="contact-copy">
        <h1>Dumelang, Lephalale.</h1>
        <p>Call or WhatsApp the owner directly.</p>
        <div class="contact-actions">
          ${phone('contact',biz.display,'telephone')}
          ${chat('contact',null,'WhatsApp us')}
        </div>
        <div class="areas"><h2>${svg('MapPin')}Where we work</h2>
          <p>Lephalale, Onverwacht and Marapong. For nearby farms and lodges, send your location so we can confirm the trip.</p>
        </div>
      </div>
      <div class="contact-photo">${picture('local',localAlt,'(max-width:700px) 95vw, 50vw',true)}</div>
    </div>
  </section>`;
  const galleryPage=`<section class="gallery page">
    <div class="wrap">
      ${crumbs}
      <h1>Service gallery</h1>
      <p>See the kind of equipment we fit and repair.</p>
      <div id="filters" role="group" aria-label="Filter photos" hidden>
        <button type="button" data-filter="all" aria-pressed="true">All services</button>
        ${services.map(s=>`<button type="button" data-filter="${s.slug}" aria-pressed="false">${s.name}</button>`).join('')}
      </div>
      <div id="gallery-grid">
        ${gallery.map(g=>`<article data-category="${g.slug}">
          <button type="button" data-photo="${root}assets/photos/${g.image}-1440.webp" class="enlarge" disabled aria-label="Enlarge photo of ${esc(g.gallery)}">${picture(g.image,g.alt,'(max-width: 600px) 96vw, (max-width: 960px) 45vw, 410px')}<span>${svg('ZoomIn')}</span></button>
          <h2>${esc(g.gallery)}</h2><a class="text-link" href="${root}${g.slug}/">${svg(g.icon)}${g.name}</a>
        </article>`).join('\n        ')}
      </div>
    </div>
    <dialog id="lightbox" aria-labelledby="caption">
      <button type="button" class="dismiss" data-close aria-label="Close photo" autofocus>${svg('X')}</button>
      <div class="light-media">
        <img id="large-photo" alt="" width="1440" height="960">
        <button type="button" data-move="-1" aria-label="Previous photo">${svg('ChevronLeft')}</button>
        <button type="button" data-move="1" aria-label="Next photo">${svg('ChevronRight')}</button>
      </div>
      <div class="light-bottom"><h2 id="caption" aria-live="polite"></h2>
        <a href="${quoteLink}" class="btn primary" id="photo-quote">Get a quote</a>
      </div>
    </dialog>
  </section>`;
  const footer=`<footer>
  <div class="wrap">
    <div class="foot-grid">
      <div>${logo}<p>Lephalale, Onverwacht and Marapong.</p></div>
      <div><h2>Services</h2><div class="footer-links">${services.map(s=>`<a href="${link(s.slug)}">${s.name}</a>`).join('')}</div></div>
      <div><h2>Get in touch</h2>${phone('footer',biz.display,'text-link')}${route==='quote'?`<button type="submit" form="request" class="text-link" data-form-contact hidden>${svg('Whatsapp')}Continue to WhatsApp</button>`:chat('footer',svc,'WhatsApp us','text-link')}</div>
    </div>
    <div class="end"><span>© <span id="year">2026</span> ROYALTY</span><button class="privacy" type="button" hidden>Privacy settings</button><span>Website by Zhetx Agency</span></div>
  </div>
</footer>
<aside class="quick" aria-label="Quick contact">${phone('mobile','Call now','btn outline')}${chat('mobile',svc,'WhatsApp us','btn primary')}</aside>
<div class="consent" role="region" aria-label="Advertising preferences" hidden>
  <p>Can we use the Meta Pixel to measure Facebook and Instagram ads? <button type="button" class="privacy">Privacy settings</button></p>
  <div><button type="button" data-choice="no" class="btn outline">No thanks</button><button type="button" data-choice="yes" class="btn ink">Allow</button></div>
</div>
<dialog id="privacy-info" aria-labelledby="privacy-title">
  <button class="dismiss" type="button" data-close aria-label="Close privacy settings">${svg('X')}</button>
  <h2 id="privacy-title">Privacy settings</h2>
  <h3>Contacting ROYALTY</h3>
  <p>The form prepares a draft on your device. When you continue, the draft opens in WhatsApp. You choose what to send. We use your message to discuss the job and give you a quote.</p>
  <div id="ad-choices" hidden>
    <h3>Advertising measurement</h3>
    <p>If you agree, Meta Pixel may use cookies and share page links, device information, service views and contact clicks with Meta to measure our ads. We leave your job details out. You can change your choice here at any time.</p>
    <p class="decision"></p>
    <div><button type="button" data-choice="no" class="btn outline">Decline</button><button type="button" data-choice="yes" class="btn ink">Allow</button></div>
  </div>
  <p>For questions, please call ${phone('privacy',biz.display,'text-link')}.</p>
</dialog>
</body>
</html>`;
  const content=svc?servicePage:{
    home:home+homeServices+howTo, services:directory+invitation, gallery:galleryPage, faq:faqs, contact, quote
  }[route];
  save(pathFor(route)+'index.html',`${head}
<body data-page="${route}">
${header}
<main id="main" tabindex="-1">
  ${content}
</main>
${footer}`);
}
routes.forEach(page);
save('robots.txt',`User-agent: *
Allow: /
Sitemap: ${biz.site}/sitemap.xml`);
save('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map(id=>`  <url><loc>${absolute(id)}</loc></url>`).join('\n')}
</urlset>`);
