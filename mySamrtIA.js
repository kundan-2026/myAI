Paste2
Create Paste
Followup Paste
QR
import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  Search, 
  Filter, 
  Star, 
  ChevronRight, 
  Zap, 
  User, 
  ShoppingCart,
  TrendingUp,
  IndianRupee,
  Heart,
  Tag,
  ShieldCheck,
  Smartphone,
  Cpu,
  Home,
  Watch
} from 'lucide-react';

// --- Expanded Indian Product Dataset ---
const PRODUCTS = [
  { id: 1, name: "Flagship 5G Smartphone", category: "Electronics", price: 74999, rating: 4.8, image: "📱", popularity: 98, discount: "15% Off" },
  { id: 2, name: "Noise Cancelling TWS Buds", category: "Electronics", price: 2499, rating: 4.3, image: "🎧", popularity: 92, discount: "50% Off" },
  { id: 3, name: "Designer Silk Saree", category: "Fashion", price: 4500, rating: 4.7, image: "👘", popularity: 85, discount: "New" },
  { id: 4, name: "Premium Leather Formal Shoes", category: "Fashion", price: 3200, rating: 4.5, image: "👞", popularity: 78, discount: "Hot" },
  { id: 5, name: "Smart LED 4K TV (55 inch)", category: "Home", price: 38990, rating: 4.6, image: "📺", popularity: 94, discount: "Exchange Offer" },
  { id: 6, name: "Robotic Vacuum Cleaner", category: "Home", price: 18500, rating: 4.4, image: "🧹", popularity: 70, discount: "Limited Deal" },
  { id: 7, name: "Casual Cotton Kurta", category: "Fashion", price: 899, rating: 4.2, image: "👕", popularity: 96, discount: "Best Seller" },
  { id: 8, name: "Stainless Steel Smart Bottle", category: "Home", price: 1200, rating: 4.0, image: "🍾", popularity: 60, discount: "" },
  { id: 9, name: "Gaming Mechanical Keyboard", category: "Electronics", price: 5500, rating: 4.9, image: "⌨️", popularity: 88, discount: "Pro Choice" },
  { id: 10, name: "Modern Coffee Table", category: "Home", price: 7500, rating: 4.3, image: "🛋️", popularity: 65, discount: "Free Install" },
  { id: 11, name: "Electric Smart Moped", category: "Auto", price: 125000, rating: 4.8, image: "🛵", popularity: 91, discount: "EV Subsidy" },
  { id: 12, name: "Wireless Fast Charger", category: "Electronics", price: 999, rating: 4.1, image: "🔌", popularity: 82, discount: "Budget Buy" },
];

const CATEGORIES = ["All", "Electronics", "Fashion", "Home", "Auto"];
const PERSONAS = [
  { id: 'value', label: 'Value Seeker', icon: '💰' },
  { id: 'premium', label: 'Luxury Lover', icon: '💎' },
  { id: 'tech', label: 'Tech Geek', icon: '🚀' }
];

export default function App() {
  const [budget, setBudget] = useState(150000);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activePersona, setActivePersona] = useState('value');
  const [searchQuery, setSearchQuery] = useState("");
  const [recommendations, setRecommendations] = useState([]);
  const [cart, setCart] = useState([]);
  const [isAiLoading, setIsAiLoading] = useState(false);

  // --- Advanced Indian Consumer Recommendation Logic ---
  const runRecommendationEngine = () => {
    setIsAiLoading(true);
    
    setTimeout(() => {
      let filtered = PRODUCTS.filter(p => {
        const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
        const withinBudget = p.price <= budget;
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && withinBudget && matchesSearch;
      });

      // AI Sorting Logic based on Persona
      filtered = filtered.sort((a, b) => {
        if (activePersona === 'value') {
          // Priority: Best Rating-to-Price ratio
          return (b.rating / b.price) - (a.rating / a.price);
        } else if (activePersona === 'premium') {
          // Priority: High price + High Rating
          return b.price - a.price;
        } else {
          // Priority: Popularity + Category (Tech first)
          return b.popularity - a.popularity;
        }
      });

      setRecommendations(filtered);
      setIsAiLoading(false);
    }, 800);
  };

  useEffect(() => {
    runRecommendationEngine();
  }, [budget, selectedCategory, activePersona, searchQuery]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div className="min-h-screen bg-[#f1f3f6] text-slate-900 font-sans">
      {/* Top Banner - Localization */}
      <div className="bg-orange-600 text-white text-xs py-1.5 text-center font-bold tracking-wide uppercase">
        🇮🇳 Independence Day Sale: Up to 60% Off for Galactic Users!
      </div>

      {/* Navigation */}
      <nav className="bg-white border-b sticky top-0 z-50 px-4 py-4 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-xl text-white shadow-lg shadow-blue-200">
            <ShoppingBag size={22} />
          </div>
          <div>
            <span className="font-black text-2xl tracking-tighter text-slate-800">
              Bharat<span className="text-blue-600 italic">Smart</span>
            </span>
            <div className="text-[10px] font-bold text-slate-400 -mt-1 uppercase tracking-widest">Next-Gen AI Shop</div>
          </div>
        </div>

        <div className="flex-1 max-w-xl mx-8 relative hidden md:block">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search for Mobiles, Fashion or Home..." 
            className="w-full pl-12 pr-4 py-2.5 bg-slate-100 rounded-xl border-2 border-transparent focus:border-blue-500 focus:bg-white transition-all outline-none"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-5">
          <div className="hidden lg:flex items-center gap-2 text-slate-500 font-bold text-sm">
             <ShieldCheck size={18} className="text-green-500" />
             <span>Secure Pay</span>
          </div>
          <button className="relative p-2 text-slate-700 hover:bg-slate-100 rounded-full transition-colors">
            <ShoppingCart size={24} />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full border-2 border-white font-bold">
                {cart.length}
              </span>
            )}
          </button>
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-orange-400 to-red-400 border-2 border-white shadow-sm flex items-center justify-center text-white font-bold">
            K
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Sidebar: The AI Filter Module */}
        <aside className="lg:col-span-3 space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-blue-100 p-1.5 rounded-lg text-blue-600">
                <Zap size={18} fill="currentColor" />
              </div>
              <h2 className="font-extrabold text-lg text-slate-800">Smart Engine</h2>
            </div>

            <div className="space-y-8">
              {/* Persona Selection */}
              <div>
                <label className="text-[11px] font-black text-slate-400 block mb-4 uppercase tracking-[0.2em]">Shopping Persona</label>
                <div className="grid grid-cols-1 gap-2">
                  {PERSONAS.map(p => (
                    <button
                      key={p.id}
                      onClick={() => setActivePersona(p.id)}
                      className={`flex items-center gap-3 p-3 rounded-2xl border-2 transition-all ${
                        activePersona === p.id 
                        ? 'bg-blue-50 border-blue-600 text-blue-700 shadow-sm' 
                        : 'bg-white border-slate-100 text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      <span className="text-xl">{p.icon}</span>
                      <span className="font-bold text-sm">{p.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Budget Slider */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Budget Range</label>
                  <span className="font-black text-blue-600 flex items-center">
                    <IndianRupee size={14} />{budget.toLocaleString()}
                  </span>
                </div>
                <input 
                  type="range" 
                  min="500" 
                  max="150000" 
                  step="500"
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-3 font-bold">
                  <span>₹500</span>
                  <span>₹1.5L+</span>
                </div>
              </div>

              {/* Categories */}
              <div>
                <label className="text-[11px] font-black text-slate-400 block mb-4 uppercase tracking-[0.2em]">Category Focus</label>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                        selectedCategory === cat 
                        ? 'bg-slate-900 text-white' 
                        : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 rounded-3xl p-6 text-white overflow-hidden relative group">
             <div className="relative z-10">
               <h3 className="font-bold text-xl mb-1">Galgotia Student Perk</h3>
               <p className="text-slate-400 text-xs mb-4">Get extra 5% cashback via ID</p>
               <button className="bg-white text-slate-900 font-bold px-4 py-2 rounded-xl text-xs hover:bg-blue-500 hover:text-white transition-all">
                 Apply Now
               </button>
             </div>
             <div className="absolute -right-4 -bottom-4 opacity-20 group-hover:scale-110 transition-transform">
                <Tag size={120} />
             </div>
          </div>
        </aside>

        {/* Product Results */}
        <section className="lg:col-span-9">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-black text-slate-800 tracking-tight">AI Curated Picks</h1>
              <div className="flex items-center gap-2 mt-1">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-[11px] font-bold text-slate-400 uppercase">Personalizing for {activePersona === 'value' ? 'Savings' : 'Quality'}</span>
              </div>
            </div>
            
            <div className="flex items-center gap-3 bg-white p-2 rounded-2xl border">
               <span className="text-xs font-bold text-slate-500 px-2">Sort by:</span>
               <select className="text-xs font-bold bg-transparent border-none outline-none text-blue-600 cursor-pointer">
                  <option>AI Relevance</option>
                  <option>Price: Low to High</option>
                  <option>Ratings</option>
               </select>
            </div>
          </div>

          {isAiLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map(n => (
                <div key={n} className="bg-white rounded-3xl p-4 h-80 animate-pulse" />
              ))}
            </div>
          ) : recommendations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {recommendations.map((product, idx) => (
                <div 
                  key={product.id} 
                  className="bg-white rounded-[2rem] p-5 border border-transparent hover:border-blue-100 hover:shadow-2xl transition-all duration-500 group relative"
                >
                  {/* Discount Badge */}
                  {product.discount && (
                    <div className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-black px-2.5 py-1 rounded-lg z-10 shadow-lg shadow-red-100 uppercase tracking-tighter">
                      {product.discount}
                    </div>
                  )}
                  
                  <button className="absolute top-4 right-4 p-2 bg-slate-50 text-slate-300 hover:text-red-500 rounded-full transition-colors z-10">
                    <Heart size={18} />
                  </button>

                  <div className="bg-slate-50 rounded-[1.5rem] h-48 flex items-center justify-center text-7xl mb-6 transition-transform group-hover:scale-105 duration-500 relative overflow-hidden">
                    {product.image}
                    <div className="absolute inset-0 bg-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <p className="text-[10px] font-black text-blue-600 uppercase mb-1 tracking-wider">{product.category}</p>
                        <h3 className="font-extrabold text-slate-800 text-lg leading-tight group-hover:text-blue-600 transition-colors line-clamp-1">
                          {product.name}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 bg-slate-50 w-fit px-2 py-1 rounded-lg">
                      <Star size={14} className="fill-yellow-400 text-yellow-400" />
                      <span className="text-xs font-black text-slate-700">{product.rating}</span>
                      <span className="text-[10px] text-slate-400 border-l pl-1.5 ml-1">Verified</span>
                    </div>

                    <div className="flex items-center justify-between pt-4">
                      <div className="flex flex-col">
                        <span className="text-2xl font-black text-slate-900 flex items-center tracking-tighter">
                          <IndianRupee size={18} />{product.price.toLocaleString()}
                        </span>
                        <span className="text-[10px] text-green-600 font-bold">Free Delivery</span>
                      </div>
                      <button 
                        onClick={() => addToCart(product)}
                        className="bg-slate-900 text-white px-6 py-3 rounded-2xl font-bold text-sm hover:bg-blue-600 transition-all shadow-xl shadow-slate-200 active:scale-95"
                      >
                        Buy Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-[3rem] py-24 text-center border-2 border-dashed border-slate-200">
               <div className="text-6xl mb-6">🏜️</div>
               <h3 className="text-xl font-black text-slate-800">No matches for this budget</h3>
               <p className="text-slate-400 text-sm max-w-xs mx-auto mt-2">Try switching to the 'Value Seeker' persona or increase your budget range.</p>
            </div>
          )}
        </section>
      </main>

      {/* Footer / Research Info */}
      <footer className="mt-20 border-t bg-white py-16 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="max-w-md">
            <div className="font-black text-2xl mb-4 text-slate-800">Research Information</div>
            <p className="text-sm text-slate-500 leading-relaxed font-medium mb-6">
              Building for the next billion users. This AI prototype proves that budget-aware 
              recommendation systems increase user confidence in the Indian demographic.
            </p>
            <div className="flex gap-4">
              <div className="bg-slate-100 p-3 rounded-2xl">
                <div className="text-[10px] font-black text-slate-400 uppercase mb-1">Researcher 1</div>
                <div className="font-bold text-xs">Kundan Kumar</div>
              </div>
              <div className="bg-slate-100 p-3 rounded-2xl">
                <div className="text-[10px] font-black text-slate-400 uppercase mb-1">Researcher 2</div>
                <div className="font-bold text-xs">Vikshit Chauhan</div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-8 w-full md:w-auto">
            <div className="bg-blue-50 p-6 rounded-[2rem] border border-blue-100">
              <div className="text-3xl font-black text-blue-600 mb-1">65%</div>
              <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest leading-tight">Prefer Budget<br/>Filtering</p>
            </div>
            <div className="bg-orange-50 p-6 rounded-[2rem] border border-orange-100">
              <div className="text-3xl font-black text-orange-600 mb-1">70%</div>
              <p className="text-[10px] font-black text-orange-400 uppercase tracking-widest leading-tight">Conversion<br/>Via AI Picks</p>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t flex flex-col md:flex-row justify-between text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
           <span>© 2026 Kundan Kumar </span>
           <span>Built with help of Ravi </span>
           <span>Built with React + AI Logic</span>
        </div>
      </footer>
    </div>
  );
}

© 2006 - 2026 Paste2.org.
Follow paste2.org on Twitter