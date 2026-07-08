import React from 'react';
import { Award, Phone, Mail, MapPin, MessageSquare, ChevronRight, Heart } from 'lucide-react';

interface FooterProps {
  darkMode: boolean;
  setActivePage: (page: string) => void;
}

export default function Footer({ darkMode, setActivePage }: FooterProps) {
  
  const handleNavClick = (pageId: string) => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer 
      id="main-footer" 
      className={`border-t transition-colors ${
        darkMode 
          ? 'bg-neutral-950 border-neutral-900 text-neutral-400' 
          : 'bg-neutral-900 border-neutral-800 text-neutral-300'
      }`}
    >
      
      {/* Top Footer Segment */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        
        {/* Brand Segment */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNavClick('home')}>
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-gold-500 to-amber-300 flex items-center justify-center shadow-md">
              <Award className="text-white" size={18} />
            </div>
            <div>
              <span className="block font-display font-extrabold text-lg tracking-tight leading-none text-white">
                RASBHOG
              </span>
              <span className="block text-[9px] font-sans font-bold tracking-[0.25em] text-gold-500 uppercase">
                Pure Veg Family Resto
              </span>
            </div>
          </div>
          <p className="text-xs text-neutral-400 leading-relaxed font-medium">
            Raver’s premier 100% vegetarian culinary destination. We craft exquisite family dining, student fast-food favorites, and traveling tourist rests on Burhanpur Road.
          </p>
          <div className="flex items-center gap-2 text-[10px] uppercase font-bold text-emerald-500">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse inline-block"></span>
            <span>Certified 100% Pure Vegetarian</span>
          </div>
        </div>

        {/* Categories Link Segment */}
        <div className="space-y-4">
          <h4 className="font-display font-extrabold text-sm text-white uppercase tracking-wider">
            Menu Categories
          </h4>
          <ul className="space-y-2.5 text-xs font-semibold">
            {[
              { id: 'thali', label: 'Rasbhog Special Thali' },
              { id: 'south-indian', label: 'South Indian Crepes' },
              { id: 'punjabi', label: 'Rich Punjabi Gravies' },
              { id: 'chinese', label: 'Indo-Chinese Fusion' },
              { id: 'fast-food', label: 'Sizzling Fast Foods' },
            ].map((cat) => (
              <li key={cat.id}>
                <button 
                  onClick={() => handleNavClick(cat.id)}
                  className="hover:text-gold-400 transition-colors flex items-center gap-1 hover:translate-x-1 duration-200"
                >
                  <ChevronRight size={12} className="text-gold-500" />
                  <span>{cat.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links Segment */}
        <div className="space-y-4">
          <h4 className="font-display font-extrabold text-sm text-white uppercase tracking-wider">
            Guest Area
          </h4>
          <ul className="space-y-2.5 text-xs font-semibold">
            {[
              { id: 'home', label: 'Home Page' },
              { id: 'about', label: 'About Our Kitchen' },
              { id: 'gallery', label: 'Photo & Ambiance Gallery' },
              { id: 'reviews', label: 'Customer Testimonials' },
              { id: 'contact', label: 'Reserve Table / Directions' },
            ].map((lnk) => (
              <li key={lnk.id}>
                <button 
                  onClick={() => handleNavClick(lnk.id)}
                  className="hover:text-gold-400 transition-colors flex items-center gap-1 hover:translate-x-1 duration-200"
                >
                  <ChevronRight size={12} className="text-gold-500" />
                  <span>{lnk.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Operational Direct Details */}
        <div className="space-y-4">
          <h4 className="font-display font-extrabold text-sm text-white uppercase tracking-wider">
            Locate Us
          </h4>
          <ul className="space-y-3.5 text-xs font-medium text-neutral-400">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="text-gold-500 shrink-0 mt-0.5" />
              <span>Burhanpur Road, Near V. S. Naik College, Raver, Maharashtra 425508</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-gold-500" />
              <a href="tel:+919422280456" className="hover:text-white transition-colors font-mono">
                +91 94222 80456
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MessageSquare size={16} className="text-gold-500" />
              <a 
                href="https://wa.me/919422280456?text=Hi%20Rasbhog!%20" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-white transition-colors text-emerald-400 font-semibold"
              >
                Send WhatsApp Inquiry
              </a>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Legal bar */}
      <div className="border-t border-neutral-900 bg-neutral-950 py-6 text-xs text-center text-neutral-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} Rasbhog Pure Veg Family Restaurant. All Rights Reserved.</p>
          <p className="flex items-center justify-center gap-1">
            Made with <Heart size={12} className="text-rose-500 fill-rose-500" /> for the connoisseurs of Raver.
          </p>
        </div>
      </div>

    </footer>
  );
}
