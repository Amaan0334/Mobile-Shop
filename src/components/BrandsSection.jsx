import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { SiApple, SiSamsung, SiOneplus, SiGoogle } from 'react-icons/si';

const brands = [
  { name: 'Apple', icon: SiApple, glow: 'shadow-[0_0_25px_rgba(255,255,255,0.4)]', color: 'text-white' },
  { name: 'Samsung', icon: SiSamsung, glow: 'shadow-[0_0_25px_rgba(59,130,246,0.5)]', color: 'text-blue-500' },
  { name: 'OnePlus', icon: SiOneplus, glow: 'shadow-[0_0_25px_rgba(239,68,68,0.5)]', color: 'text-red-500' },
  { name: 'Google Pixel', icon: SiGoogle, glow: 'shadow-[0_0_25px_rgba(34,197,94,0.5)]', color: 'text-green-500' },
];

export default function BrandsSection() {
  return (
    <section className="py-16 relative border-y border-white/5 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-sm font-semibold tracking-wider text-gray-400 uppercase mb-8">
          Official Partners & Top Brands
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 items-center justify-items-center">
          {brands.map((brand, i) => {
            const Icon = brand.icon;
            return (
              <Link to={`/mobiles?brand=${brand.name}`} key={brand.name}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="w-32 h-24 p-4 rounded-xl flex flex-col items-center justify-center gap-2 bg-white/5 backdrop-blur-sm border border-white/10 transition-all duration-300 hover:bg-white/10 hover:border-white/20 group relative"
                >
                  <div className={`absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${brand.glow}`} />
                  <Icon className={`text-4xl opacity-70 group-hover:opacity-100 transition-opacity relative z-10 ${brand.color}`} />
                  <span className="text-xs font-semibold tracking-wide text-gray-300 relative z-10">{brand.name}</span>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

