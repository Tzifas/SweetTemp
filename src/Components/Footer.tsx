import { Cake, Heart, MapPin, Phone, Clock } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0f172a] text-white">
      <div className="container mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 bg-gradient-to-br from-bakery-pink to-bakery-rose rounded-full flex items-center justify-center">
                <Cake className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-elegant font-bold">Sweet Temptations</h3>
                <p className="text-xs text-bakery-pink font-handwritten">Bakery</p>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-5">
              Creating magical moments with custom wedding cakes, celebration desserts, and sweet treats. Serving Mombasa since 2014 with passion and perfection.
            </p>
            <a
              href="https://wa.me/254759202000?text=Hello! I'd like to order a custom cake"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-bakery-pink to-bakery-rose text-white px-6 py-2.5 rounded-full hover:shadow-lg transition-all duration-300 text-sm font-medium"
            >
              <span>Order Now</span>
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-white/70 hover:text-bakery-pink transition-colors text-sm"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('bestsellers')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-white/70 hover:text-bakery-pink transition-colors text-sm"
                >
                  Our Best Seller
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-white/70 hover:text-bakery-pink transition-colors text-sm"
                >
                  Reviews
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-white/70 hover:text-bakery-pink transition-colors text-sm"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contact Info</h4>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-bakery-pink mt-0.5" />
                <span>WMFC+G6H, Kaunda Ave<br/>Mombasa, Kenya</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-bakery-pink" />
                <a href="tel:+254759202000" className="hover:text-bakery-pink transition-colors">+254 759 202000</a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-bakery-pink" />
                <span>Mon–Sat: 7AM–6PM</span>
              </li>
            </ul>
            <div className="mt-5">
              <p className="text-sm text-white/60 mb-2">Follow Us</p>
              <div className="flex items-center gap-3">
                <a
                  href="https://www.instagram.com/sweetemptations9"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 transition-colors grid place-items-center text-white"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
                    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
                    <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
                  </svg>
                </a>
                <a
                  href="https://www.facebook.com/SweetTemptationsBakeryMombasa"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 transition-colors grid place-items-center text-white"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22 12a10 10 0 1 0-11.6 9.9v-7h-2.4V12h2.4V9.8c0-2.4 1.4-3.8 3.6-3.8 1 0 2.1.18 2.1.18v2.3h-1.2c-1.2 0-1.6.75-1.6 1.5V12h2.7l-.43 2.9h-2.3v7A10 10 0 0 0 22 12z"/>
                  </svg>
                </a>
                <a
                  href="https://www.tiktok.com/@sweettemptationsbakery"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 transition-colors grid place-items-center text-white"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M13 3v4.6c1.2 1 2.7 1.7 4.3 1.8v2.6a7.9 7.9 0 1 1-7.9-7.9h2.6zM9.4 18.2a3.3 3.3 0 1 0 0-6.6c-.5 0-1 .1-1.4.3v3.6c0 1.4 1.1 2.7 2.5 2.7.4 0 .8-.1 1.1-.3-.6.2-1.4.3-2.2.3z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-white/70 flex items-center gap-2">
              © {currentYear} Sweet Temptations Bakery. Made with <Heart className="w-4 h-4 text-bakery-pink fill-bakery-pink" /> in Mombasa
            </p>
            <a
              href="https://wa.me/254759202000"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-bakery-pink to-bakery-rose text-white px-6 py-2 rounded-full hover:shadow-lg transition-all duration-300 text-sm font-medium"
            >
              Order Now on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
