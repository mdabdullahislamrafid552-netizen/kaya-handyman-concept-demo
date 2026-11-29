export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  project: string;
  ratingLabel: string;
  quote: string;
  image: string;
  alt: string;
}

export interface WhyChooseItem {
  number: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  variant: "dark" | "photo" | "stone";
  image?: string;
  alt?: string;
}

export interface ApproachPillar {
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const leadConfig = {
  business: {
    name: "Kaya Handyman LLC",
    shortName: "KAYA HANDYMAN",
    logo: "/lead-assets/logo.png",
    phoneDisplay: "(412) 759-4231",
    phoneHref: "tel:+14127594231",
    email: "estimates@kayahandymanllc.com",
    address: "332 Oakville Dr, Pittsburgh, PA 15220",
    hours: "Mon–Sun, 8:00 AM – 6:00 PM",
    license: "PA License #PA217981",
    instagram: "https://www.instagram.com/kayahandymanllc/",
    website: "https://www.kayahandymanllc.com/",
    serviceAreas: [
      "Pittsburgh",
      "Oakville",
      "Blawnox",
      "Fox Chapel",
      "Coraopolis",
      "Glenshaw",
      "Aspinwall",
      "West Homestead",
    ],
    trustLine:
      "Licensed & Insured (PA #PA217981) · 5.0 Verified Rating on Angi & HomeAdvisor · Free Estimates · Credit Cards Accepted",
  },
  seo: {
    title: "Kaya Handyman LLC — Concept Demo | Pittsburgh Home Remodeling",
    description:
      "Licensed Pittsburgh contractor (PA #PA217981) for kitchen and bathroom remodeling, decks, porches, flooring, drywall, painting, and reliable home repairs.",
  },
  nav: {
    links: [
      { label: "Services", href: "#services" },
      { label: "Our work", href: "#renovations" },
      { label: "Why us", href: "#why-us" },
      { label: "Process", href: "#process" },
      { label: "About", href: "#approach" },
      { label: "Contact", href: "#contact" },
    ],
    ctaLabel: "Free Estimate",
    ctaHref: "#contact",
  },
  hero: {
    eyebrow: "Licensed & Insured · PA #PA217981 · Pittsburgh, PA",
    headingLine1: "Built around your home.",
    headingLine2: "Done right the first time.",
    primaryCta: "Request a Free Estimate",
    primaryHref: "#contact",
    secondaryCta: "Call (412) 759-4231",
    secondaryHref: "tel:+14127594231",
    subcopy:
      "From kitchens, bathrooms, and structural deck rebuilds to flooring, drywall, and daily repairs—clear estimates and dependable craftsmanship across Greater Pittsburgh.",
    image: "/assets/hero-kitchen.png",
    imageAlt:
      "Remodeled kitchen with dark walnut cabinetry, stone island, and natural light",
  },
  beforeAfter: {
    eyebrow: "Before & after",
    headingLine1: "From worn-out rooms.",
    headingLine2: "To solid, lasting finishes.",
    subcopy:
      "See how bare framing and dated surfaces become clean, level, move-in-ready living spaces—planned clearly and built to hold up.",
    beforeLabel: "Before",
    afterLabel: "After",
    dragLabel: "Drag to compare",
    beforeImage: "/assets/before-bedroom.png",
    beforeAlt: "Unfinished interior room before remodeling",
    afterImage: "/assets/after-bedroom.png",
    afterAlt: "Finished remodeled interior room with hardwood flooring and clean trim",
  },
  services: {
    eyebrow: "What we do",
    headingLine1: "Dependable work.",
    headingLine2: "Clear, honest pricing.",
    items: [
      {
        id: "kitchen-bath",
        title: "Kitchen & Bathroom Remodeling",
        description:
          "Full updates, tile work, cabinetry, fixtures, and finishing. We handle demolition, subfloor prep, vanities, backsplashes, and clean trim details so every room works the way it should.",
        image: "/assets/service-whole-home.png",
        alt: "Interior remodeling work and material samples",
      },
      {
        id: "deck-porch",
        title: "Deck & Porch Construction & Repair",
        description:
          "Structural rebuilds, framing, composite and wood decking, railings, and safe entryways built for Pittsburgh weather and everyday stability.",
        image: "/assets/service-kitchen.png",
        alt: "Finished wood craftsmanship and structural carpentry",
      },
      {
        id: "flooring-tile",
        title: "Flooring & Tile Installation",
        description:
          "Laminate, hardwood, LVP, and stone flooring installed clean and level. Proper subfloor leveling, tight transitions, and crisp baseboards throughout.",
        image: "/assets/service-flooring.png",
        alt: "Hardwood, stone, and tile material samples",
      },
      {
        id: "drywall-painting",
        title: "Drywall & Interior Painting",
        description:
          "Multi-room painting, drywall repair, plaster patching, trim, and clean prep work—masked floors, smooth seams, and neat cut lines.",
        image: "/assets/service-bathroom.png",
        alt: "Clean interior wall and tile finishes",
      },
      {
        id: "electrical-repairs",
        title: "Electrical, Doors, Windows & General Repairs",
        description:
          "Reliable home maintenance, electrical fixes, door and window replacements, hardware, and punch-list installations completed on schedule.",
        image: "/assets/service-layout.png",
        alt: "Home improvement materials and hardware layout",
      },
    ] satisfies ServiceItem[],
  },
  testimonials: {
    eyebrow: "Words from our clients",
    headingLine1: "Trusted across",
    headingLine2: "Pittsburgh homes.",
    subcopy:
      "5.0 verified rating on Angi & HomeAdvisor. Read what homeowners in Pittsburgh say about working directly with Mr. Halil and the Kaya Handyman crew.",
    items: [
      {
        id: "cbarnes",
        author: "CBarnes",
        project: "Deck & Porch Rebuild · Verified 5★",
        ratingLabel: "Verified 5.0 Rating",
        quote:
          "The old porch made me scared to walk across it with my walker; Kaya Handyman designed and replaced it beyond what I ever could have imagined. Thank you, Mr. Halil, for making my dream come true.",
        image: "/assets/testimonial-kitchen.png",
        alt: "Custom carpentry and finished home renovation",
      },
      {
        id: "mel-p",
        author: "Mel P.",
        project: "5-Bedroom Interior Painting · Verified 5★",
        ratingLabel: "Verified 5.0 Rating",
        quote:
          "He showed examples of his work, gave a clear estimate, and painted my 5-bedroom house. Clearly a master at his craft—punctual, works very neatly, and I highly recommend him.",
        image: "/assets/why-03-craft.png",
        alt: "Cleanly painted interior living space",
      },
      {
        id: "yakup-a",
        author: "Yakup A.",
        project: "Flooring Installation · Verified 5★",
        ratingLabel: "Verified 5.0 Rating",
        quote:
          "A true professional; fast, clean work and a smooth process from start to finish.",
        image: "/assets/service-flooring.png",
        alt: "Level hardwood and stone flooring installation",
      },
    ] satisfies TestimonialItem[],
  },
  whyUs: {
    eyebrow: "Why choose us",
    headingLine1: "Clear estimates.",
    headingLine2: "Careful craftsmanship.",
    cards: [
      {
        number: "01",
        tag: "CLARITY",
        title: "Free, upfront estimates before work begins",
        description:
          "We walk the project with you, explain the scope and material options clearly, and give you a straightforward written estimate with no surprise add-ons.",
        image: "/assets/why-01-clarity.png",
        alt: "Project plans and wood and stone material samples on a table",
      },
      {
        number: "02",
        tag: "RELIABILITY",
        title: "Licensed, insured, and on-site 7 days a week",
        description:
          "Backed by PA License #PA217981 and full liability coverage. We show up on time Mon–Sun, 8:00 AM – 6:00 PM, and keep you updated at every step.",
        image: "/assets/why-02-coordination.png",
        alt: "Craftspeople reviewing home renovation plans together",
      },
      {
        number: "03",
        tag: "CRAFT",
        title: "Neat prep work and lasting finishes",
        description:
          "Whether we are rebuilding a front porch, laying LVP, or painting five bedrooms, we protect your home, clean up daily, and check every detail at walkthrough.",
        image: "/assets/why-03-craft.png",
        alt: "Detailed interior finish work with wood and clean trim",
      },
    ] satisfies WhyChooseItem[],
  },
  process: {
    eyebrow: "A simple path forward",
    headingLine1: "From first call",
    headingLine2: "to final walkthrough.",
    steps: [
      {
        number: "01",
        title: "Tell us about your project & zip code",
        variant: "dark",
      },
      {
        number: "02",
        title: "Get a clear, free on-site estimate",
        variant: "photo",
        image: "/assets/process-02-kitchen.png",
        alt: "Finished walnut kitchen and dining space",
      },
      {
        number: "03",
        title: "Clean build & walkthrough",
        variant: "stone",
      },
    ] satisfies ProcessStep[],
  },
  approach: {
    eyebrow: "Our approach",
    headingLine1: "Local craftsmanship",
    headingLine2: "you can count on.",
    body: "Based at 332 Oakville Dr in Pittsburgh, Kaya Handyman LLC serves homeowners across Oakville, Blawnox, Fox Chapel, Coraopolis, Glenshaw, Aspinwall, and West Homestead. We bring practical building experience, honest communication, and clean job sites to every repair and remodel.",
    ctaLabel: "Call (412) 759-4231",
    ctaHref: "tel:+14127594231",
    image: "/assets/approach-living.png",
    imageAlt: "Finished living room with wood paneling and clean trim",
    pillars: [
      {
        title: "PA Licensed & Insured (#PA217981)",
        description:
          "Full Pennsylvania contractor registration and insurance protection for residential remodeling, structural repairs, and interior updates.",
      },
      {
        title: "Greater Pittsburgh Coverage",
        description:
          "Serving Oakville, Blawnox, Fox Chapel, Coraopolis, Glenshaw, Aspinwall, West Homestead, and surrounding Pittsburgh neighborhoods.",
      },
      {
        title: "Flexible Scheduling & Payment",
        description:
          "Available Mon–Sun from 8:00 AM to 6:00 PM with free estimates and major credit cards accepted for straightforward billing.",
      },
    ] satisfies ApproachPillar[],
  },
  faq: {
    eyebrow: "Questions, answered",
    headingLine1: "A little clarity",
    headingLine2: "before we begin.",
    items: [
      {
        question: "Do you offer free estimates in Pittsburgh?",
        answer:
          "Yes. Every project starts with a free, no-obligation estimate. Call (412) 759-4231 or submit the form below with your Pittsburgh zip code and project notes.",
      },
      {
        question: "Are you licensed and insured in Pennsylvania?",
        answer:
          "Yes. Kaya Handyman LLC is fully licensed and insured under PA License #PA217981 for residential remodeling, carpentry, flooring, drywall, painting, and general repairs.",
      },
      {
        question: "Which Pittsburgh neighborhoods do you serve?",
        answer:
          "From our base at 332 Oakville Dr (15220), we serve Pittsburgh and surrounding areas including Oakville, Blawnox, Fox Chapel, Coraopolis, Glenshaw, Aspinwall, and West Homestead.",
      },
      {
        question: "What types of projects do you handle?",
        answer:
          "We handle kitchen and bathroom remodeling, deck and porch construction or structural repair, hardwood/LVP/tile flooring, drywall and interior painting, plus electrical fixes, doors, windows, and general handyman work.",
      },
      {
        question: "What are your working hours?",
        answer:
          "We are available Monday through Sunday, 8:00 AM – 6:00 PM, making it easy to schedule estimates and project work around your week.",
      },
      {
        question: "Do you accept credit cards?",
        answer:
          "Yes. We accept major credit cards as well as standard payment methods, with clear milestone terms agreed upon before work begins.",
      },
      {
        question: "Can I stay at home during remodeling or painting?",
        answer:
          "Yes. We mask off work zones, protect floors and furniture, and clean up at the end of each workday so your household stays comfortable.",
      },
      {
        question: "How quickly can you start my project?",
        answer:
          "Small repairs and handyman jobs can often be scheduled within days. Larger kitchen, bath, flooring, or deck projects are scheduled promptly after your on-site estimate.",
      },
    ] satisfies FaqItem[],
  },
  contactForm: {
    eyebrow: "Request a free estimate",
    headingLine1: "Tell us what",
    headingLine2: "you need built.",
    subcopy:
      "Share your project type, timeline, and Pittsburgh zip code. We respond quickly to schedule your free estimate.",
    projectTypes: [
      "Kitchen / Bath Remodel",
      "Deck / Porch",
      "Flooring / Tile",
      "Painting / Drywall",
      "General Handyman",
    ],
    timelines: ["ASAP", "This Month", "Planning Ahead"],
    submitLabel: "Request Free Estimate",
  },
  bottomCta: {
    eyebrow: "Let’s build together",
    headingLine1: "Ready to get your",
    headingLine2: "project done right?",
    subcopy:
      "Licensed Pittsburgh remodeling and handyman service—free estimates, Mon–Sun 8 AM–6 PM.",
    ctaLabel: "Request a Free Estimate",
    ctaHref: "#contact",
    image: "/assets/hero-kitchen.png",
    imageAlt: "Finished walnut kitchen with stone island",
  },
  footer: {
    tagline:
      "Licensed Pittsburgh home remodeling, decks, flooring, painting & repairs (PA #PA217981).",
    backToTop: "Go back to top",
    attribution:
      "© 2026 Kaya Handyman LLC. All Rights Reserved. | Custom Crafted by Rafid — ",
    attributionLinkLabel: "Rexton Studio",
    attributionLinkHref: "https://rexton.studio/",
  },
};
