import { useState, Suspense } from 'react';
import { useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPhoneCall, FiMessageCircle, FiCheck, FiBox } from 'react-icons/fi';
import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls } from '@react-three/drei';
import PhoneModel from '../components/PhoneModel';

// Mock data
const productData = {
  1: {
    name: 'iPhone 15 Pro Max',
    brand: 'Apple',
    price: 'Rs. 450,000',
    description: 'The ultimate iPhone entirely forged in titanium. Featuring the A17 Pro chip, a customizable Action button, and the most powerful iPhone camera system ever.',
    images: [
      'https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1695048132840-eb205822501a?q=80&w=600&auto=format&fit=crop',
    ],
    storageOptions: ['256GB', '512GB', '1TB'],
    specs: {
      Display: '6.7" Super Retina XDR OLED, 120Hz',
      Processor: 'A17 Pro (3 nm)',
      Camera: '48MP Main + 12MP Ultrawide + 12MP Telephoto',
      Battery: '4422 mAh',
      OS: 'iOS 17'
    }
  }
};

export default function ProductDetails() {
  const { id } = useParams();
  const product = productData[id] || productData[1]; // fallback to ID 1 for demo
  
  const [activeTab, setActiveTab] = useState('gallery'); // 'gallery' or '3d'
  const [activeImage, setActiveImage] = useState(0);
  const [selectedStorage, setSelectedStorage] = useState(product.storageOptions[0]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-28 pb-20 min-h-screen"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex text-sm text-gray-400 mb-8">
          <span>Home</span>
          <span className="mx-2">/</span>
          <span>Mobiles</span>
          <span className="mx-2">/</span>
          <span className="text-white">{product.brand}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          
          {/* Left Column - Visuals */}
          <div className="space-y-6">
            <div className="flex bg-white/5 p-1 rounded-lg w-fit mb-4">
              <button
                onClick={() => setActiveTab('gallery')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  activeTab === 'gallery' ? 'bg-accent text-primary shadow-md' : 'text-gray-400 hover:text-white'
                }`}
              >
                Gallery
              </button>
              <button
                onClick={() => setActiveTab('3d')}
                className={`px-4 py-2 rounded-md text-sm font-medium flex items-center gap-2 transition-all ${
                  activeTab === '3d' ? 'bg-accent text-primary shadow-md' : 'text-gray-400 hover:text-white'
                }`}
              >
                <FiBox /> 3D View
              </button>
            </div>

            <div className="glass-card h-[400px] md:h-[550px] overflow-hidden flex items-center justify-center p-4">
              <AnimatePresence mode="wait">
                {activeTab === 'gallery' ? (
                  <motion.img
                    key={`img-${activeImage}`}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                    src={product.images[activeImage]}
                    alt={product.name}
                    className="max-w-full max-h-full object-contain rounded-lg"
                  />
                ) : (
                  <motion.div
                    key="3d"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="w-full h-full"
                  >
                    <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                      <ambientLight intensity={0.5} />
                      <directionalLight position={[10, 10, 5]} intensity={1} />
                      <Suspense fallback={null}>
                        <PhoneModel />
                      </Suspense>
                      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={2} />
                      <Environment preset="city" />
                    </Canvas>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Thumbnail Navigation */}
            {activeTab === 'gallery' && (
              <div className="flex gap-4 overflow-x-auto pb-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={`h-20 w-20 rounded-lg overflow-hidden border-2 flex-shrink-0 transition-all ${
                      activeImage === idx ? 'border-accent shadow-lg shadow-accent/20' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column - Details */}
          <div className="space-y-8">
            <div>
              <div className="inline-block px-3 py-1 bg-white/10 rounded-full text-xs font-semibold text-gray-300 mb-4 border border-white/5">
                {product.brand}
              </div>
              <h1 className="text-3xl md:text-5xl font-bold mb-4">{product.name}</h1>
              <p className="text-accent text-3xl font-bold bg-white/5 inline-block px-4 py-2 rounded-xl mb-6 border border-white/5">
                {product.price}
              </p>
              <p className="text-gray-400 leading-relaxed text-lg">
                {product.description}
              </p>
            </div>

            {/* Storage Options */}
            <div>
              <h3 className="text-lg font-semibold mb-3">Storage Options</h3>
              <div className="flex flex-wrap gap-3">
                {product.storageOptions.map(opt => (
                  <button
                    key={opt}
                    onClick={() => setSelectedStorage(opt)}
                    className={`px-6 py-3 rounded-xl border font-medium transition-all ${
                      selectedStorage === opt 
                        ? 'border-accent bg-accent/10 text-accent'
                        : 'border-white/20 bg-white/5 text-gray-300 hover:border-white/40'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Key Specs Table */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Key Specifications</h3>
              <div className="glass rounded-xl overflow-hidden divide-y divide-white/10">
                {Object.entries(product.specs).map(([key, val]) => (
                  <div key={key} className="flex p-4 hover:bg-white/5 transition-colors">
                    <span className="w-1/3 text-gray-400 font-medium">{key}</span>
                    <span className="w-2/3 text-gray-100">{val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* PTA Status */}
            <div className="flex items-center gap-3 bg-green-500/10 text-green-400 p-4 rounded-xl border border-green-500/20">
              <FiCheck className="w-6 h-6" />
              <span className="font-semibold">PTA Approved - Official Local Warranty Available</span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-white/10">
              <a 
                href="https://wa.me/923470564580?text=I'm%20interested%20in%20buying%20this%20device."
                target="_blank" rel="noreferrer"
                className="flex-1 px-6 py-4 bg-green-500 hover:bg-green-400 text-white font-bold rounded-xl shadow-[0_0_15px_rgba(34,197,94,0.4)] hover:shadow-[0_0_25px_rgba(34,197,94,0.8)] transition-all flex items-center justify-center gap-2 group"
              >
                <FiMessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" /> WhatsApp Inquiry
              </a>
              <a 
                href="tel:+923470564580"
                className="flex-1 px-6 py-4 glass hover:bg-white/10 text-white font-bold rounded-xl shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:shadow-[0_0_25px_rgba(255,255,255,0.2)] transition-all flex items-center justify-center gap-2 group"
              >
                <FiPhoneCall className="w-5 h-5 group-hover:scale-110 transition-transform" /> Call Shop
              </a>
            </div>

          </div>
        </div>

      </div>
    </motion.div>
  );
}
