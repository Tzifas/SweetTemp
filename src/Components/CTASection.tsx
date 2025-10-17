import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, X, Send } from 'lucide-react';

const ContactSection = () => {
  const [openQuickOrder, setOpenQuickOrder] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    cakeType: '',
    occasion: '',
    date: '',
    contact: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hello! I'd like to order a custom cake. Details: Name: ${formData.name}, Type: ${formData.cakeType}, Occasion: ${formData.occasion}, Date: ${formData.date}, Contact: ${formData.contact}`;
    window.open(`https://wa.me/254759202000?text=${encodeURIComponent(message)}`, '_blank');
    setOpenQuickOrder(false);
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-bakery-cream/30 to-white scroll-mt-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-elegant font-bold text-gray-900 mb-4">
            Get in Touch
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We're here to make your celebrations sweeter
          </p>
          <div className="mt-6">
            <button
              onClick={() => setOpenQuickOrder(true)}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-bakery-pink to-bakery-rose text-white px-6 py-3 rounded-full hover:shadow-lg transition-all duration-300 font-medium"
            >
              <Send className="w-4 h-4" /> Quick Order Form
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Get in Touch</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-bakery-pink to-bakery-rose rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Location</h4>
                    <p className="text-gray-600">WMFC+G6H, Kaunda Ave</p>
                    <p className="text-gray-600">Mombasa, Kenya</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-bakery-pink to-bakery-rose rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Operating Hours</h4>
                    <p className="text-gray-600">Monday - Saturday</p>
                    <p className="text-gray-600">7:00 AM - 6:00 PM</p>
                    <p className="text-sm text-bakery-pink mt-1">Closed on Sundays</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-bakery-pink to-bakery-rose rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Phone / WhatsApp</h4>
                    <a href="tel:+254759202000" className="text-bakery-pink hover:text-bakery-rose transition-colors">
                      +254 759 202000
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-bakery-pink/20">
                <h4 className="font-semibold text-gray-900 mb-4">Follow Us</h4>
                <div className="flex gap-4">
                  <a
                    href="https://www.instagram.com/sweetemptations9"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="w-12 h-12 bg-gradient-to-br from-bakery-pink to-bakery-rose rounded-xl flex items-center justify-center text-white hover:shadow-lg transition-all duration-300"
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
                      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
                      <circle cx="17.5" cy="6.5" r="1.4" fill="currentColor" />
                    </svg>
                  </a>
                  <a
                    href="https://www.facebook.com/SweetTemptationsBakeryMombasa"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="w-12 h-12 bg-gradient-to-br from-bakery-pink to-bakery-rose rounded-xl flex items-center justify-center text-white hover:shadow-lg transition-all duration-300"
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22 12a10 10 0 1 0-11.6 9.9v-7h-2.4V12h2.4V9.8c0-2.4 1.4-3.8 3.6-3.8 1 0 2.1.18 2.1.18v2.3h-1.2c-1.2 0-1.6.75-1.6 1.5V12h2.7l-.43 2.9h-2.3v7A10 10 0 0 0 22 12z"/>
                    </svg>
                  </a>
                  <a
                    href="https://www.tiktok.com/@sweettemptationsbakery"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="TikTok"
                    className="w-12 h-12 bg-gradient-to-br from-bakery-pink to-bakery-rose rounded-xl flex items-center justify-center text-white hover:shadow-lg transition-all duration-300"
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                      <path d="M13 3v4.6c1.2 1 2.7 1.7 4.3 1.8v2.6a7.9 7.9 0 1 1-7.9-7.9h2.6zM9.4 18.2a3.3 3.3 0 1 0 0-6.6c-.5 0-1 .1-1.4.3v3.6c0 1.4 1.1 2.7 2.5 2.7.4 0 .8-.1 1.1-.3-.6.2-1.4.3-2.2.3z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* CTA Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-bakery-pink to-bakery-rose p-8 md:p-12 rounded-2xl shadow-2xl text-white"
          >
            <h3 className="text-3xl md:text-4xl font-elegant font-bold mb-4">
              Ready to Order Your Dream Cake?
            </h3>
            <p className="text-lg mb-8 text-white/90">
              Get in touch with us on WhatsApp for custom quotes and orders. We'll help you create the perfect cake for your special occasion.
            </p>

            <div className="space-y-4">
              <a
                href="https://wa.me/254759202000?text=Hello! I'd like to order a custom cake"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-white text-bakery-pink px-8 py-4 rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300 font-semibold text-lg text-center"
              >
                💬 Order on WhatsApp
              </a>

              <a
                href="tel:+254759202000"
                className="block w-full bg-bakery-rose/50 backdrop-blur text-white px-8 py-4 rounded-full border-2 border-white hover:bg-bakery-rose/70 transition-all duration-300 font-semibold text-lg text-center"
              >
                📞 Call Us Now
              </a>
            </div>

            <div className="mt-8 pt-8 border-t border-white/20">
              <div className="flex items-center justify-center gap-2 text-white/90">
                <span className="text-2xl">✨</span>
                <p className="text-sm">
                  Custom cakes for weddings, birthdays, baby showers & more
                </p>
              </div>
            </div>

            {/* Decorative cake image */}
            <div className="mt-8 relative">
              <img
                src="/images/celebration-cake-cta.jpg"
                alt="Beautiful celebration cake"
                className="w-full h-64 object-cover rounded-2xl shadow-xl"
              />
            </div>
          </motion.div>
        </div>

        {/* Map Section */}
        <div className="max-w-6xl mx-auto mt-12">
          <h3 className="text-2xl font-semibold text-gray-900 mb-4">Find Us</h3>
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <iframe
              title="Sweet Temptations Bakery Location"
              src="https://www.google.com/maps?q=-4.076186,39.6706227&z=15&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-72 border-0"
            />
          </div>
        </div>
      </div>

      {/* Quick Order Modal */}
      {openQuickOrder && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl"
          >
            <button
              aria-label="Close"
              onClick={() => setOpenQuickOrder(false)}
              className="absolute right-3 top-3 p-2 rounded-full hover:bg-zinc-100"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="p-6">
              <h3 className="text-2xl font-elegant font-bold text-gray-900 mb-2">Quick Order</h3>
              <p className="text-gray-600 mb-6">Fill the form and we'll open WhatsApp with your details.</p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-gray-900 font-semibold mb-1">Your Name</label>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bakery-pink focus:outline-none" />
                </div>
                <div>
                  <label className="block text-gray-900 font-semibold mb-1">Cake Type</label>
                  <select name="cakeType" value={formData.cakeType} onChange={handleChange} required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bakery-pink focus:outline-none">
                    <option value="">Select Type</option>
                    <option value="Wedding Cake">Wedding Cake</option>
                    <option value="Birthday Cake">Birthday Cake</option>
                    <option value="Baby Shower Cake">Baby Shower Cake</option>
                    <option value="Anniversary Cake">Anniversary Cake</option>
                    <option value="Custom Design">Custom Design</option>
                  </select>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-900 font-semibold mb-1">Occasion</label>
                    <input type="text" name="occasion" value={formData.occasion} onChange={handleChange} placeholder="Wedding, Birthday..." required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bakery-pink focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-gray-900 font-semibold mb-1">Event Date</label>
                    <input type="date" name="date" value={formData.date} onChange={handleChange} required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bakery-pink focus:outline-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-gray-900 font-semibold mb-1">Contact (Phone/Email)</label>
                  <input type="text" name="contact" value={formData.contact} onChange={handleChange} required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bakery-pink focus:outline-none" />
                </div>
                <button type="submit" className="w-full bg-gradient-to-r from-bakery-pink to-bakery-rose text-white px-6 py-3 rounded-full hover:shadow-lg transition-all duration-300 font-medium inline-flex items-center justify-center gap-2">
                  <Send className="w-4 h-4" /> Submit via WhatsApp
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
};

export default ContactSection;
