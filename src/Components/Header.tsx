import { useState } from 'react';
import { Menu, X, Cake } from 'lucide-react';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection('hero')}>
            <div className="w-12 h-12 bg-gradient-to-br from-bakery-pink to-bakery-rose rounded-full flex items-center justify-center">
              <Cake className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-elegant font-bold text-gray-800">Sweet Temptations</h1>
              <p className="text-xs text-bakery-pink font-handwritten">Bakery Mombasa</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('bestsellers')}
              className="text-gray-700 hover:text-bakery-pink transition-colors font-medium"
            >
              Our Best Seller
            </button>
            <button
              onClick={() => scrollToSection('reviews')}
              className="text-gray-700 hover:text-bakery-pink transition-colors font-medium"
            >
              Reviews
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-gray-700 hover:text-bakery-pink transition-colors font-medium"
            >
              Contact
            </button>
            <a
              href="https://wa.me/254759202000"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-bakery-pink to-bakery-rose text-white px-6 py-2 rounded-full hover:shadow-lg transition-all duration-300 font-medium"
            >
              Order on WhatsApp
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-gray-700 hover:text-bakery-pink transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 flex flex-col gap-4">
            <button
              onClick={() => scrollToSection('bestsellers')}
              className="text-left text-gray-700 hover:text-bakery-pink transition-colors font-medium py-2"
            >
              Our Best Seller
            </button>
            <button
              onClick={() => scrollToSection('reviews')}
              className="text-left text-gray-700 hover:text-bakery-pink transition-colors font-medium py-2"
            >
              Reviews
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-left text-gray-700 hover:text-bakery-pink transition-colors font-medium py-2"
            >
              Contact
            </button>
            <a
              href="https://wa.me/254759202000"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-bakery-pink to-bakery-rose text-white px-6 py-3 rounded-full hover:shadow-lg transition-all duration-300 font-medium text-center"
            >
              Order on WhatsApp
            </a>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
