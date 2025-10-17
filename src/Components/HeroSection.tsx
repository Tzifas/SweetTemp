import { motion } from 'framer-motion';
import { ArrowRight, Heart } from 'lucide-react';

const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://public.youware.com/users-website-assets/prod/29cd1cfe-186d-442b-b2cd-50337fa8ea56/f90812726aca46e083d64246fc523f1c"
          alt="Elegant Wedding Cake"
          className="w-full h-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-bakery-blush/80 to-bakery-cream/70"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-bakery-pink/20 px-4 py-2 rounded-full mb-6">
              <Heart className="w-4 h-4 text-bakery-pink fill-bakery-pink" />
              <span className="text-sm font-medium text-bakery-pink">Since 2014</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-elegant font-bold text-gray-900 mb-6 leading-tight">
              Sweet Temptations
              <span className="block text-4xl md:text-5xl font-handwritten text-bakery-pink mt-2">
                Homemade with Love
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed">
              Creating unforgettable moments with custom celebration cakes in Mombasa. 
              From elegant wedding cakes to delightful birthday treats, each creation is crafted with passion and precision.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/254759202000?text=Hello! I'd like to order a custom cake"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-bakery-pink to-bakery-rose text-white px-8 py-4 rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300 font-semibold text-lg group"
              >
                Order Now on WhatsApp
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              
              <button
                onClick={() => document.getElementById('bestsellers')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center justify-center gap-2 bg-white text-bakery-pink px-8 py-4 rounded-full border-2 border-bakery-pink hover:bg-bakery-blush transition-all duration-300 font-semibold text-lg"
              >
                View Our Creations
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-12 pt-12 border-t border-bakery-pink/20">
              <div>
                <div className="text-3xl md:text-4xl font-bold text-bakery-pink font-elegant">10+</div>
                <div className="text-sm text-gray-600 mt-1">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-bakery-pink font-elegant">1000+</div>
                <div className="text-sm text-gray-600 mt-1">Happy Customers</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-bakery-pink font-elegant">★ 4.9</div>
                <div className="text-sm text-gray-600 mt-1">Customer Rating</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-bakery-pink/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute top-20 right-0 w-96 h-96 bg-bakery-rose/10 rounded-full blur-3xl -z-10"></div>
    </section>
  );
};

export default HeroSection;
