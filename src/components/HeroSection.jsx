import { Canvas } from '@react-three/fiber';
import { Suspense, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PhoneModel from './PhoneModel';
import { FiArrowRight } from 'react-icons/fi';

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
      {/* Background Particles Decoration */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-accent rounded-full mix-blend-screen filter blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-screen filter blur-[120px] animate-pulse delay-1000" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="inline-block glass px-4 py-2 rounded-full mb-6"
            >
              <span className="text-sm font-semibold text-accent tracking-wider uppercase">
                Welcome to NN2 Communication
              </span>
            </motion.div>
            
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight">
              Latest Smartphones<br />
              <span className="text-gradient">At Best Prices</span>
            </h1>
            
            <p className="text-lg text-gray-400 mb-8 max-w-lg leading-relaxed">
              Discover the perfect blend of technology and style. We offer the latest iPhone, Samsung, OnePlus, and Google Pixel devices.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link to="/mobiles">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-accent hover:bg-yellow-400 text-primary font-bold rounded-xl shadow-[0_0_20px_rgba(245,158,11,0.6)] hover:shadow-[0_0_30px_rgba(245,158,11,0.9)] transition-all flex items-center gap-2"
                >
                  View Mobiles <FiArrowRight />
                </motion.button>
              </Link>
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 glass hover:bg-white/10 text-white font-bold rounded-xl shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(255,255,255,0.3)] transition-all"
                >
                  Contact Us
                </motion.button>
              </Link>
            </div>

            <div className="mt-12 flex items-center gap-6 text-sm text-gray-500 font-medium">
              <span>iPhone</span>
              <span className="w-1.5 h-1.5 rounded-full bg-accent/50" />
              <span>Samsung</span>
              <span className="w-1.5 h-1.5 rounded-full bg-accent/50" />
              <span>OnePlus</span>
              <span className="w-1.5 h-1.5 rounded-full bg-accent/50" />
              <span>Google Pixel</span>
            </div>
          </motion.div>

          {/* 3D Model */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="h-[500px] lg:h-[700px] w-full relative"
          >
            {mounted && (
              <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} intensity={1} />
                <Suspense fallback={null}>
                  <PhoneModel />
                </Suspense>
              </Canvas>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
