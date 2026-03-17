import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';

export default function ProductCard({ phone }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="glass-card group cursor-pointer overflow-hidden p-4 flex flex-col h-full"
    >
      <div className="relative h-56 sm:h-64 w-full mb-4 rounded-xl overflow-hidden bg-white/5 flex-shrink-0">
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
          <h3 className="text-lg sm:text-xl font-bold mb-1 truncate">{phone.name}</h3>
          <p className="text-xs text-gray-400 mb-2 truncate">{phone.specs}</p>
          <div className="flex items-center gap-2 mb-3">
            <span className="px-2 py-1 bg-white/10 rounded-md text-[10px] font-semibold text-gray-300">
              {phone.storage}
            </span>
          </div>
        </div>
        <div>
          <p className="text-xl font-bold text-accent mb-3">
            Rs {phone.price.toLocaleString()}
          </p>
          <div className="flex justify-end items-center border-t border-white/10 pt-3">
            <Link to={`/product/${phone.id}`} className="px-4 py-2 w-full justify-center rounded-xl text-sm font-semibold bg-white/10 flex items-center gap-2 hover:bg-accent hover:text-primary transition-colors shadow-[0_0_10px_rgba(255,255,255,0.05)] hover:shadow-[0_0_15px_rgba(245,158,11,0.5)]">
              View Details <FiArrowRight />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
