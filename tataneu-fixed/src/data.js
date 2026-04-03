// ===== DATA.JS — Complete Product & Service Catalog =====

// ===== FIREBASE CONFIG — Replace with your own project credentials =====
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyA42iaEQRD1SEPhds9BI8S-sSgRxdkJiys",
  authDomain: "tataneu-c2650.firebaseapp.com",
  projectId: "tataneu-c2650",
  storageBucket: "tataneu-c2650.firebasestorage.app",
  messagingSenderId: "6190121127",
  appId: "1:6190121127:web:7989cac8e24c7273bf9b82",
  measurementId: "G-LYB34QG98H"
};

// INITIALIZE FIREBASE GLOBALLY
firebase.initializeApp(FIREBASE_CONFIG);
window.auth = firebase.auth();
window.db = firebase.firestore();

// ===== DESTINATIONS =====
const DESTINATIONS = {
    mumbai: { name: 'Mumbai', emoji: '🏙️', tagline: 'City of Dreams', code: 'BOM', state: 'Maharashtra' },
    delhi: { name: 'Delhi', emoji: '🏛️', tagline: 'Heart of India', code: 'DEL', state: 'Delhi' },
    goa: { name: 'Goa', emoji: '🏖️', tagline: 'Sun, Sand & Serenity', code: 'GOI', state: 'Goa' },
    bangalore: { name: 'Bangalore', emoji: '💻', tagline: 'Garden City', code: 'BLR', state: 'Karnataka' },
    jaipur: { name: 'Jaipur', emoji: '🏰', tagline: 'Pink City', code: 'JAI', state: 'Rajasthan' },
    manali: { name: 'Manali', emoji: '🏔️', tagline: 'Himalayan Paradise', code: 'KUU', state: 'Himachal' },
    hyderabad: { name: 'Hyderabad', emoji: '🍗', tagline: 'City of Pearls', code: 'HYD', state: 'Telangana' },
    chennai: { name: 'Chennai', emoji: '🏛️', tagline: 'Gateway to South', code: 'MAA', state: 'Tamil Nadu' },
};

// ===== FLIGHTS =====
const FLIGHTS_DATA = [
    { id: 'fl1', from: 'BLR', to: 'GOI', fromCity: 'Bangalore', toCity: 'Goa', airline: 'Air India', price: 3899, duration: '1h 15m', stops: 'Non-stop', neucoins: 585, image: 'https://loremflickr.com/400/300/passenger,airplane?lock=1001', coupon: 'FLY500', rating: 4.5 },
    { id: 'fl2', from: 'DEL', to: 'BOM', fromCity: 'Delhi', toCity: 'Mumbai', airline: 'Vistara', price: 4599, duration: '2h 10m', stops: 'Non-stop', neucoins: 690, image: 'https://loremflickr.com/400/300/passenger,airplane?lock=1002', coupon: 'FLY500', rating: 4.8 },
    { id: 'fl3', from: 'BOM', to: 'GOI', fromCity: 'Mumbai', toCity: 'Goa', airline: 'IndiGo', price: 2999, duration: '1h 05m', stops: 'Non-stop', neucoins: 450, image: 'https://loremflickr.com/400/300/passenger,airplane?lock=1003', coupon: 'NEUFLY', rating: 4.2 },
    { id: 'fl4', from: 'BLR', to: 'DEL', fromCity: 'Bangalore', toCity: 'Delhi', airline: 'SpiceJet', price: 5299, duration: '2h 40m', stops: 'Non-stop', neucoins: 795, image: 'https://loremflickr.com/400/300/passenger,airplane?lock=1004', coupon: null, rating: 4.0 },
    { id: 'fl5', from: 'JFK', to: 'LHR', fromCity: 'New York', toCity: 'London', airline: 'British Airways', price: 45000, duration: '7h 30m', stops: 'Non-stop', neucoins: 4500, image: 'https://loremflickr.com/400/300/passenger,airplane?lock=1005', coupon: 'FLY500', rating: 4.7 }
];

// ===== HOTELS =====
const HOTELS_DATA = [];

// ===== SHOPPING =====
const SHOPPING_DATA = [];

// ===== FOOD =====
const FOOD_DATA = [];

// ===== ESSENTIALS =====
const ESSENTIALS_DATA = [];

// ===== MEDICINES =====
const MEDICINES_DATA = [];

// ===== COUPONS =====
const COUPONS = {
    'FLY500':   { code: 'FLY500',   type: 'flat',    value: 500,  minOrder: 2500,  maxDiscount: 500,  desc: '₹500 off on flights',           category: 'flights',   color: '#7c3aed' },
    'NEUFLY':   { code: 'NEUFLY',   type: 'percent', value: 10,   minOrder: 2000,  maxDiscount: 800,  desc: '10% off on flights',            category: 'flights',   color: '#a855f7' },
    'FIRST50':  { code: 'FIRST50',  type: 'percent', value: 50,   minOrder: 1000,  maxDiscount: 2000, desc: '50% off — First booking',        category: 'all',       color: '#f59e0b' },
    'STAY20':   { code: 'STAY20',   type: 'percent', value: 20,   minOrder: 5000,  maxDiscount: 3000, desc: '20% off on hotel stays',         category: 'hotels',    color: '#0ea5e9' },
    'LUXSTAY':  { code: 'LUXSTAY',  type: 'flat',    value: 3000, minOrder: 15000, maxDiscount: 3000, desc: '₹3000 off luxury hotels',        category: 'hotels',    color: '#6d28d9' },
    'STYLE15':  { code: 'STYLE15',  type: 'percent', value: 15,   minOrder: 1500,  maxDiscount: 600,  desc: '15% off on fashion',             category: 'shopping',  color: '#ec4899' },
    'FASHION10':{ code: 'FASHION10',type: 'percent', value: 10,   minOrder: 999,   maxDiscount: 400,  desc: '10% off fashion wear',           category: 'shopping',  color: '#f43f5e' },
    'TECH20':   { code: 'TECH20',   type: 'percent', value: 20,   minOrder: 3000,  maxDiscount: 1500, desc: '20% off on electronics',         category: 'shopping',  color: '#14b8a6' },
    'YUMMY30':  { code: 'YUMMY30',  type: 'flat',    value: 100,  minOrder: 500,   maxDiscount: 100,  desc: '₹100 off on food orders',        category: 'food',      color: '#f97316' },
    'EAT50':    { code: 'EAT50',    type: 'percent', value: 15,   minOrder: 400,   maxDiscount: 200,  desc: '15% off — food delivery',        category: 'food',      color: '#ef4444' },
    'HEALTH10': { code: 'HEALTH10', type: 'percent', value: 10,   minOrder: 500,   maxDiscount: 300,  desc: '10% off health essentials',      category: 'essentials',color: '#10b981' },
    'GLOW20':   { code: 'GLOW20',   type: 'percent', value: 20,   minOrder: 800,   maxDiscount: 500,  desc: '20% off skincare & beauty',      category: 'essentials',color: '#f472b6' },
    'FRESH15':  { code: 'FRESH15',  type: 'percent', value: 15,   minOrder: 1000,  maxDiscount: 500,  desc: '15% off on groceries',           category: 'essentials',color: '#22c55e' },
    'MEDS10':   { code: 'MEDS10',   type: 'percent', value: 10,   minOrder: 300,   maxDiscount: 200,  desc: '10% off pharmacy & tests',       category: 'medicines', color: '#06b6d4' },
    'WELCOME':  { code: 'WELCOME',  type: 'flat',    value: 200,  minOrder: 500,   maxDiscount: 200,  desc: '₹200 off — Welcome bonus!',      category: 'all',       color: '#eab308' },
    'NEU2026':  { code: 'NEU2026',  type: 'percent', value: 20,   minOrder: 2000,  maxDiscount: 1000, desc: '20% off — App special!',          category: 'all',       color: '#8b5cf6' },
};

// ===== JOURNEY RECOMMENDATION MAPPING =====
const JOURNEY_RECS = {
    mumbai:    { fashion: 'sh1', health: 'es1', hotel: 'ht1', grocery: 'es3', food: 'fd4' },
    delhi:     { fashion: 'sh4', health: 'es1', hotel: 'ht3', grocery: 'es6', food: 'fd2' },
    goa:       { fashion: 'sh2', health: 'es2', hotel: 'ht2', grocery: 'es4', food: 'fd1' },
    bangalore: { fashion: 'sh4', health: 'es1', hotel: 'ht4', grocery: 'es3', food: 'fd3' },
    jaipur:    { fashion: 'sh1', health: 'es2', hotel: 'ht5', grocery: 'es4', food: 'fd6' },
    manali:    { fashion: 'sh3', health: 'es5', hotel: 'ht6', grocery: 'es4', food: 'fd4' },
    hyderabad: { fashion: 'sh4', health: 'es1', hotel: 'ht4', grocery: 'es3', food: 'fd1' },
    chennai:   { fashion: 'sh1', health: 'es2', hotel: 'ht1', grocery: 'es3', food: 'fd2' },
};

// ===== PRELOADED ANALYTICS =====
const PRELOADED_ANALYTICS = {
    totalBookings: 247,
    crossCategoryTransactions: 189,
    totalNeuCoinsRedeemed: 84750,
    engagementRate: 76,
    categories: { Flights: 241, Hotels: 198, Shopping: 223, Food: 312, Essentials: 167, Medicines: 120 }
};

// MASS DATA GENERATOR FOR 1000+ ITEMS
const _brands = {
    Shopping: ['Puma', 'Nike', 'Adidas', 'Westside', 'Levis', 'Apple', 'Samsung', 'Sony', 'Boat', 'H&M', 'Zara', 'Gucci', 'Armani'],
    Food: ['Paradise', 'Dominos', 'McDonalds', 'Subway', 'KFC', 'Behrouz', 'La Pinoz', 'Haldirams', 'Burger King', 'Taco Bell'],
    Hotels: ['Taj', 'Oberoi', 'ITC', 'Marriott', 'Radisson', 'Hyatt', 'Lemon Tree', 'Novotel', 'Holiday Inn', 'Sheraton'],
    Essentials: ['BigBasket', 'Blinkit', 'Zepto', 'Nature Made', 'Loreal', 'Nivea', 'Dove', 'Colgate', 'Gillette', 'P&G'],
    Medicines: ['Apollo', '1mg', 'Pharmeasy', 'Netmeds', 'Sun Pharma', 'Cipla', 'Mankind', 'Dr. Reddys']
};

const _adjectives = ['Premium', 'Luxury', 'Classic', 'Essential', 'Pro', 'Elite', 'Ultimate', 'Fresh', 'Organic'];
const _nouns = {
    Shopping: ['Sneakers', 'T-Shirt', 'Jacket', 'Jeans', 'Smartwatch', 'Headphones', 'Backpack', 'Sunglasses'],
    Food: ['Combo Meal', 'Party Pack', 'Deluxe Thali', 'Special Pizza', 'Spicy Burger', 'Biryani Handi'],
    Hotels: ['Suite', 'Resort Room', 'Villa', 'Executive Room', 'Sea View Room'],
    Essentials: ['Bundle', 'Pack', 'Kit', 'Supply', 'Restock'],
    Medicines: ['Tablets', 'Syrup', 'Drops', 'Gel', 'Capsules', 'Monitor']
};

const _images = {
    Shopping: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff', 'https://images.unsplash.com/photo-1551028719-00167b16eac5', 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb'],
    Food: ['https://images.unsplash.com/photo-1589302168068-964664d93cb0', 'https://images.unsplash.com/photo-1513104890138-7c749659a591', 'https://images.unsplash.com/photo-1603894584373-5ac82b6ae398'],
    Hotels: ['https://images.unsplash.com/photo-1566073771259-6a8506099945', 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b', 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9'],
    Essentials: ['https://images.unsplash.com/photo-1584308666744-24d5c474f2ae', 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b', 'https://images.unsplash.com/photo-1628088062854-d1870b4553da'],
    Medicines: ['https://images.unsplash.com/photo-1584017911766-d451b3d0e843', 'https://images.unsplash.com/photo-1628771065518-0d82f1938462', 'https://images.unsplash.com/photo-1576086213369-97abe0b93809']
};

function generateThousands() {
    let idCounter = 100;
    const generate = (arr, category, count, priceMin, priceMax) => {
        for(let i=0; i<count; i++) {
            const brand = _brands[category][Math.floor(Math.random() * _brands[category].length)];
            const adj = _adjectives[Math.floor(Math.random() * _adjectives.length)];
            const noun = _nouns[category][Math.floor(Math.random() * _nouns[category].length)];
            
            let imgKeyword = 'product';
            if (category === 'Shopping') imgKeyword = 'fashion,clothing';
            if (category === 'Food') imgKeyword = 'food,dish';
            if (category === 'Hotels') imgKeyword = 'hotel,room';
            if (category === 'Essentials') imgKeyword = 'grocery,supermarket';
            if (category === 'Medicines') imgKeyword = 'medicine,pharmacy';

            const img = `https://loremflickr.com/400/300/${imgKeyword}?lock=${idCounter}`;
            const price = Math.floor(Math.random() * (priceMax - priceMin)) + priceMin;
            
            arr.push({
                id: `${category.toLowerCase().substr(0,2)}${idCounter++}`,
                name: `${brand} ${adj} ${noun}`,
                brand: brand,
                category: category,
                price: price,
                originalPrice: Math.floor(price * 1.3),
                discount: Math.floor(Math.random() * 40) + 5,
                neucoins: Math.floor(price * 0.05),
                image: img,
                rating: (Math.random() * 1.5 + 3.5).toFixed(1),
                coupon: Math.random() > 0.5 ? 'WELCOME' : null
            });
        }
    };

    generate(SHOPPING_DATA, 'Shopping', 200, 499, 15000);
    generate(FOOD_DATA, 'Food', 200, 150, 1200);
    generate(HOTELS_DATA, 'Hotels', 200, 2500, 25000);
    generate(ESSENTIALS_DATA, 'Essentials', 200, 100, 800);
    generate(MEDICINES_DATA, 'Medicines', 200, 50, 500);
}
generateThousands(); // Expands arrays in browser memory instantly


// ===== HELPER: Find item by id across all catalogs =====
function findItemById(id) {
    const all = [...FLIGHTS_DATA, ...HOTELS_DATA, ...SHOPPING_DATA, ...FOOD_DATA, ...ESSENTIALS_DATA, ...MEDICINES_DATA];
    return all.find(item => item.id === id) || null;
}
