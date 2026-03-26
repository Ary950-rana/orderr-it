import { useState, useEffect, useCallback } from "react";

/* ═══════════════════════════════════════════════════════
   DATA
═══════════════════════════════════════════════════════ */
const CATEGORIES = [
  { id: "all",        label: "Everything",    icon: "✦" },
  { id: "fruits",     label: "Fruits",        icon: "🍓" },
  { id: "vegetables", label: "Vegetables",    icon: "🥦" },
  { id: "dairy",      label: "Dairy & Eggs",  icon: "🥛" },
  { id: "bakery",     label: "Bakery",        icon: "🥐" },
  { id: "meat",       label: "Meat & Fish",   icon: "🐟" },
  { id: "beverages",  label: "Drinks",        icon: "🧃" },
  { id: "snacks",     label: "Snacks",        icon: "🍫" },
  { id: "grains",     label: "Grains & Rice", icon: "🌾" },
];

const PRODUCTS = [
  // FRUITS
  { id:1,  name:"Alphonso Mangoes",   cat:"fruits",     price:249, mrp:320, unit:"1 kg",   rating:4.9, img:"https://images.unsplash.com/photo-1553279768-865429fa0078?w=500&q=85&fit=crop", badge:"Seasonal", hot:true },
  { id:2,  name:"Fresh Strawberries", cat:"fruits",     price:99,  mrp:130, unit:"250 g",  rating:4.8, img:"https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=500&q=85&fit=crop", badge:"Organic", hot:false },
  { id:3,  name:"Watermelon",         cat:"fruits",     price:69,  mrp:90,  unit:"1 piece",rating:4.5, img:"https://images.unsplash.com/photo-1563114773-84221bd62daa?w=500&q=85&fit=crop", badge:null,      hot:false },
  { id:4,  name:"Blueberries",        cat:"fruits",     price:199, mrp:249, unit:"125 g",  rating:4.7, img:"https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=500&q=85&fit=crop", badge:"Imported", hot:false },
  { id:5,  name:"Bananas",            cat:"fruits",     price:39,  mrp:49,  unit:"12 pcs", rating:4.6, img:"https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500&q=85&fit=crop", badge:null,      hot:false },
  { id:6,  name:"Red Pomegranate",    cat:"fruits",     price:149, mrp:180, unit:"500 g",  rating:4.7, img:"https://images.unsplash.com/photo-1615485925600-97237c4fc1ec?w=500&q=85&fit=crop", badge:"Fresh",   hot:true },
  // VEGETABLES
  { id:7,  name:"Broccoli",           cat:"vegetables", price:69,  mrp:89,  unit:"500 g",  rating:4.6, img:"https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=500&q=85&fit=crop", badge:"Organic", hot:false },
  { id:8,  name:"Cherry Tomatoes",    cat:"vegetables", price:79,  mrp:99,  unit:"250 g",  rating:4.7, img:"https://images.unsplash.com/photo-1582284540020-8acbe03f4924?w=500&q=85&fit=crop", badge:null,      hot:false },
  { id:9,  name:"Baby Spinach",       cat:"vegetables", price:49,  mrp:65,  unit:"200 g",  rating:4.5, img:"https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500&q=85&fit=crop", badge:"Organic", hot:false },
  { id:10, name:"Avocados",           cat:"vegetables", price:149, mrp:199, unit:"2 pcs",  rating:4.8, img:"https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=500&q=85&fit=crop", badge:"Ready",   hot:true },
  { id:11, name:"Mixed Bell Peppers", cat:"vegetables", price:89,  mrp:110, unit:"3 pcs",  rating:4.6, img:"https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=500&q=85&fit=crop", badge:null,      hot:false },
  { id:12, name:"Garlic Bulbs",       cat:"vegetables", price:29,  mrp:39,  unit:"250 g",  rating:4.4, img:"https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?w=500&q=85&fit=crop", badge:null,      hot:false },
  // DAIRY
  { id:13, name:"Full Cream Milk",    cat:"dairy",      price:68,  mrp:75,  unit:"1 litre",rating:4.7, img:"https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500&q=85&fit=crop", badge:null,      hot:false },
  { id:14, name:"Greek Yogurt",       cat:"dairy",      price:99,  mrp:120, unit:"400 g",  rating:4.8, img:"https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500&q=85&fit=crop", badge:"Probiotic",hot:false },
  { id:15, name:"Cheddar Block",      cat:"dairy",      price:189, mrp:220, unit:"200 g",  rating:4.6, img:"https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=500&q=85&fit=crop", badge:"Aged",    hot:false },
  { id:16, name:"Farm Eggs",          cat:"dairy",      price:89,  mrp:109, unit:"12 pcs", rating:4.7, img:"https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=500&q=85&fit=crop", badge:"Free Range",hot:true },
  // BAKERY
  { id:17, name:"Sourdough Loaf",     cat:"bakery",     price:129, mrp:160, unit:"400 g",  rating:4.9, img:"https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&q=85&fit=crop", badge:"Artisan", hot:true },
  { id:18, name:"Butter Croissants",  cat:"bakery",     price:89,  mrp:110, unit:"4 pcs",  rating:4.8, img:"https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&q=85&fit=crop", badge:"Fresh",   hot:false },
  { id:19, name:"Multigrain Bread",   cat:"bakery",     price:79,  mrp:95,  unit:"400 g",  rating:4.5, img:"https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=500&q=85&fit=crop", badge:"Healthy", hot:false },
  { id:20, name:"Blueberry Muffins",  cat:"bakery",     price:149, mrp:180, unit:"6 pcs",  rating:4.7, img:"https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=500&q=85&fit=crop", badge:"Baked Today",hot:false },
  // MEAT
  { id:21, name:"Chicken Breast",     cat:"meat",       price:279, mrp:350, unit:"500 g",  rating:4.6, img:"https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500&q=85&fit=crop", badge:"Fresh",   hot:false },
  { id:22, name:"Atlantic Salmon",    cat:"meat",       price:499, mrp:620, unit:"300 g",  rating:4.8, img:"https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500&q=85&fit=crop", badge:"Premium", hot:true },
  { id:23, name:"Lamb Chops",         cat:"meat",       price:649, mrp:799, unit:"500 g",  rating:4.7, img:"https://images.unsplash.com/photo-1529694157872-4e0c0f3b238b?w=500&q=85&fit=crop", badge:"Premium", hot:false },
  // BEVERAGES
  { id:24, name:"Cold Press OJ",      cat:"beverages",  price:159, mrp:199, unit:"500 ml", rating:4.8, img:"https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500&q=85&fit=crop", badge:"No Sugar", hot:false },
  { id:25, name:"Coconut Water",      cat:"beverages",  price:89,  mrp:110, unit:"330 ml", rating:4.6, img:"https://images.unsplash.com/photo-1618897996318-5a901fa6ca71?w=500&q=85&fit=crop", badge:"Natural", hot:false },
  { id:26, name:"Matcha Latte Mix",   cat:"beverages",  price:349, mrp:399, unit:"150 g",  rating:4.7, img:"https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?w=500&q=85&fit=crop", badge:"Imported", hot:true },
  // SNACKS
  { id:27, name:"Mixed Nuts",         cat:"snacks",     price:349, mrp:429, unit:"250 g",  rating:4.7, img:"https://images.unsplash.com/photo-1599599810694-b5b37304c041?w=500&q=85&fit=crop", badge:"Unsalted", hot:false },
  { id:28, name:"Dark Chocolate 70%", cat:"snacks",     price:149, mrp:180, unit:"90 g",   rating:4.9, img:"https://images.unsplash.com/photo-1511381939415-e44015466834?w=500&q=85&fit=crop", badge:"Belgium",  hot:true },
  { id:29, name:"Kettle Chips",       cat:"snacks",     price:99,  mrp:120, unit:"150 g",  rating:4.5, img:"https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=500&q=85&fit=crop", badge:"Sea Salt", hot:false },
  { id:30, name:"Granola Bar",        cat:"snacks",     price:79,  mrp:99,  unit:"45 g",   rating:4.4, img:"https://images.unsplash.com/photo-1622484212850-eb596d769edc?w=500&q=85&fit=crop", badge:"No Gluten",hot:false },
  // GRAINS
  { id:31, name:"Basmati Rice",       cat:"grains",     price:129, mrp:159, unit:"1 kg",   rating:4.7, img:"https://images.unsplash.com/photo-1536304993881-ff86e0c9b8b4?w=500&q=85&fit=crop", badge:"Premium", hot:false },
  { id:32, name:"Rolled Oats",        cat:"grains",     price:99,  mrp:129, unit:"500 g",  rating:4.6, img:"https://images.unsplash.com/photo-1614961233913-a5113a4a34ed?w=500&q=85&fit=crop", badge:"Organic", hot:false },
  { id:33, name:"Quinoa",             cat:"grains",     price:249, mrp:299, unit:"500 g",  rating:4.7, img:"https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?w=500&q=85&fit=crop", badge:"Superfood",hot:true },
];

const HERO_SLIDES = [
  {
    tag: "⚡ Express Delivery",
    title: "Fresh.\nFast.\nDelivered.",
    sub: "Farm-sourced groceries at your door in under 2 hours.",
    cta: "Order Now",
    accent: "#FF6B35",
    img: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=1200&q=80&fit=crop",
  },
  {
    tag: "🌿 100% Organic",
    title: "Straight\nFrom\nthe Farm.",
    sub: "No pesticides. No middlemen. Just honest, fresh produce.",
    cta: "Shop Organic",
    accent: "#4CAF50",
    img: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&q=80&fit=crop",
  },
  {
    tag: "🔥 Weekend Deals",
    title: "Up to\n40% Off\nToday.",
    sub: "Limited-time offers on your everyday staples.",
    cta: "See Deals",
    accent: "#E91E8C",
    img: "https://images.unsplash.com/photo-1506617420156-8e4536971650?w=1200&q=80&fit=crop",
  },
];

/* ═══════════════════════════════════════════════════════
   STYLES
═══════════════════════════════════════════════════════ */
const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Outfit:wght@300;400;500;600&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --bg:#0d0f0e;
  --surface:#161a17;
  --surface2:#1e2420;
  --surface3:#252c27;
  --border:#2a3228;
  --border2:#333d35;
  --text:#f0f4f1;
  --text2:#9aab9c;
  --text3:#5a6b5c;
  --accent:#5dff8a;
  --accent-dim:#1a3d26;
  --orange:#ff7142;
  --pink:#ff4f8b;
  --blue:#4f9fff;
  --gold:#ffc84a;
  --r:14px;
  --r2:20px;
  --sh:0 8px 40px rgba(0,0,0,.45);
}
html{scroll-behavior:smooth}
body{font-family:'Outfit',sans-serif;background:var(--bg);color:var(--text);overflow-x:hidden;line-height:1.5}
::-webkit-scrollbar{width:5px}
::-webkit-scrollbar-track{background:var(--bg)}
::-webkit-scrollbar-thumb{background:var(--border2);border-radius:99px}
img{display:block}

/* ── NAV ───────────────────────────────────────────── */
.nav{
  position:sticky;top:0;z-index:200;
  height:64px;
  display:flex;align-items:center;gap:1rem;
  padding:0 1.5rem;
  background:rgba(13,15,14,.88);
  backdrop-filter:blur(20px);
  border-bottom:1px solid var(--border);
}
.nav-logo{
  font-family:'Syne',sans-serif;
  font-size:1.35rem;font-weight:800;
  letter-spacing:-.02em;
  color:var(--text);text-decoration:none;
  display:flex;align-items:center;gap:6px;
  flex-shrink:0;
}
.nav-logo em{color:var(--accent);font-style:normal}
.nav-logo-dot{
  width:8px;height:8px;border-radius:50%;
  background:var(--accent);margin-left:2px;
  animation:pulse 2s infinite;
}
@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.5;transform:scale(.8)}}
.nav-search{
  flex:1;max-width:460px;
  display:flex;align-items:center;gap:8px;
  background:var(--surface2);
  border:1.5px solid var(--border);
  border-radius:99px;padding:0 1rem;height:40px;
  transition:border-color .2s,box-shadow .2s;
}
.nav-search:focus-within{border-color:var(--accent);box-shadow:0 0 0 3px rgba(93,255,138,.1)}
.nav-search input{
  flex:1;background:none;border:none;outline:none;
  font-family:'Outfit',sans-serif;font-size:.875rem;color:var(--text);
}
.nav-search input::placeholder{color:var(--text3)}
.search-icon{color:var(--text3);font-size:.9rem;flex-shrink:0}
.nav-end{margin-left:auto;display:flex;align-items:center;gap:.6rem}
.nav-pill{
  display:flex;align-items:center;gap:6px;
  padding:.4rem 1rem;border-radius:99px;
  background:var(--surface2);border:1.5px solid var(--border);
  font-family:'Outfit',sans-serif;font-size:.8rem;color:var(--text2);
  cursor:pointer;white-space:nowrap;transition:all .2s;
}
.nav-pill:hover{border-color:var(--accent);color:var(--accent)}
.nav-cart-btn{
  display:flex;align-items:center;gap:8px;
  padding:.45rem 1.2rem;border-radius:99px;
  background:var(--accent);border:none;
  font-family:'Outfit',sans-serif;font-size:.875rem;font-weight:600;
  color:#0d0f0e;cursor:pointer;position:relative;
  transition:all .2s;white-space:nowrap;
}
.nav-cart-btn:hover{background:#7dffaa;transform:translateY(-1px)}
.c-badge{
  position:absolute;top:-7px;right:-7px;
  width:20px;height:20px;border-radius:50%;
  background:var(--orange);color:white;
  font-size:.65rem;font-weight:700;
  display:flex;align-items:center;justify-content:center;
  border:2px solid var(--bg);
  animation:popIn .25s cubic-bezier(.34,1.56,.64,1);
}
@keyframes popIn{from{transform:scale(0)}to{transform:scale(1)}}

/* ── HERO ──────────────────────────────────────────── */
.hero{
  margin:1.25rem 1.5rem;
  border-radius:var(--r2);overflow:hidden;
  height:440px;position:relative;cursor:pointer;
}
.h-slide{
  position:absolute;inset:0;
  display:flex;align-items:flex-end;
  padding:2.5rem 3rem;
  opacity:0;transition:opacity .7s ease;pointer-events:none;
}
.h-slide.on{opacity:1;pointer-events:all}
.h-bg{
  position:absolute;inset:0;
  background-size:cover;background-position:center;
  transition:transform 8s ease;
}
.h-slide.on .h-bg{transform:scale(1.05)}
.h-vignette{
  position:absolute;inset:0;
  background:linear-gradient(135deg,rgba(0,0,0,.75) 0%,rgba(0,0,0,.1) 60%,transparent 100%);
}
.h-body{position:relative;z-index:1;max-width:520px}
.h-tag{
  display:inline-flex;align-items:center;gap:6px;
  padding:.3rem .9rem;border-radius:99px;
  font-size:.72rem;font-weight:600;letter-spacing:.06em;text-transform:uppercase;
  margin-bottom:1.1rem;
  border:1px solid rgba(255,255,255,.2);
  background:rgba(255,255,255,.08);color:white;
  backdrop-filter:blur(8px);
}
.h-title{
  font-family:'Syne',sans-serif;
  font-size:clamp(2.2rem,5vw,4rem);
  font-weight:800;line-height:1.05;
  color:white;margin-bottom:1rem;
  white-space:pre-line;
}
.h-sub{color:rgba(255,255,255,.72);font-size:1rem;margin-bottom:1.8rem;max-width:380px}
.h-cta{
  display:inline-flex;align-items:center;gap:8px;
  padding:.75rem 2rem;border-radius:99px;border:none;
  font-family:'Outfit',sans-serif;font-size:.95rem;font-weight:600;
  cursor:pointer;transition:all .2s;color:#0d0f0e;
}
.h-cta:hover{transform:translateY(-2px);filter:brightness(1.1)}
.hero-nav{
  position:absolute;bottom:1.5rem;right:2rem;
  display:flex;gap:.5rem;z-index:10;
}
.h-dot{
  width:8px;height:8px;border-radius:99px;
  border:none;background:rgba(255,255,255,.3);
  cursor:pointer;transition:all .3s;padding:0;
}
.h-dot.on{width:28px;background:white}

/* ── PROMO STRIP ──────────────────────────────────── */
.promo-strip{
  display:grid;grid-template-columns:repeat(4,1fr);
  gap:.75rem;margin:1.25rem 1.5rem;
}
.promo-card{
  border-radius:var(--r);padding:1rem 1.2rem;
  border:1px solid var(--border);
  display:flex;align-items:center;gap:.9rem;
  transition:border-color .2s,transform .2s;cursor:default;
}
.promo-card:hover{border-color:var(--border2);transform:translateY(-2px)}
.promo-ico{font-size:1.6rem;flex-shrink:0}
.promo-t{font-weight:600;font-size:.875rem;color:var(--text)}
.promo-s{font-size:.75rem;color:var(--text3);margin-top:1px}

/* ── CATEGORIES ───────────────────────────────────── */
.cat-section{padding:0 1.5rem 1.5rem}
.sec-head{
  display:flex;align-items:center;justify-content:space-between;
  margin-bottom:1rem;
}
.sec-title{
  font-family:'Syne',sans-serif;
  font-size:1.35rem;font-weight:700;color:var(--text);
}
.sec-title span{color:var(--accent)}
.see-all{
  font-size:.8rem;color:var(--accent);font-weight:500;
  background:none;border:none;cursor:pointer;
  display:flex;align-items:center;gap:4px;
  transition:gap .2s;
}
.see-all:hover{gap:8px}
.cat-scroll{
  display:flex;gap:.6rem;
  overflow-x:auto;scrollbar-width:none;padding-bottom:4px;
}
.cat-scroll::-webkit-scrollbar{display:none}
.cat-pill{
  display:flex;flex-direction:column;align-items:center;gap:6px;
  padding:.75rem 1.1rem;border-radius:var(--r);
  border:1.5px solid var(--border);background:var(--surface);
  cursor:pointer;white-space:nowrap;min-width:80px;
  transition:all .2s;
}
.cat-pill:hover{border-color:var(--border2);background:var(--surface2)}
.cat-pill.on{
  border-color:var(--accent);background:var(--accent-dim);
  box-shadow:0 0 0 1px var(--accent);
}
.cat-ico{font-size:1.5rem}
.cat-lbl{
  font-size:.72rem;font-weight:500;color:var(--text2);
  transition:color .2s;
}
.cat-pill.on .cat-lbl{color:var(--accent)}

/* ── PRODUCTS ─────────────────────────────────────── */
.products-section{padding:0 1.5rem 2rem}
.filter-row{
  display:flex;align-items:center;gap:.5rem;
  margin-bottom:1.2rem;flex-wrap:wrap;
}
.filter-chip{
  padding:.3rem .85rem;border-radius:99px;
  border:1.5px solid var(--border);background:var(--surface);
  font-family:'Outfit',sans-serif;font-size:.75rem;color:var(--text2);
  cursor:pointer;transition:all .2s;
}
.filter-chip:hover{border-color:var(--border2)}
.filter-chip.on{background:var(--orange);border-color:var(--orange);color:white}
.prod-grid{
  display:grid;
  grid-template-columns:repeat(auto-fill,minmax(190px,1fr));
  gap:1rem;
}
.prod-card{
  background:var(--surface);border:1px solid var(--border);
  border-radius:var(--r2);overflow:hidden;
  transition:transform .25s,box-shadow .25s,border-color .25s;
  cursor:pointer;position:relative;
}
.prod-card:hover{
  transform:translateY(-6px);
  box-shadow:var(--sh);
  border-color:var(--border2);
}
.prod-img-wrap{
  position:relative;height:186px;overflow:hidden;
  background:var(--surface2);
}
.prod-img{
  width:100%;height:100%;object-fit:cover;
  transition:transform .5s ease;
}
.prod-card:hover .prod-img{transform:scale(1.08)}
.prod-badge{
  position:absolute;top:10px;left:10px;
  padding:.22rem .7rem;border-radius:99px;
  font-size:.62rem;font-weight:700;letter-spacing:.04em;
  text-transform:uppercase;
  background:var(--accent);color:#0d0f0e;
}
.prod-hot{
  position:absolute;top:10px;right:10px;
  width:28px;height:28px;border-radius:50%;
  background:var(--orange);
  font-size:.8rem;display:flex;align-items:center;justify-content:center;
}
.prod-wish{
  position:absolute;top:10px;right:10px;
  width:32px;height:32px;border-radius:50%;
  background:rgba(0,0,0,.5);backdrop-filter:blur(4px);
  border:none;cursor:pointer;font-size:.95rem;
  display:flex;align-items:center;justify-content:center;
  transition:all .2s;
  opacity:0;
}
.prod-card:hover .prod-wish{opacity:1}
.prod-wish:hover{transform:scale(1.15);background:rgba(0,0,0,.7)}
.prod-body{padding:1rem}
.prod-name{
  font-weight:600;font-size:.9rem;line-height:1.3;
  color:var(--text);margin-bottom:3px;
}
.prod-unit{font-size:.72rem;color:var(--text3);margin-bottom:8px}
.prod-rating{
  display:flex;align-items:center;gap:5px;
  font-size:.72rem;color:var(--text3);margin-bottom:10px;
}
.stars{color:#ffc84a;letter-spacing:1px}
.prod-footer{display:flex;align-items:center;justify-content:space-between}
.prod-prices{display:flex;flex-direction:column}
.prod-price{
  font-family:'Syne',sans-serif;
  font-size:1.1rem;font-weight:700;color:var(--text);
  line-height:1;
}
.prod-mrp{
  font-size:.7rem;color:var(--text3);
  text-decoration:line-through;margin-top:2px;
}
.prod-disc{
  font-size:.68rem;font-weight:600;color:var(--accent);margin-left:6px;
}
.add-btn{
  width:36px;height:36px;border-radius:50%;
  background:var(--accent);border:none;
  color:#0d0f0e;font-size:1.3rem;cursor:pointer;
  display:flex;align-items:center;justify-content:center;
  font-weight:300;transition:all .2s;flex-shrink:0;
}
.add-btn:hover{background:#7dffaa;transform:scale(1.12)}
.qty-ctl{display:flex;align-items:center;gap:5px}
.q-btn{
  width:30px;height:30px;border-radius:50%;
  background:var(--surface2);border:1.5px solid var(--border);
  color:var(--text);font-size:1rem;cursor:pointer;
  display:flex;align-items:center;justify-content:center;
  transition:all .2s;
}
.q-btn:hover{border-color:var(--accent);color:var(--accent)}
.q-num{font-weight:700;font-size:.9rem;min-width:18px;text-align:center}
.no-results{
  grid-column:1/-1;
  display:flex;flex-direction:column;align-items:center;
  padding:4rem;color:var(--text3);gap:1rem;text-align:center;
}
.no-results-ico{font-size:3rem}

/* ── CART DRAWER ──────────────────────────────────── */
.backdrop{
  position:fixed;inset:0;
  background:rgba(0,0,0,.65);backdrop-filter:blur(5px);
  z-index:300;opacity:0;pointer-events:none;
  transition:opacity .3s;
}
.backdrop.on{opacity:1;pointer-events:all}
.drawer{
  position:fixed;right:0;top:0;bottom:0;width:420px;
  background:var(--surface);border-left:1px solid var(--border);
  z-index:301;display:flex;flex-direction:column;
  transform:translateX(100%);
  transition:transform .35s cubic-bezier(.4,0,.2,1);
  box-shadow:-12px 0 60px rgba(0,0,0,.5);
}
.drawer.on{transform:translateX(0)}
.d-head{
  padding:1.25rem 1.5rem;
  border-bottom:1px solid var(--border);
  display:flex;align-items:center;justify-content:space-between;
}
.d-title{
  font-family:'Syne',sans-serif;
  font-size:1.2rem;font-weight:700;
  display:flex;align-items:center;gap:8px;
}
.d-count{
  background:var(--accent-dim);color:var(--accent);
  border-radius:99px;padding:.1rem .6rem;
  font-size:.75rem;font-weight:600;
}
.d-close{
  width:36px;height:36px;border-radius:50%;
  background:var(--surface2);border:1.5px solid var(--border);
  cursor:pointer;font-size:1rem;
  display:flex;align-items:center;justify-content:center;
  color:var(--text2);transition:all .2s;
}
.d-close:hover{border-color:var(--border2);color:var(--text)}
.d-items{flex:1;overflow-y:auto;padding:1rem 1.5rem}
.d-item{
  display:flex;gap:.9rem;padding:.9rem 0;
  border-bottom:1px solid var(--border);align-items:center;
}
.d-img{
  width:60px;height:60px;border-radius:10px;object-fit:cover;
  border:1px solid var(--border);flex-shrink:0;
}
.d-info{flex:1}
.d-name{font-weight:600;font-size:.85rem;margin-bottom:2px}
.d-unit{font-size:.72rem;color:var(--text3)}
.d-price{font-weight:700;font-size:.9rem;color:var(--accent);margin-top:3px}
.d-empty{
  flex:1;display:flex;flex-direction:column;
  align-items:center;justify-content:center;gap:1rem;
  color:var(--text3);
}
.d-empty-ico{font-size:3.5rem}
.d-foot{
  padding:1.25rem 1.5rem;
  border-top:1px solid var(--border);
}
.d-savings{
  display:flex;align-items:center;justify-content:center;gap:6px;
  padding:.5rem;background:var(--accent-dim);border-radius:8px;
  font-size:.78rem;color:var(--accent);font-weight:500;margin-bottom:1rem;
}
.d-row{
  display:flex;justify-content:space-between;
  align-items:center;margin-bottom:1rem;
}
.d-row-label{font-size:.85rem;color:var(--text2)}
.d-total{
  font-family:'Syne',sans-serif;
  font-size:1.6rem;font-weight:800;
}
.checkout-btn{
  width:100%;padding:1rem;border-radius:99px;border:none;
  background:var(--accent);color:#0d0f0e;
  font-family:'Outfit',sans-serif;font-size:1rem;font-weight:700;
  cursor:pointer;transition:all .2s;display:flex;
  align-items:center;justify-content:center;gap:8px;
}
.checkout-btn:hover{background:#7dffaa;transform:translateY(-2px)}
.free-del{
  text-align:center;font-size:.75rem;
  color:var(--text3);margin-top:.6rem;
}
.free-del span{color:var(--accent);font-weight:600}

/* ── FOOTER ───────────────────────────────────────── */
footer{
  background:var(--surface);border-top:1px solid var(--border);
  padding:3rem 1.5rem 1.5rem;margin-top:2rem;
}
.f-grid{
  display:grid;grid-template-columns:1.6fr 1fr 1fr 1fr;
  gap:2.5rem;margin-bottom:2.5rem;
}
.f-logo{
  font-family:'Syne',sans-serif;
  font-size:1.3rem;font-weight:800;color:var(--text);
  display:flex;align-items:center;gap:6px;margin-bottom:.8rem;
}
.f-logo em{color:var(--accent);font-style:normal}
.f-desc{font-size:.82rem;line-height:1.7;color:var(--text3);max-width:240px}
.f-app{
  display:flex;gap:.5rem;margin-top:1rem;
}
.f-app-btn{
  padding:.45rem .9rem;border-radius:8px;
  border:1.5px solid var(--border);background:var(--surface2);
  font-size:.72rem;color:var(--text2);cursor:pointer;
  transition:all .2s;display:flex;align-items:center;gap:5px;
}
.f-app-btn:hover{border-color:var(--accent);color:var(--accent)}
.f-col-title{
  font-family:'Syne',sans-serif;font-weight:700;
  font-size:.875rem;color:var(--text);margin-bottom:1rem;
}
.f-links{list-style:none;display:flex;flex-direction:column;gap:.5rem}
.f-links a{
  font-size:.82rem;color:var(--text3);text-decoration:none;
  transition:color .2s;
}
.f-links a:hover{color:var(--text)}
.f-bottom{
  padding-top:1.5rem;border-top:1px solid var(--border);
  display:flex;justify-content:space-between;align-items:center;
  flex-wrap:wrap;gap:.5rem;
}
.f-copy{font-size:.75rem;color:var(--text3)}
.f-copy strong{color:var(--accent)}
.f-trust{display:flex;gap:1rem;align-items:center}
.f-trust-item{font-size:.72rem;color:var(--text3);display:flex;align-items:center;gap:4px}

/* ── TOAST ────────────────────────────────────────── */
.toast{
  position:fixed;bottom:2rem;left:50%;
  transform:translateX(-50%) translateY(120px);
  background:var(--surface2);border:1px solid var(--border2);
  color:var(--text);
  padding:.75rem 1.5rem;border-radius:99px;
  font-size:.85rem;font-weight:500;z-index:999;
  box-shadow:0 8px 40px rgba(0,0,0,.5);
  transition:transform .4s cubic-bezier(.34,1.56,.64,1);
  display:flex;align-items:center;gap:8px;white-space:nowrap;
}
.toast.on{transform:translateX(-50%) translateY(0)}

@media(max-width:1000px){
  .promo-strip{grid-template-columns:repeat(2,1fr)}
  .f-grid{grid-template-columns:1fr 1fr}
}
@media(max-width:720px){
  .hero{height:320px;margin:.75rem}
  .h-slide{padding:1.5rem}
  .h-title{font-size:2rem}
  .nav{padding:0 1rem;gap:.5rem}
  .nav-pill{display:none}
  .promo-strip{margin:.75rem;gap:.5rem}
  .cat-section,.products-section{padding:0 .75rem 1.5rem}
  .prod-grid{grid-template-columns:repeat(auto-fill,minmax(155px,1fr))}
  .drawer{width:100%}
  .f-grid{grid-template-columns:1fr}
  .f-bottom{flex-direction:column;text-align:center}
}
`;

/* ═══════════════════════════════════════════════════════
   HELPERS
═══════════════════════════════════════════════════════ */
const disc = (p, m) => Math.round(((m - p) / m) * 100);

function Stars({ r }) {
  return <span className="stars">{"★".repeat(Math.floor(r))}{"☆".repeat(5 - Math.floor(r))}</span>;
}

/* ═══════════════════════════════════════════════════════
   PRODUCT CARD
═══════════════════════════════════════════════════════ */
function ProdCard({ p, qty, onAdd, onRem }) {
  const [wished, setWished] = useState(false);
  const pct = disc(p.price, p.mrp);

  return (
    <div className="prod-card">
      <div className="prod-img-wrap">
        <img
          src={p.img} alt={p.name} className="prod-img" loading="lazy"
          onError={e => { e.currentTarget.style.opacity = "0"; }}
        />
        {p.badge && <span className="prod-badge">{p.badge}</span>}
        {p.hot && !qty ? (
          <span className="prod-hot">🔥</span>
        ) : (
          <button className="prod-wish" onClick={() => setWished(v => !v)}>
            {wished ? "❤️" : "🤍"}
          </button>
        )}
      </div>
      <div className="prod-body">
        <div className="prod-name">{p.name}</div>
        <div className="prod-unit">{p.unit}</div>
        <div className="prod-rating">
          <Stars r={p.rating} />
          <span>{p.rating}</span>
        </div>
        <div className="prod-footer">
          <div className="prod-prices">
            <div className="prod-price">
              ₹{p.price}
              {pct > 0 && <span className="prod-disc">{pct}% off</span>}
            </div>
            <div className="prod-mrp">₹{p.mrp}</div>
          </div>
          {qty === 0 ? (
            <button className="add-btn" onClick={() => onAdd(p)}>+</button>
          ) : (
            <div className="qty-ctl">
              <button className="q-btn" onClick={() => onRem(p)}>−</button>
              <span className="q-num">{qty}</span>
              <button className="q-btn" onClick={() => onAdd(p)}>+</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   CART ITEM
═══════════════════════════════════════════════════════ */
function CartItem({ item, onAdd, onRem }) {
  return (
    <div className="d-item">
      <img src={item.img} alt={item.name} className="d-img"
        onError={e => { e.currentTarget.style.background = "#252c27"; }} />
      <div className="d-info">
        <div className="d-name">{item.name}</div>
        <div className="d-unit">{item.unit}</div>
        <div className="d-price">₹{item.price * item.qty}</div>
      </div>
      <div className="qty-ctl">
        <button className="q-btn" onClick={() => onRem(item)}>−</button>
        <span className="q-num">{item.qty}</span>
        <button className="q-btn" onClick={() => onAdd(item)}>+</button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   APP
═══════════════════════════════════════════════════════ */
export default function App() {
  const [heroIdx,  setHeroIdx]  = useState(0);
  const [activeCat, setActiveCat] = useState("all");
  const [search,   setSearch]   = useState("");
  const [sort,     setSort]     = useState("popular");
  const [cart,     setCart]     = useState({});
  const [cartOpen, setCartOpen] = useState(false);
  const [toast,    setToast]    = useState({ on: false, msg: "" });

  /* hero auto‑slide */
  useEffect(() => {
    const t = setInterval(() => setHeroIdx(i => (i + 1) % HERO_SLIDES.length), 5500);
    return () => clearInterval(t);
  }, []);

  /* toast */
  const showToast = useCallback((msg) => {
    setToast({ on: true, msg });
    setTimeout(() => setToast({ on: false, msg: "" }), 2400);
  }, []);

  /* cart */
  const addItem = useCallback((p) => {
    setCart(c => ({ ...c, [p.id]: { ...p, qty: (c[p.id]?.qty || 0) + 1 } }));
    showToast(`✅  ${p.name} added`);
  }, [showToast]);

  const remItem = useCallback((p) => {
    setCart(c => {
      const n = { ...c };
      if (!n[p.id]) return n;
      if (n[p.id].qty <= 1) delete n[p.id];
      else n[p.id] = { ...n[p.id], qty: n[p.id].qty - 1 };
      return n;
    });
  }, []);

  const items     = Object.values(cart);
  const cartCount = items.reduce((a, i) => a + i.qty, 0);
  const cartTotal = items.reduce((a, i) => a + i.price * i.qty, 0);
  const mrpTotal  = items.reduce((a, i) => a + i.mrp * i.qty, 0);
  const savings   = mrpTotal - cartTotal;

  /* filtered + sorted */
  let visible = PRODUCTS.filter(p => {
    const mc = activeCat === "all" || p.cat === activeCat;
    const ms = p.name.toLowerCase().includes(search.toLowerCase());
    return mc && ms;
  });
  if (sort === "price-lo") visible = [...visible].sort((a, b) => a.price - b.price);
  if (sort === "price-hi") visible = [...visible].sort((a, b) => b.price - a.price);
  if (sort === "rating")   visible = [...visible].sort((a, b) => b.rating - a.rating);
  if (sort === "discount") visible = [...visible].sort((a, b) => disc(a.price,a.mrp) < disc(b.price,b.mrp) ? 1 : -1);

  const slide = HERO_SLIDES[heroIdx];

  return (
    <>
      <style>{STYLES}</style>

      {/* ── NAV ─────────────────────────────────────── */}
      <nav className="nav">
        <a href="#" className="nav-logo">
          Order<em>it</em>
          <span className="nav-logo-dot" />
        </a>
        <div className="nav-search">
          <span className="search-icon">⌕</span>
          <input
            placeholder="Search groceries, fruits, dairy…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && (
            <button onClick={() => setSearch("")}
              style={{ background:"none",border:"none",color:"var(--text3)",cursor:"pointer",fontSize:".8rem" }}>
              ✕
            </button>
          )}
        </div>
        <div className="nav-end">
          <button className="nav-pill">📍 Ludhiana</button>
          <button className="nav-pill">👤 Sign in</button>
          <button className="nav-cart-btn" onClick={() => setCartOpen(true)}>
            🛒 Cart
            {cartCount > 0 && <span className="c-badge">{cartCount}</span>}
          </button>
        </div>
      </nav>

      {/* ── HERO ────────────────────────────────────── */}
      <div className="hero" onClick={() => setHeroIdx(i => (i + 1) % HERO_SLIDES.length)}>
        {HERO_SLIDES.map((s, i) => (
          <div className={`h-slide${i === heroIdx ? " on" : ""}`} key={i}>
            <div className="h-bg" style={{ backgroundImage: `url(${s.img})` }} />
            <div className="h-vignette" />
            <div className="h-body">
              <span className="h-tag">{s.tag}</span>
              <h1 className="h-title">{s.title}</h1>
              <p className="h-sub">{s.sub}</p>
              <button
                className="h-cta"
                style={{ background: s.accent }}
                onClick={e => { e.stopPropagation(); setActiveCat("all"); setSearch(""); }}
              >
                {s.cta} →
              </button>
            </div>
          </div>
        ))}
        <div className="hero-nav" onClick={e => e.stopPropagation()}>
          {HERO_SLIDES.map((_, i) => (
            <button key={i} className={`h-dot${i === heroIdx ? " on" : ""}`}
              onClick={() => setHeroIdx(i)} />
          ))}
        </div>
      </div>

      {/* ── PROMO STRIP ─────────────────────────────── */}
      <div className="promo-strip">
        {[
          { ico:"⚡", t:"2‑Hour Delivery", s:"Express slots available", bg:"rgba(255,113,66,.08)", bd:"rgba(255,113,66,.25)" },
          { ico:"🌿", t:"100% Organic",    s:"Certified farm‑fresh",    bg:"rgba(93,255,138,.06)", bd:"rgba(93,255,138,.2)" },
          { ico:"💳", t:"Secure Checkout", s:"UPI, cards & more",       bg:"rgba(79,159,255,.07)", bd:"rgba(79,159,255,.2)" },
          { ico:"🔄", t:"Easy Returns",    s:"No questions asked",      bg:"rgba(255,200,74,.07)", bd:"rgba(255,200,74,.2)" },
        ].map(({ ico, t, s, bg, bd }) => (
          <div className="promo-card" key={t} style={{ background: bg, borderColor: bd }}>
            <span className="promo-ico">{ico}</span>
            <div>
              <div className="promo-t">{t}</div>
              <div className="promo-s">{s}</div>
            </div>
          </div>
        ))}
      </div>

      {/* ── CATEGORIES ──────────────────────────────── */}
      <div className="cat-section">
        <div className="sec-head">
          <h2 className="sec-title">Shop by <span>Category</span></h2>
        </div>
        <div className="cat-scroll">
          {CATEGORIES.map(c => (
            <button
              key={c.id}
              className={`cat-pill${activeCat === c.id ? " on" : ""}`}
              onClick={() => setActiveCat(c.id)}
            >
              <span className="cat-ico">{c.icon}</span>
              <span className="cat-lbl">{c.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ── PRODUCTS ────────────────────────────────── */}
      <div className="products-section">
        <div className="sec-head">
          <h2 className="sec-title">
            {search
              ? <>Results for "<span>{search}</span>"</>
              : activeCat === "all"
                ? <>Today's <span>Best</span></>
                : CATEGORIES.find(c => c.id === activeCat)?.label}
            <span style={{ fontSize:".8rem",color:"var(--text3)",fontFamily:"'Outfit'",fontWeight:400,marginLeft:".75rem" }}>
              {visible.length} items
            </span>
          </h2>
          {(search || activeCat !== "all") && (
            <button className="see-all" onClick={() => { setSearch(""); setActiveCat("all"); }}>
              Clear ✕
            </button>
          )}
        </div>

        {/* sort chips */}
        <div className="filter-row">
          {[
            { v:"popular",  l:"🔥 Popular" },
            { v:"rating",   l:"⭐ Top Rated" },
            { v:"price-lo", l:"↑ Price" },
            { v:"price-hi", l:"↓ Price" },
            { v:"discount", l:"🏷 Discount" },
          ].map(({ v, l }) => (
            <button
              key={v}
              className={`filter-chip${sort === v ? " on" : ""}`}
              onClick={() => setSort(v)}
            >
              {l}
            </button>
          ))}
        </div>

        <div className="prod-grid">
          {visible.length === 0 ? (
            <div className="no-results">
              <span className="no-results-ico">🔍</span>
              <p>No results for "{search}"</p>
              <button className="see-all" onClick={() => { setSearch(""); setActiveCat("all"); }}>
                Browse all →
              </button>
            </div>
          ) : (
            visible.map(p => (
              <ProdCard
                key={p.id} p={p}
                qty={cart[p.id]?.qty || 0}
                onAdd={addItem} onRem={remItem}
              />
            ))
          )}
        </div>
      </div>

      {/* ── CART DRAWER ─────────────────────────────── */}
      <div className={`backdrop${cartOpen ? " on" : ""}`} onClick={() => setCartOpen(false)} />
      <div className={`drawer${cartOpen ? " on" : ""}`}>
        <div className="d-head">
          <div className="d-title">
            🛒 My Cart
            {cartCount > 0 && <span className="d-count">{cartCount} items</span>}
          </div>
          <button className="d-close" onClick={() => setCartOpen(false)}>✕</button>
        </div>

        {items.length === 0 ? (
          <div className="d-empty">
            <span className="d-empty-ico">🛒</span>
            <p style={{ fontWeight:600 }}>Your cart is empty</p>
            <p style={{ fontSize:".82rem" }}>Add items to get started</p>
            <button className="checkout-btn" style={{ marginTop:".5rem",width:"auto",padding:".65rem 2rem" }}
              onClick={() => setCartOpen(false)}>
              Start shopping →
            </button>
          </div>
        ) : (
          <>
            <div className="d-items">
              {items.map(item => (
                <CartItem key={item.id} item={item} onAdd={addItem} onRem={remItem} />
              ))}
            </div>
            <div className="d-foot">
              {savings > 0 && (
                <div className="d-savings">
                  🎉 You save <strong>₹{savings}</strong> on this order!
                </div>
              )}
              <div className="d-row">
                <span className="d-row-label">Order Total</span>
                <span className="d-total">₹{cartTotal}</span>
              </div>
              <button className="checkout-btn">Checkout →</button>
              <div className="free-del">
                {cartTotal >= 299
                  ? <><span>🚚 Free delivery</span> unlocked!</>
                  : <>Add <span>₹{299 - cartTotal}</span> more for free delivery</>
                }
              </div>
            </div>
          </>
        )}
      </div>

      {/* ── FOOTER ──────────────────────────────────── */}
      <footer>
        <div className="f-grid">
          <div>
            <div className="f-logo">Order<em>it</em></div>
            <p className="f-desc">
              Fresh groceries sourced daily from local farms. Order before noon for same‑day delivery across Ludhiana & nearby areas.
            </p>
            <div className="f-app">
              <button className="f-app-btn">📱 App Store</button>
              <button className="f-app-btn">🤖 Google Play</button>
            </div>
          </div>
          <div>
            <div className="f-col-title">Shop</div>
            <ul className="f-links">
              {["Fruits & Vegetables","Dairy & Eggs","Bakery","Meat & Fish","Snacks & Drinks","Grains & Rice"].map(l => (
                <li key={l}><a href="#">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="f-col-title">Help</div>
            <ul className="f-links">
              {["Track Order","Easy Returns","FAQs","Contact Support","Delivery Areas"].map(l => (
                <li key={l}><a href="#">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="f-col-title">Company</div>
            <ul className="f-links">
              {["About Us","Careers","Blog","Press Kit","Sustainability"].map(l => (
                <li key={l}><a href="#">{l}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="f-bottom">
          <div className="f-copy">
            © 2026 <strong>Orderit</strong>. All rights reserved.
            &nbsp;Created by <strong>aryanrana</strong>
          </div>
          <div className="f-trust">
            <span className="f-trust-item">🔒 SSL Secure</span>
            <span className="f-trust-item">🚚 Fast Delivery</span>
            <span className="f-trust-item">🌿 Farm Fresh</span>
          </div>
        </div>
      </footer>

      {/* ── TOAST ───────────────────────────────────── */}
      <div className={`toast${toast.on ? " on" : ""}`}>{toast.msg}</div>
    </>
  );
}
