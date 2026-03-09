import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, EffectCards } from 'swiper/modules';
import { FiStar } from 'react-icons/fi';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-cards';

const testimonials = [
  {
    id: 1,
    name: 'Ahmed Ali',
    role: 'Customer',
    text: 'Bought my iPhone 15 Pro from NN2 Communication. The staff was very helpful and the price was the best in Saddar market. Highly recommended!',
    rating: 5,
  },
  {
    id: 2,
    name: 'Sara Khan',
    role: 'Regular Buyer',
    text: 'Got a Samsung S24 Ultra PTA approved. Authentic box packed device with official warranty. I always trust Noman bhai for my tech needs.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Umer Farooq',
    role: 'Customer',
    text: 'Great experience. They even helped me transfer all my data from the old phone to my new OnePlus 12. Exceptional customer service.',
    rating: 4,
  },
  {
    id: 4,
    name: 'Bilal Hassan',
    role: 'Tech Enthusiast',
    text: 'Hard to find reliable sellers for Google Pixel devices in Pakistan, but NN2 Communication had it in stock. Very satisfied with the purchase.',
    rating: 5,
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 relative overflow-hidden bg-white/[0.01]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Hear From Our<br/>
              <span className="text-accent">Happy Customers</span>
            </h2>
            <p className="text-gray-400 mb-8 max-w-lg leading-relaxed">
              We take pride in our service. Do not just take our word for it, read what our valued customers have to say about their experience at NN2 Communication.
            </p>
            
            <div className="flex gap-4 items-center">
              <div className="flex -space-x-4">
                {[1,2,3,4].map((i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-2 border-primary bg-secondary overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="avatar" />
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <p className="font-bold text-white">4.9/5 Rating</p>
                <p className="text-gray-400">Based on 500+ reviews</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full max-w-md mx-auto"
          >
            <Swiper
              effect={'cards'}
              grabCursor={true}
              modules={[EffectCards, Pagination, Autoplay]}
              pagination={{ clickable: true }}
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              className="testimonial-swiper w-[300px] sm:w-[400px]"
            >
              {testimonials.map((testy) => (
                <SwiperSlide key={testy.id} className="bg-secondary/90 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-xl flex flex-col justify-between min-h-[300px]">
                  <div>
                    <div className="flex text-accent mb-6">
                      {[...Array(5)].map((_, i) => (
                        <FiStar key={i} className={i < testy.rating ? 'fill-current' : 'text-gray-500'} />
                      ))}
                    </div>
                    <p className="text-gray-300 text-lg italic leading-relaxed mb-6">
                      "{testy.text}"
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <img src={`https://i.pravatar.cc/100?img=${testy.id + 10}`} alt={testy.name} className="w-12 h-12 rounded-full" />
                    <div>
                      <h4 className="font-bold text-white">{testy.name}</h4>
                      <p className="text-xs text-gray-400">{testy.role}</p>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
