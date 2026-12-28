# ROYALTY Repairs & Installations

Static website for the Lephalale business. Calls and WhatsApp go to 076 247 0639. The site prepares a draft in the visitor’s browser. The visitor can edit the draft and add photos in WhatsApp before sending it. The site has no lead database.

## Publish and maintain

Publish the repository root as a static site. The HTML, photos, fonts, JavaScript and CSS are ready to serve. No build command, package install or API key is needed. Keep all the page folders with the homepage. The main links open full pages in the same tab. Old bookmarks such as `#air-conditioning` and `#quote` redirect to the new pages with JavaScript enabled.

The six service pages, Services, Gallery, FAQs, Contact, Get a quote and the homepage each have a title, description, share image and canonical URL. The public address in `tools/catalogue.mjs` is used in the sitemap, robots.txt, page metadata and structured data. Update that address and regenerate the files if the public domain changes. The Vercel configuration sends visitors to the trailing slash version of each page.

The site describes the business and where it works. It does not publish a street address. If a shopfront opens, verify its location and opening hours before adding them.

To change the business contact details, website address or services, edit `tools/catalogue.mjs` and run the commands below with Node.js 18 or newer. The template is in `tools/build.mjs`. The generated HTML can be committed alongside the source.

```sh
node tools/build.mjs
node tools/check.mjs
```

The service photos come from the previous site. The technician portrait is an AI edit based on the ROYALTY flyer. For portrait updates, keep the 3:2 aspect ratio, three WebP sizes and social JPEG. Update the version suffix and alternative text in the template, then rerun both commands.

## Advertising

Send each ad to the matching service page. The service carries through to the quote form, where visitors can tap common job types. For example, an aircon ad can use the following URL once this version is live.

```
https://royaltyrepairs.vercel.app/air-conditioning/?utm_source=facebook&utm_medium=paid_social&utm_campaign=lephalale_air_conditioning&utm_content=ad01&ref=FAC01
```

| Advertised service | Landing path | Example Facebook reference |
| --- | --- | --- |
| Electrical work | /electrical-work/ | FEL01 |
| Air conditioning | /air-conditioning/ | FAC01 |
| Gate motors | /gate-motors/ | FGT01 |
| Garage doors | /garage-doors/ | FGD01 |
| Electric fencing | /electric-fencing/ | FEF01 |
| CCTV cameras | /cctv-installation/ | FCC01 |

Use a new short reference for each ad. With `utm_source=instagram` use an I prefix, or use `utm_source=meta` and an M prefix for a shared placement. The source and reference are added to the editable WhatsApp draft. They can help identify conversations if the customer retains them. Keep names, telephone numbers and other customer information out of URLs.

## Measurement

The optional Meta Pixel is disabled initially. Place the business’s numeric Pixel ID in `assets/settings.js` to enable the advertising preference prompt. Never insert an access token. The external script is loaded only after opt-in. The visitor can change their choice in Privacy settings.

- PageView records opted-in page views.
- ViewContent records opted-in service page views.
- Contact records an opted-in phone link or WhatsApp handoff. A click cannot confirm an answered call, a sent message or a paid job.
- Local data layer events are `quote_start`, `phone_click` and `whatsapp_click`. These carry the service, page and button location. Typed job descriptions and areas are excluded.

Before running campaigns, verify the correct phone number and ad reference on a real device. Check the Pixel with Meta Test Events after both accepting and declining. Avoid a second pixel installation through a tag manager. Track actual enquiries, quotes and paid jobs separately.
