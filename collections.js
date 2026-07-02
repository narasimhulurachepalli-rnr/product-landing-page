/* =============================================
   GOLDEN AURA – Collections Page Data & Logic
   Complete Product Catalog (30+ Categories)
   ============================================= */

// ——— Image Pool (curated Unsplash luxury jewellery photos) ———
const IMG = {
  // Rings
  ring1: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500&q=80',
  ring2: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=500&q=80',
  ring3: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=500&q=80',
  ring4: 'https://images.unsplash.com/photo-1608042314453-ae338d80c427?w=500&q=80',
  ring5: 'https://images.unsplash.com/photo-1589674781759-c21c37956a44?w=500&q=80',
  ring6: 'https://images.unsplash.com/photo-1611955167811-4711904bb9f8?w=500&q=80',
  ring7: 'https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?w=500&q=80',
  // Earrings
  ear1: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&q=80',
  ear2: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?w=500&q=80',
  ear3: 'https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?w=500&q=80',
  ear4: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=500&q=80',
  ear5: 'https://images.unsplash.com/photo-1629224316810-9d8805b95e76?w=500&q=80',
  ear6: 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=500&q=80',
  // Necklaces
  neck1: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&q=80',
  neck2: 'https://images.unsplash.com/photo-1515562141589-67f0d569b763?w=500&q=80',
  neck3: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=500&q=80',
  neck4: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=500&q=80',
  neck5: 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=500&q=80',
  // Bracelets
  brace1: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500&q=80',
  brace2: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=500&q=80',
  brace3: 'https://images.unsplash.com/photo-1600721391689-2564bb8055de?w=500&q=80',
  brace4: 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=500&q=80',
  brace5: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=500&q=80',
  // Pendants
  pend1: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&q=80',
  pend2: 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=500&q=80',
  pend3: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=500&q=80',
  // Bridal
  bridal1: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=500&q=80',
  bridal2: 'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=500&q=80',
  bridal3: 'https://images.unsplash.com/photo-1515562141589-67f0d569b763?w=500&q=80',
  // Gold
  gold1: 'https://images.unsplash.com/photo-1610694955371-d4a3e0ce4b52?w=500&q=80',
  gold2: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500&q=80',
  gold3: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=500&q=80',
  // Gemstones
  gem1: 'https://images.unsplash.com/photo-1551408481-47a70e0dbb7e?w=500&q=80',
  gem2: 'https://images.unsplash.com/photo-1583937443566-6b18f5efe0ba?w=500&q=80',
  gem3: 'https://images.unsplash.com/photo-1600721391689-2564bb8055de?w=500&q=80',
  // Watch
  watch1: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500&q=80',
  watch2: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=500&q=80',
  watch3: 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=500&q=80',
  // Misc
  misc1: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&q=80',
  misc2: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=500&q=80',
  misc3: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=500&q=80',
  misc4: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?w=500&q=80',
  misc5: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=500&q=80',
  misc6: 'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=500&q=80',
  silver1: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500&q=80',
  kids1: 'https://images.unsplash.com/photo-1611955167811-4711904bb9f8?w=500&q=80',
};

// ——— Category Definitions ———
const CATEGORIES = [
  // Core Categories
  { group: 'Core Collections', items: [
    { id: 'all', name: 'All Products', desc: 'Browse our complete luxury jewellery catalogue.' },
    { id: 'featured', name: 'Featured Collection', desc: 'Handpicked treasures from our master curators.' },
    { id: 'new-arrivals', name: 'New Arrivals', desc: 'The latest additions to our luxury collection.' },
    { id: 'best-sellers', name: 'Best Sellers', desc: 'Our most loved and sought-after pieces.' },
  ]},
  { group: 'Jewellery Type', items: [
    { id: 'diamond-rings', name: 'Diamond Rings', desc: 'Exquisite diamond rings crafted to perfection.' },
    { id: 'earrings', name: 'Earrings', desc: 'From studs to chandeliers, elegance for every occasion.' },
    { id: 'necklaces', name: 'Necklaces', desc: 'Statement pieces that frame your beauty.' },
    { id: 'bracelets', name: 'Bracelets', desc: 'Wrist adornments of extraordinary beauty.' },
    { id: 'pendants', name: 'Pendants', desc: 'Meaningful pendants that tell your story.' },
    { id: 'bangles', name: 'Bangles', desc: 'Traditional and modern bangles in gold and diamond.' },
    { id: 'anklets', name: 'Anklets', desc: 'Delicate anklets for a graceful touch.' },
    { id: 'nose-pins', name: 'Nose Pins', desc: 'Tiny treasures that make a bold statement.' },
    { id: 'toe-rings', name: 'Toe Rings', desc: 'Traditional toe rings in sterling silver and gold.' },
    { id: 'charms', name: 'Charms', desc: 'Collectible charms to build your personal story.' },
    { id: 'brooch', name: 'Brooch', desc: 'Vintage-inspired brooches for timeless elegance.' },
    { id: 'hair-accessories', name: 'Hair Accessories', desc: 'Jewelled hair pieces for special occasions.' },
  ]},
  { group: 'By Gemstone', items: [
    { id: 'diamond', name: 'Diamond Collection', desc: 'The king of gemstones, set in magnificent designs.' },
    { id: 'emerald', name: 'Emerald Collection', desc: 'Rich green emeralds symbolizing rebirth and love.' },
    { id: 'ruby', name: 'Ruby Collection', desc: 'Fiery red rubies that ignite passion.' },
    { id: 'sapphire', name: 'Sapphire Collection', desc: 'Royal blue sapphires of extraordinary beauty.' },
    { id: 'pearl', name: 'Pearl Collection', desc: 'Lustrous pearls, nature\'s most elegant gem.' },
  ]},
  { group: 'By Metal', items: [
    { id: 'gold', name: 'Gold Collection', desc: '22K and 24K gold jewellery of timeless appeal.' },
    { id: 'rose-gold', name: 'Rose Gold Collection', desc: 'Romantic rose gold pieces for the modern woman.' },
    { id: 'platinum', name: 'Platinum Collection', desc: 'The rarest metal for the most discerning taste.' },
    { id: 'silver', name: 'Silver Collection', desc: 'Sterling silver pieces with contemporary charm.' },
  ]},
  { group: 'Special Collections', items: [
    { id: 'bridal', name: 'Bridal Jewelry Sets', desc: 'Complete bridal sets for your most magical day.' },
    { id: 'wedding', name: 'Wedding Collection', desc: 'Rings, bands, and sets for eternal promises.' },
    { id: 'mens', name: "Men's Jewelry", desc: 'Bold and refined pieces for the modern gentleman.' },
    { id: 'kids', name: 'Kids Jewelry', desc: 'Safe and adorable pieces for little ones.' },
    { id: 'watches', name: 'Luxury Watches', desc: 'Precision timepieces with unrivaled elegance.' },
    { id: 'gifts', name: 'Gift Collection', desc: 'Curated gifts for every special occasion.' },
    { id: 'valentines', name: "Valentine's Collection", desc: 'Express your love with our romantic pieces.' },
  ]},
];

// Helper to create product
let _pid = 0;
function P(name, cat, img, price, original, rating, reviews, material, tags) {
  _pid++;
  return {
    id: _pid,
    name,
    categories: Array.isArray(cat) ? cat : [cat],
    image: img,
    price,
    originalPrice: original || null,
    rating: rating || 4.5,
    reviews: reviews || Math.floor(Math.random() * 200 + 20),
    material: material || '18K Gold',
    tags: tags || [],
  };
}

// ——— Complete Product Database ———
const PRODUCTS = [
  // ======= DIAMOND RINGS =======
  P('Celestial Solitaire Ring', ['diamond-rings', 'diamond', 'best-sellers', 'featured'], IMG.ring1, 3299, 4200, 5, 187, '18K White Gold', ['bestseller']),
  P('Aurora Halo Diamond Ring', ['diamond-rings', 'diamond', 'new-arrivals'], IMG.ring2, 4850, 5600, 4.8, 143, 'Platinum', ['new']),
  P('Victorian Vintage Ring', ['diamond-rings', 'diamond', 'featured'], IMG.ring3, 2999, 3800, 4.7, 98, '14K Yellow Gold', ['exclusive']),
  P('Eternal Promise Engagement Ring', ['diamond-rings', 'diamond', 'wedding', 'best-sellers'], IMG.ring4, 5750, 7200, 5, 256, 'Platinum', ['bestseller']),
  P('Infinity Wedding Band', ['diamond-rings', 'wedding', 'diamond'], IMG.ring5, 1899, 2400, 4.9, 312, '18K Rose Gold', []),
  P('Rose Bloom Diamond Ring', ['diamond-rings', 'rose-gold', 'new-arrivals'], IMG.ring6, 3450, null, 4.6, 67, '18K Rose Gold', ['new']),
  P('Platinum Grace Ring', ['diamond-rings', 'platinum', 'featured'], IMG.ring7, 6200, 7500, 4.9, 89, 'Platinum', ['exclusive']),
  P('Twilight Solitaire Ring', ['diamond-rings', 'diamond', 'gifts'], IMG.ring1, 2750, 3500, 4.7, 124, '18K White Gold', []),
  P('Monarch Diamond Band', ['diamond-rings', 'gold', 'best-sellers'], IMG.ring2, 4100, 4800, 4.8, 201, '22K Gold', ['bestseller']),
  P('Empress Cut Ring', ['diamond-rings', 'diamond'], IMG.ring3, 8500, 10200, 5, 76, 'Platinum', ['limited']),

  // ======= EARRINGS =======
  P('Brilliant Diamond Studs', ['earrings', 'diamond', 'best-sellers', 'gifts'], IMG.ear1, 1899, 2400, 5, 428, '18K White Gold', ['bestseller']),
  P('Classic Gold Hoops', ['earrings', 'gold', 'best-sellers'], IMG.ear2, 899, 1100, 4.8, 356, '22K Gold', ['bestseller']),
  P('Cascade Drop Earrings', ['earrings', 'diamond', 'new-arrivals'], IMG.ear3, 2450, null, 4.7, 89, '18K White Gold', ['new']),
  P('Akoya Pearl Earrings', ['earrings', 'pearl', 'featured'], IMG.ear4, 1650, 2000, 4.9, 167, '18K Gold', ['exclusive']),
  P('Rose Gold Petal Earrings', ['earrings', 'rose-gold', 'new-arrivals'], IMG.ear5, 1299, 1600, 4.6, 94, '18K Rose Gold', ['new']),
  P('Vintage Chandelier Earrings', ['earrings', 'diamond', 'bridal'], IMG.ear6, 3200, 3900, 4.8, 72, 'Platinum', []),
  P('Sapphire Halo Studs', ['earrings', 'sapphire', 'featured'], IMG.ear1, 2800, 3400, 4.9, 58, '18K White Gold', ['exclusive']),
  P('Ruby Drop Earrings', ['earrings', 'ruby'], IMG.ear2, 3100, 3800, 4.7, 45, '18K Gold', []),
  P('Emerald Cluster Earrings', ['earrings', 'emerald', 'gifts'], IMG.ear3, 2650, 3200, 4.6, 63, '18K Gold', []),
  P('Diamond Huggie Hoops', ['earrings', 'diamond', 'new-arrivals'], IMG.ear4, 1450, null, 4.5, 112, '14K Gold', ['new']),

  // ======= NECKLACES =======
  P('Diamond Solitaire Pendant', ['necklaces', 'pendants', 'diamond', 'best-sellers'], IMG.neck1, 2999, 3600, 5, 289, '18K White Gold', ['bestseller']),
  P('Layered Gold Chain Set', ['necklaces', 'gold', 'new-arrivals', 'featured'], IMG.neck2, 1899, 2300, 4.8, 176, '22K Gold', ['new']),
  P('South Sea Pearl Necklace', ['necklaces', 'pearl', 'featured'], IMG.neck3, 4500, 5400, 4.9, 88, '18K Gold', ['exclusive']),
  P('Emerald Cascade Necklace', ['necklaces', 'emerald'], IMG.neck4, 5200, 6500, 4.8, 54, 'Platinum', ['limited']),
  P('Ruby Heart Pendant Chain', ['necklaces', 'ruby', 'valentines', 'gifts'], IMG.neck5, 3800, 4600, 4.7, 112, '18K Gold', []),
  P('Diamond Tennis Necklace', ['necklaces', 'diamond', 'best-sellers'], IMG.neck1, 8900, 11000, 5, 67, 'Platinum', ['bestseller']),
  P('Sapphire Cluster Necklace', ['necklaces', 'sapphire'], IMG.neck2, 4100, 5000, 4.6, 43, '18K White Gold', []),
  P('Rose Gold Infinity Chain', ['necklaces', 'rose-gold', 'new-arrivals'], IMG.neck3, 1450, null, 4.5, 198, '18K Rose Gold', ['new']),
  P('Princess Diamond Choker', ['necklaces', 'diamond', 'bridal'], IMG.neck4, 12500, 15000, 5, 32, 'Platinum', ['exclusive']),
  P('Gold Mesh Statement Necklace', ['necklaces', 'gold'], IMG.neck5, 2100, 2600, 4.7, 87, '22K Gold', []),

  // ======= BRACELETS =======
  P('Diamond Tennis Bracelet', ['bracelets', 'diamond', 'best-sellers'], IMG.brace1, 5400, 6800, 5, 198, '18K White Gold', ['bestseller']),
  P('Classic Gold Bangle Set', ['bracelets', 'bangles', 'gold', 'best-sellers'], IMG.brace2, 2200, 2800, 4.9, 312, '22K Gold', ['bestseller']),
  P('Charm Collector Bracelet', ['bracelets', 'charms', 'gifts'], IMG.brace3, 890, 1100, 4.6, 234, 'Sterling Silver', []),
  P('Rose Gold Cuff Bracelet', ['bracelets', 'rose-gold', 'new-arrivals'], IMG.brace4, 1650, null, 4.7, 89, '18K Rose Gold', ['new']),
  P('Sapphire Line Bracelet', ['bracelets', 'sapphire'], IMG.brace5, 4800, 5600, 4.8, 56, 'Platinum', []),
  P('Pearl Strand Bracelet', ['bracelets', 'pearl', 'gifts'], IMG.brace1, 1200, 1500, 4.5, 143, '14K Gold', []),
  P('Emerald Link Bracelet', ['bracelets', 'emerald'], IMG.brace2, 3900, 4700, 4.7, 41, '18K Gold', []),
  P('Platinum Diamond Bangle', ['bracelets', 'bangles', 'platinum', 'diamond'], IMG.brace3, 7600, 9200, 5, 28, 'Platinum', ['exclusive']),
  P('Ruby Eternity Bracelet', ['bracelets', 'ruby', 'featured'], IMG.brace4, 4200, 5100, 4.8, 37, '18K Gold', []),
  P('Flexible Diamond Bracelet', ['bracelets', 'diamond', 'new-arrivals'], IMG.brace5, 3100, null, 4.6, 76, '18K White Gold', ['new']),

  // ======= PENDANTS =======
  P('Heart Diamond Pendant', ['pendants', 'diamond', 'valentines', 'gifts', 'best-sellers'], IMG.pend1, 2100, 2600, 5, 276, '18K White Gold', ['bestseller']),
  P('Floral Rose Gold Pendant', ['pendants', 'rose-gold', 'new-arrivals'], IMG.pend2, 1350, null, 4.7, 112, '18K Rose Gold', ['new']),
  P('Emerald Drop Pendant', ['pendants', 'emerald', 'featured'], IMG.pend3, 3400, 4100, 4.8, 67, '18K Gold', ['exclusive']),
  P('Gold Coin Pendant', ['pendants', 'gold'], IMG.pend1, 950, 1200, 4.5, 189, '22K Gold', []),
  P('Sapphire Halo Pendant', ['pendants', 'sapphire', 'gifts'], IMG.pend2, 2800, 3400, 4.7, 54, 'Platinum', []),
  P('Ruby Cluster Pendant', ['pendants', 'ruby'], IMG.pend3, 2600, 3200, 4.6, 43, '18K Gold', []),
  P('Pearl Solitaire Pendant', ['pendants', 'pearl'], IMG.pend1, 1100, 1400, 4.8, 156, '14K Gold', []),
  P('Diamond Cross Pendant', ['pendants', 'diamond', 'gifts'], IMG.pend2, 1800, 2200, 4.9, 98, '18K White Gold', []),

  // ======= BRIDAL JEWELRY SETS =======
  P('Royal Bridal Necklace Set', ['bridal', 'diamond', 'featured'], IMG.bridal1, 18500, 22000, 5, 89, '22K Gold & Diamond', ['exclusive']),
  P('Kundan Bridal Earrings', ['bridal', 'earrings', 'gold'], IMG.bridal2, 4200, 5100, 4.9, 67, '22K Gold', []),
  P('Bridal Gold Bangle Set (6pc)', ['bridal', 'bangles', 'gold'], IMG.bridal3, 8900, 10500, 4.8, 54, '22K Gold', []),
  P('Diamond Bridal Ring Set', ['bridal', 'diamond-rings', 'wedding'], IMG.ring4, 7200, 8800, 5, 78, 'Platinum', ['bestseller']),
  P('Bridal Maang Tikka', ['bridal', 'hair-accessories', 'gold'], IMG.bridal1, 2800, 3400, 4.7, 92, '22K Gold & Kundan', []),
  P('Complete Bridal Suite', ['bridal', 'featured'], IMG.bridal2, 35000, 42000, 5, 34, '22K Gold & Diamond', ['limited']),

  // ======= GOLD COLLECTION =======
  P('Temple Gold Necklace', ['gold', 'necklaces'], IMG.gold1, 5600, 6800, 4.9, 134, '22K Gold', ['bestseller']),
  P('Gold Jhumka Earrings', ['gold', 'earrings'], IMG.gold2, 1800, 2200, 4.8, 245, '22K Gold', []),
  P('Antique Gold Bracelet', ['gold', 'bracelets'], IMG.gold3, 3200, 3900, 4.7, 89, '22K Gold', []),
  P('Gold Rope Chain 24"', ['gold', 'necklaces', 'mens'], IMG.gold1, 4500, 5200, 4.9, 167, '24K Gold', []),
  P('Gold Coin Necklace Set', ['gold', 'necklaces', 'featured'], IMG.gold2, 6800, 8200, 4.8, 56, '22K Gold', ['exclusive']),

  // ======= DIAMOND COLLECTION =======
  P('Marquise Diamond Ring', ['diamond', 'diamond-rings'], IMG.ring1, 4500, 5400, 4.9, 87, 'Platinum', []),
  P('Diamond Rivière Necklace', ['diamond', 'necklaces'], IMG.neck1, 15000, 18000, 5, 23, 'Platinum', ['limited']),
  P('Diamond Floral Brooch', ['diamond', 'brooch', 'featured'], IMG.misc1, 3400, 4100, 4.7, 34, '18K White Gold', []),

  // ======= EMERALD COLLECTION =======
  P('Colombian Emerald Ring', ['emerald', 'diamond-rings'], IMG.gem1, 6800, 8200, 4.9, 45, '18K Gold', ['exclusive']),
  P('Emerald & Diamond Studs', ['emerald', 'earrings'], IMG.gem2, 3200, 3900, 4.7, 67, '18K Gold', []),
  P('Emerald Tennis Bracelet', ['emerald', 'bracelets'], IMG.gem3, 7500, 9000, 4.8, 29, 'Platinum', ['limited']),

  // ======= RUBY COLLECTION =======
  P('Burmese Ruby Solitaire', ['ruby', 'diamond-rings'], IMG.gem2, 8200, 10000, 5, 38, 'Platinum', ['exclusive']),
  P('Ruby & Diamond Bracelet', ['ruby', 'bracelets'], IMG.gem3, 5600, 6800, 4.8, 42, '18K Gold', []),
  P('Ruby Chandelier Earrings', ['ruby', 'earrings'], IMG.gem1, 4100, 5000, 4.7, 53, '18K Gold', []),

  // ======= SAPPHIRE COLLECTION =======
  P('Ceylon Sapphire Ring', ['sapphire', 'diamond-rings'], IMG.gem3, 7200, 8800, 5, 41, 'Platinum', ['exclusive']),
  P('Sapphire Rivière Bracelet', ['sapphire', 'bracelets'], IMG.gem1, 6400, 7800, 4.8, 33, '18K White Gold', []),
  P('Sapphire Pendant Necklace', ['sapphire', 'necklaces', 'pendants'], IMG.gem2, 3800, 4600, 4.7, 78, '18K White Gold', []),

  // ======= PEARL COLLECTION =======
  P('Tahitian Pearl Strand', ['pearl', 'necklaces', 'featured'], IMG.neck3, 6200, 7500, 5, 56, '14K Gold Clasp', ['exclusive']),
  P('Pearl & Diamond Studs', ['pearl', 'earrings'], IMG.ear4, 1400, 1800, 4.8, 189, '18K Gold', []),
  P('Baroque Pearl Bracelet', ['pearl', 'bracelets'], IMG.brace1, 1600, 2000, 4.6, 98, '14K Gold', []),
  P('Pearl Drop Pendant', ['pearl', 'pendants'], IMG.pend1, 980, 1200, 4.7, 145, '14K Gold', []),

  // ======= ROSE GOLD COLLECTION =======
  P('Rose Gold Mesh Watch', ['rose-gold', 'watches'], IMG.watch1, 2800, 3400, 4.8, 123, 'Rose Gold Plated', []),
  P('Rose Gold Stacking Rings (3pc)', ['rose-gold', 'diamond-rings', 'gifts'], IMG.ring6, 1650, 2000, 4.7, 178, '18K Rose Gold', []),
  P('Rose Gold Locket Pendant', ['rose-gold', 'pendants', 'valentines'], IMG.pend2, 890, null, 4.5, 234, '18K Rose Gold', ['new']),

  // ======= WEDDING COLLECTION =======
  P('Classic Wedding Band (His)', ['wedding', 'mens', 'diamond-rings'], IMG.ring5, 1200, 1500, 4.9, 345, 'Platinum', []),
  P('Diamond Eternity Band (Hers)', ['wedding', 'diamond-rings', 'diamond'], IMG.ring2, 3800, 4600, 5, 267, 'Platinum', ['bestseller']),
  P('Wedding Ring Set (Pair)', ['wedding', 'diamond-rings', 'gifts'], IMG.ring3, 4500, 5400, 4.9, 189, 'Platinum & 18K Gold', []),
  P('Bridal Tiara Crown', ['wedding', 'bridal', 'hair-accessories'], IMG.bridal1, 2400, 3000, 4.8, 67, 'Silver & Crystal', []),

  // ======= MEN'S JEWELRY =======
  P("Men's Gold Cuban Chain", ['mens', 'gold', 'necklaces'], IMG.gold1, 5800, 7000, 4.9, 156, '22K Gold', ['bestseller']),
  P("Gentleman's Diamond Ring", ['mens', 'diamond-rings', 'diamond'], IMG.ring7, 3200, 3900, 4.7, 89, '18K White Gold', []),
  P("Men's Gold Bracelet", ['mens', 'bracelets', 'gold'], IMG.brace2, 2400, 2900, 4.8, 134, '22K Gold', []),
  P('Luxury Chronograph Watch', ['mens', 'watches'], IMG.watch2, 8500, 10200, 5, 78, 'Stainless Steel & Gold', ['exclusive']),
  P('Gold Cufflinks Set', ['mens', 'gold', 'gifts'], IMG.gold3, 890, 1100, 4.6, 112, '18K Gold', []),
  P("Men's Platinum Band", ['mens', 'platinum', 'wedding'], IMG.ring5, 2200, 2800, 4.8, 98, 'Platinum', []),

  // ======= LUXURY WATCHES =======
  P('Diamond Dial Ladies Watch', ['watches', 'diamond', 'best-sellers'], IMG.watch1, 6200, 7500, 5, 89, '18K Gold & Diamond', ['bestseller']),
  P('Skeleton Automatic Watch', ['watches', 'mens'], IMG.watch2, 4800, 5800, 4.8, 67, 'Stainless Steel', []),
  P('Pearl Face Gold Watch', ['watches', 'pearl', 'featured'], IMG.watch3, 3400, 4100, 4.7, 54, '18K Gold', ['exclusive']),
  P('Sapphire Crystal Watch', ['watches', 'sapphire'], IMG.watch1, 5600, 6800, 4.9, 43, 'Platinum', []),

  // ======= BANGLES =======
  P('Traditional Gold Bangles (4pc)', ['bangles', 'gold', 'best-sellers'], IMG.brace2, 4800, 5800, 5, 234, '22K Gold', ['bestseller']),
  P('Diamond Bangle Pair', ['bangles', 'diamond'], IMG.brace3, 6200, 7500, 4.9, 78, '18K Gold & Diamond', []),
  P('Rose Gold Slim Bangles (6pc)', ['bangles', 'rose-gold'], IMG.brace4, 2400, 2900, 4.7, 145, '18K Rose Gold', []),
  P('Platinum Kada Bangle', ['bangles', 'platinum', 'mens'], IMG.brace5, 3800, 4600, 4.8, 56, 'Platinum', []),
  P('Kundan Meenakari Bangles', ['bangles', 'gold', 'bridal'], IMG.brace1, 5600, 6800, 4.9, 89, '22K Gold & Kundan', ['exclusive']),

  // ======= ANKLETS =======
  P('Gold Chain Anklet', ['anklets', 'gold'], IMG.gold2, 650, 800, 4.6, 189, '14K Gold', []),
  P('Diamond Station Anklet', ['anklets', 'diamond'], IMG.brace3, 1200, 1500, 4.7, 98, '18K White Gold', []),
  P('Silver Bell Anklet', ['anklets', 'silver'], IMG.silver1, 280, 350, 4.5, 312, 'Sterling Silver', []),
  P('Pearl & Gold Anklet', ['anklets', 'pearl', 'gold'], IMG.misc4, 890, 1100, 4.6, 76, '14K Gold', []),

  // ======= NOSE PINS =======
  P('Diamond Nose Stud', ['nose-pins', 'diamond'], IMG.misc1, 450, 550, 4.8, 456, '18K White Gold', ['bestseller']),
  P('Gold Nose Ring', ['nose-pins', 'gold'], IMG.gold3, 320, 400, 4.7, 312, '22K Gold', []),
  P('Ruby Nose Pin', ['nose-pins', 'ruby'], IMG.gem1, 580, 700, 4.6, 89, '18K Gold', []),
  P('Platinum Diamond Nose Pin', ['nose-pins', 'platinum', 'diamond'], IMG.misc2, 890, 1100, 4.9, 67, 'Platinum', ['exclusive']),

  // ======= TOE RINGS =======
  P('Silver Toe Ring Pair', ['toe-rings', 'silver'], IMG.silver1, 120, 150, 4.5, 234, 'Sterling Silver', []),
  P('Gold Toe Rings (Adjustable)', ['toe-rings', 'gold'], IMG.gold3, 380, 450, 4.6, 178, '14K Gold', []),
  P('Diamond Toe Ring', ['toe-rings', 'diamond'], IMG.misc3, 650, 800, 4.7, 56, '18K White Gold', []),

  // ======= CHARMS =======
  P('Heart Charm (Gold)', ['charms', 'gold', 'valentines', 'gifts'], IMG.misc5, 280, 350, 4.6, 345, '14K Gold', []),
  P('Star Charm (Diamond)', ['charms', 'diamond', 'gifts'], IMG.misc1, 450, 550, 4.7, 189, '18K White Gold', []),
  P('Evil Eye Charm', ['charms', 'sapphire'], IMG.misc2, 320, 400, 4.5, 267, '14K Gold & Sapphire', []),
  P('Infinity Charm (Rose Gold)', ['charms', 'rose-gold', 'gifts'], IMG.misc3, 350, null, 4.6, 198, '18K Rose Gold', ['new']),
  P('Butterfly Charm', ['charms', 'gold', 'kids'], IMG.misc4, 220, 280, 4.4, 156, '14K Gold', []),

  // ======= BROOCH =======
  P('Vintage Rose Brooch', ['brooch', 'gold', 'featured'], IMG.misc5, 1200, 1500, 4.8, 67, '18K Gold & Ruby', ['exclusive']),
  P('Diamond Flower Brooch', ['brooch', 'diamond'], IMG.misc1, 2400, 2900, 4.9, 34, '18K White Gold', []),
  P('Pearl Bow Brooch', ['brooch', 'pearl'], IMG.misc6, 890, 1100, 4.6, 78, '14K Gold & Pearl', []),
  P('Sapphire Feather Brooch', ['brooch', 'sapphire'], IMG.misc2, 1800, 2200, 4.7, 45, '18K Gold', []),

  // ======= HAIR ACCESSORIES =======
  P('Crystal Hair Pins (Set of 6)', ['hair-accessories', 'bridal'], IMG.bridal2, 450, 550, 4.5, 189, 'Gold Plated & Crystal', []),
  P('Pearl Hair Comb', ['hair-accessories', 'pearl', 'bridal'], IMG.misc6, 680, 850, 4.7, 112, '14K Gold & Pearl', []),
  P('Diamond Hair Clip', ['hair-accessories', 'diamond'], IMG.misc3, 1200, 1500, 4.8, 56, '18K White Gold', []),
  P('Gold Juda Pin', ['hair-accessories', 'gold', 'bridal'], IMG.gold2, 1800, 2200, 4.7, 78, '22K Gold', []),

  // ======= KIDS JEWELRY =======
  P('Kids Gold Chain', ['kids', 'gold'], IMG.kids1, 480, 600, 4.6, 234, '14K Gold', []),
  P('Kids Diamond Studs', ['kids', 'diamond', 'earrings'], IMG.ear5, 650, 800, 4.8, 189, '14K Gold', []),
  P('Kids Charm Bracelet', ['kids', 'charms', 'bracelets'], IMG.brace3, 320, 400, 4.5, 156, 'Sterling Silver', []),
  P('Baby Gold Bangle Pair', ['kids', 'bangles', 'gold'], IMG.gold2, 890, 1100, 4.7, 98, '22K Gold', []),
  P('Kids Pearl Pendant', ['kids', 'pearl', 'pendants'], IMG.pend1, 380, 480, 4.6, 134, '14K Gold', []),

  // ======= SILVER COLLECTION =======
  P('Sterling Silver Cuff', ['silver', 'bracelets'], IMG.silver1, 280, 350, 4.5, 289, 'Sterling Silver', []),
  P('Silver Chain Necklace 20"', ['silver', 'necklaces'], IMG.misc2, 180, 220, 4.4, 345, 'Sterling Silver', []),
  P('Silver Huggie Earrings', ['silver', 'earrings'], IMG.ear5, 150, 190, 4.5, 267, 'Sterling Silver', []),
  P('Silver Signet Ring', ['silver', 'mens', 'diamond-rings'], IMG.ring7, 220, 280, 4.6, 198, 'Sterling Silver', []),
  P('Silver Anklet with Bells', ['silver', 'anklets'], IMG.misc4, 160, 200, 4.3, 178, 'Sterling Silver', []),

  // ======= PLATINUM COLLECTION =======
  P('Platinum Solitaire Ring', ['platinum', 'diamond-rings', 'diamond'], IMG.ring1, 8500, 10200, 5, 56, 'Platinum 950', ['exclusive']),
  P('Platinum Chain 22"', ['platinum', 'necklaces', 'mens'], IMG.misc5, 4200, 5100, 4.9, 43, 'Platinum 950', []),
  P('Platinum Diamond Studs', ['platinum', 'earrings', 'diamond'], IMG.ear1, 3800, 4600, 4.8, 67, 'Platinum 950', []),

  // ======= VALENTINE'S COLLECTION =======
  P('Love Knot Pendant', ['valentines', 'pendants', 'rose-gold', 'gifts'], IMG.pend2, 1200, 1500, 4.8, 234, '18K Rose Gold', []),
  P('Heart Lock Bracelet', ['valentines', 'bracelets', 'gold', 'gifts'], IMG.brace4, 1650, 2000, 4.7, 189, '18K Gold', []),
  P('Couple Rings Set', ['valentines', 'diamond-rings', 'wedding', 'gifts'], IMG.ring3, 3200, 3900, 4.9, 156, 'Platinum', []),
  P('Rose Quartz Heart Pendant', ['valentines', 'pendants', 'gifts'], IMG.pend3, 780, 950, 4.5, 267, '14K Rose Gold', []),

  // ======= GIFT COLLECTION =======
  P('Gift Box: Studs + Pendant Set', ['gifts', 'diamond', 'earrings', 'pendants'], IMG.misc6, 3200, 4000, 4.9, 145, '18K White Gold', ['bestseller']),
  P('Gift Box: Bracelet + Ring', ['gifts', 'gold', 'bracelets', 'diamond-rings'], IMG.misc5, 2800, 3400, 4.8, 98, '18K Gold', []),
  P('Monogram Pendant (Custom)', ['gifts', 'pendants', 'gold'], IMG.pend1, 950, null, 4.7, 234, '14K Gold', ['new']),
];

// ——— State ———
let currentCategory = 'all';
let currentSort = 'featured';
let currentSearch = '';
let currentView = 'grid';
let currentPage = 1;
const ITEMS_PER_PAGE = 12;

// ——— DOM Refs ———
const productsGrid = document.getElementById('products-grid');
const productCount = document.getElementById('product-count');
const productCountNum = document.getElementById('product-count-num');
const categoryName = document.getElementById('active-category-name');
const categoryDesc = document.getElementById('active-category-desc');
const searchInput = document.getElementById('collection-search');
const sortSelect = document.getElementById('sort-select');
const paginationContainer = document.getElementById('pagination');
const mobileCatToggle = document.getElementById('mobile-cat-toggle');
const categorySidebar = document.getElementById('category-sidebar');

// ——— Initialize ———
function init() {
  renderCategories();
  renderProducts();
  bindEvents();
}

// ——— Render Category Sidebar ———
function renderCategories() {
  const sidebar = document.getElementById('category-list-container');
  let html = '';

  CATEGORIES.forEach(group => {
    html += `<div class="category-group">
      <div class="category-group-title">${group.group}</div>
      <div class="category-list">`;

    group.items.forEach(cat => {
      const count = cat.id === 'all' ? PRODUCTS.length : PRODUCTS.filter(p => p.categories.includes(cat.id)).length;
      html += `<div class="category-item${cat.id === currentCategory ? ' active' : ''}" data-cat="${cat.id}">
        <span>${cat.name}</span>
        <span class="cat-count">${count}</span>
      </div>`;
    });

    html += `</div></div>`;
  });

  sidebar.innerHTML = html;
}

// ——— Get Filtered & Sorted Products ———
function getFilteredProducts() {
  let filtered = [...PRODUCTS];

  // Category filter
  if (currentCategory !== 'all') {
    filtered = filtered.filter(p => p.categories.includes(currentCategory));
  }

  // Search filter
  if (currentSearch) {
    const q = currentSearch.toLowerCase();
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.material.toLowerCase().includes(q) ||
      p.categories.some(c => c.toLowerCase().includes(q))
    );
  }

  // Sort
  switch (currentSort) {
    case 'price-low':
      filtered.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      filtered.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      filtered.sort((a, b) => b.rating - a.rating);
      break;
    case 'newest':
      filtered.sort((a, b) => {
        const aNew = a.tags.includes('new') ? 1 : 0;
        const bNew = b.tags.includes('new') ? 1 : 0;
        return bNew - aNew;
      });
      break;
    case 'featured':
    default:
      filtered.sort((a, b) => {
        const aScore = (a.tags.includes('bestseller') ? 3 : 0) + (a.tags.includes('exclusive') ? 2 : 0) + (a.tags.includes('new') ? 1 : 0);
        const bScore = (b.tags.includes('bestseller') ? 3 : 0) + (b.tags.includes('exclusive') ? 2 : 0) + (b.tags.includes('new') ? 1 : 0);
        return bScore - aScore || b.reviews - a.reviews;
      });
  }

  return filtered;
}

// ——— Render Products ———
function renderProducts() {
  const filtered = getFilteredProducts();
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);

  if (currentPage > totalPages) currentPage = 1;

  const start = (currentPage - 1) * ITEMS_PER_PAGE;
  const paged = filtered.slice(start, start + ITEMS_PER_PAGE);

  // Update header
  const catInfo = findCategory(currentCategory);
  categoryName.textContent = catInfo ? catInfo.name : 'All Products';
  categoryDesc.textContent = catInfo ? catInfo.desc : 'Browse our complete luxury jewellery catalogue.';
  productCountNum.textContent = filtered.length;

  // Fade out
  productsGrid.style.opacity = '0';

  setTimeout(() => {
    if (paged.length === 0) {
      productsGrid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <div class="empty-state-icon">💎</div>
          <h3>No products found</h3>
          <p>Try adjusting your search or browse a different category.</p>
        </div>`;
    } else {
      productsGrid.innerHTML = paged.map(p => productCardHTML(p)).join('');
    }

    // Update grid class
    productsGrid.className = `products-grid ${currentView === 'list' ? 'list-view' : ''}`;

    // Animate in
    productsGrid.style.opacity = '1';

    // Reveal animation for cards
    requestAnimationFrame(() => {
      productsGrid.querySelectorAll('.product-card').forEach((card, i) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
          card.style.transition = `opacity 0.4s var(--ease-premium), transform 0.4s var(--ease-premium)`;
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, i * 60);
      });
    });

    // Bind card events
    bindCardEvents();

    // Render pagination
    renderPagination(filtered.length, totalPages);
  }, 200);
}

// ——— Product Card HTML ———
function productCardHTML(p) {
  const stars = '★'.repeat(Math.floor(p.rating)) + (p.rating % 1 >= 0.5 ? '★' : '');
  const emptyStars = '☆'.repeat(5 - Math.ceil(p.rating));
  const discount = p.originalPrice ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;
  const tagHTML = p.tags.map(t => `<span class="product-tag ${t}">${tagLabel(t)}</span>`).join('');
  const catLabel = p.categories[0].replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

  return `
    <div class="product-card" data-id="${p.id}">
      <div class="product-image">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        ${tagHTML ? `<div class="product-badges">${tagHTML}</div>` : ''}
        <button class="product-wishlist" aria-label="Add to wishlist">
          <svg viewBox="0 0 24 24" fill="none"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
        <button class="product-quick-view">Quick View</button>
      </div>
      <div class="product-info">
        <div class="product-category-label">${catLabel}</div>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-rating">
          ${stars.split('').map(() => '<span class="star">★</span>').join('')}
          ${emptyStars.split('').filter(s => s).map(() => '<span class="star empty">☆</span>').join('')}
          <span class="rating-text">${p.rating} (${p.reviews})</span>
        </div>
        <div class="product-material">${p.material}</div>
        <div class="product-pricing">
          <span class="product-price">$${p.price.toLocaleString()}</span>
          ${p.originalPrice ? `<span class="product-original-price">$${p.originalPrice.toLocaleString()}</span>` : ''}
          ${discount > 0 ? `<span class="product-discount">-${discount}%</span>` : ''}
        </div>
        <button class="btn-add-cart">Add to Cart</button>
      </div>
    </div>`;
}

function tagLabel(tag) {
  const map = { bestseller: 'Best Seller', new: 'New', sale: 'Sale', exclusive: 'Exclusive', limited: 'Limited' };
  return map[tag] || tag;
}

function findCategory(id) {
  for (const g of CATEGORIES) {
    const found = g.items.find(c => c.id === id);
    if (found) return found;
  }
  return null;
}

// ——— Pagination ———
function renderPagination(total, totalPages) {
  if (totalPages <= 1) {
    paginationContainer.innerHTML = '';
    return;
  }

  let html = `<button class="page-btn${currentPage === 1 ? ' disabled' : ''}" data-page="prev">
    <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
  </button>`;

  const range = getPageRange(currentPage, totalPages);
  range.forEach(p => {
    if (p === '...') {
      html += `<span class="page-btn disabled">…</span>`;
    } else {
      html += `<button class="page-btn${p === currentPage ? ' active' : ''}" data-page="${p}">${p}</button>`;
    }
  });

  html += `<button class="page-btn${currentPage === totalPages ? ' disabled' : ''}" data-page="next">
    <svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
  </button>`;

  paginationContainer.innerHTML = html;
}

function getPageRange(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  if (current <= 3) return [1, 2, 3, 4, '...', total];
  if (current >= total - 2) return [1, '...', total - 3, total - 2, total - 1, total];
  return [1, '...', current - 1, current, current + 1, '...', total];
}

// ——— Event Bindings ———
function bindEvents() {
  // Category clicks
  document.getElementById('category-list-container').addEventListener('click', (e) => {
    const item = e.target.closest('.category-item');
    if (!item) return;
    currentCategory = item.dataset.cat;
    currentPage = 1;

    // Update active state
    document.querySelectorAll('.category-item').forEach(el => el.classList.remove('active'));
    item.classList.add('active');

    // Close mobile sidebar
    if (window.innerWidth <= 768) {
      categorySidebar.classList.remove('open');
      mobileCatToggle.classList.remove('open');
    }

    renderProducts();
    window.scrollTo({ top: document.querySelector('.collections-toolbar').offsetTop - 100, behavior: 'smooth' });
  });

  // Search
  let searchTimeout;
  searchInput.addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      currentSearch = e.target.value.trim();
      currentPage = 1;
      renderProducts();
    }, 300);
  });

  // Sort
  sortSelect.addEventListener('change', (e) => {
    currentSort = e.target.value;
    currentPage = 1;
    renderProducts();
  });

  // View toggle
  document.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentView = btn.dataset.view;
      productsGrid.className = `products-grid ${currentView === 'list' ? 'list-view' : ''}`;
    });
  });

  // Pagination
  paginationContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('.page-btn');
    if (!btn || btn.classList.contains('disabled')) return;

    const page = btn.dataset.page;
    if (page === 'prev') currentPage--;
    else if (page === 'next') currentPage++;
    else currentPage = parseInt(page);

    renderProducts();
    window.scrollTo({ top: document.querySelector('.products-area').offsetTop - 100, behavior: 'smooth' });
  });

  // Mobile category toggle
  mobileCatToggle.addEventListener('click', () => {
    categorySidebar.classList.toggle('open');
    mobileCatToggle.classList.toggle('open');
  });
}

// ——— Card Events ———
function bindCardEvents() {
  // Wishlist
  productsGrid.querySelectorAll('.product-wishlist').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      btn.classList.toggle('active');
      if (btn.classList.contains('active')) {
        btn.style.transform = 'scale(1.3)';
        setTimeout(() => btn.style.transform = '', 200);
      }
    });
  });

  // Add to Cart
  productsGrid.querySelectorAll('.btn-add-cart').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const original = btn.textContent;
      btn.textContent = '✓ Added!';
      btn.style.background = 'var(--gold)';
      btn.style.color = 'var(--black)';
      setTimeout(() => {
        btn.textContent = original;
        btn.style.background = '';
        btn.style.color = '';
      }, 2000);
    });
  });
}

// ——— Dark Mode (shared with main page) ———
const themeToggle = document.getElementById('theme-toggle');
if (themeToggle) {
  const savedTheme = localStorage.getItem('ga-theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  if (savedTheme === 'dark') themeToggle.setAttribute('aria-checked', 'true');

  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    themeToggle.setAttribute('aria-checked', next === 'dark' ? 'true' : 'false');
    localStorage.setItem('ga-theme', next);
  });

  themeToggle.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      themeToggle.click();
    }
  });
}

// ——— Navbar scroll ———
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');

  if (backToTop) {
    if (window.scrollY > 600) backToTop.classList.add('visible');
    else backToTop.classList.remove('visible');
  }
}, { passive: true });

if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ——— Mobile menu ———
const hamburger = document.getElementById('nav-hamburger');
const navLinks = document.getElementById('nav-links');
const navOverlay = document.getElementById('nav-overlay');

if (hamburger) {
  const toggleMenu = () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
    navOverlay.classList.toggle('active');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  };

  hamburger.addEventListener('click', toggleMenu);
  if (navOverlay) navOverlay.addEventListener('click', toggleMenu);

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (navLinks.classList.contains('open')) toggleMenu();
    });
  });
}

// ——— Smooth scroll links ———
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
    }
  });
});

// ——— Loading screen ———
const loader = document.getElementById('loader');
if (loader) {
  document.body.style.overflow = 'hidden';
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
  }, 1200);
}

// ——— Init on DOM ready ———
document.addEventListener('DOMContentLoaded', init);
