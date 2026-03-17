import { motion } from 'framer-motion';
import { FiSmartphone } from 'react-icons/fi';

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.5, delay: 1.5 }}
      onAnimationComplete={() => document.getElementById('loading-screen')?.remove()}
      id="loading-screen"
      className="fixed inset-0 z-[100] bg-primary flex flex-col items-center justify-center pointer-events-none"
    >
      <div className="relative">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 rounded-full border-t-2 border-accent w-16 h-16 -m-4"
        />
        <FiSmartphone className="text-4xl text-white" />
      </div>
      <motion.h2 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-6 text-xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500"
      >
        NN2 COMM
      </motion.h2>
    </motion.div>
  );
}
