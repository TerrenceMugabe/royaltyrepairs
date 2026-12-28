// Text and images shared by the homepage, service pages and gallery.
export const business = {
  name: 'ROYALTY Repairs & Installations',
  site: 'https://royaltyrepairs.vercel.app',
  display: '076 247 0639',
  number: '27762470639',
  areas: ['Lephalale', 'Onverwacht', 'Marapong']
};

export const services = [
  {
    slug: 'electrical-work', name: 'Electrical work', image: 'electrical', icon: 'Zap',
    title: 'Electrical repairs & installations', headline: ['Electrical repairs', '& installations'],
    summary: 'Fault finding, plugs, lights and wiring.',
    alt: 'Circuit breakers in a wall-mounted distribution board',
    intro: 'Power keeps tripping? Our electrician finds the fault and fixes it. We also fit plugs, lights and switches in Lephalale.',
    help: ['Tripping circuits and power faults', 'Plugs, switches and lighting', 'Distribution board (DB) upgrades'],
    message: 'electrical work', hint: 'The lights trip when I switch them on.',
    tip: 'Tell us which rooms have lost power and when it started.',
    gallery: 'Electrical distribution board',
    faq: ['Can you come out for one faulty plug?', 'Yes. A single plug, a light or a switch is enough reason to call. Tell us what’s stopped working and which area you’re in.']
  },
  {
    slug: 'air-conditioning', name: 'Air conditioning', image: 'aircon', icon: 'Snowflake',
    title: 'Aircon repairs, servicing & installation', headline: ['Aircon repairs', '& installation'],
    summary: 'Repairs, servicing and new split units.',
    alt: 'A wall-mounted split air conditioner in a living room',
    intro: 'Aircon running but the room’s still hot? We service, repair and install split units in homes, shops and offices in Lephalale.',
    help: ['Leaks and cooling problems', 'Cleaning and servicing', 'Supply, installation and relocation'],
    message: 'air conditioning', hint: 'The aircon runs but won’t cool.',
    tip: 'For repairs, share the brand and model if you know them. For a new unit, tell us the room size.',
    gallery: 'Split aircon in a living room',
    faq: ['Can you supply the aircon too?', 'Yes. Send us the room size and a photo of where you’d like it fitted. We’ll help you choose a unit and quote for fitting it.']
  },
  {
    slug: 'gate-motors', name: 'Gate motors', image: 'gate', icon: 'Gate',
    title: 'Gate motor repairs & installation', headline: ['Gate motor repairs', '& installation'],
    summary: 'Sliding gates, swing gates and remotes.',
    alt: 'A motorised sliding driveway gate at a house',
    intro: 'Gate stuck halfway? Remote stopped working? We repair and install motors for sliding and swing gates in Lephalale.',
    help: ['Motor faults and repairs', 'Remotes and replacement batteries', 'New motors and safety beams'],
    message: 'gate motor work', hint: 'My gate stops halfway.',
    tip: 'Tell us if your gate slides or swings. A photo of the motor helps too.',
    gallery: 'Motorised sliding gate',
    faq: ['Do I need a new motor if my gate won’t open?', 'You might only need a battery or a remote. We’ll check what’s causing the problem before quoting for a replacement.']
  },
  {
    slug: 'garage-doors', name: 'Garage doors', image: 'garage', icon: 'Garage',
    title: 'Garage door & motor repairs', headline: ['Garage doors', '& motors'],
    summary: 'Stuck doors, motor repairs and fittings.',
    alt: 'An automated charcoal garage door at a home',
    intro: 'Garage door jammed or coming off its tracks? We repair doors and motors and fit new ones in Lephalale.',
    help: ['Doors that jam or stop halfway', 'Springs, cables and tracks', 'New doors and motor installations'],
    message: 'garage door or motor work', hint: 'The garage door gets stuck halfway up.',
    tip: 'Tell us if the door is manual or motorised and what happens when you try to open it.',
    gallery: 'Automated garage door',
    faq: ['Can you fit a motor to the door I have?', 'We’ll check if the door is suitable. Send a photo of the inside of the door and tell us if it’s a single or double garage.']
  },
  {
    slug: 'electric-fencing', name: 'Electric fencing', image: 'fence', icon: 'Fence',
    title: 'Electric fence repairs & installation', headline: ['Electric fencing', '& repairs'],
    summary: 'Fence faults, energisers and installations.',
    alt: 'Electric fence above a perimeter wall',
    intro: 'Fence alarm keeps going off? We trace faults, repair broken wires and install electric fences in Lephalale.',
    help: ['Fence faults and broken wires', 'Energiser replacement', 'New installations and testing'],
    message: 'electric fencing', hint: 'My fence alarm keeps going off.',
    tip: 'Describe the fault. For a new fence, give us a rough idea of its length.',
    gallery: 'Wall-top electric fencing',
    faq: ['What do you need for a new fence quote?', 'Tell us roughly how long the boundary is and how many gates you have. A photo of the wall helps us see what needs fitting.']
  },
  {
    slug: 'cctv-installation', name: 'CCTV cameras', image: 'cctv', icon: 'Cctv',
    title: 'CCTV camera installation', headline: ['CCTV camera', 'installation'],
    summary: 'Camera placement and installation.',
    alt: 'An outdoor CCTV camera overlooking a driveway',
    intro: 'Want a clear view of your gate, driveway or shop entrance? We help you choose camera positions and install CCTV in Lephalale.',
    help: ['Camera placement and coverage', 'Home and driveway cameras', 'Shop and office installations'],
    message: 'CCTV installation', hint: 'I need a camera at the gate.',
    tip: 'List the areas you want to see, such as your gate, driveway or till.',
    gallery: 'Driveway CCTV camera',
    faq: ['Do I need to know how many cameras to buy?', 'No. Tell us what you want to see. We’ll help you work out how many cameras you need and where to put them.']
  }
];

export const gallery = [
  ...services,
  { ...services[1], image: 'office', gallery: 'Office air conditioning', alt: 'A split unit in an office reception area' },
  { ...services[2], image: 'business', gallery: 'Business gate automation', alt: 'Sliding gate and motor at a business entrance' }
];

export const questions = [
  ['How much will it cost?', 'It depends on the work and the parts. Send your area, a short description and a photo on WhatsApp. We’ll let you know if we need to visit before we can quote.'],
  ['Do you take small jobs?', 'Yes. One faulty plug, a broken light or a gate remote is enough reason to call.'],
  ['Do you come to my area?', 'We work in Lephalale, Onverwacht and Marapong. For nearby farms and lodges, send your location so we can confirm travel.'],
  ['How soon can you come out?', 'Call us on '+business.display+' and tell us what’s happened. We’ll check the diary and let you know when we can get there.'],
  ['Can I ask for more than one repair?', 'Yes. List the jobs in one WhatsApp message so we can plan the visit.'],
  ['Do you work at business premises?', 'Yes. We work at shops, offices and other business premises as well as homes.']
];
