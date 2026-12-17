/* =====================================================================
   SETTINGS — the only file you normally need to edit.
   Used by both the customer website (index.html) and the order screen (orders.html).
   ===================================================================== */
export const CONFIG = {
  name: "Jai Mata Di",
  tagline: "Pure Veg Restaurant",
  cuisines: "Thali · North Indian · South Indian · Chinese",
  locality: "Taloja MIDC",

  whatsapp: "910000000000",          // ← WhatsApp number: 91 + 10 digits, no + or spaces
  phone: "+910000000000",            // ← number customers call
  upiId: "your-upi-id@bank",         // ← your UPI ID (GPay / PhonePe / Paytm for Business)
  upiName: "Jai Mata Di Pure Veg",

  // Delivery radius check. Put your exact shop pin here:
  // open Google Maps → long-press your shop → copy the two numbers shown.
  shop: { lat: 19.0640, lng: 73.1170 },   // ← placeholder, near Taloja MIDC
  radiusKm: 5,

  appMarkup: 0.25,                   // apps list your food ~25% higher → "you save" line
  freeDeliveryAbove: 500,
  eta: "30–40 min",
  hours: [["11:00", "15:30"], ["19:00", "23:00"]],   // lunch & dinner, 24h format
  address: "Shop No. __, Taloja MIDC, Navi Mumbai – 410208",
  mapsLink: "https://maps.google.com/?q=Taloja+MIDC",
  fssai: "XXXXXXXXXXXXXX",           // ← FSSAI licence number (must be shown)
  showPhotoPlaceholders: true,       // show coloured tiles where a dish has no photo yet

  areas: [                           // delivery charge (₹) and minimum order (₹)
    { name: "Taloja MIDC (companies / offices)", fee: 0, min: 200 },
    { name: "Taloja Phase 1",                    fee: 0, min: 200 },
    { name: "Taloja Phase 2",                    fee: 0, min: 200 },
    { name: "Navade Colony",                     fee: 0, min: 200 },
    { name: "Taloja Village",                    fee: 0, min: 200 },
    { name: "Pendhar",                           fee: 0, min: 200 },
  ],
};

/* MENU — sample items. Fields:
   best: true → "Bestseller" tag     jain: true → "Jain available"
   img: "photos/masala-dosa.jpg"     → dish photo (square, ~400×400 px) */
export const MENU = [
  { cat: "Thali", items: [
    { id: "t1", name: "Mini Thali", price: 120, desc: "1 sabzi, dal, rice, 3 chapati, salad", best: true },
    { id: "t2", name: "Special Thali", price: 180, desc: "Paneer sabzi, seasonal sabzi, dal, jeera rice, 4 chapati, sweet, papad", best: true },
    { id: "t3", name: "Jain Thali", price: 170, desc: "No onion, no garlic. Sabzi, dal, rice, 4 chapati, sweet", jain: true },
  ]},
  { cat: "South Indian & Snacks", items: [
    { id: "s1", name: "Masala Dosa", price: 90, desc: "Crispy dosa, potato bhaji, sambar, chutney", best: true },
    { id: "s2", name: "Idli Sambar", price: 60, desc: "2 soft idli with sambar & coconut chutney", jain: true },
    { id: "s3", name: "Medu Vada", price: 60, desc: "2 vada with sambar & chutney" },
    { id: "s4", name: "Misal Pav", price: 80, desc: "Spicy Kolhapuri misal, 2 pav, farsan, onion, lemon", best: true },
    { id: "s5", name: "Kanda Poha", price: 40, desc: "With sev, lemon & coriander" },
  ]},
  { cat: "Starters", items: [
    { id: "p1", name: "Paneer Tikka", price: 220, desc: "Tandoor-grilled paneer, mint chutney", best: true },
    { id: "p2", name: "Paneer Chilli Dry", price: 200, desc: "Indo-Chinese, capsicum, onion" },
    { id: "p3", name: "Veg Crispy", price: 180, desc: "Crispy fried veggies tossed in spicy sauce" },
    { id: "p4", name: "Hara Bhara Kabab", price: 170, desc: "Spinach, peas & potato patties, 6 pcs", jain: true },
  ]},
  { cat: "Main Course", items: [
    { id: "m1", name: "Paneer Butter Masala", price: 220, desc: "Rich tomato-butter gravy", best: true, jain: true },
    { id: "m2", name: "Kaju Masala", price: 240, desc: "Roasted cashew in onion-tomato gravy" },
    { id: "m3", name: "Veg Kolhapuri", price: 190, desc: "Spicy mixed veg, Kolhapuri masala" },
    { id: "m4", name: "Palak Paneer", price: 210, desc: "Paneer cubes in smooth spinach gravy", jain: true },
    { id: "m5", name: "Dal Tadka", price: 140, desc: "Yellow dal, ghee tadka with jeera & garlic", best: true },
    { id: "m6", name: "Mix Veg", price: 170, desc: "Seasonal vegetables, home-style", jain: true },
  ]},
  { cat: "Rotis & Breads", items: [
    { id: "b1", name: "Tandoori Roti", price: 20, desc: "" },
    { id: "b2", name: "Butter Roti", price: 25, desc: "", best: true },
    { id: "b3", name: "Butter Naan", price: 45, desc: "" },
    { id: "b4", name: "Garlic Naan", price: 60, desc: "" },
    { id: "b5", name: "Laccha Paratha", price: 50, desc: "" },
  ]},
  { cat: "Rice & Biryani", items: [
    { id: "r1", name: "Jeera Rice", price: 120, desc: "Basmati with cumin & ghee", jain: true },
    { id: "r2", name: "Veg Biryani", price: 180, desc: "Dum biryani with raita", best: true },
    { id: "r3", name: "Dal Khichdi", price: 150, desc: "Comfort food, with papad & pickle", jain: true },
  ]},
  { cat: "Chinese", items: [
    { id: "c1", name: "Veg Hakka Noodles", price: 150, desc: "", best: true },
    { id: "c2", name: "Veg Fried Rice", price: 150, desc: "" },
    { id: "c3", name: "Schezwan Fried Rice", price: 160, desc: "Spicy" },
    { id: "c4", name: "Veg Manchurian Gravy", price: 170, desc: "" },
  ]},
  { cat: "Drinks & Sweets", items: [
    { id: "d1", name: "Masala Chaas", price: 40, desc: "", jain: true },
    { id: "d2", name: "Sweet Lassi", price: 60, desc: "", jain: true },
    { id: "d3", name: "Fresh Lime Soda", price: 50, desc: "Sweet or salted", jain: true },
    { id: "d4", name: "Gulab Jamun (2 pcs)", price: 50, desc: "", best: true },
  ]},
];
