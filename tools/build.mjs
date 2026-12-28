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
const favicon=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 54 54"><rect width="54" height="54" rx="12" fill="#ffbe23"/><g transform="translate(7 7)" color="#0c392d">${mark.replace('<svg ','<svg width="40" height="40" ')}</g></svg>`;
writeFileSync(join(out,'assets/icon.svg'),favicon);
const telephone='tel:+'+biz.number;
const phone=(where,label='Call now',cls='btn outline')=>`<a class="${cls}" data-contact="phone" data-location="${where}" href="${telephone}">${svg('Phone')}${label}</a>`;
const chat=(where,svc,label='WhatsApp us',cls='btn primary')=>{
  const message=svc?`Hi ROYALTY, could I get a quote for ${svc.message} in the Lephalale area?`:'Hi ROYALTY, could I get a quote for a job in the Lephalale area?';
  return `<a class="${cls}" data-contact="whatsapp" data-location="${where}" data-service="${svc?.slug||'general'}" href="https://wa.me/${biz.number}?text=${encodeURIComponent(message)}" rel="noreferrer">${svg('Whatsapp')}${label}</a>`;
};
const list=items=>items.map(x=>`<li>${svg('CircleCheck')}${esc(x)}</li>`).join('');
const save=(relative,contents)=>{const file=join(out,relative);mkdirSync(dirname(file),{recursive:true});writeFileSync(file,contents+'\n')};

function page(svc=null,isGallery=false){
  const isHome=!svc&&!isGallery;
  const root=isHome?'./':'../';
  const route=svc?.slug||(isGallery?'gallery':'home');
  const url=biz.site+'/'+(isHome?'':route+'/');
  const homeLink=id=>isHome?'#'+id:root+'#'+id;
  const logo=`<a class="brand" href="${homeLink('home')}" aria-label="ROYALTY home"><span class="mark">${mark}</span><span>ROYALTY<small>Repairs &amp; Installations</small></span></a>`;
  const picture=(name,alt,sizes,priority=false,cls='')=>{
    const im=root+'assets/photos/'+name+'-';
    const sizesList=name==='technician'?[640,960,1536]:[480,960,1440];
    return `<img width="1536" height="1024" class="${cls}" src="${im}${priority?960:sizesList[0]}.webp" srcset="${sizesList.map(w=>im+w+'.webp '+w+'w').join(', ')}" sizes="${sizes}" alt="${esc(alt)}" ${priority?'fetchpriority="high"':'loading="lazy"'} decoding="async">`;
  };
  const heroName=svc&&svc.image!=='electrical'?svc.image:'technician';
  const desc=svc?.intro||(isGallery?'See examples of our six repair and installation services for homes and businesses in Lephalale.':'Electrical repairs, aircon, gate motors, garage doors, electric fencing and CCTV in Lephalale. Call 076 247 0639 or request a quote on WhatsApp.');
  const title=(svc?.title||(isGallery?'Service gallery':'Repairs & installations'))+' in Lephalale | ROYALTY';
  const company={'@type':'HomeAndConstructionBusiness','@id':biz.site+'/#business',name:biz.name,url:biz.site+'/',telephone:'+'+biz.number,
    image:biz.site+'/assets/photos/technician-social.jpg',areaServed:['Lephalale','Onverwacht','Marapong'],
    hasOfferCatalog:{'@type':'OfferCatalog',name:'Repairs and installations',itemListElement:services.map(s=>({'@type':'Offer',itemOffered:{'@type':'Service',name:s.title,url:biz.site+'/'+s.slug+'/'}}))}};
  const graph=[company];
  if(svc) graph.push({'@type':'Service',name:svc.title,description:desc,areaServed:company.areaServed,url,provider:{'@id':company['@id']}});
  const head=`<!doctype html>
<html lang="en-ZA">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <meta name="theme-color" content="#0b382d">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <link rel="canonical" href="${url}">
  <link rel="icon" href="${root}assets/icon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${url}">
  <meta property="og:locale" content="en_ZA">
  <meta property="og:site_name" content="${esc(biz.name)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:image" content="${biz.site}/assets/photos/${heroName}-social.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="800">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="preload" href="${root}assets/fonts/dm-700.woff" as="font" type="font/woff" crossorigin>
  <link rel="stylesheet" href="${root}assets/style.css">
  <script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph})}</script>
  <noscript><style>#services-toggle,#menu{display:none}.submenu{min-height:0}#service-links[hidden]{position:static;display:block!important;border:0;box-shadow:none;min-width:auto;padding:0}#service-links a:not(:first-child){display:none}@media(max-width:900px){nav{display:flex;position:static;flex-wrap:wrap;gap:.7rem;padding:0;box-shadow:none}nav>a,nav .submenu{width:auto;min-height:44px}.top{height:auto;padding-block:.5rem;flex-wrap:wrap}.actions{order:-1}header{position:static}.top .brand{order:-2}}</style></noscript>
  <script src="${root}assets/settings.js" defer></script>
  <script src="${root}assets/enquiry.js" defer></script>
  <script src="${root}assets/royalty.js" defer></script>
</head>`;
  const serviceLinks=services.map(s=>`<a href="${root}${s.slug}/"${svc===s?' aria-current="page"':''}>${svg(s.icon)}${s.name}</a>`).join('\n        ');
  const header=`<a class="skip" href="#main">Skip to content</a>
<header>
  <div class="wrap top">
    ${logo}
    <nav id="navigation" aria-label="Main navigation">
      <a href="${homeLink('home')}" ${isHome?'aria-current="page"':''}>Home</a>
      <div class="submenu">
        <button id="services-toggle" type="button" aria-expanded="false" aria-controls="service-links" class="${svc?'active':''}">Services ${svg('ChevronDown')}</button>
        <div id="service-links" hidden>
          <a href="${homeLink('services')}">${svg('Grid2x2')}All services</a>
          ${serviceLinks}
        </div>
      </div>
      <a href="${root}gallery/" ${isGallery?'aria-current="page"':''}>Gallery</a>
      <a href="${isGallery?homeLink('faq'):'#faq'}">FAQs</a>
      <a href="#contact">Contact</a>
    </nav>
    <div class="actions">
      ${phone('header',biz.display,'telephone')}
      <a class="btn green" href="#quote">Get a quote</a>
      <button id="menu" type="button" aria-expanded="false" aria-controls="navigation" aria-label="Open menu">${svg('Menu')}${svg('X')}</button>
    </div>
  </div>
</header>`;
  const hero=`<section class="hero ${svc?'service-hero':''} ${heroName==='technician'?'worker':'equipment'}" aria-labelledby="headline">
    <div class="hero-media">${picture(heroName,heroName==='technician'?'Illustration of an electrician checking a distribution board':svc.alt,'(max-width: 740px) 100vw, 67vw',true)}</div>
    <div class="wrap">
      <div class="hero-content">
        <div class="location">${svg('MapPin')}Lephalale, Limpopo</div>
        <h1 id="headline">${esc(svc?.headline[0]||'Expert repairs &')} <span>${esc(svc?.headline[1]||'installations')}</span></h1>
        <p>${esc(svc?.intro||'Electrical work, aircon, gate motors, garage doors, electric fencing and CCTV for homes and businesses.')}</p>
        <div class="hero-links">
          ${chat('hero',svc,'WhatsApp for a quote')}
          ${phone('hero')}
        </div>
        <ul class="proof">${list(['Owner-operated','We come to you'])}</ul>
      </div>
    </div>
  </section>`;
  const cards=`<section id="services" class="section services">
    <div class="wrap">
      <div class="section-header">
        <div>
          <p class="label">Our services</p>
          <h2>${svc?'Other services':'What do you need help with?'}</h2>
        </div>
        <a href="${root}gallery/" class="text-link">${svg('Images')}View gallery</a>
      </div>
      <div class="cards ${svc?'five':''}">
        ${services.filter(s=>s!==svc).map(s=>`<a class="service-card" href="${root}${s.slug}/">
          <div class="photo">${picture(s.image,'','(max-width: 600px) 46vw, (max-width: 1040px) 30vw, 210px')}</div>
          <span class="service-icon">${svg(s.icon)}</span>
          <span class="service-title">${s.name}</span>
        </a>`).join('\n        ')}
      </div>
    </div>
  </section>`;
  const details=svc?`<section class="section service-detail">
    <div class="wrap help">
      <div><p class="label">${svc.name}</p><h2>How we can help</h2></div>
      <ul class="help-list">${list(svc.help)}</ul>
      <a class="btn green" href="#quote">Request a quote</a>
    </div>
  </section>`:'';
  const steps=[
    ['MessageCircle','Tell us what you need','Share your area and a short description of the job.'],
    ['Camera','Add a photo in WhatsApp',svc?.tip||'A photo of the equipment or the area helps us understand the job.'],
    ['CalendarCheck','Discuss the next step','You’ll speak directly to the owner. We’ll let you know if we need to visit before quoting.']
  ];
  const quote=`<section class="section quote" id="quote" aria-labelledby="quote-title">
    <div class="wrap quote-grid">
      <div>
        <p class="label">How it works</p>
        <h2 id="quote-title">Get a quote on WhatsApp</h2>
        <ol class="steps">${steps.map(([icon,title,text])=>`<li><span>${svg(icon)}</span><div><h3>${title}</h3><p>${esc(text)}</p></div></li>`).join('')}</ol>
      </div>
      <div class="quote-card">
        <h3>Tell us about the job</h3>
        <form id="request" aria-label="WhatsApp quote" hidden>
          <label>Service
            <span class="select"><select id="job">
              <option value="general" data-message="">Choose a service or ask us</option>
              ${services.map(s=>`<option value="${s.slug}" data-message="${esc(s.message)}" data-hint="${esc(s.hint)}"${svc===s?' selected':''}>${s.name}</option>`).join('')}
              <option value="multiple" data-message="more than one service">More than one service</option>
            </select>${svg('ChevronDown')}</span>
          </label>
          <div id="suggestions" hidden>
            <p id="suggestions-title">What do you need? <span>(optional)</span></p>
            <div class="choices" role="group" aria-labelledby="suggestions-title"></div>
          </div>
          <label>Your area <span>(optional)</span><input id="area" maxlength="80" type="text" autocomplete="address-level2" placeholder="e.g. Onverwacht"></label>
          <label>Job details <span>(optional)</span><textarea rows="3" id="details" maxlength="600" placeholder="${esc(svc?.hint||'What needs fixing or installing?')}"></textarea></label>
          <button class="btn green" type="submit">${svg('Whatsapp')}Continue to WhatsApp</button>
          <p class="fine">You can edit the message and attach photos before you send it.</p>
        </form>
        <noscript><p>Send us your area and a short description of the job.</p>${chat('quote',svc)}</noscript>
      </div>
    </div>
  </section>`;
  const faqs=`<section class="section faq" id="faq">
    <div class="wrap split">
      <div><p class="label">FAQs</p><h2>Common questions</h2>
        <p>Still unsure? Give us a call.</p>${phone('faq',biz.display,'telephone')}</div>
      <div class="accordions">${(svc?[svc.faq,...questions]:questions).map(([q,a])=>`<details><summary>${esc(q)}${svg('Plus')}</summary><p>${esc(a).replace(biz.display,`<a data-contact="phone" data-location="answer" href="${telephone}">${biz.display}</a>`)}</p></details>`).join('\n      ')}</div>
    </div>
  </section>`;
  const galleryPage=`<section class="section gallery">
    <div class="wrap">
      <p class="label">Gallery</p>
      <h1>Our services in pictures</h1>
      <p>See examples of the equipment we install and repair.</p>
      <div id="filters" role="group" aria-label="Filter photos" hidden>
        <button type="button" data-filter="all" aria-pressed="true">All services</button>
        ${services.map(s=>`<button type="button" data-filter="${s.slug}" aria-pressed="false">${s.name}</button>`).join('')}
      </div>
      <div id="gallery-grid">
        ${gallery.map(g=>`<article data-category="${g.slug}">
          <a href="${root}assets/photos/${g.image}-1440.webp" class="enlarge" aria-label="Enlarge photo of ${esc(g.gallery)}">${picture(g.image,g.alt,'(max-width: 600px) 96vw, (max-width: 960px) 45vw, 410px')}<span>${svg('ZoomIn')}</span></a>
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
        <a href="#quote" class="btn green" id="photo-quote">Get a quote</a>
      </div>
    </dialog>
  </section>`;
  const footer=`<footer id="contact">
  <div class="wrap">
    <div class="foot-grid">
      <div>${logo}<p>Owner-operated repairs and installations for homes and businesses in Lephalale, Limpopo.</p></div>
      <div><h2>Service areas</h2><p>Lephalale, Onverwacht and Marapong. Contact us to confirm travel to nearby farms and lodges.</p></div>
      <div><h2>Contact us</h2>${phone('footer',biz.display,'text-link')}${chat('footer',svc,'WhatsApp us','text-link')}</div>
    </div>
    <div class="end"><span>© <span id="year">2026</span> ROYALTY</span><button class="privacy" type="button" hidden>Privacy settings</button><span>Website by Zhetx Agency</span></div>
  </div>
</footer>
<aside class="quick" aria-label="Quick contact">${phone('mobile','Call now','btn on-white')}${chat('mobile',svc,'WhatsApp us','btn green')}</aside>
<div class="consent" role="region" aria-label="Advertising preferences" hidden>
  <p>Can we use the Meta Pixel to measure Facebook and Instagram ads? <button type="button" class="privacy">Learn more</button></p>
  <div><button type="button" data-choice="no" class="btn on-white">No thanks</button><button type="button" data-choice="yes" class="btn green">Allow</button></div>
</div>
<dialog id="privacy-info" aria-labelledby="privacy-title">
  <button class="dismiss" type="button" data-close aria-label="Close privacy settings">${svg('X')}</button>
  <h2 id="privacy-title">Privacy settings</h2>
  <h3>Contacting ROYALTY</h3>
  <p>We use the details you send us to discuss and quote for your job. The form prepares a message in your browser. Continuing passes the draft to WhatsApp. You decide whether to send it to us.</p>
  <div id="ad-choices" hidden>
    <h3>Advertising measurement</h3>
    <p>With your permission the Meta Pixel may use cookies and share page URLs, device information, service views and contact clicks with Meta to measure and improve our ads. We don’t include your typed job details in these events. You can change your choice here at any time.</p>
    <p class="decision"></p>
    <div><button type="button" data-choice="no" class="btn on-white">Decline</button><button type="button" data-choice="yes" class="btn green">Allow</button></div>
  </div>
  <p>For questions, please call ${phone('privacy',biz.display,'text-link')}.</p>
</dialog>
</body>
</html>`;
  save(isHome?'index.html':route+'/index.html',`${head}
<body data-page="${route}" id="home">
${header}
<main id="main">
  ${isGallery?galleryPage:hero}
  ${svc?details:isGallery?'':cards}
  ${quote}
  ${svc?cards:''}
  ${isGallery?'':faqs}
</main>
${footer}`);
}
page();
services.forEach(service=>page(service));
page(null,true);
save('robots.txt',`User-agent: *
Allow: /
Sitemap: ${biz.site}/sitemap.xml`);
save('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['',...services.map(s=>s.slug+'/'),'gallery/'].map(path=>`  <url><loc>${biz.site}/${path}</loc></url>`).join('\n')}
</urlset>`);
