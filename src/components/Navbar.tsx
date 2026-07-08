import React, { useState, useEffect } from 'react';
import { Menu as MenuIcon, X, Sun, Moon, Phone, MessageSquare, ChevronDown, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
}

export default function Navbar({ activePage, setActivePage, darkMode, setDarkMode }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuDropdownOpen, setMenuDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { 
      id: 'menu', 
      label: 'Our Menu', 
      dropdown: [
        { id: 'thali', label: 'Special Thali' },
        { id: 'south-indian', label: 'South Indian' },
        { id: 'punjabi', label: 'Punjabi Special' },
        { id: 'chinese', label: 'Chinese Delight' },
        { id: 'fast-food', label: 'Fast Food' },
      ]
    },
    { id: 'gallery', label: 'Gallery' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    setActivePage(id);
    setIsOpen(false);
    setMenuDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header 
      id="main-navbar" 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? darkMode 
            ? 'bg-neutral-950/95 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.5)] border-b border-neutral-800' 
            : 'bg-white/95 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.08)] border-b border-neutral-200'
          : 'bg-transparent'
      }`}
    >
      {/* Top micro-bar with Quick Contacts */}
      <div className={`hidden md:block py-1 px-6 border-b text-xs font-medium tracking-wide transition-colors ${
        darkMode 
          ? 'bg-neutral-950/40 border-neutral-900 text-neutral-400' 
          : 'bg-gold-50/50 border-gold-100/30 text-gold-800'
      }`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Pure Veg & Family Friendly
            </span>
            <span>|</span>
            <span>📍 Burhanpur Road, Raver, MH</span>
          </div>
          <div className="flex items-center space-x-4">
            <a href="tel:+919876543210" className="flex items-center gap-1 hover:text-gold-500 transition-colors">
              <Phone size={12} /> +91 94222 80456
            </a>
            <span>|</span>
            <a 
              href="https://wa.me/919422280456?text=Hello%20Rasbhog!%20I%20want%20to%20book%20a%20table%20or%20inquire%20about%20today's%20menu." 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-1 hover:text-emerald-500 transition-colors text-emerald-600 dark:text-emerald-400"
            >
              <MessageSquare size={12} /> WhatsApp Inquiry
            </a>
          </div>
        </div>
      </div>

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          onClick={() => handleNavClick('home')} 
          className="flex items-center gap-2 cursor-pointer group"
          id="brand-logo"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-gold-500 to-amber-300 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
            <Award className="text-white" size={20} />
          </div>
          <div>
            <span className={`block font-display font-extrabold text-xl tracking-tight leading-none ${
              darkMode ? 'text-white' : 'text-neutral-900'
            }`}>
              RASBHOG
            </span>
            <span className="block text-[9px] font-sans font-bold tracking-[0.25em] text-gold-500 uppercase">
              Pure Veg Family Resto
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-6">
          {navItems.map((item) => {
            if (item.dropdown) {
              return (
                <div 
                  key={item.id} 
                  className="relative"
                  onMouseEnter={() => setMenuDropdownOpen(true)}
                  onMouseLeave={() => setMenuDropdownOpen(false)}
                >
                  <button
                    onClick={() => handleNavClick('menu')}
                    className={`flex items-center gap-1 px-3 py-2 text-sm font-semibold tracking-wide rounded-md transition-all ${
                      activePage === 'menu' || item.dropdown.some(sub => sub.id === activePage)
                        ? 'text-gold-500'
                        : darkMode ? 'text-neutral-300 hover:text-white' : 'text-neutral-700 hover:text-neutral-950'
                    }`}
                  >
                    {item.label} <ChevronDown size={14} className={`transition-transform duration-200 ${menuDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {menuDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.15 }}
                        className={`absolute left-0 mt-1 w-56 rounded-xl shadow-xl overflow-hidden border ${
                          darkMode 
                            ? 'bg-neutral-900/95 border-neutral-800' 
                            : 'bg-white/95 border-neutral-100'
                        }`}
                      >
                        <div className="py-2">
                          <button
                            onClick={() => handleNavClick('menu')}
                            className={`w-full text-left px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-gold-500 border-b ${
                              darkMode ? 'border-neutral-800 hover:bg-neutral-800' : 'border-neutral-100 hover:bg-gold-50/50'
                            }`}
                          >
                            Browse Full Menu
                          </button>
                          {item.dropdown.map((subItem) => (
                            <button
                              key={subItem.id}
                              onClick={() => handleNavClick(subItem.id)}
                              className={`w-full text-left px-4 py-2.5 text-sm font-medium transition-colors ${
                                activePage === subItem.id
                                  ? 'text-gold-500 bg-gold-500/10'
                                  : darkMode 
                                    ? 'text-neutral-300 hover:text-white hover:bg-neutral-800' 
                                    : 'text-neutral-700 hover:text-neutral-950 hover:bg-gold-50/30'
                              }`}
                            >
                              {subItem.label}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-2 text-sm font-semibold tracking-wide rounded-md transition-all relative ${
                  activePage === item.id
                    ? 'text-gold-500'
                    : darkMode ? 'text-neutral-300 hover:text-white' : 'text-neutral-700 hover:text-neutral-950'
                }`}
              >
                {item.label}
                {activePage === item.id && (
                  <motion.div 
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-3 right-3 h-0.5 bg-gold-500 rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Action Controls */}
        <div className="hidden lg:flex items-center space-x-4">
          {/* Light/Dark Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-full transition-colors ${
              darkMode ? 'bg-neutral-900 hover:bg-neutral-800 text-gold-400' : 'bg-gold-50 hover:bg-gold-100 text-gold-600'
            }`}
            aria-label="Toggle theme"
            id="theme-toggle-btn"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Quick Reserve CTA */}
          <button
            onClick={() => handleNavClick('contact')}
            className="px-5 py-2.5 text-sm font-bold tracking-wide rounded-full text-white bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-600 hover:to-amber-700 shadow-md shadow-gold-500/20 active:scale-95 transition-all"
            id="nav-reservation-btn"
          >
            Book A Table
          </button>
        </div>

        {/* Mobile Navbar Controls */}
        <div className="flex lg:hidden items-center space-x-3">
          {/* Light/Dark Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-full transition-colors ${
              darkMode ? 'bg-neutral-900 hover:bg-neutral-800 text-gold-400' : 'bg-gold-50 hover:bg-gold-100 text-gold-600'
            }`}
            id="mobile-theme-toggle-btn"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`p-2 rounded-lg transition-colors ${
              darkMode ? 'text-white hover:bg-neutral-900' : 'text-neutral-900 hover:bg-neutral-100'
            }`}
            id="mobile-menu-toggle-btn"
          >
            {isOpen ? <X size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`lg:hidden border-t ${
              darkMode ? 'bg-neutral-950 border-neutral-900' : 'bg-white border-neutral-100'
            } overflow-hidden`}
          >
            <div className="px-4 py-6 space-y-2">
              {navItems.map((item) => {
                if (item.dropdown) {
                  return (
                    <div key={item.id} className="space-y-1">
                      <div className={`px-3 py-2 text-xs font-bold uppercase tracking-wider text-gold-500 border-b ${
                        darkMode ? 'border-neutral-900' : 'border-neutral-100'
                      }`}>
                        {item.label}
                      </div>
                      <div className="pl-3 space-y-1">
                        <button
                          onClick={() => handleNavClick('menu')}
                          className={`w-full text-left px-3 py-2 text-sm font-medium rounded-md ${
                            activePage === 'menu'
                              ? 'text-gold-500 bg-gold-500/10'
                              : darkMode ? 'text-neutral-400 hover:text-white' : 'text-neutral-600 hover:text-neutral-950'
                          }`}
                        >
                          All Categories
                        </button>
                        {item.dropdown.map((sub) => (
                          <button
                            key={sub.id}
                            onClick={() => handleNavClick(sub.id)}
                            className={`w-full text-left px-3 py-2 text-sm font-medium rounded-md ${
                              activePage === sub.id
                                ? 'text-gold-500 bg-gold-500/10'
                                : darkMode ? 'text-neutral-400 hover:text-white' : 'text-neutral-600 hover:text-neutral-950'
                            }`}
                          >
                            {sub.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                }

                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left px-3 py-2.5 text-base font-semibold rounded-lg transition-colors ${
                      activePage === item.id
                        ? 'text-gold-500 bg-gold-500/10'
                        : darkMode 
                          ? 'text-neutral-300 hover:text-white hover:bg-neutral-900' 
                          : 'text-neutral-700 hover:text-neutral-950 hover:bg-gold-50/40'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}

              <div className="pt-4 border-t border-neutral-200 dark:border-neutral-900 flex flex-col gap-3">
                <a
                  href="tel:+919422280456"
                  className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-gold-500 text-gold-500 font-bold text-sm"
                >
                  <Phone size={16} /> Call Resto
                </a>
                <button
                  onClick={() => handleNavClick('contact')}
                  className="w-full py-3 text-center text-white bg-gradient-to-r from-gold-500 to-amber-600 font-bold rounded-lg shadow-lg text-sm"
                >
                  Book A Table
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
