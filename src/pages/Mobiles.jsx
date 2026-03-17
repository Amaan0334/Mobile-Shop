import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { FiFilter, FiX } from 'react-icons/fi';
import { allMobiles, brands } from '../data/products';

const storageOptions = ['All', '128GB', '256GB', '512GB', '1TB'];
const priceRanges = [
  { label: 'All', min: 0, max: Infinity },
  { label: 'Under Rs100,000', min: 0, max: 100000 },
  { label: 'Rs100,000 - Rs200,000', min: 100000, max: 200000 },
  { label: 'Rs200,000 - Rs300,000', min: 200000, max: 300000 },
  { label: 'Above Rs300,000', min: 300000, max: Infinity }
];

export default function Mobiles() {
  const [activeBrand, setActiveBrand] = useState('All');
  const [search, setSearch] = useState('');
  const [activeStorage, setActiveStorage] = useState('All');
  const [activePriceRange, setActivePriceRange] = useState(priceRanges[0]);
  const [showFilters, setShowFilters] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // Check for brand query parameter
    const params = new URLSearchParams(location.search);
    const brandParam = params.get('brand');
    if (brandParam && brands.includes(brandParam)) {
      setActiveBrand(brandParam);
    }
  }, [location]);

  const filteredMobiles = allMobiles.filter(phone => {
    const matchesBrand = activeBrand === 'All' || phone.brand === activeBrand;
    const matchesSearch = phone.name.toLowerCase().includes(search.toLowerCase());
    const matchesStorage = activeStorage === 'All' || phone.storage === activeStorage;
    const matchesPrice = phone.price >= activePriceRange.min && phone.price <= activePriceRange.max;
    
    return matchesBrand && matchesSearch && matchesStorage && matchesPrice;
  });

  const clearFilters = () => {
    setSearch('');
    setActiveBrand('All');
    setActiveStorage('All');
    setActivePriceRange(priceRanges[0]);
  };

  return (
    <div className="pt-28 pb-20 min-h-screen relative">
      {/* Background Decor */}
      <div className="bg-blob bg-blue-500/10 w-96 h-96 top-40 right-10" />
      <div className="bg-blob bg-accent/10 w-96 h-96 bottom-40 left-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header & Mobile Filter Toggle */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">All Mobiles</h1>
            <p className="text-gray-400">Find the perfect device for your needs</p>
          </motion.div>
          <button 
            className="md:hidden flex items-center gap-2 glass px-4 py-2 rounded-lg text-sm hover:bg-white/10 transition-colors"
            onClick={() => setShowFilters(!showFilters)}
          >
            <FiFilter /> Filters
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Filters Sidebar */}
          <AnimatePresence>
            {(showFilters || window.innerWidth >= 768) && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="md:w-64 flex-shrink-0 space-y-8 glass p-6 rounded-2xl md:h-fit sticky top-32 overflow-hidden md:block"
              >
                <div className="flex justify-between items-center md:hidden mb-4">
                  <h3 className="font-bold">Filters</h3>
                  <button onClick={() => setShowFilters(false)} className="text-gray-400 hover:text-white p-2">
                    <FiX className="text-xl" />
                  </button>
                </div>

                {/* Search Filter */}
                <div>
                  <h3 className="text-lg font-semibold mb-3 text-white">Search</h3>
                  <input 
                    type="text" 
                    placeholder="Search model..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-sm focus:ring-1 focus:ring-accent outline-none text-white placeholder-gray-500 transition-all"
                  />
                </div>

                {/* Brands Filter */}
                <div>
                  <h3 className="text-lg font-semibold mb-3 text-white">Brands</h3>
                  <div className="flex flex-col gap-1 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                    {brands.map(brand => (
                      <button
                        key={brand}
                        onClick={() => setActiveBrand(brand)}
                        className={`text-left px-3 py-2 rounded-lg text-sm transition-all ${
                          activeBrand === brand ? 'bg-accent/20 text-accent font-medium shadow-[0_0_10px_rgba(245,158,11,0.2)]' : 'text-gray-400 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        {brand}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Storage Filter */}
                <div>
                  <h3 className="text-lg font-semibold mb-3 text-white">Storage</h3>
                  <div className="flex flex-wrap gap-2">
                    {storageOptions.map(storage => (
                      <button
                        key={storage}
                        onClick={() => setActiveStorage(storage)}
                        className={`px-3 py-1.5 rounded-lg text-sm transition-all border ${
                          activeStorage === storage ? 'border-accent text-accent bg-accent/10 shadow-[0_0_10px_rgba(245,158,11,0.2)]' : 'border-white/10 text-gray-400 hover:border-white/30 hover:text-white bg-black/20'
                        }`}
                      >
                        {storage}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Filter */}
                <div>
                  <h3 className="text-lg font-semibold mb-3 text-white">Price Range</h3>
                  <div className="flex flex-col gap-1">
                    {priceRanges.map(range => (
                      <button
                        key={range.label}
                        onClick={() => setActivePriceRange(range)}
                        className={`text-left px-3 py-2 rounded-lg text-sm transition-all ${
                          activePriceRange.label === range.label ? 'bg-accent/20 text-accent font-medium shadow-[0_0_10px_rgba(245,158,11,0.2)]' : 'text-gray-400 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        {range.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={clearFilters}
                  className="w-full py-2 mt-4 text-sm font-semibold text-gray-400 hover:text-white border border-white/10 rounded-lg hover:bg-white/5 transition-all"
                >
                  Clear All Filters
                </button>

              </motion.div>
            )}
          </AnimatePresence>

          {/* Products Grid */}
          <div className="flex-grow">
            {filteredMobiles.length > 0 ? (
              <motion.div 
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                <AnimatePresence>
                  {filteredMobiles.map(phone => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.2 }}
                      key={phone.id}
                    >
                      <ProductCard phone={phone} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20 glass-card"
              >
                <FiFilter className="text-4xl text-gray-500 mx-auto mb-4" />
                <p className="text-gray-300 text-lg">No mobiles found matching your criteria.</p>
                <button 
                  onClick={clearFilters}
                  className="mt-4 text-accent hover:text-yellow-400 transition-colors font-semibold"
                >
                  Clear all filters
                </button>
              </motion.div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
