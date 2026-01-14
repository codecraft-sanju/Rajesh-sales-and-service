import React, { useState, useEffect } from 'react';
import { 
  Phone, Wrench, ShoppingCart, CheckCircle, Flame, Menu, X, MapPin, 
  Clock, Star, Search, Filter, MessageCircle, ArrowRight, UploadCloud,
  Truck, ShieldCheck, RefreshCcw, User, LogIn, ChevronRight, Calendar,
  Heart, Trash2, XCircle, AlertCircle, Loader2, Home, Grid, Settings,
  Facebook, Instagram, Twitter, Mail
} from 'lucide-react';

// --- UTILS & DATA ---

const PRODUCTS = [
  { 
    id: 1, 
    name: "Prestige Glass Top (3 Burner)", 
    price: 4500, 
    originalPrice: 5200, 
    category: "Gas Stove", 
    rating: 4.8, 
    image: "https://m.media-amazon.com/images/I/71Co5dFWiBL._SL1500_.jpg", 
    tag: "Best Seller", 
    desc: "Toughened glass top with brass burners. 2 Years warranty on glass." 
  },
  { 
    id: 2, 
    name: "Hawkins Contura (5L)", 
    price: 1850, 
    originalPrice: 2100, 
    category: "Cooker", 
    rating: 4.6, 
    image: "https://i5.walmartimages.com/seo/Hawkins-Contura-5-Liters-Aluminum-Pressure-Cooker_961a5696-e151-47ec-b7e7-0d261df73605.163b35a3b9b325849931cae152ded932.jpeg", 
    tag: "Sale", 
    desc: "Hard anodized body, curved body for easy stirring." 
  },
  { 
    id: 3, 
    name: "Bajaj Rex Mixer (500W)", 
    price: 2200, 
    originalPrice: 2800, 
    category: "Mixer", 
    rating: 4.3, 
    image: "https://tse1.mm.bing.net/th/id/OIP.6E5AxZtLIzRtyg9-Q0twPAHaG3?pid=Api&P=0&h=220", 
    tag: null, 
    desc: "Powerful 500W motor with 3 jars. Sturdy design." 
  },
  { 
    id: 4, 
    name: "Heavy Duty Burner Set", 
    price: 450, 
    originalPrice: 600, 
    category: "Spare Parts", 
    rating: 4.9, 
    image: "https://images.unsplash.com/photo-1626168051877-3e6f9812613b?auto=format&fit=crop&q=80&w=400", 
    tag: "Genuine Part", 
    desc: "Universal brass burner set compatible with most brands." 
  },
  { 
    id: 5, 
    name: "Custom Handmade 10L Cooker", 
    price: 3500, 
    originalPrice: 3500, 
    category: "Cooker", 
    rating: 5.0, 
    image: "https://anithahomeappliances.com/assets/img/product/products_photo_2021_10_12_10_50_41-897.jpg", 
    tag: "Handmade", 
    desc: "Locally manufactured heavy aluminium cooker for large families." 
  },
  { 
    id: 6, 
    name: "Butterfly Smart Gas Stove", 
    price: 3200, 
    originalPrice: 4000, 
    category: "Gas Stove", 
    rating: 4.5, 
    image: "https://images.unsplash.com/photo-1584666487841-8622c1d81515?auto=format&fit=crop&q=80&w=400", 
    tag: null, 
    desc: "Smart lock pan support and spill proof design." 
  },
];

// --- COMPONENTS ---

// 1. Toast Notification
const ToastContainer = ({ toasts, removeToast }) => (
  <div className="fixed top-20 right-4 z-[100] space-y-2 w-full max-w-[90%] mx-auto left-0 right-0 sm:max-w-xs sm:mx-0 sm:left-auto">
    {toasts.map(toast => (
      <div key={toast.id} className={`flex items-center p-4 rounded-xl shadow-2xl transform transition-all duration-300 animate-slide-in-top ${toast.type === 'success' ? 'bg-gray-900 text-white' : 'bg-red-600 text-white'}`}>
        {toast.type === 'success' ? <CheckCircle className="w-5 h-5 mr-3 text-green-400" /> : <AlertCircle className="w-5 h-5 mr-3" />}
        <span className="font-medium text-sm flex-1">{toast.message}</span>
      </div>
    ))}
  </div>
);

// 2. Bottom Navigation (The "App" Feel)
const BottomNav = ({ activeTab, setActiveTab, cartCount }) => {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'shop', icon: Grid, label: 'Shop' },
    { id: 'repair', icon: Wrench, label: 'Repair' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 pb-safe z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
      <div className="flex justify-around items-center h-16">
        {tabs.map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 active:scale-90 transition-transform ${isActive ? 'text-orange-600' : 'text-gray-400'}`}
            >
              <Icon className={`w-6 h-6 ${isActive ? 'fill-current' : ''}`} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-medium">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

// 3. Mega Footer
const MegaFooter = () => (
  <footer className="bg-gray-950 text-gray-400 pt-16 pb-24 rounded-t-3xl mt-10">
    <div className="max-w-7xl mx-auto px-6">
      
      {/* Brand & Owner */}
      <div className="mb-10 text-center sm:text-left">
        <h2 className="text-2xl font-black text-white flex items-center justify-center sm:justify-start gap-2 mb-4">
          <div className="bg-orange-600 p-2 rounded-lg"><Flame className="text-white w-6 h-6" /></div>
          Rajesh Sales
        </h2>
        <p className="text-gray-500 text-sm leading-relaxed mb-4 max-w-md mx-auto sm:mx-0">
          Trusted since 2010. We specialize in Gas Stove, Cooker, and Mixer repairs. We also manufacture custom heavy-duty appliances.
        </p>
        <div className="flex flex-col gap-2 items-center sm:items-start text-sm text-gray-300">
          <div className="flex items-center gap-2"><User className="w-4 h-4 text-orange-500"/> Owner: Dinesh Choudhary</div>
          <div className="flex items-center gap-2"><User className="w-4 h-4 text-orange-500"/> Owner: Shesharam Choudhary</div>
        </div>
      </div>

      {/* Grid Links */}
      <div className="grid grid-cols-2 gap-8 mb-10 border-t border-gray-800 pt-10">
        <div>
          <h3 className="text-white font-bold mb-4">Services</h3>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-orange-500 cursor-pointer">Gas Stove Repair</li>
            <li className="hover:text-orange-500 cursor-pointer">Cooker Whistle Fix</li>
            <li className="hover:text-orange-500 cursor-pointer">Mixer Grinder Motor</li>
            <li className="hover:text-orange-500 cursor-pointer">Exchange Offer</li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-bold mb-4">Support</h3>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-orange-500 cursor-pointer">Track Repair</li>
            <li className="hover:text-orange-500 cursor-pointer">Contact Us</li>
            <li className="hover:text-orange-500 cursor-pointer">Privacy Policy</li>
            <li className="hover:text-orange-500 cursor-pointer">Terms of Use</li>
          </ul>
        </div>
      </div>

      {/* Contact & Social */}
      <div className="bg-gray-900 rounded-2xl p-6 mb-8">
        <h3 className="text-white font-bold mb-4">Visit Our Shop</h3>
        <div className="flex items-start gap-3 mb-4 text-sm">
          <MapPin className="w-5 h-5 text-orange-500 shrink-0" />
          <p>Shop No. 12, Main Market Road, Near City Hospital, Nagpur, Maharashtra - 440001</p>
        </div>
        <div className="flex items-center gap-3 mb-6 text-sm">
          <Phone className="w-5 h-5 text-orange-500 shrink-0" />
          <p>+91 98765 43210 / +91 98765 12345</p>
        </div>
        
        {/* Social Icons */}
        <div className="flex gap-4">
          {[Facebook, Instagram, Twitter, Mail].map((Icon, i) => (
            <button key={i} className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-orange-600 hover:text-white transition-all">
              <Icon className="w-5 h-5" />
            </button>
          ))}
        </div>
      </div>

      <div className="text-center text-xs text-gray-600 border-t border-gray-900 pt-6">
        © 2024 Rajesh Sales & Service. Built for Mobile.
      </div>
    </div>
  </footer>
);

// 4. Product Card (Mobile Optimized)
const ProductCard = ({ product, onAdd }) => (
  <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full relative group active:scale-[0.98] transition-transform duration-200">
    {product.tag && (
      <span className="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-md z-10 shadow-md">
        {product.tag}
      </span>
    )}
    <div className="h-40 bg-gray-100 rounded-xl overflow-hidden mb-3 relative">
      <img src={product.image} alt={product.name} className="w-full h-full object-cover mix-blend-multiply" />
      <button onClick={() => onAdd(product)} className="absolute bottom-2 right-2 bg-white text-orange-600 w-8 h-8 rounded-full flex items-center justify-center shadow-lg hover:bg-orange-600 hover:text-white transition">
        <ShoppingCart className="w-4 h-4" />
      </button>
    </div>
    <div className="flex flex-col flex-1">
      <h3 className="font-bold text-gray-800 text-sm leading-tight mb-1 line-clamp-2">{product.name}</h3>
      <div className="flex items-center gap-1 mb-2">
        <Star className="w-3 h-3 text-yellow-400 fill-current" />
        <span className="text-xs text-gray-500">{product.rating}</span>
      </div>
      <div className="mt-auto flex items-end gap-2">
        <span className="font-black text-lg text-gray-900">₹{product.price}</span>
        <span className="text-xs text-gray-400 line-through mb-1">₹{product.originalPrice}</span>
      </div>
    </div>
  </div>
);

// --- VIEWS ---

const HomeView = ({ setActiveTab, addToCart }) => (
  <div className="animate-fade-in">
    {/* Hero Mobile */}
    <div className="relative h-[450px] bg-gray-900 text-white rounded-b-[2.5rem] overflow-hidden shadow-2xl mb-8">
      <img src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-full p-8 pb-12">
        <div className="bg-orange-600 w-fit px-3 py-1 rounded-full text-xs font-bold mb-4 animate-bounce">Same Day Repair</div>
        <h1 className="text-4xl font-black leading-tight mb-4">Kitchen <br/><span className="text-orange-500">Emergency?</span></h1>
        <p className="text-gray-300 mb-6 text-sm">We fix Cookers, Gas Stoves & Mixers at your home. Fast & Reliable.</p>
        <div className="flex gap-4">
          <button onClick={() => setActiveTab('repair')} className="flex-1 bg-white text-gray-900 py-3 rounded-xl font-bold text-sm shadow-lg active:scale-95 transition">Book Repair</button>
          <button onClick={() => setActiveTab('shop')} className="flex-1 bg-white/10 backdrop-blur border border-white/20 text-white py-3 rounded-xl font-bold text-sm active:scale-95 transition">Shop New</button>
        </div>
      </div>
    </div>

    {/* Service Icons */}
    <div className="grid grid-cols-4 gap-4 px-4 mb-10">
      {[
        { i: <Flame />, l: "Stove" },
        { i: <CheckCircle />, l: "Cooker" },
        { i: <RefreshCcw />, l: "Mixer" },
        { i: <Grid />, l: "Parts" },
      ].map((item, idx) => (
        <div key={idx} className="flex flex-col items-center gap-2" onClick={() => setActiveTab('shop')}>
          <div className="w-14 h-14 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center shadow-sm active:bg-orange-100 transition">
            {item.i}
          </div>
          <span className="text-xs font-medium text-gray-600">{item.l}</span>
        </div>
      ))}
    </div>

    {/* Flash Sale Horizontal Scroll */}
    <div className="px-4 mb-4 flex justify-between items-center">
      <h2 className="text-lg font-bold text-gray-900">Flash Deals</h2>
      <button onClick={() => setActiveTab('shop')} className="text-orange-600 text-xs font-bold">See All</button>
    </div>
    <div className="flex overflow-x-auto gap-4 px-4 pb-4 scrollbar-hide">
      {PRODUCTS.slice(0, 3).map(p => (
        <div key={p.id} className="min-w-[160px]">
           <ProductCard product={p} onAdd={addToCart} />
        </div>
      ))}
    </div>

    {/* Exchange Banner */}
    <div className="px-4 my-6">
      <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10">
          <h3 className="text-xl font-black italic mb-1">DHAMAKA EXCHANGE!</h3>
          <p className="text-xs text-orange-100 mb-4">Old Stove laye, New le jaye. Flat ₹500 OFF.</p>
          <button onClick={() => setActiveTab('repair')} className="bg-white text-red-600 px-4 py-2 rounded-lg text-xs font-bold shadow-sm">Check Value</button>
        </div>
        <RefreshCcw className="absolute right-[-20px] bottom-[-20px] w-32 h-32 text-white opacity-10 rotate-12" />
      </div>
    </div>
  </div>
);

const ShopView = ({ addToCart }) => {
  const [filter, setFilter] = useState("All");
  return (
    <div className="pt-24 px-4 pb-20 animate-fade-in">
      <h2 className="text-2xl font-black text-gray-900 mb-6">Shop</h2>
      
      {/* Category Pills */}
      <div className="flex overflow-x-auto gap-2 pb-6 scrollbar-hide">
        {["All", "Gas Stove", "Cooker", "Mixer", "Spare Parts"].map(cat => (
          <button 
            key={cat}
            onClick={() => setFilter(cat)}
            className={`whitespace-nowrap px-5 py-2 rounded-full text-xs font-bold transition ${filter === cat ? 'bg-gray-900 text-white shadow-lg' : 'bg-gray-100 text-gray-600'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 gap-4">
        {PRODUCTS.filter(p => filter === "All" || p.category === filter).map(product => (
          <ProductCard key={product.id} product={product} onAdd={addToCart} />
        ))}
      </div>
    </div>
  );
};

const RepairView = ({ addToast }) => {
  const [step, setStep] = useState(1);
  const handleSubmit = (e) => { e.preventDefault(); setStep(3); addToast("Booking Received!", "success"); }

  return (
    <div className="pt-24 px-4 pb-20 animate-fade-in">
      <h2 className="text-2xl font-black text-gray-900 mb-2">Book Service</h2>
      <p className="text-gray-500 text-sm mb-8">Home visit available across Nagpur.</p>

      {step === 3 ? (
        <div className="bg-green-50 p-8 rounded-3xl text-center border border-green-100">
          <div className="w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-green-500/30"><CheckCircle className="w-8 h-8" /></div>
          <h3 className="text-xl font-bold text-gray-900">Request Sent!</h3>
          <p className="text-gray-600 text-sm mt-2">Dinesh ji will call you shortly.</p>
          <button onClick={() => setStep(1)} className="mt-6 bg-gray-900 text-white px-6 py-3 rounded-xl font-bold text-sm w-full">Book Another</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-900">Select Problem</label>
            <div className="grid grid-cols-2 gap-3">
              {['Gas Leakage', 'Low Flame', 'Cooker Whistle', 'Mixer Motor', 'General Service', 'Other'].map(opt => (
                <div key={opt} className="bg-white border p-3 rounded-xl text-xs font-medium text-center active:bg-orange-50 active:border-orange-500 transition cursor-pointer">{opt}</div>
              ))}
            </div>
          </div>
          
          <div className="space-y-4">
            <input type="text" placeholder="Your Name" required className="w-full bg-gray-50 border-0 p-4 rounded-xl text-sm font-medium focus:ring-2 focus:ring-orange-500" />
            <input type="tel" placeholder="Mobile Number" required className="w-full bg-gray-50 border-0 p-4 rounded-xl text-sm font-medium focus:ring-2 focus:ring-orange-500" />
            <textarea placeholder="Address (Area, Flat no)..." rows="3" required className="w-full bg-gray-50 border-0 p-4 rounded-xl text-sm font-medium focus:ring-2 focus:ring-orange-500"></textarea>
          </div>

          <button type="submit" className="w-full bg-orange-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-orange-600/30 active:scale-95 transition">
            Confirm Booking
          </button>
          
          <p className="text-center text-xs text-gray-400">Fixed visiting charge ₹100 applied.</p>
        </form>
      )}
    </div>
  );
};

const ProfileView = () => (
  <div className="pt-24 px-4 pb-20 animate-fade-in">
    <div className="flex items-center gap-4 mb-8">
      <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center text-gray-400">
        <User className="w-8 h-8" />
      </div>
      <div>
        <h2 className="text-xl font-bold text-gray-900">Guest User</h2>
        <p className="text-sm text-gray-500">Login to track orders</p>
      </div>
    </div>

    <div className="space-y-3">
      {[
        { t: "My Orders", i: <ShoppingCart className="w-5 h-5" /> },
        { t: "Track Repair Status", i: <Wrench className="w-5 h-5" /> },
        { t: "Saved Addresses", i: <MapPin className="w-5 h-5" /> },
        { t: "Call Support", i: <Phone className="w-5 h-5" /> },
      ].map((item, idx) => (
        <button key={idx} className="w-full bg-white p-4 rounded-xl flex items-center justify-between shadow-sm border border-gray-100 active:bg-gray-50">
          <div className="flex items-center gap-4 text-gray-700 font-medium text-sm">
            <div className="bg-gray-100 p-2 rounded-lg">{item.i}</div>
            {item.t}
          </div>
          <ChevronRight className="w-4 h-4 text-gray-400" />
        </button>
      ))}
    </div>
    
    <div className="mt-8 p-6 bg-orange-50 rounded-2xl border border-orange-100">
      <h3 className="font-bold text-orange-900 mb-2">Owners Contact</h3>
      <p className="text-sm text-gray-600 mb-1">Dinesh Choudhary: 9876543210</p>
      <p className="text-sm text-gray-600">Shesharam Choudhary: 9876512345</p>
    </div>
  </div>
);

// --- MAIN APP COMPONENT ---

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [cart, setCart] = useState([]);
  const [toasts, setToasts] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Helper Functions
  const addToast = (msg, type='success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message: msg, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  };

  const addToCart = (product) => {
    setCart(prev => [...prev, product]);
    addToast(`${product.name} added!`);
  };

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-900 pb-20">
      
      {/* 1. Header (Sticky Top) */}
      <header className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md z-40 px-4 h-16 flex items-center justify-between border-b border-gray-100 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="bg-orange-600 p-1.5 rounded-lg">
             <Flame className="text-white w-5 h-5" />
          </div>
          <span className="font-black text-lg tracking-tight">Rajesh<span className="text-orange-600">.Sales</span></span>
        </div>
        <div className="flex items-center gap-4">
          <button className="bg-gray-100 p-2 rounded-full text-gray-600">
             <Search className="w-5 h-5" />
          </button>
          <button onClick={() => setIsCartOpen(true)} className="relative bg-gray-900 text-white p-2 rounded-full shadow-lg shadow-gray-900/20 active:scale-90 transition">
             <ShoppingCart className="w-5 h-5" />
             {cart.length > 0 && <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">{cart.length}</span>}
          </button>
        </div>
      </header>

      {/* 2. Cart Drawer (Full Screen on Mobile) */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[60] bg-white flex flex-col animate-slide-in-right">
          <div className="p-4 border-b flex justify-between items-center bg-gray-50">
            <h2 className="text-lg font-bold flex items-center gap-2"><ShoppingCart className="w-5 h-5"/> My Cart</h2>
            <button onClick={() => setIsCartOpen(false)} className="bg-gray-200 p-2 rounded-full"><X className="w-5 h-5"/></button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {cart.length === 0 ? (
               <div className="flex flex-col items-center justify-center h-full text-gray-400">
                 <ShoppingCart className="w-16 h-16 mb-4 opacity-20" />
                 <p>Cart is Empty</p>
               </div>
            ) : (
              cart.map((item, i) => (
                <div key={i} className="flex gap-3 bg-white p-3 rounded-xl border shadow-sm">
                  <img src={item.image} className="w-16 h-16 rounded-lg object-cover bg-gray-100" />
                  <div>
                    <h4 className="font-bold text-sm line-clamp-1">{item.name}</h4>
                    <p className="text-orange-600 font-bold">₹{item.price}</p>
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="p-4 border-t bg-gray-50">
             <button className="w-full bg-orange-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-orange-600/20">Checkout • ₹{cart.reduce((a,c)=>a+c.price,0)}</button>
          </div>
        </div>
      )}

      {/* 3. Main Content Views */}
      <main className="pt-16">
        {activeTab === 'home' && <HomeView setActiveTab={setActiveTab} addToCart={addToCart} />}
        {activeTab === 'shop' && <ShopView addToCart={addToCart} />}
        {activeTab === 'repair' && <RepairView addToast={addToast} />}
        {activeTab === 'profile' && <ProfileView />}
        
        {/* Render Footer only on Scrollable Views */}
        {(activeTab === 'home' || activeTab === 'profile') && <MegaFooter />}
      </main>

      {/* 4. Bottom Nav (Fixed) */}
      <BottomNav activeTab={activeTab} setActiveTab={(tab) => { setActiveTab(tab); window.scrollTo({top:0, behavior:'smooth'}); }} />

      {/* 5. Toasts */}
      <ToastContainer toasts={toasts} removeToast={() => {}} />

      {/* 6. Floating WA Button */}
      <a href="https://wa.me/919876543210" className="fixed bottom-20 right-4 z-40 bg-[#25D366] text-white p-3.5 rounded-full shadow-2xl shadow-green-500/40 active:scale-90 transition flex items-center justify-center">
        <MessageCircle className="w-6 h-6" />
      </a>

    </div>
  );
}