/**
 * Business details for the whole website. Edit values here and every page updates.
 * `null` means "not provided yet": the site shows a clearly labelled placeholder instead.
 */
export type WhatsAppContact = {
  label: string;
  /** Digits only, with country code and no "+" (the format wa.me links need). */
  number: string;
  display: string;
};

export type Testimonial = { quote: string; name: string; detail: string; placeholder: boolean };
export type Faq = { question: string; answer: string };

export const primaryWhatsApp: WhatsAppContact = {
  label: "Orders & enquiries", number: "27794049582", display: "+27 79 404 9582",
};

export const site = {
  name: "Nombu Home Essentials",
  shortName: "Nombu",
  tagline: "Make Your House Feel Like Home.",
  description:
    "Quality, affordable home essentials for modern South African living. Shop kitchen, décor, bedroom, bathroom and storage pieces and order easily on WhatsApp.",
  instagramUrl: "https://www.instagram.com/nombu_homeessentials/",
  instagramHandle: "@nombu_homeessentials",
  /** The first number receives orders. */
  whatsapp: [
    primaryWhatsApp,
    { label: "Alternative number", number: "27723488263", display: "+27 72 348 8263" },
  ] satisfies readonly WhatsAppContact[],
  email: null as string | null,
  address: null as string | null,
  hours: null as string | null,
  /** Flat delivery fee in rand. `null` = confirmed with the customer on WhatsApp. */
  deliveryFee: null as number | null,
  /** Shown site-wide while the catalogue still holds sample products. Set to false at launch. */
  sampleCatalogue: true,
} as const satisfies Record<string, unknown>;



export const about = {
  intro:
    "Nombu Home Essentials is a home and lifestyle store for people who believe that the little things make a house feel like home.",
  paragraphs: [
    "We love pieces that are as practical as they are beautiful — the everyday essentials you reach for in the kitchen, the textures that soften a bedroom, the small touches that make a space feel considered.",
    "Our range is chosen with care, with quality and affordability in mind, so that styling a comfortable, welcoming home never has to feel out of reach.",
    "Shopping with us is simple: browse the collection, add what you love to your cart and send your order on WhatsApp. We're always a message away if you need help choosing.",
  ],
  values: [
    {
      title: "Quality you can feel",
      text: "Pieces selected to look good and to be used every day.",
    },
    {
      title: "Honest, affordable pricing",
      text: "Beautiful homeware should be within reach for every home.",
    },
    {
      title: "Easy, personal service",
      text: "Order on WhatsApp and talk to a real person whenever you need to.",
    },
  ],
};

/** Replace these with real customer reviews. Placeholders are labelled on the site. */
export const testimonials: Testimonial[] = [
  {
    quote: "Customer review placeholder — add a real customer's words here.",
    name: "Customer name",
    detail: "Location",
    placeholder: true,
  },
  {
    quote: "Customer review placeholder — add a real customer's words here.",
    name: "Customer name",
    detail: "Location",
    placeholder: true,
  },
  {
    quote: "Customer review placeholder — add a real customer's words here.",
    name: "Customer name",
    detail: "Location",
    placeholder: true,
  },
];

export const faqs: Faq[] = [
  {
    question: "How do I place an order?",
    answer:
      "Add the items you love to your cart, go to checkout, fill in your details and tap “Send order on WhatsApp”. Your order is prepared as a WhatsApp message for you to send to us, and we confirm it with you there.",
  },
  {
    question: "How do I pay?",
    answer:
      "Payment details are confirmed with you on WhatsApp once we've received your order. Secure online card payment will be added to the website soon.",
  },
  {
    question: "Do you deliver, and what does it cost?",
    answer:
      "Delivery options and the delivery fee are confirmed on WhatsApp when you place your order. [Placeholder — add delivery areas, fees and timeframes.]",
  },
  {
    question: "Can I return or exchange an item?",
    answer: "[Placeholder — add the returns and exchanges policy.]",
  },
  {
    question: "Are the products on the site in stock?",
    answer:
      "Send us a WhatsApp message and we'll confirm availability before you pay.",
  },
];
