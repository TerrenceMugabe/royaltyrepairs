// Shared by regular visitors and ads. No cookies, network access or persistent storage.
const RoyaltyEnquiry = (() => {
  'use strict';
  const examples = {
    'electrical-work': ['Power tripping', 'Plugs or lights', 'Distribution board'],
    'gate-motors': ['Gate stuck', 'Remote or battery', 'New motor'],
    'garage-doors': ['Door stuck', 'Motor fault', 'Installation'],
    'electric-fencing': ['Fence fault', 'Energiser', 'Installation'],
    'air-conditioning': ['Not cooling', 'Leaking', 'Service', 'Installation'],
    'cctv-installation': ['Home', 'Shop or office', 'Farm or lodge']
  };
  function campaignFrom(search) {
    const params = new URLSearchParams(search);
    const fields = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','utm_id','ref'];
    const attributes = {};
    for (const key of fields) {
      const val = params.get(key);
      if (val && /^[\p{L}0-9_. -]{1,100}$/u.test(val)) attributes[key] = val;
    }
    const networks = new Map([['fb','Facebook'],['facebook','Facebook'],['ig','Instagram'],['instagram','Instagram'],['meta','Meta'],['messenger','Messenger'],['msg','Messenger']]);
    const network = networks.get((attributes.utm_source || '').toLowerCase());
    const ref = /^[A-Za-z]{1,6}[-_]?\d{1,6}$/.test(attributes.ref||'') ? attributes.ref : '';
    if (!ref) delete attributes.ref;
    const suffix = (network?' I found you on '+network+'.':'') + (ref?' (Ref '+ref+')':'');
    return {attributes,suffix};
  }
  // Drop lone surrogates from cut-off emoji before encoding a link.
  const whatsapp = (number,text) => 'https://wa.me/'+number+'?text='+encodeURIComponent(text.replace(/[\ud800-\udfff]/gu,''));
  function draft({service,choices=[],jobs=[],area='',details='',suffix=''}) {
    const multiple=jobs.length>1;
    const subject=jobs[0]?.service||service;
    const selected=jobs[0]?.choices||choices;
    const about=multiple?' for these jobs':subject?' for '+subject:'';
    const parts = ['Hi ROYALTY, could I get a quote'+about+'?'];
    if (multiple) {
      for (const job of jobs) {
        parts.push('• '+job.label+(job.choices.length?' – '+job.choices.join(', '):''));
      }
    } else if (selected.length) {
      parts.push('Job: '+selected.join(', '));
    }
    if (area.trim()) parts.push('Area: '+area.trim());
    if (details.trim()) parts.push(details.trim());
    if (suffix.trim()) parts.push(suffix.trim());
    return parts.join('\n');
  }
  return { examples, campaignFrom, draft, whatsapp };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = RoyaltyEnquiry;
