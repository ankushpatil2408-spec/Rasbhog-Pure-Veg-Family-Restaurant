import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageSquare, Send, CheckCircle, Smartphone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ContactSectionProps {
  darkMode: boolean;
}

export default function ContactSection({ darkMode }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim() || !phone.trim()) return;

    // Simulate sending
    setSuccess(true);
    setName('');
    setEmail('');
    setPhone('');
    setSubject('');
    setMessage('');
    setTimeout(() => setSuccess(false), 5000);
  };

  return (
    <section 
      id="contact-us-section" 
      className={`py-20 transition-colors ${
        darkMode ? 'bg-neutral-950 text-white' : 'bg-neutral-50 text-neutral-800'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.25em] font-bold text-gold-500 block mb-3">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display mb-4">
            Contact & <span className="text-gradient">Directions</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-gold-500 to-amber-300 mx-auto rounded-full" />
          <p className={`text-xs sm:text-sm mt-3 ${darkMode ? 'text-neutral-400' : 'text-neutral-500'}`}>
            Have inquiries about corporate catering, group party menu pricing, or private banquets? Drop us a message, dial our primary line, or drop by on Burhanpur Road.
          </p>
        </div>

        {/* Dual Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* LEFT: Contact details & Map Embed (7 columns) */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Quick Contacts grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Address detail */}
              <div className={`p-6 rounded-3xl border ${
                darkMode ? 'bg-neutral-900/60 border-neutral-800' : 'bg-white border-neutral-200/60 shadow-sm'
              }`}>
                <div className="w-10 h-10 rounded-2xl bg-gold-500/10 text-gold-500 flex items-center justify-center mb-4">
                  <MapPin size={20} />
                </div>
                <h4 className="font-display font-extrabold text-sm mb-1 text-neutral-900 dark:text-white">Our Address</h4>
                <p className="text-xs text-neutral-500 leading-relaxed font-medium">
                  Burhanpur Road, Near V. S. Naik College,<br />
                  Raver, Maharashtra 425508
                </p>
              </div>

              {/* Business hours detail */}
              <div className={`p-6 rounded-3xl border ${
                darkMode ? 'bg-neutral-900/60 border-neutral-800' : 'bg-white border-neutral-200/60 shadow-sm'
              }`}>
                <div className="w-10 h-10 rounded-2xl bg-gold-500/10 text-gold-500 flex items-center justify-center mb-4">
                  <Clock size={20} />
                </div>
                <h4 className="font-display font-extrabold text-sm mb-1 text-neutral-900 dark:text-white">Business Hours</h4>
                <p className="text-xs text-neutral-500 leading-relaxed font-medium">
                  Open Every Day:<br />
                  11:00 AM to 11:00 PM (IST)
                </p>
              </div>

              {/* Call detail */}
              <div className={`p-6 rounded-3xl border ${
                darkMode ? 'bg-neutral-900/60 border-neutral-800' : 'bg-white border-neutral-200/60 shadow-sm'
              }`}>
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-4">
                  <Phone size={20} />
                </div>
                <h4 className="font-display font-extrabold text-sm mb-1 text-neutral-900 dark:text-white">Direct Line</h4>
                <p className="text-xs text-neutral-500 leading-relaxed font-mono">
                  +91 94222 80456
                </p>
              </div>

              {/* WhatsApp details */}
              <div className={`p-6 rounded-3xl border ${
                darkMode ? 'bg-neutral-900/60 border-neutral-800' : 'bg-white border-neutral-200/60 shadow-sm'
              }`}>
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-4">
                  <MessageSquare size={20} />
                </div>
                <h4 className="font-display font-extrabold text-sm mb-1 text-neutral-900 dark:text-white">WhatsApp Support</h4>
                <p className="text-xs text-neutral-500 leading-relaxed font-mono">
                  +91 94222 80456
                </p>
              </div>

            </div>

            {/* Google Map Embed inside nice premium mockup card */}
            <div className={`rounded-3xl border overflow-hidden p-2 ${
              darkMode ? 'bg-neutral-900/60 border-neutral-800' : 'bg-white border-neutral-200 shadow-lg'
            }`}>
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.282910793666!2d76.023249!3d21.246419!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd8faaec4386017%3A0x3bdaf1f597dc3232!2sRasbhog%20Pure%20Veg%20Family%20Restaurant!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                width="100%" 
                height="340" 
                style={{ border: 0, borderRadius: '1.25rem' }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Rasbhog Pure Veg Location Map"
              />
              <div className="p-3 text-center">
                <a 
                  href="https://www.google.com/maps/place/Rasbhog+Pure+Veg+Family+Restaurant,+Burhanpur+Rd,+near+V+S+Naik+College,+Raver,+Maharashtra+425508/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-gold-500 hover:text-gold-600 transition-colors uppercase tracking-widest inline-flex items-center gap-1.5"
                >
                  Open in Google Maps Navigation App
                </a>
              </div>
            </div>

          </div>


          {/* RIGHT: Contact Form (5 columns) */}
          <div className="lg:col-span-5">
            
            <div className={`p-6 md:p-8 rounded-3xl border h-full flex flex-col justify-between ${
              darkMode ? 'bg-neutral-900/60 border-neutral-800' : 'bg-white border-neutral-200 shadow-xl'
            }`}>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="font-display font-extrabold text-lg text-gold-500 flex items-center gap-1.5">
                  <Send size={18} /> Send Us A Quick Message
                </h3>

                {/* Name */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Vijay Patil"
                    className={`w-full px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 border transition-all ${
                      darkMode
                        ? 'bg-neutral-950 border-neutral-800 text-white placeholder-neutral-700'
                        : 'bg-neutral-50 border-neutral-200 text-neutral-800 placeholder-neutral-400'
                    }`}
                    id="contact-input-name"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                      Mobile No
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 XXXXX"
                      className={`w-full px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 border transition-all ${
                        darkMode
                          ? 'bg-neutral-950 border-neutral-800 text-white placeholder-neutral-700'
                          : 'bg-neutral-50 border-neutral-200 text-neutral-800 placeholder-neutral-400'
                      }`}
                      id="contact-input-phone"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="vijay@example.com"
                      className={`w-full px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 border transition-all ${
                        darkMode
                          ? 'bg-neutral-950 border-neutral-800 text-white placeholder-neutral-700'
                          : 'bg-neutral-50 border-neutral-200 text-neutral-800 placeholder-neutral-400'
                      }`}
                      id="contact-input-email"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Inquiry about Party Booking, Catering, etc."
                    className={`w-full px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 border transition-all ${
                      darkMode
                        ? 'bg-neutral-950 border-neutral-800 text-white placeholder-neutral-700'
                        : 'bg-neutral-50 border-neutral-200 text-neutral-800 placeholder-neutral-400'
                    }`}
                    id="contact-input-subject"
                  />
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                    Your Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write detailed inquiry details here..."
                    className={`w-full px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 border transition-all ${
                      darkMode
                        ? 'bg-neutral-950 border-neutral-800 text-white placeholder-neutral-700'
                        : 'bg-neutral-50 border-neutral-200 text-neutral-800 placeholder-neutral-400'
                    }`}
                    id="contact-input-message"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl text-xs font-extrabold uppercase tracking-widest text-white bg-gold-500 hover:bg-gold-600 shadow-md shadow-gold-500/10 cursor-pointer active:scale-95 transition-all flex items-center justify-center gap-2"
                  id="contact-submit-btn"
                >
                  <Send size={14} /> Send Message Now
                </button>

              </form>

              {/* Toast success indicator */}
              <AnimatePresence>
                {success && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mt-4 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center gap-2"
                  >
                    <CheckCircle size={16} />
                    <span>Your inquiry message has been submitted. Our team will review and reply within 12 business hours.</span>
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
