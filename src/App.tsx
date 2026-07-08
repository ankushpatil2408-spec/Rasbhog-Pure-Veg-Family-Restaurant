import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, Utensils, Award, Clock, Heart, ShieldCheck, Star } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import CategoryMenu from './components/CategoryMenu';
import ThaliCustomizer from './components/ThaliCustomizer';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import ReservationSection from './components/ReservationSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { DISHES } from './data';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [darkMode, setDarkMode] = useState(false);
  const [preOrderedThali, setPreOrderedThali] = useState<any | null>(null);

  // Sync Dark Mode state with DOM
  useEffect(() => {
    const isDark = localStorage.getItem('rasbhog_dark_mode') === 'true';
    setDarkMode(isDark);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('rasbhog_dark_mode', String(darkMode));
  }, [darkMode]);

  // Handler to receive Custom Thali from Customizer
  const handleAddCustomThali = (thali: any) => {
    setPreOrderedThali(thali);
    // Automatically redirect to the contact/reservation form
    setActivePage('contact');
    setTimeout(() => {
      document.getElementById('reservations-form-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 200);
  };

  const handleClearPreOrderedThali = () => {
    setPreOrderedThali(null);
  };

  const handleHeroReserve = () => {
    setActivePage('contact');
    setTimeout(() => {
      document.getElementById('reservations-form-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 200);
  };

  // Curate Today's Specials (limit 3 for Home screen)
  const todaysSpecials = DISHES.filter(d => d.isTodaySpecial).slice(0, 3);

  return (
    <div className={`min-h-screen font-sans antialiased transition-colors duration-300 ${
      darkMode ? 'bg-neutral-950 text-neutral-100' : 'bg-neutral-50 text-neutral-800'
    }`}>
      
      {/* Sticky Premium Navbar */}
      <Navbar 
        activePage={activePage} 
        setActivePage={setActivePage} 
        darkMode={darkMode} 
        setDarkMode={setDarkMode} 
      />

      {/* Main Content Area */}
      <main className="pt-0 md:pt-[1.5rem]">
        <AnimatePresence mode="wait">
          
          {/* PAGE 1: HOME */}
          {activePage === 'home' && (
            <motion.div
              key="home-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Luxury slider Hero Banner */}
              <Hero 
                onReserveClick={handleHeroReserve} 
                onContactClick={() => setActivePage('contact')} 
                darkMode={darkMode}
              />

              {/* Food Categories Quick Selector */}
              <section className={`py-16 ${darkMode ? 'bg-neutral-950' : 'bg-white'}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="text-center max-w-2xl mx-auto mb-10">
                    <span className="text-xs uppercase tracking-widest font-extrabold text-gold-500 bg-gold-500/10 px-3 py-1 rounded-full mb-3 inline-block">
                      Gourmet Segments
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold font-display">
                      Explore Our Pure Veg Offerings
                    </h3>
                    <p className="text-xs text-neutral-400 mt-2">
                      Click any block to browse authentic recipes prepared fresh in our double-sanitized kitchen.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                    {[
                      { id: 'thali', name: 'Special Thali', desc: 'Complete traditional platters loaded with pure ghee rotis, paneer, dry veg & sweets.', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=350', labelColor: 'border-amber-500 text-amber-500' },
                      { id: 'south-indian', name: 'South Indian', desc: 'Crispy ghee masala dosas, soft idlis & crunchy rava uttapam served with hot sambar.', image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&q=80&w=350', labelColor: 'border-yellow-500 text-yellow-500' },
                      { id: 'punjabi', name: 'Punjabi Special', desc: 'Butter-rich Paneer Butter Masala, Dal Makhani, tandoori rotis, and aromatic biryanis.', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&q=80&w=350', labelColor: 'border-gold-500 text-gold-500' },
                      { id: 'chinese', name: 'Chinese Delight', desc: 'Spicy veg manchurian, Schezwan noodles, and wok-tossed hot-and-sour fried rice.', image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=80&w=350', labelColor: 'border-red-500 text-red-500' },
                      { id: 'fast-food', name: 'Fast Food', desc: 'Maharashtrian Pav Bhaji, grilled paneer tikka club sandwiches, and crispy french fries.', image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&q=80&w=350', labelColor: 'border-emerald-500 text-emerald-500' },
                    ].map((item) => (
                      <div 
                        key={item.id}
                        onClick={() => {
                          setActivePage(item.id);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className={`rounded-2xl border overflow-hidden transition-all duration-300 hover:-translate-y-2 group cursor-pointer flex flex-col justify-between ${
                          darkMode ? 'bg-neutral-900 border-neutral-800' : 'bg-neutral-50 border-neutral-100 shadow-sm'
                        }`}
                      >
                        <div className="relative aspect-[4/3] overflow-hidden">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                          <div className="absolute inset-0 bg-black/30" />
                        </div>
                        <div className="p-4 flex-1 flex flex-col justify-between">
                          <div>
                            <h4 className="font-display font-extrabold text-sm mb-1.5 group-hover:text-gold-500 transition-colors">
                              {item.name}
                            </h4>
                            <p className="text-[11px] text-neutral-500 leading-normal mb-3">
                              {item.desc}
                            </p>
                          </div>
                          <span className={`text-[9px] uppercase tracking-wider font-extrabold border-b w-fit pb-0.5 inline-flex items-center gap-1 group-hover:gap-2 transition-all ${item.labelColor}`}>
                            View Recipes <ArrowRight size={10} />
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Today's Specials Segment */}
              <section className={`py-20 ${darkMode ? 'bg-neutral-900' : 'bg-gold-50/15'}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="flex flex-col md:flex-row justify-between items-end gap-4 mb-12">
                    <div>
                      <span className="text-xs uppercase tracking-[0.25em] font-bold text-gold-500 block mb-2">
                        Today's Star Curations
                      </span>
                      <h3 className="text-3xl sm:text-4xl font-extrabold font-display">
                        Handpicked Chef <span className="text-gradient">Specials</span>
                      </h3>
                      <p className="text-xs text-neutral-400 mt-1">
                        Our head chef's recommendation for families and corporate visitors today. Prepared fresh under live supervision.
                      </p>
                    </div>
                    <button
                      onClick={() => setActivePage('menu')}
                      className="px-6 py-2.5 rounded-full text-xs font-bold text-white bg-gold-500 hover:bg-gold-600 transition-colors flex items-center gap-1.5"
                    >
                      <span>Explore Full Catalog</span>
                      <ArrowRight size={12} />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {todaysSpecials.map((dish) => (
                      <div
                        key={dish.id}
                        className={`rounded-3xl border overflow-hidden flex flex-col justify-between transition-all group ${
                          darkMode ? 'bg-neutral-950 border-neutral-800' : 'bg-white border-neutral-150 shadow-lg shadow-neutral-100/60'
                        }`}
                      >
                        <div className="relative aspect-[16/10] overflow-hidden">
                          <img src={dish.image} alt={dish.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                          <div className="absolute top-4 left-4">
                            <span className="px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-wider bg-amber-500 text-white shadow-md">
                              ★ Chef Special
                            </span>
                          </div>
                          <div className="absolute bottom-4 right-4 flex items-center gap-1 px-2 py-0.5 rounded-lg bg-black/50 text-white text-xs font-bold">
                            <Star size={12} className="text-amber-400 fill-amber-400" />
                            <span>{dish.rating}</span>
                          </div>
                        </div>
                        <div className="p-6">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-display font-extrabold text-base text-neutral-900 dark:text-white group-hover:text-gold-500 transition-colors">
                              {dish.name}
                            </h4>
                            <span className="font-display font-black text-gold-500">₹{dish.price}</span>
                          </div>
                          <p className="text-xs text-neutral-500 leading-relaxed mb-4">{dish.description}</p>
                          <button
                            onClick={() => {
                              if (dish.category === 'thali') {
                                setActivePage('thali');
                              } else {
                                setActivePage(dish.category);
                              }
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className={`w-full py-2.5 rounded-xl text-xs font-bold border flex items-center justify-center gap-1 transition-colors ${
                              darkMode ? 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:text-white' : 'bg-gold-50/30 border-gold-100 text-gold-800 hover:bg-gold-500 hover:text-white'
                            }`}
                          >
                            Browse Category Menu
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Pure Veg Philosophy & About inline preview */}
              <AboutUs darkMode={darkMode} onExploreMenu={() => setActivePage('menu')} />

              {/* Special Thali Customizer constructor segment */}
              <ThaliCustomizer darkMode={darkMode} onAddCustomThaliToReservation={handleAddCustomThali} />

              {/* Visual Testimonial slider segment */}
              <Reviews darkMode={darkMode} />

              {/* Contact directions, hours & maps segment */}
              <ContactSection darkMode={darkMode} />

              {/* Immediate Quick Table Booking widget */}
              <ReservationSection 
                darkMode={darkMode} 
                preOrderedThali={preOrderedThali} 
                clearPreOrderedThali={handleClearPreOrderedThali}
              />
            </motion.div>
          )}

          {/* PAGE 2: ABOUT US */}
          {activePage === 'about' && (
            <motion.div
              key="about-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <AboutUs darkMode={darkMode} onExploreMenu={() => setActivePage('menu')} />
            </motion.div>
          )}

          {/* PAGE 3: FULL MENU (All Dishes) */}
          {activePage === 'menu' && (
            <motion.div
              key="menu-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <CategoryMenu 
                activeCategory="all" 
                setActiveCategory={setActivePage} 
                darkMode={darkMode} 
                onAddToWishlist={handleAddCustomThali}
              />
            </motion.div>
          )}

          {/* PAGE 4: SPECIAL THALI */}
          {activePage === 'thali' && (
            <motion.div
              key="thali-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <CategoryMenu 
                activeCategory="thali" 
                setActiveCategory={setActivePage} 
                darkMode={darkMode} 
                onAddToWishlist={handleAddCustomThali}
              />
              {/* Add the visual builder right beneath it for Thali segment */}
              <ThaliCustomizer darkMode={darkMode} onAddCustomThaliToReservation={handleAddCustomThali} />
            </motion.div>
          )}

          {/* PAGE 5: SOUTH INDIAN */}
          {activePage === 'south-indian' && (
            <motion.div
              key="south-indian-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <CategoryMenu 
                activeCategory="south-indian" 
                setActiveCategory={setActivePage} 
                darkMode={darkMode} 
                onAddToWishlist={handleAddCustomThali}
              />
            </motion.div>
          )}

          {/* PAGE 6: PUNJABI */}
          {activePage === 'punjabi' && (
            <motion.div
              key="punjabi-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <CategoryMenu 
                activeCategory="punjabi" 
                setActiveCategory={setActivePage} 
                darkMode={darkMode} 
                onAddToWishlist={handleAddCustomThali}
              />
            </motion.div>
          )}

          {/* PAGE 7: CHINESE */}
          {activePage === 'chinese' && (
            <motion.div
              key="chinese-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <CategoryMenu 
                activeCategory="chinese" 
                setActiveCategory={setActivePage} 
                darkMode={darkMode} 
                onAddToWishlist={handleAddCustomThali}
              />
            </motion.div>
          )}

          {/* PAGE 8: FAST FOOD */}
          {activePage === 'fast-food' && (
            <motion.div
              key="fast-food-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <CategoryMenu 
                activeCategory="fast-food" 
                setActiveCategory={setActivePage} 
                darkMode={darkMode} 
                onAddToWishlist={handleAddCustomThali}
              />
            </motion.div>
          )}

          {/* PAGE 9: GALLERY */}
          {activePage === 'gallery' && (
            <motion.div
              key="gallery-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Gallery darkMode={darkMode} />
            </motion.div>
          )}

          {/* PAGE 10: REVIEWS */}
          {activePage === 'reviews' && (
            <motion.div
              key="reviews-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Reviews darkMode={darkMode} />
            </motion.div>
          )}

          {/* PAGE 11: CONTACT / BOOKING */}
          {activePage === 'contact' && (
            <motion.div
              key="contact-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <ReservationSection 
                darkMode={darkMode} 
                preOrderedThali={preOrderedThali} 
                clearPreOrderedThali={handleClearPreOrderedThali}
              />
              <ContactSection darkMode={darkMode} />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Persistent Quick floating buttons for mobile (Call, WhatsApp, Booking) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3.5 lg:hidden">
        {/* WhatsApp Float */}
        <a 
          href="https://wa.me/919422280456?text=Hi%20Rasbhog!%20I%20would%20like%20to%20view%20today's%20menu%20or%20make%20a%20table%20reservation."
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-emerald-500 shadow-xl flex items-center justify-center text-white hover:scale-105 transition-transform"
          aria-label="Contact WhatsApp"
          id="float-whatsapp"
        >
          <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.436 0 9.86-4.427 9.864-9.869.002-2.636-1.02-5.115-2.883-6.979C16.388 1.893 13.916.872 11.284.872c-5.44 0-9.866 4.425-9.87 9.867-.001 1.956.51 3.864 1.48 5.568L1.87 22.13l6.002-1.574-.225-.402z" />
          </svg>
        </a>

        {/* Dial Phone Float */}
        <a 
          href="tel:+919422280456"
          className="w-12 h-12 rounded-full bg-gold-500 shadow-xl flex items-center justify-center text-white hover:scale-105 transition-transform"
          aria-label="Call Restaurant"
          id="float-call"
        >
          <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
        </a>
      </div>

      {/* Premium Footer with navigational controls */}
      <Footer darkMode={darkMode} setActivePage={setActivePage} />

    </div>
  );
}
