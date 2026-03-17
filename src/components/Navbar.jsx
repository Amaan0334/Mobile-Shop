import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiMenu, FiX } from 'react-icons/fi';
import { allMobiles } from '../data/products';

const links = [
  { name: 'Home', path: '/' },
  { name: 'Mobiles', path: '/mobiles' },
  { name: 'Brands', path: '/brands' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Use location key to close menus on route change
  useEffect(() => {
    setIsOpen(false);
    setIsSearchOpen(false);
    setSearchQuery('');
  }, [location.key]);

  const searchResults = searchQuery
    ? allMobiles.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5) // Limit to 5 results
    : [];

  const handleProductClick = (id) => {
    navigate(`/product/${id}`);
    setIsSearchOpen(false);
    setSearchQuery('');
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      className={`fixed w-full z-50 top-0 left-0 transition-all duration-300 ${
        scrolled ? 'glass border-b border-white/10 py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-yellow-500 flex items-center justify-center text-primary font-bold text-xl shadow-[0_0_15px_rgba(245,158,11,0.5)] group-hover:shadow-[0_0_25px_rgba(245,158,11,0.8)] transition-all duration-300">
              N<span className="text-white">²</span>
            </div>
            <span className="font-bold text-2xl tracking-tight hidden sm:block">
              NN2 <span className="text-accent">Comm</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex space-x-6">
              {links.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-accent hover:drop-shadow-[0_0_5px_rgba(245,158,11,0.8)] relative py-2 ${
                    location.pathname === link.path ? 'text-accent drop-shadow-[0_0_8px_rgba(245,158,11,0.8)]' : 'text-gray-300'
                  }`}
                >
                  {link.name}
                  {location.pathname === link.path && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent rounded-t-md shadow-[0_0_10px_rgba(245,158,11,0.8)]"
                      initial={false}
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  )}
                </Link>
              ))}
            </div>
            
            {/* Desktop Search */}
            <div className="relative" ref={searchRef}>
              <div className={`flex items-center transition-all duration-300 ${isSearchOpen ? 'w-64 glass-card px-2 py-1' : 'w-10'}`}>
                {isSearchOpen ? (
                  <input
                    type="text"
                    autoFocus
                    placeholder="Search model or brand..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-transparent border-none focus:outline-none text-sm px-2 py-1 text-white placeholder-gray-400"
                  />
                ) : null}
                <button 
                  onClick={() => setIsSearchOpen(!isSearchOpen)}
                  className={`text-gray-300 hover:text-accent transition-colors p-2 rounded-full hover:bg-white/5 ${isSearchOpen ? 'text-accent' : ''}`}
                >
                  {isSearchOpen && !searchQuery ? <FiX className="w-5 h-5" /> : <FiSearch className="w-5 h-5" />}
                </button>
              </div>

              {/* Desktop Search Results Dropdown */}
              <AnimatePresence>
                {isSearchOpen && searchQuery && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full mt-2 right-0 w-80 glass-dark rounded-xl border border-white/10 overflow-hidden shadow-2xl py-2"
                  >
                    {searchResults.length > 0 ? (
                      searchResults.map((result) => (
                        <div
                          key={result.id}
                          onClick={() => handleProductClick(result.id)}
                          className="px-4 py-3 hover:bg-white/10 cursor-pointer flex items-center gap-3 transition-colors"
                        >
                          <img src={result.image} alt={result.name} className="w-10 h-10 rounded-md object-cover" />
                          <div>
                            <p className="text-sm font-semibold text-white">{result.name}</p>
                            <p className="text-xs text-accent">{result.brand}</p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="px-4 py-3 text-sm text-gray-400">No products found for "{searchQuery}"</div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white p-2"
            >
              {isOpen ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-dark absolute top-full left-0 w-full border-b border-white/10 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-2">
              <div className="relative mb-4">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiSearch className="text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search brand or model..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent text-white placeholder-gray-400 transition-all"
                />
                
                {/* Mobile Search Results */}
                {searchQuery && (
                  <div className="mt-2 bg-secondary/80 rounded-lg border border-white/10 overflow-hidden max-h-60 overflow-y-auto">
                    {searchResults.length > 0 ? (
                      searchResults.map(result => (
                        <div
                          key={result.id}
                          onClick={() => handleProductClick(result.id)}
                          className="px-4 py-2 hover:bg-white/10 cursor-pointer flex items-center gap-3"
                        >
                          <img src={result.image} alt={result.name} className="w-8 h-8 rounded-md object-cover" />
                          <div>
                            <p className="text-sm font-semibold text-white">{result.name}</p>
                            <p className="text-xs text-accent">{result.brand}</p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="px-4 py-3 text-sm text-gray-400">No results found</div>
                    )}
                  </div>
                )}
              </div>

              {links.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                    location.pathname === link.path
                      ? 'bg-accent/20 text-accent'
                      : 'text-gray-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
