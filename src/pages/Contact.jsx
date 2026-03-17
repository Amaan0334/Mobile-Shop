import { motion } from 'framer-motion';
import { FiMapPin, FiPhone, FiMail, FiClock, FiUser } from 'react-icons/fi';

export default function Contact() {
  return (
    <div className="pt-28 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact <span className="text-accent">Us</span></h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Have questions? We'd love to hear from you. Check out our location or send us a message directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Contact Information */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1 space-y-6"
          >
            <div className="glass p-8 rounded-2xl h-full flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold mb-6">Shop Details</h3>
                
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <FiMapPin className="text-accent w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1">Address</h4>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        NN2 Communication<br/>
                        Shop #3-C, 1st Floor<br/>
                        Singapore Plaza Bank Road<br/>
                        Saddar Rawalpindi
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <FiUser className="text-accent w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1">Owner</h4>
                      <p className="text-gray-400 text-sm">Noman Khan</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <FiPhone className="text-accent w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1">Contact</h4>
                      <p className="text-gray-400 text-sm">+92 347 056 45 80</p>
                      <p className="text-gray-400 text-sm">+92 311 507 97 96</p>
                    </div>
                  </div>

                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                <div className="flex flex-col gap-3">
                  <a href="tel:+923470564580" className="w-full py-3 bg-white/5 hover:bg-white/10 rounded-xl font-medium flex items-center justify-center gap-2 transition-colors border border-white/5">
                    <FiPhone /> Call Now
                  </a>
                  <a href="https://wa.me/923470564580" target="_blank" rel="noreferrer" className="w-full py-3 bg-green-500 hover:bg-green-600 rounded-xl font-medium flex items-center justify-center gap-2 transition-colors text-white shadow-lg shadow-green-500/20">
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Map and Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-8"
          >
            {/* Map */}
            <div className="glass h-64 md:h-80 w-full rounded-2xl overflow-hidden p-2">
              <iframe 
                title="map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3323.854044555807!2d73.05370601520198!3d33.585579980735816!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df948286a9f5d1%3A0xc66dfeb3cb1ce190!2sSingapore%20Plaza%20Bank%20Rd!5e0!3m2!1sen!2s!4v1683100000000!5m2!1sen!2s" 
                width="100%" 
                height="100%" 
                style={{ border: 0, borderRadius: '0.75rem', filter: 'invert(90%) hue-rotate(180deg) contrast(80%)' }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

            {/* Form */}
            <div className="glass p-8 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-[80px] -z-10 mix-blend-screen" />
              <h3 className="text-2xl font-bold mb-6">Send us a message</h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Your Name</label>
                    <input type="text" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-1 focus:ring-accent focus:bg-white/10 text-white transition-all shadow-inner" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Email Address</label>
                    <input type="email" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-1 focus:ring-accent focus:bg-white/10 text-white transition-all shadow-inner" placeholder="jerryhere2002s@gmail.com" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Subject</label>
                  <input type="text" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-1 focus:ring-accent focus:bg-white/10 text-white transition-all shadow-inner" placeholder="Inquiry about iPhone 15" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Message</label>
                  <textarea rows="4" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-1 focus:ring-accent focus:bg-white/10 text-white resize-none transition-all shadow-inner" placeholder="How can we help you?"></textarea>
                </div>
                <button type="submit" className="w-full py-4 bg-accent hover:bg-yellow-400 text-primary font-bold rounded-xl transition-all shadow-[0_0_15px_rgba(245,158,11,0.4)] hover:shadow-[0_0_25px_rgba(245,158,11,0.8)]">
                  Send Message
                </button>
              </form>
            </div>
            
          </motion.div>

        </div>
      </div>
    </div>
  );
}
