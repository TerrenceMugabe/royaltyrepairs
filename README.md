# ROYALTY Repairs & Installations

Static website for the Lephalale business. Calls and WhatsApp go to 076 247 0639. The site prepares a draft in the visitor’s browser. The visitor can edit the draft and add photos in WhatsApp before sending it. The site has no lead database.

## Publish and maintain

Publish the repository root as a static site. The HTML, photos, fonts, JavaScript and CSS are ready to serve. No build command, package install or API key is needed. Keep the service folders with the homepage. Old homepage links such as `#air-conditioning` continue to work.

To change the business contact details, website address or services, edit `tools/catalogue.mjs` and run the commands below with Node.js 18 or newer. Check the phone number in the FAQ text too. The template is in `tools/build.mjs`. The generated HTML can be committed alongside the source.

```sh
node tools/build.mjs
node tools/check.mjs
```

The service photos come from the previous site. The new technician image is an AI illustration. Replace the technician image files with an authorised photo of the actual team when available, keeping the existing filenames, aspect ratios and social variants. Update the alternative text at the same time.

## Advertising

Match each ad to the relevant page. For example, an aircon ad can use the following URL once this version is live.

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
