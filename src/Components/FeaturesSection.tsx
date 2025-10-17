import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const categories = [
  'All',
  'Wedding Cakes',
  'Birthday Cakes',
  'Special Occasion',
  'Brownies',
  'Cupcakes',
  'Donuts',
];

const BestsellersSection = () => {
  const products = [
    {
      name: 'Royal Wedding Cake',
      category: 'Wedding Cakes',
      image: 'https://public.youware.com/users-website-assets/prod/29cd1cfe-186d-442b-b2cd-50337fa8ea56/f90812726aca46e083d64246fc523f1c',
      description: 'Three-tier elegant wedding cake with fondant roses and pearl details',
      price: 'From KSh 15,000',
    },
    {
      name: 'Birthday Celebration Cake',
      category: 'Birthday Cakes',
      image: 'https://public.youware.com/users-website-assets/prod/29cd1cfe-186d-442b-b2cd-50337fa8ea56/a6178fd9ab544399a28458468b4ee000',
      description: 'Custom birthday cake with personalized decorations and fresh flowers',
      price: 'From KSh 3,500',
    },
    {
      name: 'Chocolate Brownies',
      category: 'Brownies',
      image: 'https://public.youware.com/users-website-assets/prod/29cd1cfe-186d-442b-b2cd-50337fa8ea56/e534ce7cb276450191ac08f6f2a2ce56',
      description: 'Rich, fudgy brownies made with premium Belgian chocolate',
      price: 'KSh 200 each',
    },
    {
      name: 'Vanilla Cupcakes',
      category: 'Cupcakes',
      image: 'https://public.youware.com/users-website-assets/prod/29cd1cfe-186d-442b-b2cd-50337fa8ea56/cf86f766cae44e80b6710876914ed39a',
      description: 'Fluffy vanilla cupcakes with buttercream frosting and sprinkles',
      price: 'KSh 150 each',
    },
    {
      name: 'Glazed Donuts',
      category: 'Donuts',
      image: 'https://images.unsplash.com/photo-1541976076758-347942db197b?q=80&w=1200&auto=format&fit=crop',
      description: 'Fresh glazed donuts made daily with our signature recipe',
      price: 'KSh 100 each',
    },
    {
      name: 'Baby Shower Cake',
      category: 'Special Occasion',
      image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?q=80&w=1200&auto=format&fit=crop',
      description: 'Adorable baby shower cake with cute decorations and pastel colors',
      price: 'From KSh 4,500',
    },
  ];

  const [activeCategory, setActiveCategory] = useState<string>('All');
  const filtered = activeCategory === 'All' ? products : products.filter(p => p.category === activeCategory);

  return (
    <section id="bestsellers" className="py-20 bg-gradient-to-b from-white to-bakery-cream/30 scroll-mt-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-elegant font-bold text-gray-900 mb-4">
            Our Bestsellers
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our most loved creations, from stunning wedding cakes to delightful everyday treats
          </p>
        </motion.div>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${
                activeCategory === cat
                  ? 'bg-bakery-pink text-white border-bakery-pink shadow'
                  : 'bg-white text-gray-700 border-zinc-200 hover:bg-bakery-blush'
              }`}
              aria-pressed={activeCategory === cat}
            >
              {cat}
            </button>
          ))}
        </div>
        {activeCategory !== 'All' && (
          <div className="text-center mb-8">
            <span className="inline-flex items-center gap-2 text-sm text-gray-700 bg-bakery-blush/60 px-4 py-2 rounded-full">
              Showing:
              <strong className="text-bakery-pink">{activeCategory}</strong>
            </span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="relative overflow-hidden aspect-[4/3]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <button className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur grid place-items-center shadow hover:bg-white">
                  <Heart className="w-4 h-4 text-bakery-pink" />
                </button>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-6">
                <div className="text-xs font-semibold text-bakery-pink mb-1">{product.category}</div>
                <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-4 text-sm md:text-base">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-bakery-pink font-bold text-base md:text-lg">{product.price}</span>
                  <a
                    href={`https://wa.me/254759202000?text=${encodeURIComponent(`I'm interested in ${product.name}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-bakery-pink to-bakery-rose text-white px-5 py-2 rounded-full hover:shadow-lg transition-all duration-300 text-sm font-medium"
                  >
                    Order Now
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href={`https://wa.me/254759202000?text=${encodeURIComponent("Hello! I'd like to view your full menu")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-bakery-pink to-bakery-rose text-white px-8 py-4 rounded-full hover:shadow-lg transition-all duration-300 font-semibold"
          >
            View Full Menu on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

export default BestsellersSection;
