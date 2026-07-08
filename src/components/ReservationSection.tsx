import React, { useState, useEffect } from 'react';
import { Calendar, Users, Clock, CheckCircle, Smartphone, User, Mail, Award, AlertTriangle } from 'lucide-react';
import { Reservation } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface ReservationSectionProps {
  darkMode: boolean;
  preOrderedThali?: any; // To receive from Thali Customizer
  clearPreOrderedThali?: () => void;
}

export default function ReservationSection({ 
  darkMode, 
  preOrderedThali,
  clearPreOrderedThali 
}: ReservationSectionProps) {
  // Input states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('19:30');
  const [guests, setGuests] = useState(4);
  const [tableType, setTableType] = useState<'Family Round Table' | 'Student Lounge Table' | 'Corporate Meeting Booth' | 'Premium Couple Spot'>('Family Round Table');
  const [specialRequests, setSpecialRequests] = useState('');

  // Ticket status state
  const [confirmedReservation, setConfirmedReservation] = useState<Reservation | null>(null);

  // Setup current date as min date
  const [minDateString, setMinDateString] = useState('');
  useEffect(() => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    setMinDateString(`${yyyy}-${mm}-${dd}`);
    setDate(`${yyyy}-${mm}-${dd}`);
  }, []);

  const handleBookTable = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !date) return;

    // Build reservation object
    const newBooking: Reservation = {
      id: `RAS-${Math.floor(100000 + Math.random() * 900000)}`,
      name,
      email,
      phone,
      date,
      time,
      guests,
      tableType,
      specialRequests: preOrderedThali 
        ? `${specialRequests ? specialRequests + ' | ' : ''}PRE-ORDERED FOOD: ${preOrderedThali.name} (${preOrderedThali.paneer} + ${preOrderedThali.dessert})`
        : specialRequests,
      status: 'Confirmed',
    };

    // Save in localStorage array
    const existing = localStorage.getItem('rasbhog_bookings');
    let bookingsList = [];
    if (existing) {
      try {
        bookingsList = JSON.parse(existing);
      } catch (err) {}
    }
    bookingsList.push(newBooking);
    localStorage.setItem('rasbhog_bookings', JSON.stringify(bookingsList));

    setConfirmedReservation(newBooking);
  };

  const handleDismissTicket = () => {
    setConfirmedReservation(null);
    setName('');
    setEmail('');
    setPhone('');
    setSpecialRequests('');
    if (clearPreOrderedThali) clearPreOrderedThali();
  };

  return (
    <section 
      id="reservations-form-section" 
      className={`py-20 transition-colors ${
        darkMode ? 'bg-neutral-900 bg-grid-pattern-dark text-white' : 'bg-gold-50/20 bg-grid-pattern text-neutral-800'
      }`}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-[0.25em] font-bold text-gold-500 block mb-3">
            Secure Your Table
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display mb-4">
            Online Table <span className="text-gradient">Reservations</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-gold-500 to-amber-300 mx-auto rounded-full" />
          <p className={`text-xs sm:text-sm mt-3 ${darkMode ? 'text-neutral-400' : 'text-neutral-500'}`}>
            Skip the weekend queues! Secure preferred zones for family gatherings, college birthday bashes, or quiet corporate dinners. Immediate local SMS-friendly verification.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!confirmedReservation ? (
            /* Reservation Form */
            <motion.div
              key="reservation-form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`p-6 md:p-10 rounded-3xl border ${
                darkMode ? 'bg-neutral-950/80 border-neutral-800' : 'bg-white border-neutral-200 shadow-xl'
              }`}
            >
              <form onSubmit={handleBookTable} className="space-y-6">
                
                {/* Visual Alert for Pre-Ordered Foods */}
                {preOrderedThali && (
                  <div className="p-4 rounded-2xl bg-gold-500/10 border border-gold-500/30 text-gold-600 dark:text-gold-400 flex items-center justify-between gap-3 text-xs font-semibold">
                    <div className="flex items-center gap-2">
                      <Award size={18} className="text-gold-500 animate-bounce" />
                      <span>
                        Custom Thali Linked! We will prepare <strong>{preOrderedThali.paneer} + {preOrderedThali.dessert}</strong> for your guests.
                      </span>
                    </div>
                    <button 
                      type="button" 
                      onClick={clearPreOrderedThali} 
                      className="text-neutral-400 hover:text-rose-500 transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                )}

                {/* Primary Fields Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Guest Name */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400">
                      Primary Guest Name
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-neutral-400">
                        <User size={16} />
                      </span>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Anand Patil"
                        className={`w-full pl-10 pr-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 border transition-all ${
                          darkMode
                            ? 'bg-neutral-900 border-neutral-800 text-white placeholder-neutral-600'
                            : 'bg-neutral-50 border-neutral-200 text-neutral-800 placeholder-neutral-400'
                        }`}
                        id="res-input-name"
                      />
                    </div>
                  </div>

                  {/* Mobile Number */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400">
                      WhatsApp Mobile Number
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-neutral-400">
                        <Smartphone size={16} />
                      </span>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 94222-XXXXX"
                        className={`w-full pl-10 pr-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 border transition-all ${
                          darkMode
                            ? 'bg-neutral-900 border-neutral-800 text-white placeholder-neutral-600'
                            : 'bg-neutral-50 border-neutral-200 text-neutral-800 placeholder-neutral-400'
                        }`}
                        id="res-input-phone"
                      />
                    </div>
                  </div>

                  {/* Email Address */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400">
                      Email Address (Optional)
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-neutral-400">
                        <Mail size={16} />
                      </span>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="anand@example.com"
                        className={`w-full pl-10 pr-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 border transition-all ${
                          darkMode
                            ? 'bg-neutral-900 border-neutral-800 text-white placeholder-neutral-600'
                            : 'bg-neutral-50 border-neutral-200 text-neutral-800 placeholder-neutral-400'
                        }`}
                        id="res-input-email"
                      />
                    </div>
                  </div>

                  {/* Dining Zone Style Selection */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400">
                      Preferred Dining Spot
                    </label>
                    <select
                      value={tableType}
                      onChange={(e) => setTableType(e.target.value as any)}
                      className={`w-full px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 border transition-all ${
                        darkMode
                          ? 'bg-neutral-900 border-neutral-800 text-white'
                          : 'bg-neutral-50 border-neutral-200 text-neutral-800'
                      }`}
                      id="res-input-tabletype"
                    >
                      <option value="Family Round Table">Family Round Table (Cozy, Spacious)</option>
                      <option value="Student Lounge Table">Student Lounge Table (Adjacent to Wi-Fi)</option>
                      <option value="Corporate Meeting Booth">Corporate Meeting Booth (Quiet, Power Outlets)</option>
                      <option value="Premium Couple Spot">Premium Couple Spot (Sofa seating)</option>
                    </select>
                  </div>

                  {/* Date Picker */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400">
                      Reservation Date
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-neutral-400 pointer-events-none">
                        <Calendar size={16} />
                      </span>
                      <input
                        type="date"
                        required
                        min={minDateString}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className={`w-full pl-10 pr-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 border transition-all ${
                          darkMode
                            ? 'bg-neutral-900 border-neutral-800 text-white'
                            : 'bg-neutral-50 border-neutral-200 text-neutral-800'
                        }`}
                        id="res-input-date"
                      />
                    </div>
                  </div>

                  {/* Time Selector */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400">
                      Dinner/Lunch Time Slot
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-neutral-400 pointer-events-none">
                        <Clock size={16} />
                      </span>
                      <select
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className={`w-full pl-10 pr-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 border transition-all ${
                          darkMode
                            ? 'bg-neutral-900 border-neutral-800 text-white'
                            : 'bg-neutral-50 border-neutral-200 text-neutral-800'
                        }`}
                        id="res-input-time"
                      >
                        {/* Lunch */}
                        <optgroup label="Lunch Slots (11 AM - 3 PM)">
                          <option value="11:30">11:30 AM</option>
                          <option value="12:00">12:00 PM</option>
                          <option value="12:30">12:30 PM</option>
                          <option value="13:00">01:00 PM</option>
                          <option value="13:30">01:30 PM</option>
                          <option value="14:00">02:00 PM</option>
                        </optgroup>
                        {/* Dinner */}
                        <optgroup label="Dinner Slots (7 PM - 11 PM)">
                          <option value="19:00">07:00 PM</option>
                          <option value="19:30">07:30 PM</option>
                          <option value="20:00">08:00 PM</option>
                          <option value="20:30">08:30 PM</option>
                          <option value="21:00">09:00 PM</option>
                          <option value="21:30">09:30 PM</option>
                          <option value="22:00">10:00 PM</option>
                        </optgroup>
                      </select>
                    </div>
                  </div>

                  {/* Number of Guests */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400">
                      Total Diners / Guests
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-neutral-400 pointer-events-none">
                        <Users size={16} />
                      </span>
                      <input
                        type="number"
                        min={1}
                        max={30}
                        required
                        value={guests}
                        onChange={(e) => setGuests(parseInt(e.target.value) || 1)}
                        className={`w-full pl-10 pr-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 border transition-all ${
                          darkMode
                            ? 'bg-neutral-900 border-neutral-800 text-white'
                            : 'bg-neutral-50 border-neutral-200 text-neutral-800'
                        }`}
                        id="res-input-guests"
                      />
                    </div>
                  </div>

                </div>

                {/* Special Requests */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400">
                    Special Accommodations or Requests
                  </label>
                  <textarea
                    rows={3}
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder="e.g. Jain style preparation (no onion/garlic), high-chair for infant, wheelchair accessibility, birthday decoration request..."
                    className={`w-full px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 border transition-all ${
                      darkMode
                        ? 'bg-neutral-900 border-neutral-800 text-white placeholder-neutral-600'
                        : 'bg-neutral-50 border-neutral-200 text-neutral-800 placeholder-neutral-400'
                    }`}
                    id="res-input-special"
                  />
                </div>

                {/* Submission CTA */}
                <div className="pt-4 text-center">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-10 py-4 rounded-full text-sm font-bold text-white bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-600 hover:to-amber-700 shadow-xl shadow-gold-500/25 cursor-pointer active:scale-95 transition-all"
                    id="res-submit-btn"
                  >
                    Confirm Instant Booking
                  </button>
                  <p className="text-[10px] text-neutral-500 mt-2">
                    ● No credit card required. Confirmation SMS details will load locally.
                  </p>
                </div>

              </form>
            </motion.div>
          ) : (
            /* Visual Confirmation Ticket (Masterpiece) */
            <motion.div
              key="confirmation-ticket"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className={`p-8 rounded-3xl border text-center space-y-6 relative overflow-hidden ${
                darkMode ? 'bg-neutral-950 border-gold-500/30' : 'bg-white border-gold-300 shadow-2xl'
              }`}
            >
              {/* Ticket side-notches for ultra-realistic voucher look */}
              <div className="absolute top-1/2 -left-4 -translate-y-1/2 w-8 h-8 rounded-full bg-neutral-900 dark:bg-neutral-900/40 border border-neutral-200 dark:border-neutral-800 z-10" />
              <div className="absolute top-1/2 -right-4 -translate-y-1/2 w-8 h-8 rounded-full bg-neutral-900 dark:bg-neutral-900/40 border border-neutral-200 dark:border-neutral-800 z-10" />

              <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto text-emerald-500">
                <CheckCircle size={40} />
              </div>

              <div className="space-y-1">
                <span className="text-xs uppercase tracking-[0.2em] font-extrabold text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full">
                  Booking Confirmed!
                </span>
                <h3 className="text-2xl font-extrabold font-display pt-2">
                  See You Soon, {confirmedReservation.name}!
                </h3>
                <p className="text-xs text-neutral-500">
                  Your premium dining table is reserved. Show this digital pass on arrival.
                </p>
              </div>

              {/* Booking Reference Ticket specs */}
              <div className={`p-6 rounded-2xl border text-left grid grid-cols-2 gap-4 ${
                darkMode ? 'bg-neutral-900/80 border-neutral-800' : 'bg-gold-50/20 border-gold-100'
              }`}>
                <div>
                  <span className="block text-[10px] uppercase font-bold text-neutral-400">Booking Ref</span>
                  <span className="text-sm font-black font-mono text-gold-500">{confirmedReservation.id}</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-bold text-neutral-400">Preferred Zone</span>
                  <span className="text-xs font-bold text-neutral-700 dark:text-neutral-200">{confirmedReservation.tableType}</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-bold text-neutral-400">Diners</span>
                  <span className="text-xs font-bold text-neutral-700 dark:text-neutral-200">{confirmedReservation.guests} Guests</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-bold text-neutral-400">Date & Slot</span>
                  <span className="text-xs font-bold text-neutral-700 dark:text-neutral-200">
                    {confirmedReservation.date} @ {confirmedReservation.time}
                  </span>
                </div>
                <div className="col-span-2 pt-2 border-t border-dashed border-neutral-200 dark:border-neutral-800">
                  <span className="block text-[10px] uppercase font-bold text-neutral-400">WhatsApp Phone Contact</span>
                  <span className="text-xs font-semibold text-neutral-700 dark:text-neutral-200">{confirmedReservation.phone}</span>
                </div>

                {confirmedReservation.specialRequests && (
                  <div className="col-span-2 pt-2 border-t border-neutral-200 dark:border-neutral-800">
                    <span className="block text-[10px] uppercase font-bold text-neutral-400">Accompanying Requests & Orders</span>
                    <span className="text-xs font-medium text-neutral-500 italic block mt-0.5 leading-normal">
                      "{confirmedReservation.specialRequests}"
                    </span>
                  </div>
                )}
              </div>

              {/* Safety guidelines details */}
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-left text-[11px] text-amber-600 dark:text-amber-400 flex items-start gap-2 leading-relaxed">
                <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                <span>
                  <strong>Polite Note:</strong> We hold reserved tables for a maximum of 20 minutes past your scheduled slot. If you are delayed on Burhanpur Road, kindly call us at <strong>+91 94222 80456</strong> so we can lock your slot.
                </span>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href={`https://wa.me/919422280456?text=Hi%20Rasbhog!%20I've%20confirmed%20my%20reservation%20online.%20Ref%20ID:%20${confirmedReservation.id}.%20Please%20verify.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 text-center text-xs font-extrabold uppercase tracking-widest text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl"
                >
                  Confirm on WhatsApp
                </a>
                <button
                  onClick={handleDismissTicket}
                  className="px-6 py-3 text-xs font-extrabold uppercase tracking-widest border border-neutral-300 dark:border-neutral-800 text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-xl"
                  id="res-dismiss-ticket-btn"
                >
                  Create New Booking
                </button>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
