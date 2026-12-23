/* =========================================================
   COLLECTION  (the menu)
   Section  ->  clothing type  ->  style
   To add a new type or style, add a line here and use its id
   in the products below.
   ========================================================= */
const COLLECTION = [
  { id: "girls", label: "Girls", image: "images/g-jeans.jpg", cats: [
    { id: "dresses", label: "Dresses", subs: [
      { id: "casual", label: "Casual" },
      { id: "african", label: "African Print" },
    ] },
    { id: "tops", label: "Tops & T-Shirts" },
    { id: "hoodies", label: "Hoodies & Sweatshirts" },
    { id: "jeans", label: "Jeans" },
    { id: "pants", label: "Pants & Cargos" },
    { id: "skirts", label: "Skirts" },
    { id: "sets", label: "Matching Sets" },
    { id: "jackets", label: "Jackets" },
    { id: "shoes", label: "Shoes" },
    { id: "bags", label: "Bags" },
    { id: "accessories", label: "Accessories" },
  ] },
  { id: "guys", label: "Guys", image: "images/b-print.jpg", cats: [
    { id: "tops", label: "T-Shirts" },
    { id: "hoodies", label: "Hoodies & Sweatshirts" },
    { id: "shirts", label: "Shirts" },
    { id: "jeans", label: "Jeans" },
    { id: "pants", label: "Pants" },
    { id: "sets", label: "Matching Sets" },
    { id: "jackets", label: "Jackets" },
    { id: "shoes", label: "Shoes" },
    { id: "bags", label: "Bags" },
    { id: "accessories", label: "Caps" },
  ] },
];

/* Picture tiles on the home page: "section/type" */
const HOME_TILES = ["girls/dresses", "girls/tops", "girls/skirts", "guys/hoodies", "guys/shirts", "guys/shoes", "girls/bags"];

/* Shared size lists */
const SZ = {
  girls: ["XS", "S", "M", "L", "XL"],
  guys: ["XS", "S", "M", "L", "XL"],
  waistG: ["24", "26", "28", "30", "32"],
  waistB: ["28", "30", "32", "34", "36"],
  shoesG: ["36", "37", "38", "39", "40", "41"],
  shoesB: ["39", "40", "41", "42", "43", "44"],
  one: ["One Size"],
};

/* =========================================================
   PRODUCTS — prices are in Ghana Cedis (GHS)
   - dept / category / type: ids from the menu above
     (type is only needed where the menu lists styles)
   - image: a photo in the "images" folder
   - oldPrice (optional): shows the item as reduced
   - badge (optional): "New", "Hot", "Sale", "Limited".
     Items marked "New" appear on the home page.
   ========================================================= */
const PRODUCTS = [
  /* ---------- GIRLS ---------- */
  { id: "g01", dept: "girls", category: "dresses", type: "casual", name: "Belted Shirt Dress", price: 290, badge: "New", image: "images/g-blue.jpg",
    colors: [{ name: "Royal Blue", hex: "#1a35c8" }], sizes: SZ.girls, description: "Easy shirt dress with a tie waist. Looks great with sneakers." },
  { id: "g02", dept: "girls", category: "dresses", type: "casual", name: "Floral Button Dress", price: 280, image: "images/g-floral.jpg",
    colors: [{ name: "Red Floral", hex: "#a8242c" }], sizes: SZ.girls, description: "Button-front dress with a collar and a bright flower print." },
  { id: "g03", dept: "girls", category: "dresses", type: "african", name: "Ankara Flared Dress", price: 320, badge: "Hot", image: "images/g-ankara.jpg",
    colors: [{ name: "Orange Print", hex: "#cf4a1c" }], sizes: SZ.girls, description: "Puff sleeves and a full skirt in a bright wax-style print." },
  { id: "g04", dept: "girls", category: "tops", name: "Striped T-Shirt", price: 95, badge: "New", image: "images/g-stripe.jpg",
    colors: [{ name: "Cream / Black", hex: "#e8dfcf" }], sizes: SZ.girls, description: "Soft striped tee that goes with everything." },
  { id: "g05", dept: "girls", category: "tops", name: "Tie-Front Top", price: 110, image: "images/g-redtop.jpg",
    colors: [{ name: "Red", hex: "#e32a20" }], sizes: SZ.girls, description: "Short-sleeved top with a knot at the front." },
  { id: "g06", dept: "girls", category: "hoodies", name: "Pastel Hoodie", price: 210, badge: "New", image: "images/g-hoodie.jpg",
    colors: [{ name: "Lilac", hex: "#c9c6e6" }], sizes: SZ.girls, description: "Cosy pullover hoodie with a front pocket." },
  { id: "g07", dept: "girls", category: "hoodies", name: "Neon Sweatshirt", price: 190, image: "images/g-neon.jpg",
    colors: [{ name: "Neon Green", hex: "#c6ee1c" }], sizes: SZ.girls, description: "Oversized sweatshirt in a colour nobody will miss." },
  { id: "g08", dept: "girls", category: "jeans", name: "Ripped Straight Jeans", price: 230, badge: "Hot", image: "images/g-jeans.jpg",
    colors: [{ name: "Mid Blue", hex: "#4f6f9b" }], sizes: SZ.waistG, description: "High-waisted straight jeans with ripped knees." },
  { id: "g09", dept: "girls", category: "pants", name: "Drawstring Cargo Pants", price: 200, image: "images/g-cargo.jpg",
    colors: [{ name: "Dusty Pink", hex: "#cf9793" }], sizes: SZ.girls, description: "Cuffed cargos with side pockets and a drawstring waist." },
  { id: "g10", dept: "girls", category: "pants", name: "Relaxed Pants", price: 190, image: "images/g-rust.jpg",
    colors: [{ name: "Rust", hex: "#b0672c" }], sizes: SZ.girls, description: "Loose, lightweight pants with gathered sides." },
  { id: "g11", dept: "girls", category: "skirts", name: "Denim Skirt", price: 150, badge: "New", image: "images/g-dskirt.jpg",
    colors: [{ name: "Denim Blue", hex: "#5b7490" }], sizes: SZ.girls, description: "Classic A-line denim skirt with pockets." },
  { id: "g12", dept: "girls", category: "skirts", name: "White A-Line Skirt", price: 140, oldPrice: 170, badge: "Sale", image: "images/g-wskirt.jpg",
    colors: [{ name: "White", hex: "#f7f7f7" }], sizes: SZ.girls, description: "Clean white skirt for sunny days." },
  { id: "g13", dept: "girls", category: "sets", name: "Denim Jacket & Skirt Set", price: 390, badge: "Limited", image: "images/g-denimset.jpg",
    colors: [{ name: "Dark Denim", hex: "#34495e" }], sizes: SZ.girls, description: "Matching denim jacket and long skirt. Wear them together or apart." },
  { id: "g14", dept: "girls", category: "sets", name: "Two-Piece Casual Set", price: 340, image: "images/g-green.jpg",
    colors: [{ name: "Green", hex: "#7fae7b" }], sizes: SZ.girls, description: "Light, relaxed matching set for outings and trips." },
  { id: "g15", dept: "girls", category: "jackets", name: "Light Denim Jacket", price: 240, image: "images/g-djacket.jpg",
    colors: [{ name: "Light Blue", hex: "#a9c4de" }], sizes: SZ.girls, description: "Button-up denim jacket for cool evenings." },
  { id: "g16", dept: "girls", category: "jackets", name: "Colour Block Denim Jacket", price: 270, badge: "New", image: "images/g-block.jpg",
    colors: [{ name: "Blue / Red", hex: "#3a5f86" }], sizes: SZ.girls, description: "Oversized denim jacket with contrast panels." },
  { id: "g17", dept: "girls", category: "shoes", name: "Two-Tone Sneakers", price: 260, image: "images/g-sneak.jpg",
    colors: [{ name: "White / Tan", hex: "#d9b48a" }], sizes: SZ.shoesG, description: "Everyday lace-up sneakers for school runs and weekends." },
  { id: "g18", dept: "girls", category: "bags", name: "Classic Backpack", price: 220, badge: "New", image: "images/g-pack.jpg",
    colors: [{ name: "Burgundy", hex: "#7d2f42" }], sizes: SZ.one, description: "Roomy backpack with a front pocket for books and a laptop." },
  { id: "g19", dept: "girls", category: "bags", name: "Canvas Tote Bag", price: 80, image: "images/g-tote.jpg",
    colors: [{ name: "Natural", hex: "#d8ccb4" }], sizes: SZ.one, description: "Strong canvas tote for books, snacks and everything else." },
  { id: "g20", dept: "girls", category: "accessories", name: "Tinted Sunglasses", price: 85, image: "images/g-shades.jpg",
    colors: [{ name: "Lilac Tint", hex: "#b9a3c4" }], sizes: SZ.one, description: "Thin metal frames with lilac lenses." },
  { id: "g21", dept: "girls", category: "accessories", name: "Metal Hair Claw", price: 40, image: "images/g-claw.jpg",
    colors: [{ name: "Gold", hex: "#c9a24a" }], sizes: SZ.one, description: "Gold-tone claw clip that holds thick hair and braids." },

  /* ---------- GUYS ---------- */
  { id: "b01", dept: "guys", category: "tops", name: "Black T-Shirt", price: 90, image: "images/b-blacktee.jpg",
    colors: [{ name: "Black", hex: "#1c1c1c" }], sizes: SZ.guys, description: "Soft cotton tee with a curved hem." },
  { id: "b02", dept: "guys", category: "tops", name: "Yellow T-Shirt", price: 90, image: "images/b-yellowtee.jpg",
    colors: [{ name: "Yellow", hex: "#eaa91c" }], sizes: SZ.guys, description: "Regular-fit cotton tee in a bright yellow." },
  { id: "b03", dept: "guys", category: "tops", name: "Boxy White T-Shirt", price: 100, badge: "New", image: "images/b-whitetee.jpg",
    colors: [{ name: "White", hex: "#f7f7f7" }], sizes: SZ.guys, description: "Thick cotton tee with a boxy cut." },
  { id: "b05", dept: "guys", category: "hoodies", name: "Charcoal Hoodie", price: 210, badge: "New", image: "images/b-grey.jpg",
    colors: [{ name: "Charcoal", hex: "#3a3d44" }], sizes: SZ.guys, description: "Everyday pullover hoodie." },
  { id: "b06", dept: "guys", category: "hoodies", name: "Mustard Hoodie", price: 210, image: "images/b-yellow.jpg",
    colors: [{ name: "Mustard", hex: "#b98518" }], sizes: SZ.guys, description: "Warm pullover hoodie in a strong mustard." },
  { id: "b07", dept: "guys", category: "hoodies", name: "Dusty Pink Hoodie", price: 210, image: "images/b-pinkhood.jpg",
    colors: [{ name: "Dusty Pink", hex: "#c9a59b" }], sizes: SZ.guys, description: "Relaxed hoodie with a front pocket." },
  { id: "b08", dept: "guys", category: "hoodies", name: "Zip-Up Hoodie", price: 220, image: "images/b-zip.jpg",
    colors: [{ name: "Navy", hex: "#1e2538" }], sizes: SZ.guys, description: "Full-zip hoodie, easy to throw on." },
  { id: "b09", dept: "guys", category: "shirts", name: "Printed Summer Shirt", price: 170, badge: "New", image: "images/b-print.jpg",
    colors: [{ name: "Cream Print", hex: "#dcd6bd" }], sizes: SZ.guys, description: "Open-collar shirt with an all-over print." },
  { id: "b10", dept: "guys", category: "shirts", name: "Short Sleeve Henley", price: 130, image: "images/b-navy.jpg",
    colors: [{ name: "Navy", hex: "#2f3d52" }], sizes: SZ.guys, description: "Breathable short-sleeved top for hot days." },
  { id: "b11", dept: "guys", category: "jeans", name: "Baggy Jeans", price: 240, badge: "New", image: "images/b-baggy.jpg",
    colors: [{ name: "Dark Blue", hex: "#33475f" }], sizes: SZ.waistB, description: "Loose baggy jeans with a wide leg." },
  { id: "b12", dept: "guys", category: "jeans", name: "Faded Straight Jeans", price: 230, image: "images/b-jeans.jpg",
    colors: [{ name: "Washed Blue", hex: "#7f9cc0" }], sizes: SZ.waistB, description: "Straight-leg jeans in a faded wash." },
  { id: "b13", dept: "guys", category: "pants", name: "Light Chinos", price: 200, image: "images/b-chino.jpg",
    colors: [{ name: "Light Grey", hex: "#c9c9c9" }], sizes: SZ.waistB, description: "Lightweight chinos for church, dinners and days out." },
  { id: "b14", dept: "guys", category: "sets", name: "Checked Jacket & Pants Set", price: 420, badge: "Limited", image: "images/b-greyset.jpg",
    colors: [{ name: "Grey Check", hex: "#8b8d92" }], sizes: SZ.guys, description: "Matching checked jacket and pants for parties and photos." },
  { id: "b15", dept: "guys", category: "jackets", name: "Two-Tone Denim Jacket", price: 270, image: "images/b-denim.jpg",
    colors: [{ name: "Light / Dark Blue", hex: "#9bb6d0" }], sizes: SZ.guys, description: "Denim jacket in two contrasting washes." },
  { id: "b16", dept: "guys", category: "jackets", name: "Red Check Overshirt", price: 220, image: "images/b-red.jpg",
    colors: [{ name: "Red Check", hex: "#a51f2d" }], sizes: SZ.guys, description: "Checked overshirt to layer over a plain tee." },
  { id: "b17", dept: "guys", category: "shoes", name: "Low-Top Sneakers", price: 260, badge: "New", image: "images/b-sneak.jpg",
    colors: [{ name: "White / Tan", hex: "#d9b48a" }], sizes: SZ.shoesB, description: "Clean low-top sneakers for every day." },
  { id: "b18", dept: "guys", category: "shoes", name: "High-Top Sneakers", price: 320, image: "images/b-hightop.jpg",
    colors: [{ name: "Brown", hex: "#6a3322" }], sizes: SZ.shoesB, description: "High-top lace-ups with a side zip." },
  { id: "b19", dept: "guys", category: "bags", name: "Slim Backpack", price: 220, image: "images/b-pack.jpg",
    colors: [{ name: "Navy", hex: "#2b3352" }], sizes: SZ.one, description: "Slim, simple backpack for school and travel." },
  { id: "b20", dept: "guys", category: "bags", name: "Black Everyday Backpack", price: 200, image: "images/b-pack2.jpg",
    colors: [{ name: "Black", hex: "#1c1c1c" }], sizes: SZ.one, description: "Compact backpack with a zip front pocket." },
  { id: "b21", dept: "guys", category: "accessories", name: "Plain Trucker Cap", price: 70, image: "images/b-cap.jpg",
    colors: [{ name: "White", hex: "#f7f7f7" }], sizes: SZ.one, description: "Mesh-back cap with an adjustable strap." },
];
