import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

const CustomOrderForm = () => {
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
  };

  return (
    <section id="custom-order" className="py-20 bg-gradient-to-b from-bakery-cream/30 to-white">
      <div className="container mx-auto px-4 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-elegant font-bold text-gray-900 mb-4">
            Custom Cake Order
          </h2>
          <p className="text-xl text-gray-600">
            Tell us about your dream cake and we'll make it happen!
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white p-8 rounded-2xl shadow-lg space-y-6"
        >
          <div>
            <label className="block text-gray-900 font-semibold mb-2">Your Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bakery-pink focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-gray-900 font-semibold mb-2">Cake Type</label>
            <select
              name="cakeType"
              value={formData.cakeType}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bakery-pink focus:outline-none"
              required
            >
              <option value="">Select Type</option>
              <option value="Wedding Cake">Wedding Cake</option>
              <option value="Birthday Cake">Birthday Cake</option>
              <option value="Baby Shower Cake">Baby Shower Cake</option>
              <option value="Anniversary Cake">Anniversary Cake</option>
              <option value="Custom Design">Custom Design</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-900 font-semibold mb-2">Occasion</label>
            <input
              type="text"
              name="occasion"
              value={formData.occasion}
              onChange={handleChange}
              placeholder="e.g., Wedding, Birthday, etc."
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bakery-pink focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-gray-900 font-semibold mb-2">Event Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bakery-pink focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-gray-900 font-semibold mb-2">Contact Info (Phone/Email)</label>
            <input
              type="text"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bakery-pink focus:outline-none"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-bakery-pink to-bakery-rose text-white px-8 py-4 rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300 font-semibold text-lg flex items-center justify-center gap-2"
          >
            <Send className="w-5 h-5" />
            Submit Order via WhatsApp
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default CustomOrderForm;
