import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Amina Hassan',
    role: 'Bride, Mombasa',
    content: 'Our wedding cake was absolutely stunning! Every guest asked where we got it. The attention to detail and beautiful design exceeded our expectations.',
    rating: 5,
    image: '👰',
  },
  {
    name: 'David Omondi',
    role: 'Birthday Client',
    content: 'Best birthday cake we\'ve ever had! The chocolate cupcakes were divine, and the custom design was exactly what we wanted. Highly recommend!',
    rating: 5,
    image: '🎂',
  },
  {
    name: 'Fatima Ali',
    role: 'Baby Shower Host',
    content: 'Sweet Temptations made our baby shower extra special. The cake was beautiful and tasted amazing. Everyone loved it! Will definitely order again.',
    rating: 5,
    image: '👶',
  },
  {
    name: 'James Kariuki',
    role: 'Anniversary Celebration',
    content: 'Ordered a custom anniversary cake and it was perfect! Fresh, delicious, and beautifully decorated. Great service and timely delivery too.',
    rating: 5,
    image: '💑',
  },
];

const TestimonialsSection = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  const active = testimonials[index];

  return (
    <section id="reviews" className="py-20 bg-white scroll-mt-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-elegant font-bold text-gray-900 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Real reviews from real celebrations in Mombasa
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto relative">
          <button aria-label="Previous" onClick={prev} className="absolute -left-3 top-1/2 -translate-y-1/2 z-10 bg-white/80 backdrop-blur border border-bakery-pink/30 rounded-full w-10 h-10 grid place-items-center hover:bg-bakery-blush">
            ‹
          </button>
          <button aria-label="Next" onClick={next} className="absolute -right-3 top-1/2 -translate-y-1/2 z-10 bg-white/80 backdrop-blur border border-bakery-pink/30 rounded-full w-10 h-10 grid place-items-center hover:bg-bakery-blush">
            ›
          </button>

          <div className="overflow-hidden rounded-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ x: 60, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -60, opacity: 0 }}
                transition={{ duration: 0.45 }}
                className="bg-gradient-to-br from-bakery-blush to-white p-8 shadow-lg relative"
              >
                <Quote className="absolute top-6 right-6 w-12 h-12 text-bakery-pink/20" />

                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-bakery-pink to-bakery-rose rounded-full flex items-center justify-center text-3xl">
                    {active.image}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-lg">{active.name}</h3>
                    <p className="text-gray-600 text-sm">{active.role}</p>
                  </div>
                </div>

                <div className="flex gap-1 mb-4">
                  {[...Array(active.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-bakery-gold fill-bakery-gold" />
                  ))}
                </div>

                <p className="text-gray-700 leading-relaxed italic">
                  "{active.content}"
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all ${i === index ? 'w-8 bg-bakery-pink' : 'w-2 bg-bakery-pink/30'}`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-6 bg-bakery-cream/50 px-8 py-6 rounded-2xl">
            <div className="flex items-center gap-2">
              <Star className="w-8 h-8 text-bakery-gold fill-bakery-gold" />
              <div className="text-left">
                <div className="text-3xl font-bold text-gray-900">4.9/5</div>
                <div className="text-sm text-gray-600">Average Rating</div>
              </div>
            </div>
            <div className="w-px h-12 bg-bakery-pink/20 hidden sm:block"></div>
            <div>
              <div className="text-3xl font-bold text-gray-900">1000+</div>
              <div className="text-sm text-gray-600">Happy Customers</div>
            </div>
            <div className="w-px h-12 bg-bakery-pink/20 hidden sm:block"></div>
            <div>
              <div className="text-3xl font-bold text-gray-900">Since 2014</div>
              <div className="text-sm text-gray-600">Years of Excellence</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
