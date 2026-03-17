import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { allMobiles } from '../data/products';

const featuredMobiles = allMobiles.filter(phone => [1, 2, 4, 8].includes(phone.id));

export default function FeaturedPhones() {
  return (
    <section className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Phones</h2>
            <p className="text-gray-400">Discover our top selling premium smartphones</p>
          </div>
          <Link to="/mobiles" className="hidden sm:flex items-center gap-2 text-accent hover:text-yellow-400 transition-colors">
            View All <FiArrowRight />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredMobiles.map((phone, i) => (
            <motion.div
              key={phone.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className="glass-card group cursor-pointer overflow-hidden p-4 flex flex-col h-full"
            >
              <div className="relative h-64 w-full mb-4 rounded-xl overflow-hidden bg-white/5 flex-shrink-0">
                <img
                  src={phone.image}
                  alt={phone.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-2 right-2 px-2 py-1 bg-black/60 backdrop-blur-md rounded-md text-xs font-semibold">
                  {phone.brand}
                </div>
              </div>

              <div className="p-2 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold mb-1 truncate">{phone.name}</h3>
                  <p className="text-sm text-gray-400 mb-3 line-clamp-2">{phone.specs}</p>
                </div>
                <div className="flex justify-end items-center mt-4 border-t border-white/10 pt-3">
                  <Link to={`/product/${phone.id}`} className="px-4 py-2 rounded-xl text-sm font-semibold bg-white/10 flex items-center gap-2 group-hover:bg-accent group-hover:text-primary transition-colors">
                    View Details <FiArrowRight />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link to="/mobiles" className="inline-flex items-center gap-2 text-accent font-medium">
            View All Mobiles <FiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
