(() => {
  'use strict';
  const q = (selector, root = document) => root.querySelector(selector);
  const all = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const page = document.body.dataset.page;
  const isHome = page === 'home';
  const slugs = new Set(Object.keys(RoyaltyEnquiry.examples));
  const servicePage = slugs.has(page);
  const number = q('a[href^="tel:"]').getAttribute('href').slice(5);
  const form = q('#request');
  const {attributes:campaign, suffix} = RoyaltyEnquiry.campaignFrom(location.search);
  const waLink = message => RoyaltyEnquiry.whatsapp(number,message);
  const fileMode = location.protocol === 'file:';

  // Preserve only supported campaign fields. Never put the visitor’s own text in a page URL.
  function pageURL(href) {
    const target = new URL(href, location.href);
    if (fileMode && target.pathname.endsWith('/')) target.pathname += 'index.html';
    for (const [key,value] of Object.entries(campaign)) target.searchParams.set(key,value);
    return target;
  }
  // Previously shared bookmarks and ads can still open the corresponding full page.
  function legacy() {
    const hash = location.hash.slice(1).toLowerCase();
    const slug = hash === 'estimate' ? 'quote' : hash;
    if (!['services','gallery','faq','contact','quote','home'].includes(slug) && !slugs.has(slug)) return false;
    const href = (isHome ? './' : '../') + (slug==='home' ? '' : slug+'/');
    const target = pageURL(href);
    const service = servicePage ? page : new URLSearchParams(location.search).get('service');
    if (slug==='quote' && slugs.has(service)) target.searchParams.set('service',service);
    location.replace(target.href);
    return true;
  }
  if (legacy()) return;
  window.addEventListener('hashchange',legacy);
  for (const link of all('a[href]')) {
    const href = link.getAttribute('href');
    if (link.dataset.contact === 'whatsapp') {
      const message = new URL(link.href).searchParams.get('text');
      link.href = waLink(message+suffix);
    } else if (href.startsWith('./') || href.startsWith('../')) {
      link.href = pageURL(href).href;
    }
  }

  const skip = q('.skip');
  skip.hidden=false;
  skip.addEventListener('click',()=>q('main').focus());
  const menu = q('#menu');
  const nav = q('#navigation');
  function setNav(open) {
    nav.classList.toggle('open',open);
    menu.setAttribute('aria-expanded',String(open));
    menu.setAttribute('aria-label',open?'Close menu':'Open menu');
  }
  menu.addEventListener('click',event=>{
    setNav(!nav.classList.contains('open'));
    if (!event.detail && nav.classList.contains('open')) q('a',nav).focus();
  });
  document.addEventListener('click',event=>{
    if (!event.target.closest('header') || event.target.closest('a')) setNav(false);
  });
  document.addEventListener('focusin',event=>{
    if (!event.target.closest('header')) setNav(false);
  });
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape' && nav.classList.contains('open')) {setNav(false);menu.focus();}
  });
  matchMedia('(max-width:930px)').addEventListener('change',()=>setNav(false));
  q('#year').textContent = String(new Date().getFullYear());

  // Keep the mobile bar off the form and out of the way of existing contact controls.
  const heroActions = q('.hero-links, .contact-actions');
  let frame = false;
  function updateDock() {
    frame = false;
    if (form || page==='contact') return;
    const above = !heroActions || heroActions.getBoundingClientRect().bottom < q('header').offsetHeight;
    const contact = q('footer .foot-grid > div:last-child').getBoundingClientRect();
    const contactVisible = contact.bottom < innerHeight && contact.top > 60;
    document.body.classList.toggle('show-dock',above && !contactVisible);
  }
  function queueDock() {
    if (!frame) {frame=true;requestAnimationFrame(updateDock);}
  }
  addEventListener('scroll',queueDock,{passive:true});
  addEventListener('resize',queueDock);
  addEventListener('pageshow',queueDock);
  if ('ResizeObserver' in window) new ResizeObserver(queueDock).observe(document.body);
  queueDock();

  // Direct links and form submissions are contact attempts. A sent message or answered call
  // cannot be confirmed by this website. Never pass draft text or area to the event layer.
  function track(event,service,placement) {
    const detail = {event,service,placement,landing_page:page};
    (window.dataLayer=window.dataLayer||[]).push(detail);
    if (pixelReady && (event==='whatsapp_click'||event==='phone_click')) {
      window.fbq('track','Contact',{content_name:service,content_category:event==='phone_click'?'phone':'whatsapp',placement});
    }
  }
  let pixelReady = false;
  const selectedJobs=()=>form?all('input[name="service"]:checked',form):[];
  const serviceContext=()=> {
    const selection=selectedJobs();
    if (selection.length>1) return 'multiple';
    return selection[0]?.value||(servicePage?page:'general');
  };
  document.addEventListener('click',event=>{
    const a = event.target.closest('[data-contact]');
    if (a) track(a.dataset.contact+'_click',a.dataset.service||serviceContext(),a.dataset.location);
  });
  if (form) {
    const requested=new URLSearchParams(location.search).get('service');
    const services=all('input[name="service"]',form);
    const area=q('#area'), details=q('#details'), advice=q('#advice');
    const preview=q('#draft-text'), copy=q('#copy-message'), copyNote=q('#copy-note');
    const suggestions=q('#suggestions'), choices=q('.choices',suggestions);
    const extras=new Map();
    const jobLabel=box=>box.parentElement.textContent.trim();
    for (const box of services) {
      extras.set(box.value,new Set());
      if(box.value===requested) box.checked=true;
    }
    function message() {
      return RoyaltyEnquiry.draft({
        jobs:selectedJobs().map(box=>({
          service:box.dataset.message, label:jobLabel(box), choices:[...extras.get(box.value)]
        })),
        area:area.value, details:details.value, suffix
      });
    }
    function updateDraft() {
      preview.textContent=message();
      q('span',copy).textContent='Copy message';
      copyNote.textContent='';
      const jobs=selectedJobs();
      const single=jobs.length===1?jobs[0]:null;
      details.placeholder = jobs.some(box=>extras.get(box.value).size) ? 'Anything else we should know?' :
        single?.dataset.hint||'Tell us what needs fixing or fitting.';
      advice.textContent=single?.dataset.tip||'A photo of the job can help us quote. You can attach it in WhatsApp.';
    }
    function updateChoices() {
      const selected=selectedJobs();
      suggestions.hidden=!selected.length;
      choices.replaceChildren();
      for (const box of selected) {
        const group=document.createElement('div');
        group.setAttribute('role','group');
        const label=jobLabel(box);
        group.setAttribute('aria-label',label);
        if (selected.length>1) {
          const heading=document.createElement('strong');
          heading.textContent=label;
          group.append(heading);
        }
        for (const option of RoyaltyEnquiry.examples[box.value]) {
          const values=extras.get(box.value);
          const button=document.createElement('button');
          button.type='button';
          button.textContent=option;
          button.setAttribute('aria-pressed',String(values.has(option)));
          button.addEventListener('click',()=>{
            if (values.has(option)) values.delete(option); else values.add(option);
            button.setAttribute('aria-pressed',String(values.has(option)));
            updateDraft();
          });
          group.append(button);
        }
        choices.append(group);
      }
      updateDraft();
    }
    for (const job of services) job.addEventListener('change',()=>{
      if(!job.checked) extras.get(job.value).clear();
      updateChoices();
    });
    area.addEventListener('input',updateDraft);
    details.addEventListener('input',updateDraft);
    copy.addEventListener('click',async()=>{
      const text=message();
      try {
        await navigator.clipboard.writeText(text);
        if (text!==message()) return;
        q('span',copy).textContent='Copied';
        copyNote.textContent='Message copied.';
      } catch {
        const range=document.createRange();
        range.selectNodeContents(preview);
        const selection=window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        q('span',copy).textContent='Select Copy on your device';
        copyNote.textContent='Message selected. Choose Copy on your device.';
      }
    });
    updateChoices();
    addEventListener('pageshow',updateChoices);
    form.hidden=false;
    q('[data-form-contact]').hidden=false;
    form.addEventListener('focusin',()=>track('quote_start',serviceContext(),'quote'),{once:true});
    form.addEventListener('submit',event=>{
      event.preventDefault();
      const target=waLink(message());
      const placement=event.submitter?.hasAttribute('data-form-contact')?'footer':'quote';
      try { track('whatsapp_click',serviceContext(),placement); }
      finally { location.assign(target); }
    });
  }

  // Gallery.
  function showDialog(dialog) {
    dialog.showModal();
    dialog.scrollTop=0;
  }
  for (const d of all('dialog')) {
    q('[data-close]',d).addEventListener('click',()=>d.close());
    d.addEventListener('click',event=>{
      const b=d.getBoundingClientRect();
      if(event.target===d && (event.clientX<b.left||event.clientX>b.right||event.clientY<b.top||event.clientY>b.bottom)) d.close();
    });
  }
  if (page==='gallery') {
    const filters=q('#filters'), modal=q('#lightbox'), items=all('[data-category]');
    let active=items;
    let index=0;
    function showPhoto(relative) {
      index=(index+relative+active.length)%active.length;
      const item=active[index];
      const quote=pageURL('../quote/');
      quote.searchParams.set('service',item.dataset.category);
      q('#photo-quote').href=quote.href;
      q('#large-photo').src = q('.enlarge',item).dataset.photo;
      q('#large-photo').alt = q('img',item).alt;
      q('#caption').textContent = q('h2',item).textContent;
      all('[data-move]',modal).forEach(b=>b.hidden=active.length<2);
    }
    filters.hidden=false;
    filters.addEventListener('click',event=>{
      const b=event.target.closest('[data-filter]');
      if (!b) return;
      const selected=b.dataset.filter;
      all('button',filters).forEach(t=>t.setAttribute('aria-pressed',String(b===t)));
      items.forEach(item=>item.hidden=selected!=='all'&&selected!==item.dataset.category);
      active=items.filter(item=>!item.hidden);
    });
    for (const item of items) {
      const zoom=q('.enlarge',item);
      zoom.disabled=false;
      zoom.addEventListener('click',()=>{
        index=active.indexOf(item);
        showPhoto(0);
        showDialog(modal);
      });
    }
    all('[data-move]',modal).forEach(b=>b.addEventListener('click',()=>showPhoto(Number(b.dataset.move))));
    modal.addEventListener('keydown',e=>{
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();showPhoto(e.key==='ArrowLeft'?-1:1);}
    });
    let touchX=0,touchY=0;
    modal.addEventListener('touchstart',e=>{touchX=e.touches[0].clientX;touchY=e.touches[0].clientY;},{passive:true});
    modal.addEventListener('touchend',e=>{
      const x=e.changedTouches[0].clientX-touchX,y=e.changedTouches[0].clientY-touchY;
      if(Math.abs(x)>65 && Math.abs(y)<45)showPhoto(x>0?-1:1);
    },{passive:true});
  }

  // Optional Meta Pixel. Defaults to off, including when the business has no pixel ID yet.
  const privacy=q('#privacy-info');
  const notice=q('.consent');
  const pixelId=String(window.ROYALTY_PIXEL_ID||'').trim();
  const configured=/^[1-9]\d{4,22}$/.test(pixelId);
  const choiceKey='royalty.ads.v1.'+pixelId;
  let consent=null;
  try { consent=localStorage.getItem(choiceKey); } catch { /* Storage can be disabled. */ }
  const setInfo=()=>{
    q('.decision',privacy).textContent='Current choice: '+(consent==='yes'?'Allowed':consent==='no'?'Declined':'No decision yet');
  };
  function enable() {
    if (!configured || consent!=='yes' || pixelReady) return;
    if (!window.fbq) {
      const queue=window.fbq=function(){queue.callMethod?queue.callMethod.apply(queue,arguments):queue.queue.push(arguments);};
      window._fbq=window._fbq||queue;
      queue.push=queue;queue.loaded=true;queue.version='2.0';queue.queue=[];
      const script=document.createElement('script');
      script.async=true;
      script.src='https://connect.facebook.net/en_US/fbevents.js';
      document.head.append(script);
    }
    window.fbq('consent','grant');
    window.fbq('set','autoConfig',false,pixelId);
    window.fbq('init',pixelId);
    window.fbq('track','PageView');
    if (servicePage) window.fbq('track','ViewContent',{content_name:page,content_category:'service'});
    pixelReady=true;
  }
  for (const b of all('.privacy')) {
    b.hidden=false;
    b.addEventListener('click',()=>{setInfo();showDialog(privacy);});
  }
  if (configured) {
    q('#ad-choices').hidden=false;
    const choose=value=>{
      consent=value;
      try { localStorage.setItem(choiceKey,value); } catch {}
      notice.hidden=true;
      privacy.close();
      if(value==='yes') enable();
      else if(pixelReady) {
        pixelReady=false;
        window.fbq('consent','revoke');
        location.reload();
      }
    };
    all('[data-choice]').forEach(b=>b.addEventListener('click',()=>choose(b.dataset.choice)));
    addEventListener('storage',event=>{if(event.key===choiceKey && event.newValue!==consent) location.reload();});
    if(consent==='yes')enable();
    else if(consent!=='no' && !navigator.globalPrivacyControl) notice.hidden=false;
  }
})();
