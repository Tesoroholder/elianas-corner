/* =========================================================
   ELIANA'S CORNER — STORE SETTINGS
   Edit this file to change contact details, social links,
   shipping prices and currency rates. No coding needed.
   ========================================================= */
const STORE = {
  name: "Eliana's Corner",
  tagline: "Wear It. Love It. Order It.",

  // WhatsApp number in international format, digits only (no +, no spaces).
  // Orders are sent to this number.
  whatsapp: "233551234567",
  phoneDisplay: "+233 55 123 4567",
  email: "hello@elianascorner.com",
  location: "Accra, Ghana",

  // Social media pages — replace with the real links.
  socials: {
    instagram: "https://www.instagram.com/elianascorner",
    tiktok: "https://www.tiktok.com/@elianascorner",
    facebook: "https://www.facebook.com/elianascorner",
    youtube: "https://www.youtube.com/@elianascorner",
    snapchat: "https://www.snapchat.com/add/elianascorner",
  },

  // All product prices are entered in Ghana Cedis (GHS).
  base: "GHS",

  // Rates below convert GHS into other currencies for display.
  // Update them from time to time.
  currencies: {
    GHS: { symbol: "GH₵", rate: 1 },
    USD: { symbol: "$", rate: 0.085 },
    GBP: { symbol: "£", rate: 0.066 },
    EUR: { symbol: "€", rate: 0.078 },
    NGN: { symbol: "₦", rate: 130 },
  },

  // Delivery zones and fees (in GHS). "freeOver" = free delivery
  // when the order subtotal reaches that amount (0 = never free).
  shipping: [
    { id: "accra", group: "Ghana", label: "Accra & Tema", fee: 30, days: "1–2 days", freeOver: 1000 },
    { id: "ghana", group: "Ghana", label: "Other regions in Ghana", fee: 60, days: "2–4 days", freeOver: 1500 },
    { id: "westafrica", group: "International", label: "Nigeria & West Africa", fee: 280, days: "5–8 days", freeOver: 0 },
    { id: "ukeu", group: "International", label: "UK & Europe", fee: 450, days: "6–10 days", freeOver: 0 },
    { id: "usca", group: "International", label: "USA & Canada", fee: 520, days: "7–12 days", freeOver: 0 },
    { id: "world", group: "International", label: "Rest of the world", fee: 600, days: "8–14 days", freeOver: 0 },
  ],

  // Payment options shown at checkout.
  payments: [
    "Mobile Money (MTN / Telecel / AirtelTigo)",
    "Bank transfer",
    "Card payment (link sent on WhatsApp)",
    "PayPal (international)",
    "Cash on delivery (Accra & Tema only)",
  ],
};
