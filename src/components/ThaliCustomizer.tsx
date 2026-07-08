import React, { useState } from 'react';
import { CheckCircle2, ShoppingBag, RotateCcw, Sparkles, Star, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ThaliCustomizerProps {
  darkMode: boolean;
  onAddCustomThaliToReservation: (thaliDetails: any) => void;
}

const CUSTOM_THALI_OPTIONS = {
  paneer: [
    { id: 'p1', name: 'Paneer Butter Masala', color: 'bg-amber-600' },
    { id: 'p2', name: 'Kadhai Paneer Special', color: 'bg-orange-600' },
    { id: 'p3', name: 'Shahi Kaju Paneer', color: 'bg-yellow-600' },
    { id: 'p4', name: 'Palak Paneer', color: 'bg-emerald-800' },
  ],
  seasonal: [
    { id: 's1', name: 'Veg Diwani Handi', color: 'bg-green-700' },
    { id: 's2', name: 'Dry Aloo Gobhi Adraki', color: 'bg-yellow-500' },
    { id: 's3', name: 'Baingan Bharta Dhaba Style', color: 'bg-purple-800' },
    { id: 's4', name: 'Bhindi Masala Fry', color: 'bg-green-600' },
  ],
  dal: [
    { id: 'd1', name: 'Dal Tadka Double Fry', color: 'bg-yellow-400' },
    { id: 'd2', name: 'Dal Makhani Slow-Cooked', color: 'bg-amber-800' },
    { id: 'd3', name: 'Gujarati Sweet Dal', color: 'bg-yellow-500' },
  ],
  rice: [
    { id: 'r1', name: 'Jeera Rice Basmati', color: 'bg-neutral-100' },
    { id: 'r2', name: 'Steamed Saffron Basmati', color: 'bg-yellow-100' },
    { id: 'r3', name: 'Veg Pulao with Peas', color: 'bg-neutral-50 border border-green-200' },
  ],
  breads: [
    { id: 'b1', name: 'Tandoori Butter Roti (3 Pcs)', desc: 'Whole wheat freshly baked' },
    { id: 'b2', name: 'Butter Garlic Naan (2 Pcs)', desc: 'Clay tandoor specialty' },
    { id: 'b3', name: 'Lachha Butter Paratha (2 Pcs)', desc: 'Flaky multi-layered paratha' },
    { id: 'b4', name: 'Missi Roti High Protein (3 Pcs)', desc: 'Gram flour herb flatbread' },
  ],
  desserts: [
    { id: 'ds1', name: 'Hot Gulab Jamun (2 Pcs)', color: 'bg-amber-900' },
    { id: 'ds2', name: 'Chilled Kesar Basundi', color: 'bg-yellow-200' },
    { id: 'ds3', name: 'Bengali Sponge Rasgulla (2 Pcs)', color: 'bg-neutral-50' },
  ],
};

export default function ThaliCustomizer({ darkMode, onAddCustomThaliToReservation }: ThaliCustomizerProps) {
  // Selection States
  const [paneer, setPaneer] = useState(CUSTOM_THALI_OPTIONS.paneer[0]);
  const [seasonal, setSeasonal] = useState(CUSTOM_THALI_OPTIONS.seasonal[0]);
  const [dal, setDal] = useState(CUSTOM_THALI_OPTIONS.dal[0]);
  const [rice, setRice] = useState(CUSTOM_THALI_OPTIONS.rice[0]);
  const [bread, setBread] = useState(CUSTOM_THALI_OPTIONS.breads[0]);
  const [dessert, setDessert] = useState(CUSTOM_THALI_OPTIONS.desserts[0]);
  const [successMsg, setSuccessMsg] = useState(false);

  const resetCustomizer = () => {
    setPaneer(CUSTOM_THALI_OPTIONS.paneer[0]);
    setSeasonal(CUSTOM_THALI_OPTIONS.seasonal[0]);
    setDal(CUSTOM_THALI_OPTIONS.dal[0]);
    setRice(CUSTOM_THALI_OPTIONS.rice[0]);
    setBread(CUSTOM_THALI_OPTIONS.breads[0]);
    setDessert(CUSTOM_THALI_OPTIONS.desserts[0]);
  };

  const handlePreOrder = () => {
    const customThali = {
      name: 'Custom Royal Thali',
      paneer: paneer.name,
      seasonal: seasonal.name,
      dal: dal.name,
      rice: rice.name,
      bread: bread.name,
      dessert: dessert.name,
      accompaniments: 'Buttermilk, Papad, Salad, Pickle, Mukhwas (Included)',
      price: 340, // Slightly premium due to customization
    };
    onAddCustomThaliToReservation(customThali);
    setSuccessMsg(true);
    setTimeout(() => setSuccessMsg(false), 4000);
  };

  return (
    <section 
      id="thali-customizer-section" 
      className={`py-20 transition-colors relative overflow-hidden ${
        darkMode ? 'bg-neutral-900 text-white' : 'bg-gold-50/20 text-neutral-800'
      }`}
    >
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-20 right-[-10%] w-[35rem] h-[35rem] rounded-full bg-gold-500/5 blur-3xl z-0" />
      <div className="absolute bottom-10 left-[-10%] w-[35rem] h-[35rem] rounded-full bg-amber-500/5 blur-3xl z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.25em] font-bold text-gold-500 block mb-3">
            Interactive Gastronomy
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display tracking-tight mb-4">
            Build Your <span className="text-gradient">Maharaja Custom Thali</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-gold-500 to-amber-300 mx-auto mb-6 rounded-full" />
          <p className={`text-sm ${darkMode ? 'text-neutral-400' : 'text-neutral-600'} leading-relaxed max-w-2xl mx-auto`}>
            Step into the shoes of our Head Chef! Drag or tap to compose your ideal traditional brass platter. We will prepare your bespoke recipe fresh when you check in.
          </p>
        </div>

        {/* Dual Layout: Virtual Thali Platter Left, Selections Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT COLUMN: THE VIRTUAL THALI PLATTER GRAPHIC (45% space) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            
            {/* The Visual Platter Container */}
            <div className={`relative w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] rounded-full border-8 border-amber-800 bg-amber-900/15 flex items-center justify-center shadow-[0_15px_40px_rgba(0,0,0,0.4)] ${
              darkMode ? 'bg-neutral-950/20 shadow-neutral-950' : 'shadow-amber-900/10'
            }`}>
              {/* Outer Golden Trim */}
              <div className="absolute inset-[-4px] rounded-full border-4 border-gold-300/60 opacity-60 pointer-events-none" />
              
              {/* Dynamic Inner Elements representing Bowls (Katoris) and bread */}
              {/* 1. Paneer Katori */}
              <motion.div 
                animate={{ scale: [0.9, 1] }}
                key={paneer.id}
                className="absolute top-[12%] left-[12%] w-[74px] h-[74px] sm:w-[94px] sm:h-[94px] rounded-full border-4 border-amber-700 bg-orange-900/30 flex flex-col items-center justify-center text-center p-1 shadow-md overflow-hidden"
              >
                <div className={`w-full h-full rounded-full ${paneer.color} opacity-90 flex items-center justify-center p-1`}>
                  <span className="text-[8px] sm:text-[9px] font-black text-white uppercase tracking-wider leading-none">
                    {paneer.name.split(' ')[0]}
                  </span>
                </div>
              </motion.div>

              {/* 2. Seasonal Veg Katori */}
              <motion.div 
                animate={{ scale: [0.9, 1] }}
                key={seasonal.id}
                className="absolute top-[6%] left-[40%] -translate-x-1/2 w-[74px] h-[74px] sm:w-[94px] sm:h-[94px] rounded-full border-4 border-amber-700 bg-emerald-900/30 flex flex-col items-center justify-center text-center p-1 shadow-md overflow-hidden"
              >
                <div className={`w-full h-full rounded-full ${seasonal.color} opacity-90 flex items-center justify-center p-1`}>
                  <span className="text-[8px] sm:text-[9px] font-black text-white uppercase tracking-wider leading-none">
                    {seasonal.name.split(' ')[0]}
                  </span>
                </div>
              </motion.div>

              {/* 3. Dal Katori */}
              <motion.div 
                animate={{ scale: [0.9, 1] }}
                key={dal.id}
                className="absolute top-[12%] right-[12%] w-[74px] h-[74px] sm:w-[94px] sm:h-[94px] rounded-full border-4 border-amber-700 bg-yellow-900/30 flex flex-col items-center justify-center text-center p-1 shadow-md overflow-hidden"
              >
                <div className={`w-full h-full rounded-full ${dal.color} opacity-90 flex items-center justify-center p-1`}>
                  <span className="text-[8px] sm:text-[9px] font-black text-neutral-900 uppercase tracking-wider leading-none font-bold">
                    {dal.name.split(' ')[0]}
                  </span>
                </div>
              </motion.div>

              {/* 4. Rice Bowl (Centered, but slightly shifted up) */}
              <motion.div 
                animate={{ scale: [0.95, 1] }}
                key={rice.id}
                className="absolute bottom-[35%] left-1/2 -translate-x-1/2 w-[90px] h-[90px] sm:w-[110px] sm:h-[110px] rounded-full border-4 border-amber-700 bg-neutral-900/40 flex flex-col items-center justify-center text-center p-1.5 shadow-md overflow-hidden"
              >
                <div className={`w-full h-full rounded-full ${rice.color} opacity-95 flex items-center justify-center p-2`}>
                  <span className="text-[9px] sm:text-[10px] font-black text-neutral-800 uppercase tracking-wider leading-none">
                    {rice.name.split(' ')[0]} Rice
                  </span>
                </div>
              </motion.div>

              {/* 5. Bread Placement (Left-bottom quadrant) */}
              <motion.div 
                animate={{ rotate: [0, 5], scale: [0.95, 1] }}
                key={bread.id}
                className="absolute bottom-[8%] left-[10%] w-[110px] h-[75px] sm:w-[140px] sm:h-[95px] rounded-3xl bg-amber-100/95 border-2 border-amber-600/40 shadow-lg flex items-center justify-center p-2 rotate-[-12deg] overflow-hidden"
              >
                <div className="text-center">
                  <span className="block text-[8px] sm:text-[10px] font-black text-amber-900 uppercase leading-tight">
                    {bread.name.replace(' (3 Pcs)', '').replace(' (2 Pcs)', '')}
                  </span>
                  <span className="block text-[6px] sm:text-[8px] text-amber-700 font-medium">
                    Hot Tandoori Bread
                  </span>
                </div>
              </motion.div>

              {/* 6. Dessert Bowl (Right-bottom quadrant) */}
              <motion.div 
                animate={{ scale: [0.9, 1] }}
                key={dessert.id}
                className="absolute bottom-[10%] right-[10%] w-[70px] h-[70px] sm:w-[90px] sm:h-[90px] rounded-full border-4 border-amber-700 bg-amber-950/20 flex flex-col items-center justify-center text-center p-1 shadow-md overflow-hidden"
              >
                <div className={`w-full h-full rounded-full ${dessert.color} opacity-90 flex flex-col items-center justify-center p-1`}>
                  <span className="text-[7px] sm:text-[9px] font-black text-amber-950 uppercase tracking-wider leading-none">
                    {dessert.name.split(' ')[1] || 'Sweet'}
                  </span>
                </div>
              </motion.div>

              {/* 7. Free ButterMilk Glass Overlay indicator */}
              <div className="absolute top-[50%] -right-8 -translate-y-1/2 w-14 h-20 sm:w-16 sm:h-24 bg-white/90 border-2 border-gold-300 rounded-b-xl rounded-t-sm shadow-md flex flex-col items-center justify-end p-1.5 z-10">
                <div className="w-full h-2/3 bg-gold-100/60 rounded-b-lg flex items-center justify-center">
                  <span className="text-[6px] sm:text-[8px] font-black text-gold-800 uppercase tracking-wider rotate-[-90deg] whitespace-nowrap">
                    Buttermilk
                  </span>
                </div>
              </div>

              {/* 8. Free Papad, Salad & Pickles icon overlay */}
              <div className="absolute top-[50%] -left-8 -translate-y-1/2 w-16 h-12 bg-amber-50 border-2 border-gold-300 rounded-2xl shadow-md flex items-center justify-center p-1 z-10">
                <span className="text-[7px] font-black text-gold-800 uppercase tracking-wider">
                  Salad + Papad
                </span>
              </div>

            </div>

            {/* Price tag & Status summary */}
            <div className="text-center mt-8 space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-gold-500 uppercase tracking-widest bg-gold-500/10 px-3 py-1 rounded-full">
                <Star size={12} className="fill-gold-500 text-gold-500" /> Custom Choice Platter
              </div>
              <h3 className="text-2xl font-black font-display text-gold-500 flex items-center justify-center gap-1">
                <span>₹340</span>
                <span className="text-xs text-neutral-400 font-normal"> (Includes Salad, Pickle, Papad, Chilled Buttermilk)</span>
              </h3>
            </div>

          </div>


          {/* RIGHT COLUMN: CHOICES PANEL (75% space) */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className={`p-6 rounded-3xl border ${
              darkMode ? 'bg-neutral-950/80 border-neutral-800' : 'bg-white border-neutral-200/60 shadow-lg'
            }`}>
              
              {/* Category tabs */}
              <div className="space-y-5">
                
                {/* Paneer Choice */}
                <div>
                  <h4 className="text-xs font-black uppercase tracking-widest text-gold-500 mb-2.5">
                    1. Select Paneer Gravy
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {CUSTOM_THALI_OPTIONS.paneer.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => setPaneer(opt)}
                        className={`p-3 rounded-xl text-left text-xs font-bold border flex items-center justify-between transition-colors ${
                          paneer.id === opt.id
                            ? 'bg-gold-500/10 border-gold-500 text-gold-500'
                            : darkMode
                              ? 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:border-neutral-700'
                              : 'bg-neutral-50 border-neutral-100 text-neutral-700 hover:border-neutral-300'
                        }`}
                      >
                        <span>{opt.name}</span>
                        {paneer.id === opt.id && <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Seasonal Veg Choice */}
                <div>
                  <h4 className="text-xs font-black uppercase tracking-widest text-gold-500 mb-2.5">
                    2. Select Seasonal Vegetable
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {CUSTOM_THALI_OPTIONS.seasonal.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => setSeasonal(opt)}
                        className={`p-3 rounded-xl text-left text-xs font-bold border flex items-center justify-between transition-colors ${
                          seasonal.id === opt.id
                            ? 'bg-gold-500/10 border-gold-500 text-gold-500'
                            : darkMode
                              ? 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:border-neutral-700'
                              : 'bg-neutral-50 border-neutral-100 text-neutral-700 hover:border-neutral-300'
                        }`}
                      >
                        <span>{opt.name}</span>
                        {seasonal.id === opt.id && <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Dal Choice */}
                <div>
                  <h4 className="text-xs font-black uppercase tracking-widest text-gold-500 mb-2.5">
                    3. Select Dal Variant
                  </h4>
                  <div className="grid grid-cols-3 gap-2">
                    {CUSTOM_THALI_OPTIONS.dal.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => setDal(opt)}
                        className={`p-3 rounded-xl text-left text-[11px] font-bold border flex items-center justify-between transition-colors ${
                          dal.id === opt.id
                            ? 'bg-gold-500/10 border-gold-500 text-gold-500'
                            : darkMode
                              ? 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:border-neutral-700'
                              : 'bg-neutral-50 border-neutral-100 text-neutral-700 hover:border-neutral-300'
                        }`}
                      >
                        <span>{opt.name.split(' ')[0]}</span>
                        {dal.id === opt.id && <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Rice Choice */}
                <div>
                  <h4 className="text-xs font-black uppercase tracking-widest text-gold-500 mb-2.5">
                    4. Select Basmati Rice
                  </h4>
                  <div className="grid grid-cols-3 gap-2">
                    {CUSTOM_THALI_OPTIONS.rice.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => setRice(opt)}
                        className={`p-3 rounded-xl text-left text-[11px] font-bold border flex items-center justify-between transition-colors ${
                          rice.id === opt.id
                            ? 'bg-gold-500/10 border-gold-500 text-gold-500'
                            : darkMode
                              ? 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:border-neutral-700'
                              : 'bg-neutral-50 border-neutral-100 text-neutral-700 hover:border-neutral-300'
                        }`}
                      >
                        <span>{opt.name.replace(' Basmati', '').replace(' Steamed', '').split(' ')[0]}</span>
                        {rice.id === opt.id && <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Bread Choice */}
                <div>
                  <h4 className="text-xs font-black uppercase tracking-widest text-gold-500 mb-2.5">
                    5. Select Premium Hot Bread
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {CUSTOM_THALI_OPTIONS.breads.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => setBread(opt)}
                        className={`p-3 rounded-xl text-left text-xs font-bold border flex flex-col justify-between transition-colors ${
                          bread.id === opt.id
                            ? 'bg-gold-500/10 border-gold-500 text-gold-500'
                            : darkMode
                              ? 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:border-neutral-700'
                              : 'bg-neutral-50 border-neutral-100 text-neutral-700 hover:border-neutral-300'
                        }`}
                      >
                        <span className="block">{opt.name}</span>
                        <span className="block text-[9px] text-neutral-400 font-normal">{opt.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sweet Choice */}
                <div>
                  <h4 className="text-xs font-black uppercase tracking-widest text-gold-500 mb-2.5">
                    6. Select Premium Dessert
                  </h4>
                  <div className="grid grid-cols-3 gap-2">
                    {CUSTOM_THALI_OPTIONS.desserts.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => setDessert(opt)}
                        className={`p-3 rounded-xl text-left text-[11px] font-bold border flex items-center justify-between transition-colors ${
                          dessert.id === opt.id
                            ? 'bg-gold-500/10 border-gold-500 text-gold-500'
                            : darkMode
                              ? 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:border-neutral-700'
                              : 'bg-neutral-50 border-neutral-100 text-neutral-700 hover:border-neutral-300'
                        }`}
                      >
                        <span>{opt.name.replace(' Chilled ', '').replace(' Hot ', '').split(' ')[0]}</span>
                        {dessert.id === opt.id && <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />}
                      </button>
                    ))}
                  </div>
                </div>

              </div>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-4 mt-8 pt-6 border-t border-neutral-100 dark:border-neutral-800">
                <button
                  onClick={resetCustomizer}
                  className="flex items-center justify-center gap-1 px-4 py-2 bg-rose-500/10 text-rose-500 hover:bg-rose-500/20 rounded-xl text-xs font-bold transition-colors w-full sm:w-auto"
                >
                  <RotateCcw size={14} /> Reset Composition
                </button>

                <button
                  onClick={handlePreOrder}
                  className="flex-1 w-full py-3.5 px-6 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-600 hover:to-amber-700 shadow-md shadow-gold-500/20 flex items-center justify-center gap-2"
                  id="preorder-custom-thali"
                >
                  <ShoppingBag size={18} /> Pre-Order This Thali with Reservation
                </button>
              </div>

              {/* Toast / Success Popup alert inline */}
              <AnimatePresence>
                {successMsg && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mt-4 p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center gap-2"
                  >
                    <CheckCircle2 size={16} />
                    <span>Hooray! Your custom Thali ({paneer.name} + {dessert.name}) has been pre-configured! Book your table now, and we will serve it fresh.</span>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
