// Project content. Text comes from the details files in D:\Aangik\Projects.
// Images live in /public/projects/<slug>/NN.jpg — `gallery` sets their order, `cover` the card image.

export const studio = {
  name: 'Aangik Architects & Engineers',
  phone: '+880 1670-411906', // first office number (Ar. Noor Mohammad)
  phoneRaw: '8801670411906',
  phone2: '+880 1670-584838', // second office number
  phone2Raw: '8801670584838',
  whatsappRaw: '8801670584838', // number the WhatsApp buttons and contact form open
  email: 'aangik.arc@gmail.com',
  address: 'Block-B, Main Road, Masjid Market (2nd Floor), Shahjalal Uposhahar, Sylhet',
  // TO FILL: office hours, e.g. 'Sat – Thu, 10am – 7pm'. Hidden while null.
  hours: null,
  // TO FILL: paste full links. Each one is hidden while null.
  socials: { facebook: null, youtube: null, instagram: null, linkedin: null },
  // Contact form email delivery (optional). Get a free key at https://web3forms.com with
  // aangik.arc@gmail.com and paste it here. Without a key the form sends via WhatsApp only.
  web3formsKey: null,
}

// Office map — search query used for the embedded Google Map and the "Open in Maps" link.
// For an exact pin: in Google Maps click Share → copy link, and paste it as `mapLink`.
export const office = {
  // Exact pin: Masjid Market by Baytul Mamur Jame Masjid, Shahjalal Upashahar Main Rd
  // (Google plus code VVQQ+FF Sylhet). Coordinates beat a text search, which picked a
  // different "Masjid Market" in Amberkhana.
  mapQuery: '24.8886875,91.8886875',
  mapLink: null,
}

// Team, in groups. Add people to a group, or add a new group.
// Photos: put files in /public/team/ and set photo: '/team/name.jpg' (portrait, roughly 4:5).
// Without a photo, the card shows the person's initials.
export const team = [
  {
    group: 'Principals',
    members: [
      { name: 'Ar. Noor Mohammad', role: 'Senior Architect & Partner', creds: 'AMIAB, B.Arch', photo: null },
      { name: 'Ar. Mehedi Hasan', role: 'Senior Architect & Partner', creds: 'AMIAB, B.Arch', photo: null },
    ],
  },
  {
    group: 'Architects',
    members: [
      { name: 'Ar. Nurul Alam Chowdhury', role: 'Senior Architect', creds: 'AMIAB, B.Arch', photo: null },
    ],
  },
  {
    group: 'Civil Engineers',
    members: [
      { name: 'Engr. Md. Shafiqul Islam Titu', role: 'Civil Engineer', creds: 'B.Sc in Civil Engineering', photo: null },
    ],
  },
]

export const projects = [
  {
    slug: 'shaymoli-residence',
    title: 'Shaymoli Residence',
    type: 'Residential',
    location: 'Shaymoli R/A, Sylhet',
    year: null,
    cover: '02',
    gallery: ['02', '01', '03', '04'],
    summary: 'A four-storied family residence in Shaymoli R/A, Sylhet.',
    concept: [
      'The facade pairs warm exposed brick with crisp white frames. Perforated brick screens shade the stair and service cores, while deep balconies with planters bring greenery onto every floor.',
    ],
    stats: [{ n: 4, label: 'Storeys' }],
    facts: [
      ['Project', 'Four-storied residence'],
      ['Location', 'Shaymoli R/A, Sylhet'],
      ['Type', 'Residential'],
    ],
    program: [],
    credits: [
      ['Architect', 'Ar. Noor Mohammad'],
      ['Structural Design & Consultant', 'Engr. Shafiqul Islam'],
      ['Studio', 'Aangik Architects & Engineers'],
    ],
  },
  {
    slug: 'chattak-duplex',
    title: 'Jawa Bazar Duplex',
    type: 'Residential',
    location: 'Jawa Bazar, Chattak',
    year: 2025,
    cover: '04',
    gallery: ['02', '04', '03', '01', '05'],
    summary: 'A thoughtful architectural solution where creativity meets functionality, making the most of a challenging narrow plot.',
    concept: [
      'The design explores a modern minimalist approach, combining clean geometric forms, bold architectural framing, exposed brick textures and contemporary concrete finishes. A rooftop pergola, landscaped vertical elements and spacious balconies add character while connecting indoor and outdoor spaces.',
      'The central challenge was to fit every residential function into a plot just 12.5 feet wide and 70 feet long. Careful space planning, strategic placement of openings and a considered approach to natural light and cross-ventilation keep the house comfortable, functional and open throughout.',
    ],
    stats: [
      { n: 1375, label: 'Sq ft land area', prefix: '~' },
      { n: 12.5, label: 'Feet wide', decimals: 1 },
      { n: 70, label: 'Feet long' },
    ],
    facts: [
      ['Project', 'Residential duplex house'],
      ['Location', 'Jawa Bazar, Chattak'],
      ['Land area', 'Approx. 1,375 sq ft'],
      ['Status', 'Completed 2025'],
    ],
    program: [
      { title: 'Ground floor', items: ['Living and dining', 'Kitchen', 'Guest bedroom with attached bath and balcony', 'Common bathroom'] },
      { title: 'First floor', items: ['Master bedroom with attached bath and private balcony', 'Two children’s bedrooms, one with balcony', 'Common bathroom'] },
    ],
    credits: [
      ['Design Consultant', 'Aangik Architects'],
    ],
  },
  {
    slug: 'falaq-restaurant',
    title: 'Falaq Restaurant',
    type: 'Interior',
    location: 'Saifur Rahman Road, Moulvibazar',
    year: 2026,
    cover: '01',
    gallery: ['01', '13', '06', '02', '08', '11', '05', '03', '04', '07', '12', '09', '10'],
    summary: 'A new space where good food, warm hospitality and modern design come together, built for everyone in Moulvibazar.',
    concept: [
      'Falaq, meaning “heavenly”, was built on a simple idea: one place where families, friends and food lovers can enjoy dishes from around the world without leaving Moulvibazar.',
      'Deep green upholstery, timber slats, moss walls and halo lighting give the 120-seat dining hall a calm, garden-like atmosphere, with a lounge at the entrance and a sculpted, glowing corridor leading guests in.',
    ],
    stats: [
      { n: 4250, label: 'Sq ft interior', prefix: '~' },
      { n: 120, label: 'Guests seated' },
      { n: 4, label: 'Cuisines' },
    ],
    facts: [
      ['Project', 'Multi-cuisine restaurant'],
      ['Location', 'Saifur Rahman Road, Moulvibazar'],
      ['Total area', 'Approx. 4,250 sq ft'],
      ['Seating', '120 guests'],
    ],
    program: [
      { title: 'Cuisines', items: ['Thai', 'Turkish', 'Indian', 'Continental'] },
    ],
    credits: [
      ['Interior Design', 'Aangik'],
    ],
  },
  {
    slug: 'dakshin-residence',
    title: 'Dakshin Residence',
    type: 'Residential',
    location: 'Dhaka Dakshin, Sylhet',
    year: null,
    cover: '01',
    gallery: ['01', '02', '03'],
    summary: 'A classical family residence at Dhaka Dakshin, Sylhet.',
    concept: [
      'A symmetrical white villa in the classical tradition: a columned portico, balustraded terraces and tall arched windows, set in open lawns.',
    ],
    stats: [],
    facts: [
      ['Project', 'Residence'],
      ['Location', 'Dhaka Dakshin, Sylhet, BD'],
      ['Type', 'Residential'],
    ],
    program: [],
    credits: [
      ['Designed by', 'Ar. Noor Mohammad'],
      ['Studio', 'Aangik Architects'],
    ],
  },
]

export const imgPath = (p, n) => `/projects/${p.slug}/${n}.jpg`

// Every image also has a 900px "-sm" version so phones download far less.
export const imgSrcset = (p, n, [w, h]) => {
  const s = Math.min(1, 900 / Math.max(w, h))
  return `/projects/${p.slug}/${n}-sm.jpg ${Math.round(w * s)}w, ${imgPath(p, n)} ${w}w`
}

// ------------------------------------------------------------------
// Extra project detail: photo captions, design highlights, materials.
// Written from what the renders show. Optional fields, hidden when empty:
//   plans:       ['/projects/<slug>/plan-ground.jpg', ...]  floor plans / drawings
//   testimonial: { quote: '...', by: 'Client name' }
//   moreFacts:   [['Floors', 'G+4'], ['Built-up area', '...']]  extra rows for the facts table
//   video:       3D walkthrough, one of:
//                { youtube: 'VIDEO_ID' }                       (from youtube.com/watch?v=VIDEO_ID)
//                { facebook: 'https://www.facebook.com/.../videos/123' }
//                { src: '/videos/walkthrough.mp4' }            (file in public/videos/)
//                Optional: poster: '/projects/<slug>/01.jpg'  (defaults to the cover)
// Long story chapters live in src/content/<slug>.md (see src/content/README.md).
// ------------------------------------------------------------------
const details = {
  'shaymoli-residence': {
    captions: {
      '01': 'Street elevation by day',
      '02': 'Corner view at dusk',
      '03': 'Front elevation with covered car parking',
      '04': 'Side view — perforated brick screen wall',
    },
    highlights: [
      'Perforated brick (jali) screens shade the side wall while letting light and air pass through',
      'Red exposed brick framed by white plaster bands at every floor',
      'Balconies on every level, softened with hanging greenery',
      'Covered car parking on the ground floor beneath a terrace',
      'Landscaped front garden behind a low boundary fence',
    ],
    materials: ['Exposed red brick', 'Perforated brick screens', 'White plaster', 'Metal railings', 'Glazing', 'Planters & greenery'],
  },
  'chattak-duplex': {
    captions: {
      '01': 'Presentation model',
      '02': 'Corner view — circular window and name wall',
      '03': 'Long side wall with stacked balconies',
      '04': 'Front elevation on the 12.5-foot frontage',
      '05': 'Presentation model, front',
    },
    highlights: [
      'A full-height concrete frame and rooftop pergola give the narrow front a bold, vertical presence',
      'A large circular window on the long side wall draws daylight into the plan',
      'Vertical green screen alongside the entrance and stair',
      'White balcony boxes with glass railings set against exposed brick',
      'Planted rooftop terrace under the pergola',
    ],
    materials: ['Exposed brick', 'Concrete panels', 'White plaster', 'Glass balustrades', 'Timber entrance door', 'Vertical planting'],
  },
  'falaq-restaurant': {
    captions: {
      '01': 'Main dining hall',
      '02': 'Entrance lounge with stone feature wall',
      '03': 'Lounge and reception',
      '04': 'Booth seating with menu boards',
      '05': 'Reception counter',
      '06': 'Dining along the window wall',
      '07': 'Booths around a timber column and ring light',
      '08': 'Entrance corridor with sculpted, lit arches',
      '09': 'Glass-fronted waiting area with logo wall',
      '10': 'Room for events and gatherings',
      '11': 'Moss-wall dining',
      '12': 'Long banquette beside the timber wall',
      '13': 'Reception and stone feature wall',
    },
    highlights: [
      'A sculpted entrance corridor of layered, glowing arches',
      'Halo ring lights with hanging greenery float over the dining hall',
      'Moss domes set into natural stone walls along the banquettes',
      'Entrance lounge with a stone feature wall, circular artwork and bonsai',
      'A separate room for events and gatherings',
      'Window-side tables looking out onto greenery',
    ],
    materials: ['Timber slats', 'Natural stone', 'Moss walls', 'Green stone tabletops', 'Green & peach upholstery', 'Dark ceiling with ring lights'],
  },
  'dakshin-residence': {
    captions: {
      '01': 'Corner view — columned porch and terraces',
      '02': 'Front elevation and entrance steps',
      '03': 'Side elevation with double-height portico',
    },
    highlights: [
      'Symmetrical classical facade with a columned entrance porch',
      'Balustraded terraces wrap the upper floor and roofline',
      'Tall arched windows with decorative fanlights',
      'Double-height portico framed by paired columns',
      'Wide entrance steps leading to a stone-paved lawn path',
    ],
    materials: ['White plaster & mouldings', 'Classical columns', 'Balustrades', 'Arched glazing', 'Timber double doors', 'Stone paving & lawn'],
  },
}

projects.forEach((p) => Object.assign(p, { captions: {}, highlights: [], materials: [], plans: [], testimonial: null, moreFacts: [], video: null }, details[p.slug]))

// ---------------------------------------------------------------------------
// About page (/about.html). Edit freely — every line here appears on the page.
// ---------------------------------------------------------------------------
export const about = {
  // TO FILL: year the studio started, e.g. 2018. Shows "Since 2018" and a years-in-practice number. Hidden while null.
  founded: null,
  lead: 'Architects and engineers under one roof, designing homes, restaurants and buildings across Sylhet and beyond.',
  // TO FILL: replace these paragraphs with your own story (Bangla is fine — send it and it can be translated).
  story: [
    'Aangik is an architecture and engineering practice based in Shahjalal Uposhahar, Sylhet. Our architects and civil engineers work side by side, so every design is checked for structure, cost and buildability from the very first sketch.',
    'We work on family homes, duplexes, apartment buildings, restaurants and interiors — often on tight urban plots, where every foot has to work hard. A 12.5-foot-wide house in Chattak and a 120-seat restaurant in Moulvibazar are both part of the same idea: careful design makes difficult sites generous.',
  ],
  // Numbers row. `value` is shown big, `label` underneath.
  stats: [
    { value: '50+', label: 'Projects designed' },
    { value: 'A+E', label: 'Architects and civil engineers in one team' },
    { value: '3', label: 'Districts so far — Sylhet, Sunamganj, Moulvibazar' },
  ],
  approach: [
    { title: 'Climate first', text: 'Sylhet is hot, humid and very wet. We plan for shade, deep overhangs, cross-ventilation and heavy monsoon rain before we think about style.' },
    { title: 'Every foot counts', text: 'Narrow plots and tight budgets are normal here. We plan space carefully so small sites feel open and nothing is wasted.' },
    { title: 'Engineers in the room', text: 'Structure is designed together with the architecture, not added later — fewer surprises on site, and safer buildings.' },
    { title: 'See it before it is built', text: 'Detailed 3D views and walkthrough videos let you walk through your home or restaurant before construction starts.' },
  ],
  // TO CONFIRM: adjust the steps to match how you really work.
  process: [
    { title: 'First meeting', text: 'We listen: your family or business, the plot, the budget and the timeline.' },
    { title: 'Site visit & survey', text: 'We study the plot — size, roads, sun, neighbours and local building rules.' },
    { title: 'Concept design', text: 'Layout options and massing, refined with you until the plan feels right.' },
    { title: '3D & walkthrough', text: 'Realistic 3D renders and walkthrough videos of the exterior and interiors.' },
    { title: 'Drawings', text: 'Architectural, structural and approval drawings, ready for the authority and the builder.' },
    { title: 'During construction', text: 'We stay available to answer site questions and keep the building true to the design.' },
  ],
}
