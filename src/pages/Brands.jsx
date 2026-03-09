import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';

const brandSections = [
  {
    name: 'Apple iPhones',
    description: 'Experience the pinnacle of mobile technology with the latest iPhones featuring super-fast chips, pro-level cameras, and the intuitive iOS.',
    products: [
      { id: 1, name: 'iPhone 15 Pro Max', brand: 'Apple', price: 'Rs. 450,000', specs: 'A17 Pro, 8GB RAM, 256GB', image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=600&auto=format&fit=crop' },
      { id: 5, name: 'iPhone 14 Pro', brand: 'Apple', price: 'Rs. 350,000', specs: 'A16 Bionic, 6GB RAM, 256GB', image: 'https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?q=80&w=600&auto=format&fit=crop' },
    ]
  },
  {
    name: 'Samsung Phones',
    description: 'Explore Samsung Galaxy lineup. From the ultimate productivity of the S-Series Ultra to the versatile A-series devices.',
    products: [
      { id: 2, name: 'Samsung S24 Ultra', brand: 'Samsung', price: 'Rs. 420,000', specs: 'Snapdragon 8 Gen 3, 12GB RAM, 512GB', image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?q=80&w=600&auto=format&fit=crop' },
      { id: 6, name: 'Samsung S23 FE', brand: 'Samsung', price: 'Rs. 180,000', specs: 'Exynos 2200, 8GB RAM, 256GB', image: 'https://images.unsplash.com/photo-1647416345719-2169b183ddcc?q=80&w=600&auto=format&fit=crop' },
    ]
  },
  {
    name: 'OnePlus Phones',
    description: 'Never Settle. OnePlus delivers fast and smooth performance, rapid charging, and stunning displays.',
    products: [
      { id: 3, name: 'OnePlus 12', brand: 'OnePlus', price: 'Rs. 280,000', specs: 'Snapdragon 8 Gen 3, 16GB RAM, 512GB', image: 'https://images.unsplash.com/photo-1678911820864-e2c567c655d7?q=80&w=600&auto=format&fit=crop' },
      { id: 7, name: 'OnePlus 11R', brand: 'OnePlus', price: 'Rs. 140,000', specs: 'Snapdragon 8+ Gen 1, 8GB RAM, 128GB', image: 'https://images.unsplash.com/photo-1675789204423-e6605d3cbab8?q=80&w=600&auto=format&fit=crop' },
    ]
  },
  {
    name: 'Google Pixel',
    description: 'The purest Android experience powered by Google Tensor. Unmatched computational photography capabilities.',
    products: [
      { id: 4, name: 'Google Pixel 8 Pro', brand: 'Google', price: 'Rs. 310,000', specs: 'Tensor G3, 12GB RAM, 128GB', image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=600&auto=format&fit=crop' },
      { id: 8, name: 'Google Pixel 7a', brand: 'Google', price: 'Rs. 130,000', specs: 'Tensor G2, 8GB RAM, 128GB', image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=600&auto=format&fit=crop' },
    ]
  }
];

export default function Brands() {
  return (
    <div className="pt-28 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Shop By <span className="text-accent">Brand</span></h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Browse our carefully curated collection of the world's leading smartphone brands. All available with official warranty.
          </p>
        </div>

        <div className="space-y-24">
          {brandSections.map((section, idx) => (
            <div key={section.name} className="relative">
              {/* Divider for subsequent sections */}
              {idx !== 0 && <div className="absolute -top-12 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />}
              
              <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start">
                
                {/* Brand Info */}
                <motion.div 
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="lg:w-1/3 lg:sticky lg:top-32"
                >
                  <h2 className="text-3xl font-bold mb-4">{section.name}</h2>
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {section.description}
                  </p>
                  <button className="text-accent font-medium hover:underline transition-all">
                    View all {section.name} →
                  </button>
                </motion.div>

                {/* Brand Products */}
                <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
                  {section.products.map(phone => (
                    <ProductCard key={phone.id} phone={phone} />
                  ))}
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
