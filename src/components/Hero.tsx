import React, { useState, useEffect } from 'react';
import { Phone, Calendar, MessageSquare, ChevronLeft, ChevronRight, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeroProps {
  onReserveClick: () => void;
  onContactClick: () => void;
  darkMode: boolean;
}

const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=1600',
    title: 'The Royal Feast of Maharashtra',
    subtitle: 'Rasbhog Pure Veg Family Restaurant',
    description: 'Experience the absolute pinnacle of pure veg dining in Raver. From our legendary custom Maharaja Thalis to authentic Punjabi delights, we serve love in every bite.',
    badge: '★ #1 Rated Veg Restaurant in Raver',
  },
  {
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=1600',
    title: 'Authentic Traditional Flavors',
    subtitle: 'Our Signature Special Thali',
    description: 'A spectacular assortment of freshly prepared paneer gravies, dry seasonal veggies, slow-cooked lentils, and soft hot rotis straight from the tandoor.',
    badge: '👑 Chefs Signature Menu Item',
  },
  {
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&q=80&w=1600',
    title: 'Perfect Hangout for Everyone',
    subtitle: 'South Indian & Sizzling Fast Food',
    description: 'Crispy butter ghee dosas, spicy pav bhaji, loaded cheese burgers, and Indo-Chinese fusion noodles. Curated for families, tourists, and college students alike.',
    badge: '⚡ Fresh & Fast College Specials',
  }
];

export default function Hero({ onReserveClick, onContactClick, darkMode }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  return (
    <section id="hero-section" className="relative h-[92vh] md:h-screen w-full overflow-hidden bg-neutral-950">
      {/* Background Image Slider with Zoom/Fade */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 0.5, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${HERO_SLIDES[currentSlide].image})` }}
          />
        </AnimatePresence>
        {/* Luxury Vignette & Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-neutral-950/60 z-10" />
        <div className="absolute inset-y-0 left-0 w-full md:w-2/3 bg-gradient-to-r from-neutral-950 via-neutral-950/70 to-transparent z-10" />
      </div>

      {/* Hero Content */}
      <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
        <div className="max-w-2xl md:max-w-3xl space-y-6">
          {/* Animated Badge */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`badge-${currentSlide}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold-500/20 border border-gold-500/40 text-gold-300 text-xs font-bold uppercase tracking-wider"
            >
              <Compass size={14} className="animate-spin text-gold-400" style={{ animationDuration: '6s' }} />
              {HERO_SLIDES[currentSlide].badge}
            </motion.div>
          </AnimatePresence>

          {/* Animated Subtitle */}
          <AnimatePresence mode="wait">
            <motion.h2
              key={`subtitle-${currentSlide}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-base sm:text-lg md:text-xl font-bold tracking-widest text-gold-400 uppercase font-display"
            >
              {HERO_SLIDES[currentSlide].subtitle}
            </motion.h2>
          </AnimatePresence>

          {/* Animated Main Title */}
          <AnimatePresence mode="wait">
            <motion.h1
              key={`title-${currentSlide}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight font-display tracking-tight"
            >
              {HERO_SLIDES[currentSlide].title.split(' ').map((word, idx, arr) => {
                const isGold = idx >= arr.length - 2; // Make the last couple of words golden
                return (
                  <span key={idx} className={isGold ? 'text-gradient' : ''}>
                    {word}{' '}
                  </span>
                );
              })}
            </motion.h1>
          </AnimatePresence>

          {/* Animated Description */}
          <AnimatePresence mode="wait">
            <motion.p
              key={`desc-${currentSlide}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.9 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-sm sm:text-base md:text-lg text-neutral-300 leading-relaxed font-sans max-w-xl"
            >
              {HERO_SLIDES[currentSlide].description}
            </motion.p>
          </AnimatePresence>

          {/* Action CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <button
              onClick={onReserveClick}
              className="flex items-center gap-2 px-7 py-3.5 text-sm font-bold tracking-wide rounded-full text-white bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-600 hover:to-amber-700 shadow-lg shadow-gold-500/20 active:scale-95 transition-all"
              id="hero-reserve-btn"
            >
              <Calendar size={18} /> Book A Table
            </button>

            <a
              href="tel:+919422280456"
              className="flex items-center gap-2 px-6 py-3.5 text-sm font-bold tracking-wide rounded-full text-neutral-200 bg-neutral-900/80 hover:bg-neutral-800 border border-neutral-700 hover:border-neutral-500 active:scale-95 transition-all"
              id="hero-call-btn"
            >
              <Phone size={18} className="text-gold-400" /> Call Now
            </a>

            <a
              href="https://wa.me/919422280456?text=Hello%20Rasbhog!%20I'd%20like%20to%20view%20today's%20special%20menu%20or%20place%20an%20order."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3.5 text-sm font-bold tracking-wide rounded-full text-white bg-emerald-600/90 hover:bg-emerald-600 shadow-md shadow-emerald-500/10 active:scale-95 transition-all"
              id="hero-whatsapp-btn"
            >
              <MessageSquare size={18} /> WhatsApp Menu
            </a>
          </motion.div>
        </div>
      </div>

      {/* Slider Left/Right Navigation */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full border border-white/15 bg-black/30 hover:bg-black/60 text-white/70 hover:text-white transition-all active:scale-90"
        aria-label="Previous Slide"
        id="hero-prev-slide-btn"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full border border-white/15 bg-black/30 hover:bg-black/60 text-white/70 hover:text-white transition-all active:scale-90"
        aria-label="Next Slide"
        id="hero-next-slide-btn"
      >
        <ChevronRight size={20} />
      </button>

      {/* Slider Dot Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center space-x-3">
        {HERO_SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`transition-all duration-300 rounded-full h-2 ${
              currentSlide === idx ? 'w-8 bg-gold-400' : 'w-2 bg-white/40 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
            id={`hero-slide-dot-${idx}`}
          />
        ))}
      </div>

      {/* Floating features ticker at absolute bottom */}
      <div className="absolute bottom-0 left-0 w-full z-20 bg-neutral-950/70 border-t border-neutral-900 py-3 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 flex justify-between text-xs text-neutral-400 uppercase tracking-widest font-bold">
          <div className="flex items-center gap-2">
            <span className="text-gold-400">✔</span> 100% Pure Vegetarian Kitchen
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gold-400">✔</span> Premium Banquet & Party Lounge
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gold-400">✔</span> Live Tandoor & Chaat Counters
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gold-400">✔</span> Prompt Corporate Catering
          </div>
        </div>
      </div>
    </section>
  );
}
