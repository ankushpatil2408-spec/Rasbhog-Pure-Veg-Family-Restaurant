import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data';
import { Maximize2, X, Eye, Image } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface GalleryProps {
  darkMode: boolean;
}

export default function Gallery({ darkMode }: GalleryProps) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedItem, setSelectedItem] = useState<any | null>(null);

  const filters = ['All', 'Thali', 'Interior', 'South Indian', 'Punjabi', 'Snacks'];

  const filteredItems = activeFilter === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category.toLowerCase() === activeFilter.toLowerCase());

  return (
    <section 
      id="gallery-section" 
      className={`py-20 transition-colors ${
        darkMode ? 'bg-neutral-900 bg-grid-pattern-dark text-white' : 'bg-white bg-grid-pattern text-neutral-800'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-[0.25em] font-bold text-gold-500 block mb-3">
            A Feast for the Eyes
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display mb-4">
            Our Kitchen & <span className="text-gradient">Dining Gallery</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-gold-500 to-amber-300 mx-auto rounded-full" />
          <p className={`text-xs sm:text-sm mt-3 ${darkMode ? 'text-neutral-400' : 'text-neutral-500'}`}>
            Take a visual tour of Rasbhog. Experience the luxury of our family dining hall, our traditional clay tandoors, and the artistry of our plating before you visit.
          </p>
        </div>

        {/* Gallery Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-gold-500 text-white shadow-md'
                  : darkMode
                    ? 'bg-neutral-950 border border-neutral-800 text-neutral-400 hover:text-white'
                    : 'bg-gold-50/50 border border-gold-100 text-gold-800 hover:border-gold-500/30'
              }`}
              id={`gal-filter-${filter.toLowerCase().replace(' ', '-')}`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <motion.div
              layout
              key={item.id}
              className="relative rounded-3xl overflow-hidden shadow-md border border-neutral-200/10 group cursor-pointer aspect-[4/3]"
              onClick={() => setSelectedItem(item)}
              whileHover={{ y: -4 }}
              id={`gallery-item-${item.id}`}
            >
              {/* Photo */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />

              {/* Dark Overlay & Title */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-[10px] uppercase font-extrabold text-gold-400 tracking-widest mb-1">
                  {item.category}
                </span>
                <h3 className="text-white font-display font-bold text-base leading-snug">
                  {item.title}
                </h3>
                <div className="flex items-center gap-1.5 mt-3 text-white/80 text-xs font-bold">
                  <Eye size={14} className="text-gold-400" />
                  <span>Click to expand view</span>
                </div>
              </div>

              {/* Minimalist expand indicator (always visible on top right) */}
              <div className="absolute top-4 right-4 p-2 rounded-full bg-black/40 text-white opacity-60 group-hover:opacity-100 transition-opacity">
                <Maximize2 size={14} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox Modal (Click to View) */}
        <AnimatePresence>
          {selectedItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedItem(null)}
            >
              <button
                className="absolute top-4 right-4 p-3 rounded-full bg-neutral-900/60 text-white hover:bg-neutral-800 hover:text-gold-400 transition-all cursor-pointer"
                onClick={() => setSelectedItem(null)}
                aria-label="Close Lightbox"
                id="close-lightbox-btn"
              >
                <X size={24} />
              </button>

              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: 'spring', damping: 25 }}
                className="relative max-w-4xl max-h-[85vh] w-full rounded-2xl overflow-hidden border border-white/10"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="w-full h-auto max-h-[70vh] object-contain mx-auto bg-neutral-950"
                />
                
                {/* Labeled description bar inside modal */}
                <div className="p-6 bg-neutral-950 text-white border-t border-neutral-900">
                  <span className="text-xs uppercase tracking-widest font-extrabold text-gold-400">
                    {selectedItem.category} Food Gallery
                  </span>
                  <h3 className="text-lg font-extrabold font-display mt-1">
                    {selectedItem.title}
                  </h3>
                  <p className="text-[11px] text-neutral-400 mt-1">
                    Authentic vegetarian culinary experiences daily at Rasbhog Pure Veg Family Restaurant, Raver.
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
