import { motion } from 'framer-motion';
import { FiCheckCircle, FiTrendingUp, FiShield, FiThumbsUp } from 'react-icons/fi';

const features = [
  {
    icon: FiCheckCircle,
    title: 'Genuine Phones',
    description: '100% authentic devices imported through official channels with proper documentation.',
    delay: 0.1,
  },
  {
    icon: FiTrendingUp,
    title: 'Best Market Price',
    description: 'Unbeatable competitive prices in complete Rawalpindi and Islamabad region.',
    delay: 0.2,
  },
  {
    icon: FiShield,
    title: 'PTA Approved Devices',
    description: 'All our devices are factory unlocked and officially approved by PTA.',
    delay: 0.3,
  },
  {
    icon: FiThumbsUp,
    title: 'Warranty Available',
    description: 'Local and international warranty options available for your peace of mind.',
    delay: 0.4,
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 relative z-10">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-accent/5 rounded-full blur-[120px] -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Why Choose Us</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            NN2 Communication has been serving customers with the best technological devices. Here is why thousands of customers trust us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: feature.delay, duration: 0.5 }}
              className="glass p-8 rounded-2xl group hover:border-accent/40 transition-colors"
            >
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
