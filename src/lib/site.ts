export const siteConfig = {
  name: "Cardin's Heating & Cooling",
  owner: "Trent",
  phone: "(318) 372-2621",
  phoneHref: "tel:+13183722621",
  location: "West Monroe, LA",
  serviceArea: "Northeast Louisiana",
  tagline:
    "Honest HVAC repair, replacement, installation, and maintenance for homes and businesses across Northeast Louisiana.",
} as const;

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
] as const;

export const trustBadges = [
  { label: "Free Quotes", description: "No obligation estimates" },
  { label: "Locally Owned", description: "West Monroe based" },
  { label: "Fast Response", description: "When you need us most" },
  { label: "Financing Available", description: "Flexible payment options" },
] as const;

export const faqs = [
  {
    question: "What areas do you serve?",
    answer:
      "We're based in West Monroe, LA and serve Northeast Louisiana including Monroe, Ruston, Farmerville, Bastrop, Winnsboro, and surrounding communities. Not sure if we cover your area? Give us a call.",
  },
  {
    question: "Do you offer free quotes?",
    answer:
      "Yes. We provide free, no-obligation quotes for HVAC repair, replacement, and installation. We'll assess your system, explain your options honestly, and give you a clear price before any work begins.",
  },
  {
    question: "Do you work on both residential and commercial systems?",
    answer:
      "Absolutely. We service homes, offices, retail spaces, shops, and other commercial properties. Whether it's a single-family AC unit or a commercial HVAC system, we have you covered.",
  },
  {
    question: "How quickly can you respond to a service call?",
    answer:
      "We prioritize fast response — especially during extreme heat or cold when your comfort and safety are on the line. Call us directly at (318) 372-2621 for the quickest scheduling.",
  },
  {
    question: "Is financing available for new HVAC systems?",
    answer:
      "Yes, we offer flexible financing options to help make a new system more affordable. Ask about financing when you request your free quote and we'll walk you through what's available.",
  },
  {
    question: "How often should I schedule HVAC maintenance?",
    answer:
      "We recommend seasonal tune-ups — one before cooling season and one before heating season. Regular maintenance catches small problems early, improves efficiency, and extends the life of your equipment.",
  },
] as const;

export const serviceAreas = [
  "West Monroe",
  "Monroe",
  "Ruston",
  "Farmerville",
  "Rayville",
  "Bastrop",
  "Winnsboro",
  "Columbia",
  "Delhi",
  "Oak Grove",
] as const;

export const reviews = [
  {
    name: "Sarah M.",
    location: "West Monroe, LA",
    text: "Trent and his team were honest about what our AC needed — no upselling, just straight answers. System runs great now.",
    rating: 5,
  },
  {
    name: "James T.",
    location: "Monroe, LA",
    text: "Called on a hot Saturday and got a fast response. Professional, fair pricing, and they treated our home with respect.",
    rating: 5,
  },
  {
    name: "Linda R.",
    location: "Ruston, LA",
    text: "We've used Cardin's for maintenance and a furnace repair. Dependable every time. Highly recommend to anyone in the area.",
    rating: 5,
  },
] as const;
