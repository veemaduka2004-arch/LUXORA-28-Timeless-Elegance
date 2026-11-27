/* LUXORA 28 — product catalogue & store settings.
   Edit this file to change prices, stock or add watches.
   price = selling price (₦). priceMax = upper end of the market price range.
   stock = units available (PLACEHOLDER: set your real numbers). */
const STORE = {
  name: "LUXORA 28",
  whatsapp: "2348100992918",
  whatsappDisplay: "+234 810 099 2918",
  email: "", // add the official business email here
  bank: { name: "OPay", accountName: "Chisom Cynthia Maduka", accountNumber: "9117937384" },
  // PLACEHOLDER delivery fees (₦) — set your real rates
  delivery: { Lagos: 3000, default: 5000 },
  images: {
  "hero": "hero-wrists.jpg",
  "men": "men-style (1).jpg",
  "women": "naidu-square-link.jpg",
  "logo": "luxora28_logo 3.png"
},
};
const PRODUCTS = [
 {
  "id": "geneva-silicone",
  "name": "Geneva Casual Silicone Strap Quartz Watch",
  "brand": "Geneva",
  "price": 3700,
  "priceMax": 5800,
  "gender": "men",
  "type": "Quartz",
  "strap": "Leather",
  "color": "Brown",
  "collections": [
   "classic"
  ],
  "isNew": false,
  "stock": 10,
  "image": "Geneva Quartz Analog Wristwatch Black Dial Brown Leather Strap Date, W_ Box.jpg"
 },
 {
  "id": "black-lava-led",
  "name": "Black Lava LED Stainless Steel Digital Watch",
  "brand": "Black Lava",
  "price": 4500,
  "priceMax": 7200,
  "gender": "men",
  "type": "Digital",
  "strap": "Stainless steel",
  "color": "Black",
  "collections": [
   "modern"
  ],
  "isNew": true,
  "stock": 10,
  "image": "AMOLED Smartwatch with Calling & 7-Day Battery.jpg"
 },
 {
  "id": "curren-military",
  "name": "Curren Exotic Leather Strap Military Watch",
  "brand": "Curren",
  "price": 5400,
  "priceMax": 9000,
  "gender": "men",
  "type": "Quartz",
  "strap": "Leather",
  "color": "Brown & Gold",
  "collections": [
   "classic"
  ],
  "isNew": false,
  "stock": 10,
  "image": "Relógio masculino com mostrador marrom, detalhes….jpg"
 },
 {
  "id": "niqice-business",
  "name": "Niqice Business Leather Calendar Watch",
  "brand": "Niqice",
  "price": 6500,
  "priceMax": 8500,
  "gender": "men",
  "type": "Quartz",
  "strap": "Leather",
  "color": "Black",
  "collections": [
   "classic"
  ],
  "isNew": false,
  "stock": 10,
  "image": "niqice-business.jpg"
 },
 {
  "id": "opk-luminous",
  "name": "OPK Luminous Waterproof Quartz Watch",
  "brand": "OPK",
  "price": 7500,
  "priceMax": 12000,
  "gender": "men",
  "type": "Quartz",
  "strap": "Stainless steel",
  "color": "Blue",
  "collections": [
   "modern"
  ],
  "isNew": false,
  "stock": 10,
  "image": "opk-luminous.jpg"
 },
 {
  "id": "fngeen-steel",
  "name": "FNGEEN Multi-Functional Steel Band Watch",
  "brand": "FNGEEN",
  "price": 8000,
  "priceMax": 13500,
  "gender": "men",
  "type": "Chronograph",
  "strap": "Stainless steel",
  "color": "Silver",
  "collections": [
   "modern"
  ],
  "isNew": false,
  "stock": 10,
  "image": "fngeen-steel.jpg"
 },
 {
  "id": "Titan men",
  "name": "Titan Karishma Blue Dial Men's Watch, Elegant Two-Tone Dress Watch ",
  "brand": "Broadband",
  "price": 85000,
  "priceMax": 120000,
  "gender": "men",
  "type": "Quartz",
  "strap": "stainless steel",
  "color": "Rose gold",
  "collections": [
   "classic"
  ],
  "isNew": true,
  "stock": 10,
  "image": "Titian.jpg"
 },
 {
  "id": "bichu-starry",
  "name": "BiChu Starry Sky Rotating Dial Watch",
  "brand": "BiChu",
  "price": 9000,
  "priceMax": 17000,
  "gender": "men",
  "type": "Quartz",
  "strap": "Leather",
  "color": "Blue",
  "collections": [
   "modern"
  ],
  "isNew": true,
  "stock": 10,
  "image": "bichu-starry.jpg"
 },
 {
  "id": "binbond-steel",
  "name": "BINBOND Waterproof Stainless Steel Quartz",
  "brand": "BINBOND",
  "price": 10000,
  "priceMax": 16800,
  "gender": "men",
  "type": "Quartz",
  "strap": "Stainless steel",
  "color": "Gold",
  "collections": [
   "classic"
  ],
  "isNew": false,
  "stock": 10,
  "image": "binbond-steel.jpg"
 },
 {
  "id": "longbo-leather",
  "name": "Longbo Classic Leather Strap Quartz",
  "brand": "Longbo",
  "price": 12000,
  "priceMax": 18000,
  "gender": "unisex",
  "type": "Quartz",
  "strap": "Leather",
  "color": "Brown",
  "collections": [
   "classic"
  ],
  "isNew": false,
  "stock": 10,
  "image": "longbo-leather 2.jpg"
 },
 {
  "id": "lookworld-spinning",
  "name": "Lookworld Fashion Spinning Dial Watch",
  "brand": "Lookworld",
  "price": 17000,
  "priceMax": 28500,
  "gender": "men",
  "type": "Quartz",
  "strap": "Mesh",
  "color": "Black",
  "collections": [
   "modern"
  ],
  "isNew": true,
  "stock": 10,
  "image": "lookworld-spinning.jpg"
 },
 {
  "id": "poedagar-chain",
  "name": "Poedagar Luminous Stainless Steel Chain Watch",
  "brand": "Poedagar",
  "price": 18300,
  "priceMax": 25000,
  "gender": "men",
  "type": "Quartz",
  "strap": "Stainless steel",
  "color": "Green",
  "collections": [
   "luxury"
  ],
  "isNew": false,
  "stock": 10,
  "image": "poedagar-chain.jpg"
 },
 {
  "id": "skmei-sports",
  "name": "Skmei Digital Outdoor Sports Watch",
  "brand": "Skmei",
  "price": 20400,
  "priceMax": 33000,
  "gender": "men",
  "type": "Digital",
  "strap": "Resin",
  "color": "Black",
  "collections": [
   "modern"
  ],
  "isNew": false,
  "stock": 10,
  "image": "skmei-sports.jpg"
 },
 {
  "id": "poedagar-square",
  "name": "Poedagar Square Dial Mesh Chronograph",
  "brand": "Poedagar",
  "price": 24600,
  "priceMax": 33000,
  "gender": "men",
  "type": "Chronograph",
  "strap": "Mesh",
  "color": "Silver",
  "collections": [
   "luxury",
   "modern"
  ],
  "isNew": true,
  "stock": 10,
  "image": "poedagar-square.jpg"
 },
 {
  "id": "matturi-classic",
  "name": "Matturi Classic Stainless Steel Watch",
  "brand": "Matturi",
  "price": 26000,
  "priceMax": 35000,
  "gender": "men",
  "type": "Quartz",
  "strap": "Stainless steel",
  "color": "Silver",
  "collections": [
   "classic",
   "luxury"
  ],
  "isNew": false,
  "stock": 10,
  "image": "matturi-classic.jpg"
 },
 {
  "id": "redmi-watch5",
  "name": "Xiaomi Redmi Watch 5 Active",
  "brand": "Xiaomi",
  "price": 36800,
  "priceMax": 36800,
  "gender": "men",
  "type": "Smartwatch",
  "strap": "Silicone",
  "color": "Black",
  "collections": [
   "modern"
  ],
  "isNew": true,
  "stock": 10,
  "image": "redmi-watch5.jpg"
 },
 {
  "id": "poedagar-tonneau",
  "name": "Poedagar A3 Tonneau Sport Silicone Watch",
  "brand": "Poedagar",
  "price": 46800,
  "priceMax": 57200,
  "gender": "men",
  "type": "Quartz",
  "strap": "Silicone",
  "color": "Black",
  "collections": [
   "luxury",
   "modern"
  ],
  "isNew": true,
  "stock": 10,
  "image": "poedagar-square.jpg"
 },
 {
  "id": "naviforce-anadigi",
  "name": "Naviforce Multifunction Analog-Digital Watch",
  "brand": "Naviforce",
  "price": 45000,
  "priceMax": 68000,
  "gender": "men",
  "type": "Analog-Digital",
  "strap": "Rubber",
  "color": "Blue",
  "collections": [
   "luxury",
   "modern"
  ],
  "isNew": false,
  "stock": 10,
  "image": "naviforce-anadigi.jpg"
 },
 {
  "id": "casio-enticer",
  "name": "Casio Enticer MTP-1302D / AE-1200WHD",
  "brand": "Casio",
  "price": 51000,
  "priceMax": 95000,
  "gender": "men",
  "type": "Quartz",
  "strap": "Stainless steel",
  "color": "Silver",
  "collections": [
   "luxury",
   "classic"
  ],
  "isNew": false,
  "stock": 10,
  "image": "casio-enticer.jpg"
 },
 {
  "id": "timex-easy-reader",
  "name": "Timex Easy Reader Leather Watch",
  "brand": "Timex",
  "price": 119000,
  "priceMax": 162000,
  "gender": "men",
  "type": "Quartz",
  "strap": "Leather",
  "color": "Brown",
  "collections": [
   "luxury",
   "classic"
  ],
  "isNew": false,
  "stock": 10,
  "image": "timex-easy-reader.jpg"
 },

 {
  "id": "Naidu ladies",
  "name": "NAIDU Curb Chain Office Watch",
  "brand": "NAIDU",
  "price": 20000,
  "priceMax": 35000,
  "gender": "women",
  "type": "Quartz",
  "strap": "Bracelet",
  "color": "Gold",
  "collections": [
   "luxury",
   "classic"
  ],
  "isNew": false,
  "stock": 10,
  "image": "NAIDU _ Your Office Outfit, Signed by You.jpg"
 },

 {
  "id": "Luxora edit new",
  "name": "Hexagon Link Gold Bracelet Watch",
  "brand": "LUXORA Edit",
  "price": 22000,
  "priceMax": 37000,
  "gender": "women",
  "type": "Quartz",
  "strap": "Bracelet",
  "color": "Burgundy",
  "collections": [
   "luxury",
   "classic"
  ],
  "isNew": false,
  "stock": 10,
  "image": "hexagon-gold-bracelet.jpg"
 },

 {
  "id": "Luxora edit lux",
  "name": "Pearl Cuff Square Gold Watch",
  "brand": "LUXORA Edit",
  "price": 18000,
  "priceMax": 27000,
  "gender": "women",
  "type": "Quartz",
  "strap": "Bangle",
  "color": "Gold",
  "collections": [
   "luxury",
   "classic"
  ],
  "isNew": false,
  "stock": 10,
  "image": "pearl-cuff-square.jpg"
 },

 {
  "id": "Luxora edit plus",
  "name": "Vintage Oval Roman Bangle Watch",
  "brand": "LUXORA Edit",
  "price": 17000,
  "priceMax": 23000,
  "gender": "women",
  "type": "Quartz",
  "strap": "Bangle",
  "color": "Gold",
  "collections": [
   "luxury",
   "classic"
  ],
  "isNew": false,
  "stock": 10,
  "image": "vintage-oval-bangle.jpg"
 },

  {
  "id": "Casio edit",
  "name": "Casio Gold Watch & Bracelet Gift Set",
  "brand": "Casio",
  "price": 30000,
  "priceMax": 33000,
  "gender": "women",
  "type": "Quartz",
  "strap": "Bangle",
  "color": "Gold",
  "collections": [
   "luxury",
   "classic"
  ],
  "isNew": false,
  "stock": 10,
  "image": "casio-gold-gift-set.jpg"
 },

 {
  "id": "Luxora edit",
  "name": "Petite Gold Bead Bracelet Watch",
  "brand": "LUXORA Edit",
  "price": 30000,
  "priceMax": 33000,
  "gender": "women",
  "type": "Quartz",
  "strap": "Bracelet",
  "color": "Gold",
  "collections": [
   "luxury",
   "classic"
  ],
  "isNew": false,
  "stock": 10,
  "image": "petite-bead-bracelet.jpg"
 },

{
  "id": "Naidu edit",
  "name": "NAIDU Square Link Chain Watch",
  "brand": "NAIDU",
  "price": 24000,
  "priceMax": 28000,
  "gender": "women",
  "type": "Quartz",
  "strap": "Bracelet",
  "color": "Gold",
  "collections": [
   "luxury",
   "classic"
  ],
  "isNew": true,
  "stock": 10,
  "image": "naidu-square-link.jpg"
 },
 {
  "id": "Sun edit",
  "name": "WatchwithSun Dainty & Chic Watch",
  "brand": "WatchwithSun",
  "price": 28000,
  "priceMax": 30000,
  "gender": "women",
  "type": "Quartz",
  "strap": "Stainless steel",
  "color": "Gold",
  "collections": [
   "luxury",
   "classic"
  ],
  "isNew": false,
  "stock": 10,
  "image": "WatchwithSun.jpg"
 },
];
