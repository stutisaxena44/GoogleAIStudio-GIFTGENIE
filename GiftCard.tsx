import React from 'react';
import { Heart, ExternalLink, ShoppingBag, Star, Search } from 'lucide-react';
import { GiftSuggestion } from '../types';
import { motion } from 'framer-motion';

interface GiftCardProps {
  gift: GiftSuggestion;
  onToggleWishlist: (gift: GiftSuggestion) => void;
  isWishlisted: boolean;
  index: number;
}

const GiftCard: React.FC<GiftCardProps> = ({ gift, onToggleWishlist, isWishlisted, index }) => {
  // Construct Indian shopping links
  const amazonLink = `https://www.amazon.in/s?k=${encodeURIComponent(gift.searchQuery)}`;
  const flipkartLink = `https://www.flipkart.com/search?q=${encodeURIComponent(gift.searchQuery)}`;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-[2rem] overflow-hidden shadow-xl shadow-indigo-100/50 hover:shadow-2xl hover:shadow-indigo-200 transition-all duration-300 flex flex-col h-full border border-gray-100 group p-6 relative"
    >
      {/* Top Row: Category & Wishlist */}
      <div className="flex justify-between items-start mb-4">
        <span className="bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border border-indigo-100">
          {gift.category}
        </span>
        <motion.button 
          whileTap={{ scale: 0.8 }}
          onClick={() => onToggleWishlist(gift)}
          className={`p-2.5 rounded-full shadow-sm transition-all duration-200 border ${isWishlisted ? 'bg-red-50 text-red-500 border-red-100' : 'bg-gray-50 text-gray-400 border-gray-100 hover:text-red-500 hover:bg-red-50'}`}
        >
          <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} />
        </motion.button>
      </div>

      {/* Title */}
      <h3 className="text-xl font-bold text-gray-900 leading-tight mb-2">{gift.name}</h3>

      {/* Rating & Price */}
      <div className="flex items-center gap-4 mb-5">
         <div className="flex items-center gap-1 text-yellow-400 text-sm">
            {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} fill="currentColor" className={i === 4 ? "opacity-50" : ""} />
            ))}
            <span className="text-gray-400 font-bold text-xs ml-1">4.8</span>
         </div>
         <div className="h-4 w-px bg-gray-200"></div>
         <span className="text-green-700 text-sm font-bold">
            {gift.priceRange}
         </span>
      </div>
      
      {/* Description */}
      <p className="text-gray-600 text-sm mb-6 leading-relaxed flex-1">
        {gift.description}
      </p>
      
      {/* AI Reason Box */}
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-4 mb-6 border border-indigo-100/50">
        <div className="flex items-start gap-3">
          <div className="p-1.5 bg-white rounded-full text-indigo-600 mt-0.5 shrink-0 shadow-sm">
              <ShoppingBag size={14} />
          </div>
          <p className="text-indigo-900/80 text-xs font-medium italic leading-relaxed">"{gift.reason}"</p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3 mt-auto">
          <motion.a 
          href={amazonLink} 
          target="_blank" 
          rel="noopener noreferrer"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-gray-900 hover:bg-black text-white text-sm font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg shadow-gray-200"
          >
          <span>Amazon</span>
          <ExternalLink size={14} />
          </motion.a>

          <motion.a 
          href={flipkartLink} 
          target="_blank" 
          rel="noopener noreferrer"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-sm font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors"
          >
          <span>Flipkart</span>
          <Search size={14} />
          </motion.a>
      </div>
    </motion.div>
  );
};

export default GiftCard;