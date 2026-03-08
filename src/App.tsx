import React, { useState, useEffect, useMemo } from 'react';
import { 
  ShoppingBag, 
  Search, 
  ChevronRight, 
  Plus, 
  Minus, 
  X, 
  Moon, 
  Star,
  Clock,
  MapPin,
  Phone,
  Info,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MENU_DATA, MenuItem } from './data/menu';
import { getDishImage, getDishDescription } from './services/gemini';

// --- Components ---

const Navbar = ({ cartCount, onOpenCart }: { cartCount: number, onOpenCart: () => void }) => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
    <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center text-white">
          <Moon size={20} fill="currentColor" />
        </div>
        <div>
          <h1 className="font-serif text-xl font-bold text-stone-800 leading-none">Warong Bistro</h1>
          <p className="text-[10px] uppercase tracking-widest text-stone-500 font-medium">Iftar Ramadhan 2026</p>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <button 
          onClick={onOpenCart}
          className="relative p-2 text-stone-600 hover:text-emerald-600 transition-colors"
        >
          <ShoppingBag size={24} />
          {cartCount > 0 && (
            <span className="absolute top-0 right-0 w-5 h-5 bg-emerald-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </div>
  </nav>
);

interface CategoryPillProps {
  key?: React.Key;
  name: string;
  active: boolean;
  onClick: () => void;
}

const CategoryPill = ({ name, active, onClick }: CategoryPillProps) => (
  <button
    onClick={onClick}
    className={`px-6 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
      active 
        ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200' 
        : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
    }`}
  >
    {name}
  </button>
);

interface FoodCardProps {
  key?: React.Key;
  item: MenuItem;
  onAdd: (item: MenuItem) => void;
}

const FoodCard = ({ item, onAdd }: FoodCardProps) => {
  const [image, setImage] = useState<string>(`https://picsum.photos/seed/${item.id}/800/600`);
  const [desc, setDesc] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      const [imgUrl, description] = await Promise.all([
        getDishImage(item.name),
        getDishDescription(item.name)
      ]);
      setImage(imgUrl);
      setDesc(description);
      setLoading(false);
    };
    fetchDetails();
  }, [item.name]);

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group bg-white rounded-3xl overflow-hidden border border-stone-100 hover:shadow-xl transition-all duration-300"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={image} 
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm">
          <span className="text-emerald-700 font-bold text-sm">RM{item.price.toFixed(2)}</span>
          {item.unit && <span className="text-stone-400 text-[10px] ml-1">/{item.unit}</span>}
        </div>
      </div>
      
      <div className="p-5">
        <div className="mb-1">
          <span className="text-[10px] uppercase tracking-wider text-emerald-600 font-bold">{item.category}</span>
        </div>
        <h3 className="font-serif text-lg font-bold text-stone-800 mb-2 leading-tight group-hover:text-emerald-700 transition-colors">
          {item.name}
        </h3>
        <p className="text-stone-500 text-xs line-clamp-2 mb-4 min-h-[2rem]">
          {loading ? "Discovering flavors..." : desc}
        </p>
        
        <button 
          onClick={() => onAdd(item)}
          className="w-full py-3 bg-stone-900 text-white rounded-2xl flex items-center justify-center gap-2 hover:bg-emerald-600 transition-colors group/btn"
        >
          <Plus size={18} className="group-hover/btn:rotate-90 transition-transform" />
          <span className="text-sm font-bold">Add to Cart</span>
        </button>
      </div>
    </motion.div>
  );
};

const CartDrawer = ({ 
  isOpen, 
  onClose, 
  items, 
  onUpdateQty, 
  onRemove 
}: { 
  isOpen: boolean, 
  onClose: () => void, 
  items: { item: MenuItem, qty: number }[],
  onUpdateQty: (id: string, delta: number) => void,
  onRemove: (id: string) => void
}) => {
  const total = items.reduce((sum, i) => sum + (i.item.price * i.qty), 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-stone-50 z-[70] shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b border-stone-200 bg-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag className="text-emerald-600" />
                <h2 className="font-serif text-xl font-bold text-stone-800">Your Order</h2>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-stone-100 rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-stone-400 space-y-4">
                  <ShoppingBag size={64} strokeWidth={1} />
                  <p className="font-medium">Your cart is empty</p>
                  <button 
                    onClick={onClose}
                    className="text-emerald-600 font-bold text-sm hover:underline"
                  >
                    Browse Menu
                  </button>
                </div>
              ) : (
                items.map(({ item, qty }) => (
                  <div key={item.id} className="bg-white p-4 rounded-2xl border border-stone-100 flex gap-4">
                    <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                      <img 
                        src={`https://picsum.photos/seed/${item.id}/200/200`} 
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-bold text-stone-800 text-sm leading-tight">{item.name}</h4>
                        <button onClick={() => onRemove(item.id)} className="text-stone-300 hover:text-red-500">
                          <X size={16} />
                        </button>
                      </div>
                      <p className="text-emerald-600 font-bold text-sm mb-3">RM{(item.price * qty).toFixed(2)}</p>
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => onUpdateQty(item.id, -1)}
                          className="w-8 h-8 rounded-full border border-stone-200 flex items-center justify-center hover:bg-stone-50"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="font-bold text-stone-700 w-4 text-center">{qty}</span>
                        <button 
                          onClick={() => onUpdateQty(item.id, 1)}
                          className="w-8 h-8 rounded-full border border-stone-200 flex items-center justify-center hover:bg-stone-50"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 bg-white border-t border-stone-200 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-stone-500 font-medium">Subtotal</span>
                  <span className="text-xl font-bold text-stone-800">RM{total.toFixed(2)}</span>
                </div>
                <button className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold shadow-lg shadow-emerald-100 hover:bg-emerald-700 transition-all flex items-center justify-center gap-2">
                  Checkout Now
                  <ChevronRight size={20} />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// --- Main App ---

export default function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<{ item: MenuItem, qty: number }[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(MENU_DATA.map(item => item.category)));
    return ['All', ...cats];
  }, []);

  const filteredMenu = useMemo(() => {
    return MENU_DATA.filter(item => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.item.id === item.id);
      if (existing) {
        return prev.map(i => i.item.id === item.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { item, qty: 1 }];
    });
  };

  const updateQty = (id: string, delta: number) => {
    setCart(prev => prev.map(i => {
      if (i.item.id === id) {
        const newQty = Math.max(1, i.qty + delta);
        return { ...i, qty: newQty };
      }
      return i;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(i => i.item.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#FDFCF9] font-sans text-stone-800">
      <Navbar cartCount={cart.reduce((s, i) => s + i.qty, 0)} onOpenCart={() => setIsCartOpen(true)} />
      
      <main className="pt-24 pb-12 px-4 max-w-7xl mx-auto">
        {/* Hero Section */}
        <section className="mb-12 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-widest mb-6"
          >
            <Star size={12} fill="currentColor" />
            Special Ramadhan Menu
            <Star size={12} fill="currentColor" />
          </motion.div>
          <h2 className="font-serif text-4xl md:text-6xl font-black text-stone-900 mb-4 leading-tight">
            Berbuka Puasa with <br />
            <span className="text-emerald-600 italic">Warong Bistro</span>
          </h2>
          <p className="text-stone-500 max-w-2xl mx-auto text-sm md:text-base">
            Experience the authentic taste of Kelantan and traditional Malaysian favorites. 
            Freshly prepared daily for your perfect Iftar.
          </p>
        </section>

        {/* Search & Filters */}
        <section className="mb-12 space-y-6">
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={20} />
            <input 
              type="text" 
              placeholder="Search for your favorite dish..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all shadow-sm"
            />
          </div>

          <div className="flex items-center gap-3 overflow-x-auto pb-4 no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 md:justify-center">
            {categories.map(cat => (
              <CategoryPill 
                key={cat} 
                name={cat} 
                active={activeCategory === cat} 
                onClick={() => setActiveCategory(cat)} 
              />
            ))}
          </div>
        </section>

        {/* Menu Grid */}
        <section>
          {filteredMenu.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredMenu.map(item => (
                  <FoodCard key={item.id} item={item} onAdd={addToCart} />
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4 text-stone-400">
                <Search size={32} />
              </div>
              <h3 className="text-xl font-bold text-stone-800">No dishes found</h3>
              <p className="text-stone-500">Try searching for something else or browse categories.</p>
            </div>
          )}
        </section>

        {/* Info Section */}
        <section className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-stone-200 pt-16">
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
              <Clock size={24} />
            </div>
            <div>
              <h4 className="font-bold text-stone-800 mb-1">Daily Prep</h4>
              <p className="text-sm text-stone-500 leading-relaxed">All meals are prepared fresh daily starting from 2:00 PM for peak freshness.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
              <MapPin size={24} />
            </div>
            <div>
              <h4 className="font-bold text-stone-800 mb-1">Location</h4>
              <p className="text-sm text-stone-500 leading-relaxed">Visit us at Warong Bistro. Check our social media for the exact location pin.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
              <Phone size={24} />
            </div>
            <div>
              <h4 className="font-bold text-stone-800 mb-1">Contact</h4>
              <p className="text-sm text-stone-500 leading-relaxed">WhatsApp us at 012-4935638 for bulk orders and delivery inquiries.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-stone-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h2 className="font-serif text-2xl font-bold mb-2">Warong Bistro</h2>
            <p className="text-stone-400 text-sm">Authentic Malaysian Iftar Experience</p>
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-stone-400 hover:text-white transition-colors">Facebook</a>
            <a href="#" className="text-stone-400 hover:text-white transition-colors">Instagram</a>
            <a href="#" className="text-stone-400 hover:text-white transition-colors">TikTok</a>
          </div>
          <div className="text-stone-500 text-xs">
            © 2026 Warong Bistro. All rights reserved.
          </div>
        </div>
      </footer>

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart}
        onUpdateQty={updateQty}
        onRemove={removeFromCart}
      />
    </div>
  );
}
