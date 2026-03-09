import HeroSection from '../components/HeroSection';
import FeaturedPhones from '../components/FeaturedPhones';
import BrandsSection from '../components/BrandsSection';
import WhyChooseUs from '../components/WhyChooseUs';
import Testimonials from '../components/Testimonials';
import CTA from '../components/CTA';

export default function Home() {
  return (
    <div className="w-full">
      <HeroSection />
      <FeaturedPhones />
      <BrandsSection />
      <WhyChooseUs />
      <Testimonials />
      <CTA />
    </div>
  );
}
