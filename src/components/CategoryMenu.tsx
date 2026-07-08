import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, Flame, Star, ShoppingBag, Sparkles, AlertCircle, RefreshCw } from 'lucide-react';
import { Dish } from '../types';
import { DISHES, DISH_CATEGORIES } from '../data';
import { motion, AnimatePresence } from 'motion/react';

interface CategoryMenuProps {
  activeCategory: string; // can be 'all', 'thali', 'south-indian', 'punjabi', 'chinese', 'fast-food'
  setActiveCategory: (cat: string) => void;
  darkMode: boolean;
  onAddToWishlist?: (dish: Dish) => void;
  wishlistCount?: number;
}

export default function CategoryMenu({ 
  activeCategory, 
  setActiveCategory, 
  darkMode, 
  onAddToWishlist,
  wishlistCount = 0
}: CategoryMenuProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'default' | 'price-low' | 'price-high' | 'rating'>('default');
  const [spiceFilter, setSpiceFilter] = useState<'all' | 'low' | 'medium' | 'high'>('all');
  const [showSpecialsOnly, setShowSpecialsOnly] = useState(false);
  const [glutenFreeOnly, setGlutenFreeOnly] = useState(false);
  const [showFiltersPanel, setShowFiltersPanel] = useState(false);

  // Filter & Sort Logic
  const filteredDishes = useMemo(() => {
    let result = [...DISHES];

    // Filter by category
    if (activeCategory !== 'all') {
      result = result.filter(dish => dish.category === activeCategory);
    }

    // Filter by search query
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(dish => 
        dish.name.toLowerCase().includes(q) || 
        dish.description.toLowerCase().includes(q) ||
        dish.tags.some(tag => tag.toLowerCase().includes(q))
      );
    }

    // Filter by spice level
    if (spiceFilter !== 'all') {
      result = result.filter(dish => dish.isSpicy === spiceFilter);
    }

    // Filter by chef specials (Popular or Today's Special)
    if (showSpecialsOnly) {
      result = result.filter(dish => dish.isTodaySpecial || dish.isPopular);
    }

    // Filter by Gluten Free
    if (glutenFreeOnly) {
      result = result.filter(dish => dish.isGlutenFree);
    }

    // Sorting
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [activeCategory, searchQuery, sortBy, spiceFilter, showSpecialsOnly, glutenFreeOnly]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSortBy('default');
    setSpiceFilter('all');
    setShowSpecialsOnly(false);
    setGlutenFreeOnly(false);
    setActiveCategory('all');
  };

  return (
    <section 
      id="menu-catalog-section" 
      className={`py-20 transition-colors ${
        darkMode ? 'bg-neutral-950 text-white' : 'bg-white text-neutral-800'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-[0.25em] font-bold text-gold-500 block mb-3">
            Handcrafted Delicacies
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display mb-4">
            Explore Our <span className="text-gradient">Pure Veg Menu</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-gold-500 to-amber-300 mx-auto rounded-full" />
          <p className={`text-xs sm:text-sm mt-3 ${darkMode ? 'text-neutral-400' : 'text-neutral-500'}`}>
            Browse our carefully curated categories. Click on any category to view specific culinary creations. Add dishes to your reservation checklist to pre-order!
          </p>
        </div>

        {/* Categories Bar */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {DISH_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                window.scrollTo({
                  top: document.getElementById('menu-catalog-section')?.offsetTop ? document.getElementById('menu-catalog-section')!.offsetTop - 80 : 0,
                  behavior: 'smooth'
                });
              }}
              className={`px-5 py-3 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-300 flex items-center gap-2 border cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-gold-500 to-amber-600 text-white border-transparent shadow-lg shadow-gold-500/10 scale-105'
                  : darkMode
                    ? 'bg-neutral-900 border-neutral-800 hover:border-gold-500/30 text-neutral-300'
                    : 'bg-gold-50/50 border-gold-100 hover:border-gold-500/30 text-gold-800 shadow-sm'
              }`}
              id={`cat-btn-${cat.id}`}
            >
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Toolbar: Search, Filters Panel Toggle, Sort */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-8">
          {/* Search Box */}
          <div className="relative w-full md:max-w-md">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-400 pointer-events-none">
              <Search size={18} />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search paneer, dosa, thali, biryani..."
              className={`w-full pl-10 pr-4 py-3 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 border transition-all ${
                darkMode
                  ? 'bg-neutral-900 border-neutral-800 text-white placeholder-neutral-500'
                  : 'bg-neutral-50 border-neutral-200 text-neutral-800 placeholder-neutral-400'
              }`}
              id="menu-search-input"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-xs text-neutral-400 hover:text-gold-500"
              >
                Clear
              </button>
            )}
          </div>

          {/* Quick buttons & Sort */}
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
            <button
              onClick={() => setShowFiltersPanel(!showFiltersPanel)}
              className={`flex items-center gap-2 px-4 py-3 rounded-2xl text-xs font-bold border transition-colors ${
                showFiltersPanel || spiceFilter !== 'all' || showSpecialsOnly || glutenFreeOnly
                  ? 'bg-gold-500/10 border-gold-500 text-gold-500'
                  : darkMode
                    ? 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:border-neutral-700'
                    : 'bg-neutral-50 border-neutral-200 text-neutral-600 hover:border-neutral-300'
              }`}
              id="filter-panel-toggle"
            >
              <SlidersHorizontal size={16} />
              <span>Advanced Filters</span>
              {(spiceFilter !== 'all' || showSpecialsOnly || glutenFreeOnly) && (
                <span className="w-2 h-2 rounded-full bg-gold-500" />
              )}
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className={`px-4 py-3 rounded-2xl text-xs font-bold border focus:outline-none focus:ring-2 focus:ring-gold-500 transition-colors ${
                darkMode
                  ? 'bg-neutral-900 border-neutral-800 text-neutral-300'
                  : 'bg-neutral-50 border-neutral-200 text-neutral-600'
              }`}
              id="menu-sort-select"
            >
              <option value="default">Default Sorting</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Popularity (Rating)</option>
            </select>
          </div>
        </div>

        {/* Expandable Advanced Filters Panel */}
        <AnimatePresence>
          {showFiltersPanel && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className={`overflow-hidden rounded-3xl border mb-8 ${
                darkMode ? 'bg-neutral-900/60 border-neutral-800' : 'bg-gold-50/20 border-gold-100'
              }`}
            >
              <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Spice Selection */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gold-500 mb-3 flex items-center gap-1.5">
                    <Flame size={14} /> Spicy Preferences
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {['all', 'low', 'medium', 'high'].map((level) => (
                      <button
                        key={level}
                        onClick={() => setSpiceFilter(level as any)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border uppercase transition-colors ${
                          spiceFilter === level
                            ? 'bg-gold-500 text-white border-transparent'
                            : darkMode
                              ? 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:text-white'
                              : 'bg-white border-neutral-200 text-neutral-600 hover:border-neutral-400'
                        }`}
                      >
                        {level === 'all' ? 'Any' : level}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Dietary Tags */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gold-500 mb-3 flex items-center gap-1.5">
                    <Sparkles size={14} /> Dietary Filters
                  </h4>
                  <div className="flex flex-col gap-2">
                    <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                      <input
                        type="checkbox"
                        checked={glutenFreeOnly}
                        onChange={(e) => setGlutenFreeOnly(e.target.checked)}
                        className="rounded accent-gold-500"
                      />
                      <span>Gluten-Free Only</span>
                    </label>
                    <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                      <input
                        type="checkbox"
                        checked={showSpecialsOnly}
                        onChange={(e) => setShowSpecialsOnly(e.target.checked)}
                        className="rounded accent-gold-500"
                      />
                      <span>Show Chef Specials / Signature Items</span>
                    </label>
                  </div>
                </div>

                {/* Active Filter Indicators / Clear */}
                <div className="flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1">
                      Filtering Status
                    </h4>
                    <p className="text-[11px] text-neutral-500 leading-relaxed">
                      Showing <strong className="text-gold-500">{filteredDishes.length}</strong> delicious veg dishes matching selected parameters.
                    </p>
                  </div>
                  <button
                    onClick={handleResetFilters}
                    className="flex items-center justify-center gap-1.5 mt-4 px-4 py-2 bg-rose-500/10 text-rose-500 hover:bg-rose-500/20 rounded-xl text-xs font-bold transition-colors w-fit border border-rose-500/20"
                  >
                    <RefreshCw size={12} /> Reset Filters
                  </button>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Catalog Grid */}
        {filteredDishes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDishes.map((dish) => (
              <motion.div
                layout
                key={dish.id}
                className={`rounded-3xl border overflow-hidden shadow-sm transition-all duration-300 flex flex-col group ${
                  darkMode
                    ? 'bg-neutral-900 border-neutral-800 hover:border-gold-500/30 shadow-[0_10px_30px_rgba(0,0,0,0.4)]'
                    : 'bg-white border-neutral-100 hover:border-gold-500/30 hover:shadow-xl shadow-neutral-100'
                }`}
                id={`dish-card-${dish.id}`}
              >
                {/* Visual Header */}
                <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* Absolute badging */}
                  <div className="absolute top-4 left-4 flex flex-col gap-1.5">
                    {dish.isTodaySpecial && (
                      <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-amber-500 text-white shadow-md flex items-center gap-1">
                        <Sparkles size={10} /> Chef Special
                      </span>
                    )}
                    {dish.isPopular && (
                      <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-gold-500 text-white shadow-md">
                        ★ Best Seller
                      </span>
                    )}
                  </div>

                  {/* Rating Overlay */}
                  <div className="absolute bottom-4 right-4 flex items-center gap-1 px-2 py-1 rounded-lg bg-black/55 text-white text-xs font-bold backdrop-blur-sm">
                    <Star size={12} className="text-amber-400 fill-amber-400" />
                    <span>{dish.rating}</span>
                  </div>

                  {/* Pure Veg Green Dot Indicator */}
                  <div className="absolute top-4 right-4 w-7 h-7 bg-white rounded-lg flex items-center justify-center border-2 border-emerald-500">
                    <div className="w-3.5 h-3.5 rounded-full bg-emerald-500" />
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start gap-2 mb-2">
                      <h3 className="font-display font-extrabold text-lg text-neutral-900 dark:text-white group-hover:text-gold-500 transition-colors">
                        {dish.name}
                      </h3>
                      <div className="text-right">
                        <span className="font-display font-black text-lg text-gold-500">
                          ₹{dish.price}
                        </span>
                      </div>
                    </div>

                    <p className={`text-xs leading-relaxed mb-4 ${darkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
                      {dish.description}
                    </p>
                  </div>

                  <div>
                    {/* Tags & Spiciness indicators */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-neutral-100 dark:border-neutral-800">
                      <div className="flex items-center gap-1 text-[11px] font-semibold text-neutral-500 uppercase tracking-wider">
                        <span>Spicy:</span>
                        <div className="flex gap-0.5">
                          <Flame 
                            size={12} 
                            className={dish.isSpicy === 'low' || dish.isSpicy === 'medium' || dish.isSpicy === 'high' ? 'text-red-500 fill-red-500' : 'text-neutral-300'} 
                          />
                          <Flame 
                            size={12} 
                            className={dish.isSpicy === 'medium' || dish.isSpicy === 'high' ? 'text-red-500 fill-red-500' : 'text-neutral-300'} 
                          />
                          <Flame 
                            size={12} 
                            className={dish.isSpicy === 'high' ? 'text-red-500 fill-red-500' : 'text-neutral-300'} 
                          />
                        </div>
                      </div>

                      {dish.isGlutenFree && (
                        <span className="text-[10px] font-bold text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded-md">
                          Gluten-Free
                        </span>
                      )}
                    </div>

                    {/* Pre-order interactive button */}
                    {onAddToWishlist && (
                      <button
                        onClick={() => onAddToWishlist(dish)}
                        className={`w-full mt-4 py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition-all cursor-pointer ${
                          darkMode
                            ? 'bg-neutral-950 border-neutral-800 text-gold-400 hover:bg-neutral-800 hover:text-white'
                            : 'bg-gold-50/50 border-gold-100 text-gold-800 hover:bg-gold-500 hover:text-white'
                        }`}
                        id={`add-wishlist-${dish.id}`}
                      >
                        <ShoppingBag size={14} />
                        <span>Pre-Order With Booking</span>
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          /* Empty Search results state */
          <div className="text-center py-16 max-w-sm mx-auto">
            <div className="w-16 h-16 rounded-full bg-rose-500/10 flex items-center justify-center mx-auto mb-4 text-rose-500">
              <AlertCircle size={32} />
            </div>
            <h3 className="font-display font-bold text-lg mb-1">No Veg Dishes Found</h3>
            <p className={`text-xs ${darkMode ? 'text-neutral-500' : 'text-neutral-400'} mb-6`}>
              We couldn't find any dishes matching "{searchQuery}" with current filter parameters. Try checking your spelling or clearing advanced filters.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-5 py-2.5 rounded-full text-xs font-bold text-white bg-gold-500 hover:bg-gold-600 transition-colors"
            >
              Clear Search & Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
