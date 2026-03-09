import { motion } from 'framer-motion';
import { FiClock, FiStar, FiShield, FiUsers } from 'react-icons/fi';

const timeline = [
  { year: '2020', title: 'Established', desc: 'NN2 Communication was founded with a small tech shop in Rawalpindi.' },
  { year: '2022', title: 'Major Expansion', desc: 'Expanded our inventory to include premium brands like Apple and Google.' },
  { year: '2024', title: 'Trusted Partner', desc: 'Became top-rated sellers in the region for PTA approved authentic devices.' },
  { year: '2026', title: 'Going Digital', desc: 'Launched our modern web platform to serve customers nationwide.' },
];

export default function About() {
  return (
    <div className="pt-28 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header content */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About <span className="text-accent">NN2 Comm</span></h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            MV2/NN2 Communication is a trusted mobile phone shop in Rawalpindi offering the latest smartphones from leading brands like Apple, Samsung, OnePlus and Google Pixel.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="aspect-[4/3] rounded-2xl overflow-hidden glass p-2"
          >
            <img 
              src="https://images.unsplash.com/photo-1556656793-08538906a9f8?q=80&w=800&auto=format&fit=crop" 
              alt="Shop Interior" 
              className="w-full h-full object-cover rounded-xl"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold">Our Commitment to Excellence</h2>
            <p className="text-gray-400 leading-relaxed text-lg">
              At NN2 Communication, we believe that technology should be accessible, reliable, and authentic. Since our inception, we have been dedicated to providing our community with the latest mobile devices tailored to their needs.
            </p>
            <p className="text-gray-400 leading-relaxed text-lg">
              Every device we sell undergoes strict quality checks and comes with proper PTA approval documentation. Our relationship with our customers doesn't end at the sale; our after-sales support ensures you always have peace of mind.
            </p>
            
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="glass p-4 rounded-xl flex items-center gap-4">
                <FiUsers className="text-accent w-8 h-8" />
                <div>
                  <h4 className="font-bold text-xl">10k+</h4>
                  <p className="text-sm text-gray-400">Happy Clients</p>
                </div>
              </div>
              <div className="glass p-4 rounded-xl flex items-center gap-4">
                <FiStar className="text-accent w-8 h-8" />
                <div>
                  <h4 className="font-bold text-xl">4.9/5</h4>
                  <p className="text-sm text-gray-400">Shop Rating</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Timeline */}
        <div className="py-12">
          <h2 className="text-3xl font-bold text-center mb-12">Our Journey</h2>
          <div className="relative border-l border-white/10 md:border-l-0">
            {/* Horizontal line for desktop */}
            <div className="hidden md:block absolute top-[2.5rem] left-0 right-0 h-px bg-white/10" />

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {timeline.map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="relative pl-8 md:pl-0 pt-8"
                >
                  {/* Timeline dot */}
                  <div className="absolute top-0 left-[-5px] md:left-1/2 md:-translate-x-1/2 md:translate-y-[2.2rem] w-3 h-3 rounded-full bg-accent ring-4 ring-primary z-10" />
                  
                  <div className="md:text-center md:pt-12">
                    <span className="text-accent font-bold text-lg mb-2 block">{item.year}</span>
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
