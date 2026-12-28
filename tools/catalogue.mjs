// Text and images shared by the homepage, service pages and gallery.
export const business = {
  name: 'ROYALTY Repairs & Installations',
  site: 'https://royaltyrepairs.vercel.app',
  display: '076 247 0639',
  number: '27762470639'
};

export const services = [
  {
    slug: 'electrical-work', name: 'Electrical work', image: 'electrical', icon: 'Zap',
    title: 'Electrical repairs & installations', headline: ['Electrical repairs', '& installations'],
    alt: 'Circuit breakers in a wall-mounted distribution board',
    intro: 'Power keeps tripping? We trace electrical faults, repair plugs and switches, and install lighting in homes and businesses around Lephalale.',
    help: ['Fault finding and tripping circuits', 'Plugs, switches and lighting', 'Distribution board upgrades'],
    message: 'electrical work', hint: 'The power trips when I switch on the kitchen lights.',
    tip: 'Tell us which rooms or appliances are affected and when the problem started.',
    gallery: 'Electrical distribution board',
    faq: ['Can you help if only part of my house has power?', 'Yes. Tell us which rooms have lost power and whether it happens all the time or only when you switch something on. We can arrange a visit to trace the fault.']
  },
  {
    slug: 'air-conditioning', name: 'Air conditioning', image: 'aircon', icon: 'Snowflake',
    title: 'Aircon repairs, servicing & installation', headline: ['Aircon repairs', '& installation'],
    alt: 'A wall-mounted split air conditioner in a living room',
    intro: 'Aircon leaking or blowing warm air? We service, repair and install split units in Lephalale homes, shops and offices.',
    help: ['Leaks and cooling problems', 'Cleaning and servicing', 'Supply, installation and relocation of split units'],
    message: 'air conditioning', hint: 'My bedroom aircon runs but no longer cools the room.',
    tip: 'For a repair, send the unit’s brand and model if you know them. For a new installation, include the room size.',
    gallery: 'Split aircon in a living room',
    faq: ['Can you supply the aircon too?', 'Yes. Send the room size and a photo of where you want the unit. We can discuss a suitable split unit and quote for supply and installation.']
  },
  {
    slug: 'gate-motors', name: 'Gate motors', image: 'gate', icon: 'Gate',
    title: 'Gate motor repairs & installation', headline: ['Gate motor repairs', '& installation'],
    alt: 'A motorised sliding driveway gate at a house',
    intro: 'Gate stuck or remote not responding? We repair and install motors for sliding and swing gates in Lephalale.',
    help: ['Gate motor fault finding and repairs', 'Remotes and replacement batteries', 'New motors and safety beams'],
    message: 'gate motor work', hint: 'My sliding gate stops halfway when I use the remote.',
    tip: 'Mention whether your gate slides or swings. A photo of the motor and its model number helps too.',
    gallery: 'Motorised sliding gate',
    faq: ['Do you work on sliding and swing gates?', 'Yes. We help with both types of gate motor. Let us know what the gate does when you try to open it and whether it responds to the remote.']
  },
  {
    slug: 'garage-doors', name: 'Garage doors', image: 'garage', icon: 'Garage',
    title: 'Garage door & motor repairs', headline: ['Garage doors', '& motors'],
    alt: 'An automated charcoal garage door at a home',
    intro: 'We fix garage doors that stick or won’t open, repair their motors and fit new doors for homes and businesses in Lephalale.',
    help: ['Doors that jam or stop halfway', 'Springs, cables and tracks', 'Door and motor installations'],
    message: 'garage door or motor work', hint: 'The garage door gets stuck halfway up.',
    tip: 'Tell us if the door is manual or motorised and what happens when you try to open it.',
    gallery: 'Automated garage door',
    faq: ['Can you fit a motor to my existing garage door?', 'We can assess your door and discuss a suitable motor. Send a photo of the door and tell us if it is a single or double garage.']
  },
  {
    slug: 'electric-fencing', name: 'Electric fencing', image: 'fence', icon: 'Fence',
    title: 'Electric fence repairs & installation', headline: ['Electric fencing', '& repairs'],
    alt: 'Electric fence above a perimeter wall',
    intro: 'We trace fence faults, repair broken wires and install electric fencing for homes and business premises around Lephalale.',
    help: ['Fence faults and broken wires', 'Energiser replacement', 'New installations and testing'],
    message: 'electric fencing', hint: 'My fence alarm keeps going off.',
    tip: 'Describe the fault or give an approximate fence length for a new installation.',
    gallery: 'Wall-top electric fencing',
    faq: ['Do you repair existing electric fences?', 'Yes. We can test the fence, trace faults and discuss which parts need attention. Tell us about the fault or alarm in your message.']
  },
  {
    slug: 'cctv-installation', name: 'CCTV cameras', image: 'cctv', icon: 'Cctv',
    title: 'CCTV camera installation', headline: ['CCTV camera', 'installation'],
    alt: 'An outdoor CCTV camera overlooking a driveway',
    intro: 'Tell us which entrances, rooms or outdoor areas you want to see. We plan and install CCTV cameras for Lephalale homes and businesses.',
    help: ['Camera placement and coverage', 'Home and driveway cameras', 'Shop and office installations'],
    message: 'CCTV installation', hint: 'I need cameras for my driveway and front entrance.',
    tip: 'List the areas you want covered. Include the number of cameras if you already know it.',
    gallery: 'Driveway CCTV camera',
    faq: ['Do I need to know how many cameras to install?', 'No. Tell us which parts of your property you want to see. We’ll discuss camera positions and whether we need to visit before quoting.']
  }
];

export const gallery = [
  ...services,
  { ...services[1], image: 'office', gallery: 'Office air conditioning', alt: 'A split unit in an office reception area' },
  { ...services[2], image: 'business', gallery: 'Business gate automation', alt: 'Sliding gate and motor at a business entrance' }
];

export const questions = [
  ['Which areas do you cover?', 'We’re based in Lephalale and work in Onverwacht and Marapong too. For nearby farms and lodges, share your location so we can confirm travel arrangements.'],
  ['How do I get a quote?', 'Call us or send a WhatsApp with your area and a short description of the job. A photo helps us understand what you need. You can include several jobs in one message.'],
  ['Do you need to visit before quoting?', 'It depends on the job. We can discuss some work from your description and photos. If we need to see it in person, we’ll agree on a time with you.'],
  ['Can you help with an urgent repair?', 'Please call us on 076 247 0639 and explain what’s happening. We’ll check availability and let you know when we can assist.'],
  ['Do you work with businesses?', 'Yes. We work at shops, offices, farms and lodges as well as homes. Let us know about access requirements when you get in touch.']
];
