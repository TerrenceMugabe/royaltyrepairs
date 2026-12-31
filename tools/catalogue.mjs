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
    slug: 'electrical-work', name: 'Electrical work', short: 'Electrical', image: 'electrical', icon: 'Zap',
    title: 'Electrical repairs & installations', headline: ['Electrical repairs', '& installations'],
    summary: 'Fault finding, plugs, lighting and distribution boards.',
    alt: 'Circuit breakers in a wall-mounted distribution board',
    intro: 'Lights out or power tripping? Our Lephalale electrician can trace the fault, fix a plug or wire up new lighting.',
    help: ['Tripping circuits and power faults', 'Plugs, switches and lighting', 'Distribution board (DB) upgrades'],
    message: 'electrical work', hint: 'The lights trip when I switch them on.',
    tip: 'Tell us what stopped working and which rooms are affected.',
    gallery: 'Electrical distribution board',
    faq: ['Can you come out for one faulty plug?', 'Yes. We’ll come out for a single plug, light or switch.']
  },
  {
    slug: 'air-conditioning', name: 'Air conditioning', short: 'Aircon', image: 'aircon', icon: 'Snowflake',
    title: 'Aircon repairs, servicing & installation', headline: ['Aircon repairs', '& installation'],
    summary: 'Aircon servicing, repairs and installation.',
    alt: 'A wall-mounted split air conditioner in a living room',
    intro: 'If your aircon leaks or blows warm air, we’ll check the unit. We also service and fit split aircons in Lephalale.',
    help: ['Leaks and cooling problems', 'Cleaning and servicing', 'Supply, installation and relocation'],
    message: 'air conditioning', hint: 'The aircon runs but won’t cool.',
    tip: 'For a repair, share the make and model if you know them. For a new aircon, tell us the room size.',
    gallery: 'Split aircon in a living room',
    faq: ['Can you supply the aircon too?', 'Yes. Share your room size and a photo of the wall. We’ll suggest a suitable unit and quote for fitting it.']
  },
  {
    slug: 'gate-motors', name: 'Gate motors', short: 'Gate motors', image: 'gate', icon: 'Gate',
    title: 'Gate motor repairs & installation', headline: ['Gate motor repairs', '& installation'],
    summary: 'Motors, remotes and batteries for sliding and swing gates.',
    alt: 'A motorised sliding driveway gate at a house',
    intro: 'Gate stuck halfway? We repair and fit motors for sliding and swing gates in Lephalale.',
    help: ['Motor faults and repairs', 'Remotes and replacement batteries', 'New motors and safety beams'],
    message: 'gate motor work', hint: 'My gate stops halfway.',
    tip: 'Let us know if the gate slides or swings. A photo of the motor helps.',
    gallery: 'Motorised sliding gate',
    faq: ['Do I need a new motor if my gate won’t open?', 'A battery or remote may be the problem. We’ll check the fault before quoting for a new motor.']
  },
  {
    slug: 'garage-doors', name: 'Garage doors', short: 'Garage doors', image: 'garage', icon: 'Garage',
    title: 'Garage door & motor repairs', headline: ['Garage doors', '& motors'],
    summary: 'Doors, motors, tracks, springs and cables.',
    alt: 'An automated charcoal garage door at a home',
    intro: 'We fix jammed garage doors and faulty motors in Lephalale. We can also fit a new door or automate an existing one.',
    help: ['Doors that jam or stop halfway', 'Springs, cables and tracks', 'New doors and motor installations'],
    message: 'garage door or motor work', hint: 'The garage door gets stuck halfway up.',
    tip: 'Tell us if the door is manual or motorised and where it gets stuck.',
    gallery: 'Automated garage door',
    faq: ['Can you fit a motor to the door I have?', 'We’ll check if it’s suitable. Send a photo of the inside of the door and tell us if it’s a single or double garage.']
  },
  {
    slug: 'electric-fencing', name: 'Electric fencing', short: 'Fencing', image: 'fence', icon: 'Fence',
    title: 'Electric fence repairs & installation', headline: ['Electric fencing', '& repairs'],
    summary: 'Broken wires, energisers and new electric fences.',
    alt: 'Electric fence above a perimeter wall',
    intro: 'Fence alarm going off? We trace faults, repair damaged wires and install electric fencing in Lephalale.',
    help: ['Fence faults and broken wires', 'Energiser replacement', 'New installations and testing'],
    message: 'electric fencing', hint: 'My fence alarm keeps going off.',
    tip: 'For a repair, tell us what the alarm is doing. For a new fence, give us the approximate length.',
    gallery: 'Wall-top electric fencing',
    faq: ['What do you need for a new fence quote?', 'A rough length, the number of gates and a photo of the wall are a good start.']
  },
  {
    slug: 'cctv-installation', name: 'CCTV cameras', short: 'CCTV', image: 'cctv', icon: 'Cctv',
    title: 'CCTV camera installation', headline: ['CCTV camera', 'installation'],
    summary: 'Camera placement and installation for homes and shops.',
    alt: 'An outdoor CCTV camera overlooking a driveway',
    intro: 'Tell us what you need to see, from the front gate to the till. We plan and install CCTV systems in Lephalale.',
    help: ['Camera placement and coverage', 'Home and driveway cameras', 'Shop and office installations'],
    message: 'CCTV installation', hint: 'I need a camera at the gate.',
    tip: 'Tell us which areas you’d like covered, such as the driveway or shop entrance.',
    gallery: 'Driveway CCTV camera',
    faq: ['Do I need to know how many cameras to buy?', 'No. We’ll help you work out how many cameras you need and where to put them.']
  }
];

export const gallery = [
  ...services,
  { ...services[1], image: 'office', gallery: 'Office air conditioning', alt: 'A split unit in an office reception area' },
  { ...services[2], image: 'business', gallery: 'Business gate automation', alt: 'Sliding gate and motor at a business entrance' }
];

export const questions = [
  ['How much will the job cost?', 'It depends on the labour and parts. Send a photo and a short description. We’ll agree on the price with you before we start.'],
  ['Can you quote from a photo?', 'Often, yes. If we need to check a fault or take measurements first, we’ll arrange a visit with you.'],
  ['Do you take small jobs?', 'Of course. A faulty plug, a broken light or a gate remote is enough reason to call.'],
  ['Which areas do you cover?', 'Lephalale, Onverwacht and Marapong. For nearby farms and lodges, send your location so we can confirm the trip.'],
  ['How soon can you come out?', 'Call '+business.display+' and tell us what’s happened. We’ll check when we can get there.'],
  ['Can I get one quote for several jobs?', 'Yes. Choose all the services you need on the quote page and send them together.'],
  ['Do you work at business premises?', 'Yes. We work at shops, offices and other business premises as well as homes.']
];
