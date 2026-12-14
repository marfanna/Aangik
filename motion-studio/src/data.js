// Project content. Text comes from the details files in D:\Aangik\Projects.
// Images live in /public/projects/<slug>/NN.jpg — `gallery` sets their order, `cover` the card image.

export const studio = {
  name: 'Aangik Architects & Engineers',
  phone: '+880 1670-584838',
  phoneRaw: '8801670584838',
  email: 'aangik.arc@gmail.com',
  address: 'Block-B, Main Road, Masjid Market (2nd Floor), Shahjalal Uposhahar, Sylhet',
}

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
