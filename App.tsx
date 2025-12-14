import React, { useState, useEffect } from 'react';
import { 
  Gift, 
  Search, 
  Heart, 
  Zap, 
  Sparkles, 
  Home as HomeIcon, 
  Menu,
  X,
  RefreshCw,
  ShoppingBag,
  Star
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Quiz from './components/Quiz';
import GiftCard from './components/GiftCard';
import { AppView, GiftSuggestion, UserPreferences } from './types';
import { generateGiftSuggestions } from './services/geminiService';

interface CategoryTileProps {
  name: string;
  emoji: string;
  colorClass: string;
  delay: number;
  onClick: () => void;
}

const CategoryTile: React.FC<CategoryTileProps> = ({ name, emoji, colorClass, delay, onClick }) => (
  <motion.button
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: delay * 0.1, type: "spring" }}
    whileHover={{ y: -8, scale: 1.02 }}
    whileTap={{ scale: 0.95 }}
    onClick={onClick}
    className={`relative h-40 rounded-3xl p-6 flex flex-col justify-between items-start text-left shadow-lg hover:shadow-xl transition-all overflow-hidden group ${colorClass}`}
  >
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity transform scale-150 rotate-12">
          <Gift size={80} />
      </div>
      <span className="text-4xl filter drop-shadow-sm group-hover:scale-110 transition-transform duration-300">{emoji}</span>
      <div>
          <span className="block font-bold text-lg text-gray-900/90">{name}</span>
          <span className="text-xs font-semibold uppercase tracking-wider opacity-60">Explore</span>
      </div>
  </motion.button>
);

const LoadingScreen = () => (
  <div className="flex flex-col items-center justify-center min-h-[60vh]">
    <div className="relative mb-8">
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
        className="relative z-10 text-indigo-500"
      >
        <Gift size={64} />
      </motion.div>
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="absolute inset-0 bg-indigo-200 rounded-full blur-xl z-0"
      />
      <motion.div
          className="absolute -top-4 -right-4 text-yellow-400"
          animate={{ y: [-5, 5, -5], rotate: [0, 10, -10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
      >
          <Sparkles size={32} fill="currentColor" />
      </motion.div>
    </div>
    <h3 className="text-2xl font-bold text-gray-800 animate-pulse mb-2">Consulting the Gift Spirits...</h3>
    <p className="text-gray-500 font-medium">Analyzing preferences • Checking trends • Wrapping ideas</p>
  </div>
);

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.HOME);
  const [wishlist, setWishlist] = useState<GiftSuggestion[]>([]);
  const [suggestions, setSuggestions] = useState<GiftSuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentPrefs, setCurrentPrefs] = useState<UserPreferences | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('giftGenieWishlist');
    if (saved) {
      setWishlist(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('giftGenieWishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = (gift: GiftSuggestion) => {
    if (wishlist.some(g => g.name === gift.name)) {
      setWishlist(prev => prev.filter(g => g.name !== gift.name));
    } else {
      setWishlist(prev => [...prev, gift]);
    }
  };

  const handleQuizComplete = async (prefs: UserPreferences) => {
    setLoading(true);
    setCurrentPrefs(prefs);
    setView(AppView.RESULTS);
    const results = await generateGiftSuggestions(prefs);
    setSuggestions(results);
    setLoading(false);
  };

  const handleEmergency = async () => {
    setLoading(true);
    setView(AppView.RESULTS);
    const emergencyPrefs: UserPreferences = {
        budget: 'Flexible',
        gender: 'Any',
        recipientRelation: 'Someone Special'
    };
    setCurrentPrefs(emergencyPrefs);
    const results = await generateGiftSuggestions(emergencyPrefs, true);
    setSuggestions(results);
    setLoading(false);
  };

  const refreshSuggestions = async () => {
      if(currentPrefs) {
          setLoading(true);
          const results = await generateGiftSuggestions(currentPrefs, view === AppView.EMERGENCY);
          setSuggestions(results);
          setLoading(false);
      }
  }

  // --- Views ---

  const renderHome = () => (
    <div className="max-w-6xl mx-auto px-4 py-8 pb-24">
      {/* Hero Section */}
      <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-10">
         <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center md:text-left z-10"
         >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm text-indigo-600 font-bold text-sm mb-6 border border-indigo-50">
                <Sparkles size={16} /> #1 AI Gift Assistant
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-800 mb-6 leading-[1.1] tracking-tight">
               Perfect Gifts,<br/>
               <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">Zero Stress.</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed">
               Describe the person, and our AI will find the most thoughtful, personalized gifts in seconds.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
               <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setView(AppView.QUIZ)}
                  className="px-8 py-4 bg-gray-900 text-white rounded-full font-bold text-lg shadow-lg shadow-indigo-200 flex items-center justify-center gap-2"
               >
                  <Sparkles className="text-yellow-300" /> Start Gift Quiz
               </motion.button>
               <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleEmergency}
                  className="px-8 py-4 bg-white text-rose-500 border border-rose-100 rounded-full font-bold text-lg shadow-lg shadow-rose-100 flex items-center justify-center gap-2 hover:bg-rose-50"
               >
                  <Zap /> Emergency Mode
               </motion.button>
            </div>
         </motion.div>
         
         <motion.div 
            className="flex-1 relative flex justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
         >
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-200 to-pink-200 rounded-full blur-3xl opacity-50 animate-pulse" />
            <div className="relative w-80 h-80 md:w-96 md:h-96 animate-float">
                {/* Mascot Representation */}
                <div className="w-full h-full bg-white/40 backdrop-blur-sm rounded-[3rem] border border-white/50 shadow-2xl flex items-center justify-center relative overflow-hidden">
                    <span className="text-[10rem]">🧞‍♂️</span>
                    <motion.div 
                        animate={{ y: [-10, 10, -10] }}
                        transition={{ repeat: Infinity, duration: 4 }}
                        className="absolute top-10 right-10 text-6xl drop-shadow-md"
                    >
                        🎁
                    </motion.div>
                     <motion.div 
                        animate={{ y: [10, -10, 10] }}
                        transition={{ repeat: Infinity, duration: 5 }}
                        className="absolute bottom-10 left-10 text-5xl drop-shadow-md"
                    >
                        ✨
                    </motion.div>
                </div>
            </div>
         </motion.div>
      </div>

      {/* Categories Grid */}
      <div className="mb-20">
        <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-800">Explore by Category</h2>
            <button className="text-indigo-600 font-bold hover:underline">View All</button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
           {[
             { name: 'For Her', emoji: '👩', color: 'bg-gradient-to-br from-pink-100 to-rose-50' },
             { name: 'For Him', emoji: '👨', color: 'bg-gradient-to-br from-blue-100 to-sky-50' },
             { name: 'Kids', emoji: '🧸', color: 'bg-gradient-to-br from-yellow-100 to-amber-50' },
             { name: 'Parents', emoji: '👓', color: 'bg-gradient-to-br from-purple-100 to-violet-50' },
             { name: 'Techie', emoji: '📱', color: 'bg-gradient-to-br from-gray-100 to-slate-50' },
             { name: 'Foodie', emoji: '🍔', color: 'bg-gradient-to-br from-orange-100 to-red-50' },
             { name: 'Eco', emoji: '🌿', color: 'bg-gradient-to-br from-emerald-100 to-green-50' },
             { name: 'Budget', emoji: '💰', color: 'bg-gradient-to-br from-teal-100 to-cyan-50' },
           ].map((cat, i) => (
             <CategoryTile 
                key={cat.name} 
                name={cat.name} 
                emoji={cat.emoji} 
                colorClass={cat.color} 
                delay={i} 
                onClick={() => setView(AppView.QUIZ)} 
             />
           ))}
        </div>
      </div>

      {/* Trending / USP Section */}
      <div className="grid md:grid-cols-3 gap-6">
          <motion.div 
             whileHover={{ y: -5 }}
             className="md:col-span-2 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-[2.5rem] p-8 md:p-12 text-white relative overflow-hidden shadow-2xl shadow-indigo-200"
          >
             <div className="relative z-10 max-w-lg">
                <div className="flex items-center gap-2 mb-4">
                    <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-sm font-bold border border-white/20">🔥 Trending Now</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold mb-4">Top 10 Gifts of the Month</h3>
                <p className="mb-8 opacity-90 text-lg">Curated by our AI based on social media trends and global bestseller lists.</p>
                <button onClick={() => setView(AppView.QUIZ)} className="bg-white text-indigo-600 px-8 py-3 rounded-full font-bold shadow-lg hover:bg-gray-50 transition-colors">See the List</button>
             </div>
             <div className="absolute top-0 right-0 w-64 h-full bg-gradient-to-l from-white/10 to-transparent"></div>
             <div className="absolute -bottom-10 -right-10 text-9xl opacity-20 rotate-12">🏆</div>
          </motion.div>

          <motion.div 
             whileHover={{ y: -5 }}
             className="bg-white rounded-[2.5rem] p-8 shadow-xl shadow-gray-100 border border-gray-50 flex flex-col justify-center"
          >
             <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                 <Heart className="text-red-500" fill="currentColor" /> Why People Love Us
             </h3>
             <div className="space-y-6">
                 <div className="flex items-start gap-4">
                     <div className="bg-green-100 p-2 rounded-xl text-green-600"><Sparkles size={18}/></div>
                     <div>
                         <h4 className="font-bold text-gray-900">Hyper-Personal</h4>
                         <p className="text-xs text-gray-500 mt-1">Learns from your choices.</p>
                     </div>
                 </div>
                 <div className="flex items-start gap-4">
                     <div className="bg-blue-100 p-2 rounded-xl text-blue-600"><Zap size={18}/></div>
                     <div>
                         <h4 className="font-bold text-gray-900">Instant Ideas</h4>
                         <p className="text-xs text-gray-500 mt-1">Perfect for last minute.</p>
                     </div>
                 </div>
             </div>
          </motion.div>
      </div>
    </div>
  );

  const renderResults = () => (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                    Handpicked for <span className="text-indigo-600 underline decoration-wavy decoration-indigo-300">{currentPrefs?.recipientRelation || 'You'}</span>
                </h2>
                <p className="text-gray-500 font-medium flex items-center gap-2">
                    <Sparkles size={16} className="text-yellow-500" />
                    AI Confidence Score: 98%
                </p>
            </motion.div>
            
            <div className="flex gap-3">
                <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={refreshSuggestions}
                    className="flex items-center gap-2 px-5 py-3 bg-white border border-gray-200 rounded-full text-gray-700 hover:bg-gray-50 font-bold shadow-sm"
                >
                    <RefreshCw size={18} /> Regenerate
                </motion.button>
                <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setView(AppView.QUIZ)}
                    className="flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-full font-bold shadow-lg shadow-gray-200"
                >
                    Start Over
                </motion.button>
            </div>
        </div>

        {loading ? (
           <LoadingScreen />
        ) : (
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
              {suggestions.map((gift, idx) => (
                  <GiftCard 
                    key={idx} 
                    gift={gift} 
                    index={idx}
                    isWishlisted={wishlist.some(g => g.name === gift.name)}
                    onToggleWishlist={toggleWishlist}
                  />
              ))}
           </div>
        )}
      </div>
  );

  const renderWishlist = () => (
      <div className="max-w-7xl mx-auto px-4 py-8 min-h-[80vh]">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 flex items-center gap-3">
             <div className="p-3 bg-red-100 rounded-2xl text-red-500">
                <Heart fill="currentColor" size={24} /> 
             </div>
             Your Wishlist
          </h2>
          {wishlist.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 bg-white/50 rounded-[3rem] border-2 border-dashed border-gray-200">
                  <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6 text-gray-400">
                     <Heart size={40} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">No favorites yet</h3>
                  <p className="text-gray-500 mb-8">Save items here to track ideas or compare later.</p>
                  <button onClick={() => setView(AppView.HOME)} className="px-8 py-3 bg-indigo-600 text-white rounded-full font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-colors">Start Browsing</button>
              </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {wishlist.map((gift, idx) => (
                    <GiftCard 
                        key={idx} 
                        gift={gift} 
                        index={idx}
                        isWishlisted={true}
                        onToggleWishlist={toggleWishlist}
                    />
                ))}
            </div>
          )}
      </div>
  );

  return (
    <div className="font-sans text-gray-800">
      {/* Navigation */}
      <nav className="glass-nav sticky top-0 z-50 border-b border-white/50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer group" onClick={() => setView(AppView.HOME)}>
             <div className="bg-gradient-to-tr from-indigo-500 to-purple-500 p-2.5 rounded-xl text-white shadow-lg shadow-indigo-200 group-hover:scale-110 transition-transform">
                <Gift size={24} />
             </div>
             <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 tracking-tight">GiftGenie</span>
          </div>

          <div className="hidden md:flex items-center gap-1 bg-gray-100/50 p-1.5 rounded-full border border-gray-200/50 backdrop-blur-sm">
            {[
                { id: AppView.HOME, label: 'Home', icon: HomeIcon },
                { id: AppView.QUIZ, label: 'Gift Quiz', icon: Sparkles },
                { id: AppView.WISHLIST, label: 'Wishlist', icon: Heart }
            ].map((item) => (
                <button 
                    key={item.id}
                    onClick={() => setView(item.id)} 
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm transition-all ${view === item.id ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900 hover:bg-white/50'}`}
                >
                    <item.icon size={16} className={view === item.id ? (item.id === AppView.WISHLIST ? 'text-red-500 fill-current' : 'text-indigo-500') : ''} />
                    {item.label}
                    {item.id === AppView.WISHLIST && wishlist.length > 0 && <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">{wishlist.length}</span>}
                </button>
            ))}
          </div>

          <button className="md:hidden p-2 rounded-xl bg-white shadow-sm text-gray-600" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
             {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
            {mobileMenuOpen && (
                <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="md:hidden bg-white/95 backdrop-blur-xl border-t border-gray-100 p-4 space-y-2 shadow-xl absolute w-full z-40"
                >
                    <button onClick={() => { setView(AppView.HOME); setMobileMenuOpen(false); }} className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-gray-50 font-bold text-gray-700"><HomeIcon size={20}/> Home</button>
                    <button onClick={() => { setView(AppView.QUIZ); setMobileMenuOpen(false); }} className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-gray-50 font-bold text-gray-700"><Sparkles size={20}/> Gift Quiz</button>
                    <button onClick={() => { setView(AppView.WISHLIST); setMobileMenuOpen(false); }} className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-gray-50 font-bold text-gray-700"><Heart size={20}/> Wishlist ({wishlist.length})</button>
                </motion.div>
            )}
        </AnimatePresence>
      </nav>

      {/* Main Content Area */}
      <main className="pt-6 min-h-screen">
         <AnimatePresence mode="wait">
             <motion.div 
                key={view}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
             >
                 {view === AppView.HOME && renderHome()}
                 {view === AppView.QUIZ && (
                     <div className="px-4 py-8">
                         <Quiz onComplete={handleQuizComplete} onCancel={() => setView(AppView.HOME)} />
                     </div>
                 )}
                 {view === AppView.RESULTS && renderResults()}
                 {view === AppView.WISHLIST && renderWishlist()}
             </motion.div>
         </AnimatePresence>
      </main>

    </div>
  );
};

export default App;