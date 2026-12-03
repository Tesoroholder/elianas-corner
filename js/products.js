/* =========================================================
   PRODUCTS
   - price / oldPrice are in Ghana Cedis (GHS)
   - image: put your photo in the "images" folder and write
     its path, e.g. "images/ruffle-dress.jpg". Leave it empty
     ("") to show the pink placeholder.
   - category must be one of: dresses, tops, bottoms, sets,
     shoes, bags, accessories
   - badge (optional): "New", "Hot", "Sale", "Limited"
   ========================================================= */
const PRODUCTS = [
  {
    id: "ec001", name: "Ruffle Off-Shoulder Midi Dress", category: "dresses",
    price: 450, oldPrice: 520, badge: "Hot", image: "",
    colors: [{ name: "Wine", hex: "#8b1a4a" }, { name: "Blush", hex: "#f4b6cf" }, { name: "Black", hex: "#1c1c1c" }],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    description: "Our signature off-shoulder dress with a flowing ruffle neckline and cinched waist. Perfect for dinners, birthdays and weddings.",
  },
  {
    id: "ec002", name: "Satin Slip Dress", category: "dresses",
    price: 380, badge: "New", image: "",
    colors: [{ name: "Champagne", hex: "#e8cfa9" }, { name: "Rose", hex: "#d9849f" }, { name: "Emerald", hex: "#1f6b4f" }],
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "Silky, lightweight satin slip with adjustable straps. Dress it up with heels or down with sneakers.",
  },
  {
    id: "ec003", name: "Bodycon Ribbed Maxi", category: "dresses",
    price: 320, image: "",
    colors: [{ name: "Chocolate", hex: "#5a3a2e" }, { name: "Black", hex: "#1c1c1c" }],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Stretchy ribbed knit that hugs every curve. Ankle length with a back slit for easy movement.",
  },
  {
    id: "ec004", name: "Leopard Zip Crop Jacket", category: "tops",
    price: 340, badge: "New", image: "",
    colors: [{ name: "Leopard", hex: "#b07b42" }],
    sizes: ["S", "M", "L", "XL"],
    description: "Y2K-inspired cropped zip jacket in a bold leopard print. Pairs perfectly with our matching flare pants.",
  },
  {
    id: "ec005", name: "Rhinestone Baby Tee", category: "tops",
    price: 180, image: "",
    colors: [{ name: "Black", hex: "#1c1c1c" }, { name: "Pink", hex: "#f08bb4" }, { name: "White", hex: "#f5f5f5" }],
    sizes: ["XS", "S", "M", "L"],
    description: "Fitted baby tee with a sparkling rhinestone graphic. Soft cotton blend.",
  },
  {
    id: "ec006", name: "Corset Lace-Up Top", category: "tops",
    price: 260, oldPrice: 300, badge: "Sale", image: "",
    colors: [{ name: "White", hex: "#f5f5f5" }, { name: "Wine", hex: "#8b1a4a" }],
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "Structured corset top with lace-up back for a snatched waist look.",
  },
  {
    id: "ec007", name: "High-Waist Wide Leg Jeans", category: "bottoms",
    price: 350, image: "",
    colors: [{ name: "Mid Blue", hex: "#5b7fa8" }, { name: "Light Wash", hex: "#a9c2db" }],
    sizes: ["26", "28", "30", "32", "34", "36"],
    description: "Flattering high-rise wide-leg denim with a full-length hem.",
  },
  {
    id: "ec008", name: "Pleated Mini Skirt", category: "bottoms",
    price: 200, image: "",
    colors: [{ name: "Pink", hex: "#f08bb4" }, { name: "Black", hex: "#1c1c1c" }],
    sizes: ["XS", "S", "M", "L"],
    description: "Playful pleated mini skirt with built-in shorts.",
  },
  {
    id: "ec009", name: "Two-Piece Lounge Set", category: "sets",
    price: 420, badge: "Hot", image: "",
    colors: [{ name: "Dusty Pink", hex: "#d8a0b4" }, { name: "Grey", hex: "#9c9c9c" }],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Super-soft matching crop top and joggers. Comfy at home, stylish on the go.",
  },
  {
    id: "ec010", name: "Kente Print Co-ord Set", category: "sets",
    price: 560, badge: "Limited", image: "",
    colors: [{ name: "Gold Mix", hex: "#d6a21e" }],
    sizes: ["S", "M", "L", "XL"],
    description: "Proudly African. A modern wrap top and wide pants in a vibrant kente-inspired print.",
  },
  {
    id: "ec011", name: "Strappy Block Heels", category: "shoes",
    price: 390, image: "",
    colors: [{ name: "Nude", hex: "#d8b59a" }, { name: "Black", hex: "#1c1c1c" }, { name: "Pink", hex: "#f08bb4" }],
    sizes: ["36", "37", "38", "39", "40", "41", "42"],
    description: "Comfortable 8cm block heel with ankle strap. Walk all night in style.",
  },
  {
    id: "ec012", name: "Classic White Sneakers", category: "shoes",
    price: 420, image: "",
    colors: [{ name: "White", hex: "#f5f5f5" }],
    sizes: ["36", "37", "38", "39", "40", "41", "42", "43"],
    description: "Clean, everyday sneakers that go with everything in your wardrobe.",
  },
  {
    id: "ec013", name: "Chunky Platform Slides", category: "shoes",
    price: 220, oldPrice: 260, badge: "Sale", image: "",
    colors: [{ name: "Pink", hex: "#f08bb4" }, { name: "Black", hex: "#1c1c1c" }],
    sizes: ["36", "37", "38", "39", "40", "41"],
    description: "Cushioned platform slides — your new favourite weekend shoe.",
  },
  {
    id: "ec014", name: "Structured Tote Bag", category: "bags",
    price: 480, badge: "New", image: "",
    colors: [{ name: "Black", hex: "#1c1c1c" }, { name: "Tan", hex: "#b5835a" }],
    sizes: ["One Size"],
    description: "Roomy structured tote with gold hardware. Fits a laptop, makeup bag and more.",
  },
  {
    id: "ec015", name: "Mini Shoulder Bag", category: "bags",
    price: 260, image: "",
    colors: [{ name: "Baby Pink", hex: "#f6c1d6" }, { name: "White", hex: "#f5f5f5" }],
    sizes: ["One Size"],
    description: "Cute Y2K-style mini bag with a short shoulder strap.",
  },
  {
    id: "ec016", name: "Cat-Eye Sunglasses", category: "accessories",
    price: 120, image: "",
    colors: [{ name: "Black", hex: "#1c1c1c" }, { name: "Tortoise", hex: "#7a4a24" }],
    sizes: ["One Size"],
    description: "UV400 protection with a glamorous cat-eye frame.",
  },
  {
    id: "ec017", name: "Gold Hoop Earrings Set", category: "accessories",
    price: 90, image: "",
    colors: [{ name: "Gold", hex: "#d4af37" }],
    sizes: ["One Size"],
    description: "Set of 3 hoop sizes. Tarnish-resistant, hypoallergenic.",
  },
  {
    id: "ec018", name: "Wide Brim Sun Hat", category: "accessories",
    price: 150, image: "",
    colors: [{ name: "Pink", hex: "#f08bb4" }, { name: "Natural", hex: "#e6d2a8" }],
    sizes: ["One Size"],
    description: "Straw sun hat with a satin bow. Beach and brunch ready.",
  },
];

const CATEGORIES = [
  { id: "dresses", label: "Dresses" },
  { id: "tops", label: "Tops" },
  { id: "bottoms", label: "Bottoms" },
  { id: "sets", label: "Sets" },
  { id: "shoes", label: "Shoes" },
  { id: "bags", label: "Bags" },
  { id: "accessories", label: "Accessories" },
];
