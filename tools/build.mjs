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
const favicon=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 54 54"><rect width="54" height="54" rx="12" fill="#f5b82b"/><g transform="translate(7 7)" color="#14372d">${mark.replace('<svg ','<svg width="40" height="40" ')}</g></svg>`;
writeFileSync(join(out,'assets/icon.svg'),favicon);
const telephone='tel:+'+biz.number;
const phone=(where,label='Call now',cls='btn outline')=>`<a class="${cls}" data-contact="phone" data-location="${where}" href="${telephone}">${svg('Phone')}${label}</a>`;
const chat=(where,svc,label='WhatsApp us',cls='btn primary')=>{
  const message=svc?`Hi ROYALTY, could I get a quote for ${svc.message} in the Lephalale area?`:'Hi ROYALTY, could I get a quote for a job in the Lephalale area?';
  return `<a class="${cls}" data-contact="whatsapp" data-location="${where}" data-service="${svc?.slug||'general'}" href="https://wa.me/${biz.number}?text=${encodeURIComponent(message)}" rel="noreferrer">${svg('Whatsapp')}${label}</a>`;
};
const list=items=>items.map(x=>`<li>${svg('CircleCheck')}${esc(x)}</li>`).join('');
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
    'Request a quote from ROYALTY in Lephalale. Choose a service, share your area and add a photo of the job on WhatsApp.']
};
const routes = [...Object.keys(pages), ...services.map(s=>s.slug)];
const pathFor = route => route==='home' ? '' : route+'/';
const absolute = route => biz.site+'/'+pathFor(route);
const cid = biz.site+'/#business';
const wid = biz.site+'/#website';
const company = {
  '@type':'Organization','@id':cid, name:biz.name, url:absolute('home'), telephone:'+'+biz.number,
  image:biz.site+'/assets/photos/technician-social.jpg?v=2', logo:biz.site+'/assets/icon.svg',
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
    const technician=name==='technician';
    const sizesList=technician?[640,960,1536]:[480,960,1440];
    const photo=w=>im+w+'.webp'+(technician?'?v=2':'');
    return `<img width="1536" height="1024" src="${photo(priority?960:sizesList[0])}" srcset="${sizesList.map(w=>photo(w)+' '+w+'w').join(', ')}" sizes="${sizes}" alt="${esc(alt)}" ${priority?'fetchpriority="high"':'loading="lazy"'} decoding="async">`;
  };
  const heroName=svc&&svc.image!=='electrical'?svc.image:'technician';
  const heroAlt=heroName==='technician'?'ROYALTY electrician beside a distribution board':svc.alt;
  const shareImage=heroName==='technician'?company.image:biz.site+'/assets/photos/'+heroName+'-social.jpg';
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
  <meta name="theme-color" content="#14372d">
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
  <link rel="stylesheet" href="${root}assets/style.css?v=2">
  <script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph})}</script>
  <noscript><style>#menu{display:none}@media(max-width:900px){nav{display:flex;position:static;flex-wrap:wrap;gap:.7rem;padding:0;box-shadow:none}nav>a{width:auto;min-height:44px}.top{height:auto;padding-block:.5rem;flex-wrap:wrap}.actions{order:-1}header{position:static}.top .brand{order:-2}}</style></noscript>
  <script src="${root}assets/settings.js" defer></script>
  <script src="${root}assets/enquiry.js" defer></script>
  <script src="${root}assets/royalty.js?v=2" defer></script>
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
      ${route==='quote'?phone('header','<span>Call<span class="long-label"> now</span></span>','btn green'):phone('header',biz.display,'telephone')+`<a class="btn green" href="${quoteLink}"><span class="long-label">Get a quote</span><span class="short-label">Quote</span></a>`}
      <button id="menu" type="button" aria-expanded="false" aria-controls="navigation" aria-label="Open menu">${svg('Menu')}${svg('X')}</button>
    </div>
  </div>
</header>`;
  const hero=`<section class="hero ${svc?'service-hero':''} ${heroName==='technician'?'worker':'equipment'}" aria-labelledby="headline">
    <div class="hero-media">${picture(heroName,heroAlt,'(max-width: 740px) 100vw, 65vw',true)}</div>
    <div class="wrap">
      <div class="hero-content">
        ${svc?crumbs:`<div class="location">${svg('MapPin')}Lephalale, Limpopo</div>`}
        <h1 id="headline">${esc(svc?.headline[0]||'Small repairs.')} <span>${esc(svc?.headline[1]||'Big installations.')}</span></h1>
        <p>${esc(svc?.intro||'Power tripping? Gate stuck? Our electrician comes to your home or business in Lephalale.')}</p>
        <div class="hero-links">
          ${chat('hero',svc,'<span>WhatsApp<span class="long-label"> for a</span> quote</span>')}
          ${phone('hero')}
        </div>
        <ul class="proof">${list(['Small jobs welcome','Owner-run'])}</ul>
      </div>
    </div>
  </section>`;

  const cards=`<section class="section services ${isHome?'':'catalogue'}">
    <div class="wrap">
      ${isHome?'':crumbs}
      <div class="section-header">
        <div>${isHome?'<p class="label">Our services</p><h2>How can we help?</h2>':
          '<h1>Our services</h1><p>Repairs and installations for homes and businesses in Lephalale.</p>'}</div>
        <a href="${link('gallery')}" class="text-link">${svg('Images')}View gallery</a>
      </div>
      <div class="cards">
        ${services.map((s,i)=>`<a class="service-card" href="${link(s.slug)}">
          <div class="photo">${picture(s.image,'',isHome?'(max-width: 600px) 46vw, (max-width: 1040px) 30vw, 210px':'(max-width: 600px) 46vw, (max-width: 900px) 45vw, (max-width: 1320px) 30vw, 400px',!isHome&&i===0)}</div>
          <span class="service-icon">${svg(s.icon)}</span>
          <span class="service-title">${s.name}</span>
          ${isHome?'':`<span class="description">${esc(s.summary)}</span>`}
        </a>`).join('\n        ')}
      </div>
    </div>
  </section>`;
  const invitation=`<section class="personal section"><div class="wrap">
    <div><h2>Got a few jobs in mind?</h2><p>Send us one list on WhatsApp. A photo or two will help us quote.</p></div>
    <a class="btn green" href="${quoteLink}">Get a quote ${svg('ChevronRight')}</a>
  </div></section>`;
  const details=svc?`<section class="section service-detail">
    <div class="wrap split">
      <div>
        <p class="label">${esc(svc.name)}</p>
        <h2>What we do</h2>
        <ul class="help-list">${list(svc.help)}</ul>
        <a class="text-link" href="${link('services')}">All services ${svg('ChevronRight')}</a>
      </div>
      <div class="answer">
        <h2>${esc(svc.faq[0])}</h2>
        <p>${esc(svc.faq[1])}</p>
        <a class="btn green" href="${quoteLink}">Get a quote ${svg('ChevronRight')}</a>
      </div>
    </div>
  </section>`:'';

  const quote=`<section class="section quote" aria-labelledby="quote-title">
    <div class="wrap">
      ${crumbs}
      <div class="quote-grid">
        <div class="intro">
          <h1 id="quote-title">Get a quote</h1>
          <p>Tell us about the job. Add photos in WhatsApp.</p>
        </div>
        <div class="quote-card">
          <form id="request" aria-label="WhatsApp quote" hidden>
            <label>Service
              <span class="select"><select id="job">
                <option value="general" data-message="">Choose a service or ask us</option>
                ${services.map(s=>`<option value="${s.slug}" data-message="${esc(s.message)}" data-hint="${esc(s.hint)}" data-tip="${esc(s.tip)}">${s.name}</option>`).join('')}
                <option value="multiple" data-message="more than one service">More than one service</option>
              </select>${svg('ChevronDown')}</span>
            </label>
            <div id="suggestions" hidden>
              <p id="suggestions-title">Choose what fits <span>(optional)</span></p>
              <div class="choices" role="group" aria-labelledby="suggestions-title"></div>
            </div>
            <label>Your area <span>(optional)</span><input id="area" maxlength="80" type="text" autocomplete="address-level2" placeholder="e.g. Onverwacht"></label>
            <label>Job details <span>(optional)</span><textarea rows="2" id="details" maxlength="600" placeholder="What needs fixing or installing?"></textarea></label>
            <button class="btn green" type="submit">${svg('Whatsapp')}Continue to WhatsApp</button>
            <p class="fine">You can edit the message before you send it.</p>
          </form>
          <noscript>${chat('quote',null,'Ask on WhatsApp')}</noscript>
        </div>
        <div class="quote-note">
          <h2>${svg('Camera')} What helps us quote?</h2>
          <p id="advice" aria-live="polite">A photo of the job and your area in or around Lephalale.</p>
          <p>Prefer to talk?</p> ${phone('quote',biz.display,'telephone')}
        </div>
      </div>
    </div>
  </section>`;

  const faqs=`<section class="section faq">
    <div class="wrap">
      ${crumbs}
      <div class="split">
        <div class="intro"><h1>Common questions</h1>
          <p>Something else on your mind?</p>${phone('faq',biz.display,'telephone')}</div>
        <div class="answers">${questions.map(([q,a])=>`<div>
          <h2>${esc(q)}</h2><p>${esc(a).replace(biz.display,`<a data-contact="phone" data-location="answer" href="${telephone}">${biz.display}</a>`)}</p>
        </div>`).join('\n        ')}
        <a href="${quoteLink}" class="btn green">Get a quote ${svg('ChevronRight')}</a></div>
      </div>
    </div>
  </section>`;

  const contact=`<section class="section contact">
    <div class="wrap">
      ${crumbs}
      <div class="contact-grid">
        <div class="intro">
          <p class="label">Contact ROYALTY</p>
          <h1>Dumelang, Lephalale.</h1>
          <p>Give us a call or send a WhatsApp. You’ll speak directly to the owner.</p>
          <div class="contact-actions">
            ${phone('contact',biz.display,'telephone')}
            ${chat('contact',null,'WhatsApp us','btn green')}
          </div>
        </div>
        <div class="areas">
          <span class="area-icon">${svg('MapPin')}</span>
          <h2>We come to you</h2>
          <p>We work in Lephalale, Onverwacht and Marapong.</p>
          <p>On a nearby farm or at a lodge? Send us your location so we can confirm the trip.</p>
          <a class="text-link" href="${link('services')}">Our services ${svg('ChevronRight')}</a>
        </div>
      </div>
    </div>
  </section>`;
  const galleryPage=`<section class="section gallery">
    <div class="wrap">
      ${crumbs}
      <h1>Our services in pictures</h1>
      <p>Here’s the kind of equipment we work with in Lephalale.</p>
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
        <a href="${quoteLink}" class="btn green" id="photo-quote">Get a quote</a>
      </div>
    </dialog>
  </section>`;
  const footer=`<footer>
  <div class="wrap">
    <div class="foot-grid">
      <div>${logo}<p>Electrical work, aircon and security for homes and businesses in Lephalale, Limpopo.</p></div>
      <div><h2>Service areas</h2><p>Lephalale, Onverwacht and Marapong. Ask us about nearby farms and lodges.</p></div>
      <div><h2>Contact us</h2>${phone('footer',biz.display,'text-link')}${route==='quote'?`<button type="submit" form="request" class="text-link" data-form-contact hidden>${svg('Whatsapp')}Continue to WhatsApp</button>`:chat('footer',svc,'WhatsApp us','text-link')}</div>
    </div>
    <div class="end"><span>© <span id="year">2026</span> ROYALTY</span><button class="privacy" type="button" hidden>Privacy settings</button><span>Website by Zhetx Agency</span></div>
  </div>
</footer>
<aside class="quick" aria-label="Quick contact">${phone('mobile','Call now','btn on-white')}${chat('mobile',svc,'WhatsApp us','btn green')}</aside>
<div class="consent" role="region" aria-label="Advertising preferences" hidden>
  <p>Can we use the Meta Pixel to measure Facebook and Instagram ads? <button type="button" class="privacy">Privacy settings</button></p>
  <div><button type="button" data-choice="no" class="btn on-white">No thanks</button><button type="button" data-choice="yes" class="btn green">Allow</button></div>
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
    <div><button type="button" data-choice="no" class="btn on-white">Decline</button><button type="button" data-choice="yes" class="btn green">Allow</button></div>
  </div>
  <p>For questions, please call ${phone('privacy',biz.display,'text-link')}.</p>
</dialog>
</body>
</html>`;
  const content=svc?hero+details:{
    home:hero+cards+invitation, services:cards+invitation, gallery:galleryPage, faq:faqs, contact, quote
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
