import Header from './src/Components/Header';
import HeroSection from './src/Components/HeroSection';
import FeaturesSection from './src/Components/FeaturesSection';
import TestimonialsSection from './src/Components/TestimonialsSection';
import CTASection from './src/Components/CTASection';
import CustomOrderForm from './src/Components/CustomOrderForm';
import Footer from './src/Components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <TestimonialsSection />
        <CTASection />
        <CustomOrderForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
