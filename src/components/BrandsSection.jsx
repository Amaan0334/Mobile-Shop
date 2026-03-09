import { motion } from 'framer-motion';

const brands = [
  { name: 'Apple', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg', glow: 'shadow-white/50' },
  { name: 'Samsung', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg', glow: 'shadow-blue-500/50' },
  { name: 'OnePlus', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/f8/OnePlus_logo.svg', glow: 'shadow-red-500/50' },
  { name: 'Google', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg', glow: 'shadow-green-500/50' },
];

export default function BrandsSection() {
  return (
    <section className="py-16 relative border-y border-white/5 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-sm font-semibold tracking-wider text-gray-400 uppercase mb-8">
          Official Partners & Top Brands
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 items-center justify-items-center">
          {brands.map((brand, i) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.1 }}
              className={`w-32 h-20 p-4 rounded-xl flex items-center justify-center bg-white/5 backdrop-blur-sm border border-white/10 transition-all duration-300 hover:bg-white/10 hover:shadow-lg ${brand.glow}`}
            >
              <img 
                src={brand.logo} 
                alt={brand.name} 
                className="max-h-12 w-auto object-contain filter brightness-0 invert opacity-70 hover:opacity-100 transition-opacity"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
