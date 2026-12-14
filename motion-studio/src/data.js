// Placeholder content — replace titles, text and images with your own.
// Images: drop files in /public/images and use '/images/your-file.jpg'.
const img = (seed) => `https://picsum.photos/seed/${seed}/1600/1100`

export const projects = [
  { slug: 'north-house', title: 'North House', cat: 'Residential', year: 2026, img: img('aangik-north'),
    text: 'A timber residence on a windswept ridge, organised around a single long hearth. Placeholder copy — describe the brief, the constraints and what you made.' },
  { slug: 'atrium', title: 'Atrium', cat: 'Cultural', year: 2025, img: img('aangik-atrium'),
    text: 'A public reading room where daylight does most of the work. Placeholder copy for your own project story.' },
  { slug: 'low-tide', title: 'Low Tide', cat: 'Hospitality', year: 2025, img: img('aangik-tide'),
    text: 'A coastal hotel built low into the dunes, with rooms that open fully to the sea. Placeholder copy.' },
  { slug: 'module-7', title: 'Module 7', cat: 'Product', year: 2024, img: img('aangik-module'),
    text: 'A modular shelving system in folded steel, shipped flat and assembled without tools. Placeholder copy.' },
  { slug: 'quarry', title: 'Quarry', cat: 'Workplace', year: 2023, img: img('aangik-quarry'),
    text: 'Offices carved into a former stone works, keeping every scar of the old site. Placeholder copy.' },
  { slug: 'signal', title: 'Signal', cat: 'Digital', year: 2022, img: img('aangik-signal'),
    text: 'An identity and website for a research lab, built around a live data feed. Placeholder copy.' },
]
