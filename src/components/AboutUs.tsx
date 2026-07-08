import React from 'react';
import { ShieldCheck, Heart, Sparkles, Users, BookOpen, Map, Building2, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface AboutUsProps {
  darkMode: boolean;
  onExploreMenu: () => void;
}

export default function AboutUs({ darkMode, onExploreMenu }: AboutUsProps) {
  const targetSegments = [
    {
      icon: Users,
      title: 'Family Gathering Spot',
      description: 'Generous round-table dining spaces designed to seat whole families comfortably. Gentle spices, kid-friendly treats, and a noise-insulated, cheerful environment that makes every celebration grand.',
      bgGradient: 'from-amber-500/10 to-gold-500/10',
      badgeColor: 'text-amber-500 bg-amber-500/10',
    },
    {
      icon: BookOpen,
      title: 'College Student Hub',
      description: 'Located near V. S. Naik College, Raver. Enjoy ultra-fast service, pocket-friendly combomeals, dynamic high-speed Wi-Fi, and a lively environment to brainstorm, party, or relax.',
      bgGradient: 'from-blue-500/10 to-indigo-500/10',
      badgeColor: 'text-blue-500 bg-blue-500/10',
    },
    {
      icon: Map,
      title: 'Tourist & Explorer Rest',
      description: 'A key rest stop on the main Burhanpur Road. Offering sparkling-clean luxury restrooms, safe secure parking, custom traveler-packed thalis, and English-friendly services.',
      bgGradient: 'from-emerald-500/10 to-teal-500/10',
      badgeColor: 'text-emerald-500 bg-emerald-500/10',
    },
    {
      icon: Building2,
      title: 'Corporate Diners',
      description: 'Sophisticated private zones for business lunches and power meetings. Enjoy our specialized low-spice, high-efficiency Executive Thalis, business-grade billings, and custom catering.',
      bgGradient: 'from-purple-500/10 to-pink-500/10',
      badgeColor: 'text-purple-500 bg-purple-500/10',
    }
  ];

  const valueProps = [
    {
      icon: ShieldCheck,
      title: '100% Strict Pure Veg',
      desc: 'Zero tolerance meat-free kitchen. Separate storage, rigorous ingredient checking, and zero onion/garlic customization available upon request.'
    },
    {
      icon: Heart,
      title: 'Cold-Pressed Oils & Premium Ghee',
      desc: 'We prioritize your health by using only finest certified groundnut oil and pure cow ghee for all preparation.'
    },
    {
      icon: Sparkles,
      title: 'Uncompromised Hygiene',
      desc: 'Double-sanitized tables, high-temperature vegetable washing, and a transparent open-view kitchen architecture.'
    }
  ];

  return (
    <section 
      id="about-us-section" 
      className={`py-20 transition-colors ${
        darkMode ? 'bg-neutral-900 bg-grid-pattern-dark text-white' : 'bg-gold-50/30 bg-grid-pattern text-neutral-800'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.25em] font-bold text-gold-500 block mb-3">
            Our Legacy of Taste
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display tracking-tight mb-4">
            Welcome to <span className="text-gradient">Rasbhog Pure Veg</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-gold-500 to-amber-300 mx-auto mb-6 rounded-full" />
          <p className={`text-sm sm:text-base ${darkMode ? 'text-neutral-400' : 'text-neutral-600'} serif-font italic text-lg leading-relaxed`}>
            "Serving traditional flavors with a touch of modern luxury since inception. Nestled comfortably on Burhanpur Road in Raver, Maharashtra, we are the favorite gastronomical getaway for families and connoisseurs alike."
          </p>
        </div>

        {/* Dual Layout: Story & Features */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          
          {/* Visual Side */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative z-10 border border-gold-500/20">
              <img 
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1000" 
                alt="Rasbhog Interior Ambiance" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              
              {/* Overlay Stat Card */}
              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl glass-dark text-white border border-white/10 flex justify-between items-center">
                <div>
                  <h4 className="font-display font-bold text-2xl text-gold-400">100%</h4>
                  <p className="text-[10px] uppercase tracking-wider text-neutral-300">Pure Vegetarian</p>
                </div>
                <div className="w-px h-10 bg-neutral-700" />
                <div>
                  <h4 className="font-display font-bold text-2xl text-gold-400">4.9 ★</h4>
                  <p className="text-[10px] uppercase tracking-wider text-neutral-300">Google Customer Rating</p>
                </div>
                <div className="w-px h-10 bg-neutral-700" />
                <div>
                  <h4 className="font-display font-bold text-2xl text-gold-400">50k+</h4>
                  <p className="text-[10px] uppercase tracking-wider text-neutral-300">Happy Diners Served</p>
                </div>
              </div>
            </div>
            
            {/* Background Decorative Rings */}
            <div className="absolute -top-6 -left-6 w-40 h-40 bg-gold-400/10 rounded-full blur-2xl z-0" />
            <div className="absolute -bottom-6 -right-6 w-56 h-56 bg-amber-400/10 rounded-full blur-3xl z-0" />
          </div>

          {/* Narrative Content */}
          <div className="space-y-6">
            <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-gold-500">
              A Culinary Sanctuary Born in Raver
            </h3>
            <p className={darkMode ? 'text-neutral-300' : 'text-neutral-600'}>
              At Rasbhog, we believe that food is a sacred medium of joy and health. Our kitchen operates under strict traditional principles, ensuring absolute hygiene and no cross-contamination. 
            </p>
            <p className={darkMode ? 'text-neutral-300' : 'text-neutral-600'}>
              Every dish we serve is handcrafted from scratch. Our signature Paneer Butter Masala starts with house-churned cream; our rotis are kneaded with purified water and roasted to order in a blazing tandoor. Whether you are seeking a comforting afternoon Thali or a lively fast-food dinner, Rasbhog is your perfect destination.
            </p>

            {/* Micro value indicators */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
              {valueProps.map((item, idx) => (
                <div 
                  key={idx} 
                  className={`p-4 rounded-2xl border transition-all ${
                    darkMode 
                      ? 'bg-neutral-950/50 border-neutral-800 hover:border-gold-500/30' 
                      : 'bg-white border-neutral-100 hover:border-gold-500/30 shadow-sm'
                  }`}
                >
                  <item.icon className="text-gold-500 mb-2" size={24} />
                  <h4 className="font-bold text-xs font-display tracking-wide mb-1">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-neutral-500 leading-normal">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                onClick={onExploreMenu}
                className="px-6 py-3 rounded-full text-sm font-bold tracking-wide text-white bg-gold-500 hover:bg-gold-600 transition-colors shadow-md shadow-gold-500/20 active:scale-95"
                id="about-explore-menu-btn"
              >
                Browse Our Menu Categories
              </button>
            </div>
          </div>
        </div>

        {/* Tailored Experiences segment */}
        <div className="mt-24">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[10px] uppercase tracking-widest font-extrabold text-gold-500 bg-gold-500/10 px-3 py-1 rounded-full mb-3 inline-block">
              Tailored Guest Experiences
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-display">
              Curated Especially For You
            </h3>
            <p className={`text-xs sm:text-sm mt-2 ${darkMode ? 'text-neutral-400' : 'text-neutral-500'}`}>
              We match our hospitality to your unique purpose of visit. Experience specialized service modules.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {targetSegments.map((seg, idx) => {
              const Icon = seg.icon;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ y: -6 }}
                  className={`p-6 rounded-3xl border transition-all relative overflow-hidden group ${
                    darkMode 
                      ? 'bg-neutral-950/80 border-neutral-800 hover:border-gold-500/40' 
                      : 'bg-white border-neutral-100 hover:border-gold-500/30 shadow-lg shadow-neutral-100/40'
                  }`}
                >
                  {/* Absolute subtle background glow */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${seg.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                  
                  <div className="relative z-10 space-y-4">
                    <div className={`p-3 rounded-2xl w-fit ${seg.badgeColor}`}>
                      <Icon size={22} />
                    </div>
                    
                    <h4 className="font-display font-extrabold text-lg text-neutral-900 dark:text-white">
                      {seg.title}
                    </h4>
                    
                    <p className={`text-xs leading-relaxed ${darkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
                      {seg.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
