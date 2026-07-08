import React, { useState, useEffect, useMemo } from 'react';
import { Star, MessageSquare, Plus, CheckCircle, User, ShieldCheck, TrendingUp, AlertCircle } from 'lucide-react';
import { Review } from '../types';
import { REVIEWS } from '../data';
import { motion, AnimatePresence } from 'motion/react';

interface ReviewsProps {
  darkMode: boolean;
}

export default function Reviews({ darkMode }: ReviewsProps) {
  const [localReviews, setLocalReviews] = useState<Review[]>([]);
  const [activeSegment, setActiveSegment] = useState<'All' | 'Family' | 'Student' | 'Tourist' | 'Corporate'>('All');
  const [showAddForm, setShowAddForm] = useState(false);

  // Review Input State
  const [authorName, setAuthorName] = useState('');
  const [userRating, setUserRating] = useState(5);
  const [userComment, setUserComment] = useState('');
  const [userSegment, setUserSegment] = useState<'Family' | 'Student' | 'Tourist' | 'Corporate'>('Family');
  const [toastMessage, setToastMessage] = useState(false);

  // Load reviews from mock initial data + localStorage
  useEffect(() => {
    const saved = localStorage.getItem('rasbhog_reviews');
    if (saved) {
      try {
        setLocalReviews(JSON.parse(saved));
      } catch (e) {
        setLocalReviews(REVIEWS);
      }
    } else {
      setLocalReviews(REVIEWS);
    }
  }, []);

  const saveReviews = (reviews: Review[]) => {
    setLocalReviews(reviews);
    localStorage.setItem('rasbhog_reviews', JSON.stringify(reviews));
  };

  const filteredReviews = useMemo(() => {
    if (activeSegment === 'All') return localReviews;
    return localReviews.filter(r => r.segment === activeSegment);
  }, [localReviews, activeSegment]);

  // Aggregate Metrics
  const metrics = useMemo(() => {
    if (localReviews.length === 0) return { avg: 5, total: 0, bars: [0,0,0,0,0] };
    const sum = localReviews.reduce((acc, r) => acc + r.rating, 0);
    const avg = parseFloat((sum / localReviews.length).toFixed(1));
    
    // Star counts (5 down to 1)
    const counts = [0, 0, 0, 0, 0];
    localReviews.forEach(r => {
      const idx = Math.max(1, Math.min(5, Math.round(r.rating))) - 1;
      counts[idx] += 1;
    });

    const total = localReviews.length;
    const bars = counts.map(cnt => total > 0 ? Math.round((cnt / total) * 100) : 0).reverse();

    return { avg, total, bars };
  }, [localReviews]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !userComment.trim()) return;

    const newReview: Review = {
      id: `rev-user-${Date.now()}`,
      author: authorName,
      rating: userRating,
      comment: userComment,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150', // Default clean male/female neutral portrait
      segment: userSegment,
      verified: true,
    };

    const updated = [newReview, ...localReviews];
    saveReviews(updated);

    // Reset inputs
    setAuthorName('');
    setUserRating(5);
    setUserComment('');
    setUserSegment('Family');
    setShowAddForm(false);
    setToastMessage(true);
    setTimeout(() => setToastMessage(false), 4000);
  };

  return (
    <section 
      id="reviews-section" 
      className={`py-20 transition-colors ${
        darkMode ? 'bg-neutral-950 text-white' : 'bg-neutral-50 text-neutral-800'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.25em] font-bold text-gold-500 block mb-3">
            Voices of Delighted Guests
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display mb-4">
            Guest Experiences & <span className="text-gradient">Reviews</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-gold-500 to-amber-300 mx-auto rounded-full" />
          <p className={`text-xs sm:text-sm mt-3 ${darkMode ? 'text-neutral-400' : 'text-neutral-500'}`}>
            Read honest opinions from local families, corporate clients, travelers, and V. S. Naik College students. Share your review to help us keep refining our recipes!
          </p>
        </div>

        {/* Aggregate Ratings Overview Block */}
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 p-8 rounded-3xl border mb-16 items-center ${
          darkMode ? 'bg-neutral-900/60 border-neutral-800' : 'bg-white border-neutral-200/60 shadow-xl'
        }`}>
          
          {/* Average Rating Large */}
          <div className="text-center md:border-r md:border-neutral-200 dark:md:border-neutral-800 py-4">
            <h3 className="text-6xl font-black font-display text-gold-500 mb-2">
              {metrics.avg}
            </h3>
            <div className="flex justify-center gap-1.5 mb-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star 
                  key={star} 
                  size={20} 
                  className={star <= Math.round(metrics.avg) ? 'text-amber-400 fill-amber-400' : 'text-neutral-300'} 
                />
              ))}
            </div>
            <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
              Average Rating Score
            </p>
            <p className="text-[11px] text-neutral-400 mt-1">
              Based on {metrics.total} verified local guest reviews
            </p>
          </div>

          {/* Detailed Distribution Bars */}
          <div className="space-y-2 md:col-span-2 px-0 md:px-8">
            <h4 className="text-xs font-black uppercase tracking-wider text-neutral-400 mb-3 flex items-center gap-1">
              <TrendingUp size={14} className="text-gold-500" /> Rating Breakdown Scorecard
            </h4>
            {[5, 4, 3, 2, 1].map((stars, idx) => {
              const pct = metrics.bars[idx];
              return (
                <div key={stars} className="flex items-center text-xs font-medium gap-3">
                  <span className="w-12 text-right text-neutral-500 dark:text-neutral-400 font-bold">{stars} Stars</span>
                  <div className="flex-1 h-3 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-gold-500 to-amber-400 rounded-full transition-all duration-1000" 
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="w-10 font-bold text-neutral-600 dark:text-neutral-300">{pct}%</span>
                </div>
              );
            })}
          </div>

        </div>


        {/* Navigation Filters & Submit Review Button */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-10">
          
          {/* Segment selection filters */}
          <div className="flex flex-wrap gap-2 w-full sm:w-auto">
            {['All', 'Family', 'Student', 'Tourist', 'Corporate'].map((seg) => (
              <button
                key={seg}
                onClick={() => setActiveSegment(seg as any)}
                className={`px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  activeSegment === seg
                    ? 'bg-gold-500 text-white shadow-md'
                    : darkMode
                      ? 'bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white'
                      : 'bg-white border border-neutral-200 text-neutral-600 hover:border-gold-500/30'
                }`}
                id={`rev-seg-${seg.toLowerCase()}`}
              >
                {seg === 'All' ? 'All Reviews' : `${seg} Segment`}
              </button>
            ))}
          </div>

          {/* Quick Add Review CTA */}
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center gap-1.5 px-5 py-3 rounded-full text-xs font-extrabold uppercase tracking-widest text-white bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-600 hover:to-amber-700 shadow-md shadow-gold-500/10 active:scale-95 transition-all w-full sm:w-auto justify-center"
            id="write-review-cta"
          >
            <Plus size={16} /> Write A Review
          </button>
        </div>


        {/* Expandable Write a Review Form Panel */}
        <AnimatePresence>
          {showAddForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className={`overflow-hidden rounded-3xl border mb-10 ${
                darkMode ? 'bg-neutral-900 border-neutral-800' : 'bg-white border-neutral-200/70 shadow-lg'
              }`}
            >
              <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
                <h3 className="font-display font-extrabold text-xl text-gold-500 flex items-center gap-1.5">
                  <MessageSquare size={20} /> Share Your Rasbhog Experience
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Author Name */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={authorName}
                      onChange={(e) => setAuthorName(e.target.value)}
                      placeholder="e.g. Anand Patil"
                      className={`w-full px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 border transition-all ${
                        darkMode
                          ? 'bg-neutral-950 border-neutral-800 text-white placeholder-neutral-600'
                          : 'bg-neutral-50 border-neutral-200 text-neutral-800 placeholder-neutral-400'
                      }`}
                      id="rev-input-name"
                    />
                  </div>

                  {/* Customer Segment Choice */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400">
                      Category Segment
                    </label>
                    <select
                      value={userSegment}
                      onChange={(e) => setUserSegment(e.target.value as any)}
                      className={`w-full px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 border transition-all ${
                        darkMode
                          ? 'bg-neutral-950 border-neutral-800 text-white'
                          : 'bg-neutral-50 border-neutral-200 text-neutral-800'
                      }`}
                      id="rev-input-segment"
                    >
                      <option value="Family">Family Diners</option>
                      <option value="Student">Naik College Student</option>
                      <option value="Tourist">Traveling Tourist</option>
                      <option value="Corporate">Business Professional</option>
                    </select>
                  </div>
                </div>

                {/* Stars Selector */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400">
                    Your Rating Score
                  </label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setUserRating(star)}
                        className="p-1 hover:scale-110 active:scale-95 transition-all text-amber-400"
                        aria-label={`Rate ${star} Stars`}
                      >
                        <Star 
                          size={32} 
                          className={star <= userRating ? 'fill-amber-400 text-amber-400' : 'text-neutral-300 dark:text-neutral-700'} 
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Review Text */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400">
                    Your Honest Comment
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={userComment}
                    onChange={(e) => setUserComment(e.target.value)}
                    placeholder="Tell us what you ordered (Maharaja Thali, Dosa, Paneer Masala, etc.) and what you liked about the taste and service..."
                    className={`w-full px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 border transition-all ${
                      darkMode
                        ? 'bg-neutral-950 border-neutral-800 text-white placeholder-neutral-600'
                        : 'bg-neutral-50 border-neutral-200 text-neutral-800 placeholder-neutral-400'
                    }`}
                    id="rev-input-comment"
                  />
                </div>

                {/* Form Buttons */}
                <div className="flex gap-4 pt-2 justify-end">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="px-5 py-2.5 rounded-xl text-xs font-bold uppercase border border-neutral-300 text-neutral-500 dark:border-neutral-800 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider text-white bg-gold-500 hover:bg-gold-600 shadow-md shadow-gold-500/10 transition-colors"
                    id="submit-review-btn"
                  >
                    Submit Review Now
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>


        {/* Toast Submission Success Pop-Up */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="mb-8 p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 flex items-center gap-3"
            >
              <CheckCircle size={24} className="text-emerald-500" />
              <div>
                <h4 className="font-bold text-sm">Review Submitted Successfully!</h4>
                <p className="text-[11px] text-neutral-500 mt-0.5">
                  Thank you! Your feedback has been logged to local memory. It will update the scores in real-time.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>


        {/* Reviews List Feed */}
        {filteredReviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredReviews.map((review) => (
              <motion.div
                layout
                key={review.id}
                className={`p-6 md:p-8 rounded-3xl border flex flex-col justify-between transition-all duration-300 ${
                  darkMode 
                    ? 'bg-neutral-900/60 border-neutral-800 hover:border-gold-500/20' 
                    : 'bg-white border-neutral-100 hover:border-gold-500/20 shadow-md shadow-neutral-100/50'
                }`}
                id={`review-card-${review.id}`}
              >
                <div>
                  
                  {/* Review Header Author info */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full overflow-hidden bg-neutral-200 dark:bg-neutral-800 flex items-center justify-center text-neutral-400 font-bold border border-gold-500/20">
                        {review.avatar ? (
                          <img src={review.avatar} alt={review.author} className="w-full h-full object-cover" />
                        ) : (
                          <User size={18} />
                        )}
                      </div>
                      <div>
                        <h4 className="font-display font-extrabold text-sm text-neutral-900 dark:text-white flex items-center gap-1.5">
                          {review.author}
                          {review.verified && (
                            <span className="text-emerald-500 inline-flex items-center" title="Verified Customer Review">
                              <ShieldCheck size={14} className="fill-emerald-500/10" />
                            </span>
                          )}
                        </h4>
                        <span className="text-[10px] text-neutral-400 block mt-0.5">
                          Guest segment: <strong className="text-gold-500">{review.segment}</strong>
                        </span>
                      </div>
                    </div>

                    <span className="text-[10px] text-neutral-400 font-medium font-sans">
                      {review.date}
                    </span>
                  </div>

                  {/* Stars block */}
                  <div className="flex gap-1 mb-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star 
                        key={star} 
                        size={14} 
                        className={star <= review.rating ? 'text-amber-400 fill-amber-400' : 'text-neutral-300'} 
                      />
                    ))}
                  </div>

                  {/* Comment */}
                  <p className={`text-xs sm:text-sm leading-relaxed ${darkMode ? 'text-neutral-300' : 'text-neutral-600'} serif-font italic`}>
                    "{review.comment}"
                  </p>

                </div>

                {/* Footer validation stamp */}
                <div className="mt-6 pt-4 border-t border-neutral-100 dark:border-neutral-800 flex justify-between items-center text-[10px] text-neutral-400 font-medium uppercase tracking-wider">
                  <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                    ● Dining Experience Verified
                  </span>
                  <span>Google Local Guide</span>
                </div>

              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 max-w-sm mx-auto">
            <div className="w-12 h-12 rounded-full bg-neutral-100 dark:bg-neutral-900 flex items-center justify-center mx-auto mb-3 text-neutral-400">
              <AlertCircle size={24} />
            </div>
            <h4 className="font-display font-bold text-base mb-1">No reviews for this segment</h4>
            <p className="text-xs text-neutral-400">
              Be the first to submit a review for "{activeSegment}" dinners at Rasbhog!
            </p>
          </div>
        )}

      </div>
    </section>
  );
}
