import React, { useState } from 'react';
import { UserPreferences } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft, Gift, Smile, Calendar, DollarSign, Leaf, Sparkles, Minus, Plus } from 'lucide-react';

interface QuizProps {
  onComplete: (prefs: UserPreferences) => void;
  onCancel: () => void;
}

const Quiz: React.FC<QuizProps> = ({ onComplete, onCancel }) => {
  const [step, setStep] = useState(0);
  const [prefs, setPrefs] = useState<UserPreferences>({
    interests: [],
    ecoFriendly: false,
    age: 25 // Default age for slider
  });

  const updatePref = (key: keyof UserPreferences, value: any) => {
    setPrefs(prev => ({ ...prev, [key]: value }));
  };

  const toggleInterest = (interest: string) => {
    const current = prefs.interests || [];
    if (current.includes(interest)) {
      updatePref('interests', current.filter(i => i !== interest));
    } else {
      updatePref('interests', [...current, interest]);
    }
  };

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 }
  };

  const relations = [
    { label: 'Friend', emoji: '👋' },
    { label: 'Partner', emoji: '❤️' },
    { label: 'Parent', emoji: '👪' },
    { label: 'Child', emoji: '🧸' },
    { label: 'Sibling', emoji: '👯' },
    { label: 'Colleague', emoji: '💼' }
  ];

  const genderOptions = [
    { label: 'Female', emoji: '👩' },
    { label: 'Male', emoji: '👨' },
    { label: 'Non-binary', emoji: '🌈' },
    { label: 'Any', emoji: '✨' }
  ];

  const occasions = [
    { label: 'Birthday', emoji: '🎂' },
    { label: 'Anniversary', emoji: '🥂' },
    { label: 'Diwali', emoji: '🪔' },
    { label: 'Rakhi', emoji: '🧵' },
    { label: 'Wedding', emoji: '💍' },
    { label: 'Just Because', emoji: '✨' },
    { label: 'Housewarming', emoji: '🏡' },
    { label: 'Valentine\'s', emoji: '💘' }
  ];

  const interestsList = [
    { label: 'Tech', emoji: '📱' },
    { label: 'Reading', emoji: '📚' },
    { label: 'Cooking', emoji: '🍳' },
    { label: 'Travel', emoji: '✈️' },
    { label: 'Fitness', emoji: '🏋️' },
    { label: 'Gaming', emoji: '🎮' },
    { label: 'Art', emoji: '🎨' },
    { label: 'Music', emoji: '🎧' },
    { label: 'Fashion', emoji: '👗' },
    { label: 'Home Decor', emoji: '🛋️' },
    { label: 'Gardening', emoji: '🌱' },
    { label: 'DIY', emoji: '🔨' },
    { label: 'Wellness', emoji: '🧘' },
    { label: 'Movies', emoji: '🎬' },
    { label: 'Foodie', emoji: '🍔' }
  ];

  const budgets = [
      { label: 'Under ₹500', emoji: '💵' },
      { label: '₹500-₹2k', emoji: '💴' },
      { label: '₹2k-₹5k', emoji: '💶' },
      { label: '₹5k+', emoji: '💎' }
  ];

  const moods = [
      { label: 'Funny', emoji: '😂' },
      { label: 'Sentimental', emoji: '🥰' },
      { label: 'Practical', emoji: '🎒' },
      { label: 'Luxury', emoji: '🤵' },
      { label: 'Creative', emoji: '🖌️' },
      { label: 'Romantic', emoji: '🌹' }
  ];

  const steps = [
    {
      title: "Who is this for?",
      subtitle: "Tell us about the lucky person",
      icon: <Gift className="text-purple-500" size={32} />,
      content: (
        <div className="space-y-6">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-2 sm:grid-cols-3 gap-4"
          >
            {relations.map(rel => (
              <motion.button
                key={rel.label}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => { updatePref('recipientRelation', rel.label); }}
                className={`p-4 rounded-2xl border transition-all flex flex-col items-center justify-center gap-2 group shadow-sm ${
                    prefs.recipientRelation === rel.label 
                    ? 'border-purple-400 bg-purple-50 ring-2 ring-purple-200' 
                    : 'border-gray-200 bg-white hover:border-purple-200 hover:shadow-md'
                }`}
              >
                <span className="text-4xl block filter drop-shadow-sm">{rel.emoji}</span>
                <span className={`font-bold text-sm ${prefs.recipientRelation === rel.label ? 'text-purple-900' : 'text-gray-700'}`}>{rel.label}</span>
              </motion.button>
            ))}
          </motion.div>
          
          <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.5 }}
             className="space-y-6"
          >
            {/* Gender Section */}
            <div className="bg-white/50 p-6 rounded-3xl border border-white/60 shadow-sm">
                <label className="block text-sm font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <span className="bg-purple-100 p-1 rounded text-purple-600">⚧</span> Gender
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {genderOptions.map((opt) => (
                        <button
                            key={opt.label}
                            onClick={() => updatePref('gender', opt.label)}
                            className={`p-3 rounded-2xl border transition-all flex flex-col items-center gap-2 ${
                                prefs.gender === opt.label
                                ? 'bg-purple-600 text-white shadow-lg shadow-purple-200 border-purple-600 transform scale-105'
                                : 'bg-white text-gray-600 border-gray-200 hover:border-purple-300 hover:bg-purple-50'
                            }`}
                        >
                            <span className="text-2xl">{opt.emoji}</span>
                            <span className="font-bold text-sm">{opt.label}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Age Section */}
            <div className="bg-white/50 p-6 rounded-3xl border border-white/60 shadow-sm">
                 <label className="block text-sm font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <span className="bg-pink-100 p-1 rounded text-pink-600">🎂</span> Age
                </label>
                <div className="flex flex-col sm:flex-row items-center gap-6">
                    <div className="flex-1 w-full">
                        <input 
                            type="range" 
                            min="1" 
                            max="100" 
                            value={prefs.age || 25} 
                            onChange={(e) => updatePref('age', parseInt(e.target.value))}
                            className="w-full h-4 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600 hover:accent-purple-500 transition-all"
                        />
                        <div className="flex justify-between text-xs text-gray-400 font-bold mt-2 px-1 uppercase tracking-wide">
                            <span>Baby</span>
                            <span>Teen</span>
                            <span>Adult</span>
                            <span>Senior</span>
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-3 bg-white p-2 rounded-2xl shadow-sm border border-gray-200">
                        <button 
                            onClick={() => updatePref('age', Math.max(1, (prefs.age || 25) - 1))}
                            className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-50 text-gray-600 hover:bg-gray-100 hover:text-purple-600 transition-colors"
                        >
                            <Minus size={16} strokeWidth={3} />
                        </button>
                        <div className="w-12 text-center">
                            <span className="text-2xl font-bold text-purple-600">{prefs.age || 25}</span>
                        </div>
                        <button 
                             onClick={() => updatePref('age', Math.min(100, (prefs.age || 25) + 1))}
                             className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-50 text-gray-600 hover:bg-gray-100 hover:text-purple-600 transition-colors"
                        >
                            <Plus size={16} strokeWidth={3} />
                        </button>
                    </div>
                </div>
            </div>
          </motion.div>
        </div>
      )
    },
    {
      title: "What's the occasion?",
      subtitle: "Is it a special day?",
      icon: <Calendar className="text-pink-500" size={32} />,
      content: (
        <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-2 sm:grid-cols-4 gap-4"
        >
          {occasions.map(occ => (
            <motion.button
              key={occ.label}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => updatePref('occasion', occ.label)}
              className={`p-4 rounded-2xl border transition-all flex flex-col items-center justify-center gap-2 group h-36 shadow-sm ${
                  prefs.occasion === occ.label 
                  ? 'border-pink-400 bg-pink-50 ring-2 ring-pink-200' 
                  : 'border-gray-200 bg-white hover:border-pink-200 hover:shadow-md'
              }`}
            >
              <span className="text-4xl mb-2 filter drop-shadow-sm">{occ.emoji}</span>
              <span className={`font-bold text-sm text-center leading-tight ${prefs.occasion === occ.label ? 'text-pink-900' : 'text-gray-700'}`}>
                {occ.label}
              </span>
            </motion.button>
          ))}
        </motion.div>
      )
    },
    {
      title: "What do they love?",
      subtitle: "Pick at least 3 topics",
      icon: <Smile className="text-yellow-500" size={32} />,
      content: (
        <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="flex flex-wrap gap-3 justify-center"
        >
          {interestsList.map(item => (
            <motion.button
              key={item.label}
              variants={itemVariants}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => toggleInterest(item.label)}
              className={`px-5 py-3 rounded-full border transition-all text-sm font-bold flex items-center gap-2 shadow-sm ${
                  prefs.interests?.includes(item.label) 
                  ? 'bg-yellow-50 border-yellow-400 text-yellow-900 ring-2 ring-yellow-200' 
                  : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-yellow-300'
              }`}
            >
              <span className="text-lg">{item.emoji}</span>
              {item.label}
            </motion.button>
          ))}
        </motion.div>
      )
    },
    {
      title: "Budget & Vibe",
      subtitle: "Almost there!",
      icon: <DollarSign className="text-green-500" size={32} />,
      content: (
        <div className="space-y-8">
          <motion.div variants={containerVariants} initial="hidden" animate="show">
            <label className="block text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
                <span className="bg-green-100 p-1 rounded text-green-700"><DollarSign size={16}/></span> Budget Range
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
               {budgets.map(b => (
                 <motion.button
                    key={b.label}
                    variants={itemVariants}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => updatePref('budget', b.label)}
                    className={`p-3 rounded-xl border transition-all flex flex-col items-center gap-1 shadow-sm ${
                        prefs.budget === b.label 
                        ? 'border-green-400 bg-green-50 text-green-900 ring-2 ring-green-200' 
                        : 'border-gray-200 bg-white text-gray-700 hover:border-green-300 hover:shadow-md'
                    }`}
                 >
                    <span className="text-2xl">{b.emoji}</span>
                    <span className="font-bold text-sm">{b.label}</span>
                 </motion.button>
               ))}
            </div>
          </motion.div>
          
          <motion.div variants={containerVariants} initial="hidden" animate="show">
            <label className="block text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
                <span className="bg-blue-100 p-1 rounded text-blue-700"><Sparkles size={16}/></span> Mood / Vibe
            </label>
            <div className="grid grid-cols-3 gap-3">
               {moods.map(m => (
                 <motion.button
                    key={m.label}
                    variants={itemVariants}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => updatePref('mood', m.label)}
                    className={`p-3 rounded-xl border transition-all flex flex-col items-center gap-1 shadow-sm ${
                        prefs.mood === m.label 
                        ? 'border-blue-400 bg-blue-50 text-blue-900 ring-2 ring-blue-200' 
                        : 'border-gray-200 bg-white text-gray-700 hover:border-blue-300 hover:shadow-md'
                    }`}
                 >
                    <span className="text-2xl">{m.emoji}</span>
                    <span className="font-bold text-xs sm:text-sm">{m.label}</span>
                 </motion.button>
               ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className={`flex items-center gap-4 p-4 rounded-2xl border cursor-pointer transition-all shadow-sm ${
                prefs.ecoFriendly 
                ? 'bg-emerald-50 border-emerald-400 ring-2 ring-emerald-100' 
                : 'bg-white border-gray-200 hover:border-emerald-300 hover:shadow-md'
            }`}
            onClick={() => updatePref('ecoFriendly', !prefs.ecoFriendly)}
          >
             <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${prefs.ecoFriendly ? 'bg-emerald-500 text-white shadow-lg' : 'bg-gray-100 text-gray-400'}`}>
                <Leaf size={24} />
             </div>
             <div className="flex-1">
                 <span className={`block font-bold ${prefs.ecoFriendly ? 'text-emerald-900' : 'text-gray-800'}`}>Eco-Friendly Mode</span>
                 <span className="text-xs text-gray-500">Prioritize handmade & sustainable gifts.</span>
             </div>
             <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${prefs.ecoFriendly ? 'border-emerald-500 bg-emerald-500' : 'border-gray-300'}`}>
                {prefs.ecoFriendly && <motion.div layoutId="check" className="w-2 h-2 bg-white rounded-full" />}
             </div>
          </motion.div>
        </div>
      )
    }
  ];

  const currentStepData = steps[step];
  const isLastStep = step === steps.length - 1;

  const canProceed = () => {
      if (step === 0) return prefs.recipientRelation && prefs.age && prefs.gender;
      if (step === 1) return prefs.occasion;
      if (step === 2) return prefs.interests && prefs.interests.length > 0;
      if (step === 3) return prefs.budget && prefs.mood;
      return true;
  };

  return (
    <div className="max-w-2xl mx-auto w-full">
      <div className="mb-6 flex items-center justify-between">
         <button onClick={onCancel} className="text-gray-500 hover:text-gray-800 font-bold text-sm bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm hover:shadow-md transition-all border border-white/50">
            Cancel
         </button>
         <div className="flex gap-2">
            {steps.map((_, i) => (
                <div 
                    key={i} 
                    className={`h-2.5 rounded-full transition-all duration-500 ${
                        i === step ? 'w-8 bg-indigo-500 shadow-sm' : 
                        i < step ? 'w-2.5 bg-indigo-300' : 'w-2.5 bg-gray-200/50'
                    }`} 
                />
            ))}
         </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
            key={step}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
            className="bg-white/80 backdrop-blur-md rounded-[2.5rem] shadow-xl shadow-indigo-100 p-6 sm:p-10 min-h-[500px] flex flex-col relative overflow-hidden border border-white/60"
        >
            <div className="mb-8 text-center sm:text-left">
                <div className="inline-flex items-center justify-center p-4 bg-indigo-50 rounded-2xl text-indigo-600 mb-4 shadow-sm">
                    {currentStepData.icon}
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-1 tracking-tight">{currentStepData.title}</h2>
                {currentStepData.subtitle && <p className="text-lg text-gray-500 font-medium">{currentStepData.subtitle}</p>}
            </div>

            <div className="flex-1">
                {currentStepData.content}
            </div>

            <div className="flex justify-between mt-10 pt-6 border-t border-gray-100">
                <button 
                    onClick={prevStep} 
                    disabled={step === 0}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${
                        step === 0 
                        ? 'text-gray-300 cursor-not-allowed opacity-0' 
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                    }`}
                >
                    <ArrowLeft size={20} /> Back
                </button>
                
                <button 
                    onClick={isLastStep ? () => onComplete(prefs) : nextStep} 
                    disabled={!canProceed()}
                    className={`flex items-center gap-2 px-10 py-4 rounded-xl font-bold text-white shadow-lg transition-all transform active:scale-95 ${
                        !canProceed() 
                        ? 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none' 
                        : 'bg-gray-900 hover:bg-black shadow-indigo-200 hover:shadow-xl'
                    }`}
                >
                    {isLastStep ? 'Reveal Gifts!' : 'Next'} 
                    {!isLastStep && <ArrowRight size={20} />}
                    {isLastStep && <Gift size={20} />}
                </button>
            </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Quiz;