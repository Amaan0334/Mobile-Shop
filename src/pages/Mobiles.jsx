import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { FiFilter, FiX } from 'react-icons/fi';

const allMobiles = [
  { id: 1, name: 'iPhone 15 Pro Max', brand: 'Apple', specs: 'A17 Pro, 8GB RAM, 256GB', image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=600&auto=format&fit=crop' },
  { id: 2, name: 'Samsung S24 Ultra', brand: 'Samsung', specs: 'Snapdragon 8 Gen 3, 12GB RAM, 512GB', image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?q=80&w=600&auto=format&fit=crop' },
  { id: 3, name: 'Google Pixel 8 Pro', brand: 'Google Pixel', specs: 'Tensor G3, 12GB RAM, 128GB', image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=600&auto=format&fit=crop' },
  { id: 4, name: 'Xiaomi 14 Ultra', brand: 'Xiaomi', specs: 'Snapdragon 8 Gen 3, 16GB RAM', image: 'https://images.unsplash.com/photo-1592840062788-b7eb478b0f94?q=80&w=600&auto=format&fit=crop' },
  { id: 5, name: 'Huawei P60 Pro', brand: 'Huawei', specs: 'Snapdragon 8+ Gen 1, 8GB RAM', image: 'https://images.unsplash.com/photo-1628126235206-5260b9ea6441?q=80&w=600&auto=format&fit=crop' },
  { id: 6, name: 'Honor Magic 6 Pro', brand: 'Honor', specs: 'Snapdragon 8 Gen 3, 12GB RAM', image: 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?q=80&w=600&auto=format&fit=crop' },
  { id: 7, name: 'Vivo X100 Pro', brand: 'Vivo', specs: 'Dimensity 9300, 16GB RAM', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=600&auto=format&fit=crop' },
  { id: 8, name: 'OnePlus 12', brand: 'OnePlus', specs: 'Snapdragon 8 Gen 3, 16GB RAM', image: 'https://images.unsplash.com/photo-1678911820864-e2c567c655d7?q=80&w=600&auto=format&fit=crop' },
  { id: 9, name: 'Oppo Find X7 Ultra', brand: 'Oppo', specs: 'Snapdragon 8 Gen 3, 16GB RAM', image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?q=80&w=600&auto=format&fit=crop' },
  { id: 10, name: 'RedMagic 9 Pro', brand: 'RedMagic', specs: 'Snapdragon 8 Gen 3, 16GB RAM', image: 'https://images.unsplash.com/photo-1533228100845-08145b01de14?q=80&w=600&auto=format&fit=crop' },
  { id: 11, name: 'Realme GT 5 Pro', brand: 'Realme', specs: 'Snapdragon 8 Gen 3, 16GB RAM', image: 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?q=80&w=600&auto=format&fit=crop' },
  { id: 12, name: 'Infinix Zero 30', brand: 'Infinix', specs: 'Dimensity 8020, 12GB RAM', image: 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?q=80&w=600&auto=format&fit=crop' },
  { id: 13, name: 'Tecno Phantom V Fold', brand: 'Tecno', specs: 'Dimensity 9000+, 12GB RAM', image: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbcb?q=80&w=600&auto=format&fit=crop' }
];

const brands = ['All', 'Apple', 'Samsung', 'Google Pixel', 'Xiaomi', 'Huawei', 'Honor', 'Vivo', 'OnePlus', 'Oppo', 'RedMagic', 'Realme', 'Infinix', 'Tecno'];

export default function Mobiles() {
  const [activeBrand, setActiveBrand] = useState('All');
  const [search, setSearch] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const filteredMobiles = allMobiles.filter(phone => {
    const matchesBrand = activeBrand === 'All' || phone.brand === activeBrand;
    const matchesSearch = phone.name.toLowerCase().includes(search.toLowerCase());
    return matchesBrand && matchesSearch;
  });

  return (
    <div className="pt-28 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Mobile Filter Toggle */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">All Mobiles</h1>
            <p className="text-gray-400">Find the perfect device for your needs</p>
          </div>
          <button 
            className="md:hidden flex items-center gap-2 glass px-4 py-2 rounded-lg text-sm"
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
                  <button onClick={() => setShowFilters(false)}><FiX /></button>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-4 text-white">Search</h3>
                  <input 
                    type="text" 
                    placeholder="Search..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm focus:ring-1 focus:ring-accent outline-none text-white placeholder-gray-500"
                  />
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-4 text-white">Brands</h3>
                  <div className="flex flex-col gap-2">
                    {brands.map(brand => (
                      <button
                        key={brand}
                        onClick={() => setActiveBrand(brand)}
                        className={`text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeBrand === brand ? 'bg-accent/20 text-accent font-medium' : 'text-gray-400 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        {brand}
                      </button>
                    ))}
                  </div>
                </div>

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
                    <ProductCard key={phone.id} phone={phone} />
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <div className="text-center py-20">
                <p className="text-red-400 text-lg">No mobiles found matching your criteria.</p>
                <button 
                  onClick={() => { setSearch(''); setActiveBrand('All'); }}
                  className="mt-4 text-accent hover:underline"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
