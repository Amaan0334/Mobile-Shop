import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiMapPin, FiPhone } from 'react-icons/fi';

export default function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass-dark rounded-[2.5rem] p-8 md:p-16 text-center relative overflow-hidden"
        >
          {/* Animated Background Gradients */}
          <div className="absolute top-0 left-0 w-full h-full z-0 overflow-hidden rounded-[2.5rem]">
            <div className="absolute -top-[50%] -left-[10%] w-[60%] h-[150%] bg-accent/20 rounded-full blur-[100px] animate-pulse" />
            <div className="absolute -bottom-[50%] -right-[10%] w-[60%] h-[150%] bg-blue-500/20 rounded-full blur-[100px] animate-pulse delay-1000" />
          </div>

          <div className="relative z-10 flex flex-col items-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Visit Our Shop Today
            </h2>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl">
              Get the best mobile deals in Rawalpindi. Experience the devices hands-on before you make a purchase.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noreferrer"
                className="px-8 py-4 bg-accent hover:bg-yellow-500 text-primary font-bold rounded-xl shadow-lg shadow-accent/20 transition-all flex items-center justify-center gap-2"
              >
                <FiMapPin /> Get Directions
              </a>
              <a 
                href="tel:+923470564580"
                className="px-8 py-4 glass hover:bg-white/10 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <FiPhone /> Call Now
              </a>
            </div>
            
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              Open Today: 11:00 AM - 10:00 PM
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
