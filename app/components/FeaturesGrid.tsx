'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { Users, Settings, Shield, Wrench, Gift, BarChart3, TrendingUp, Lock, DollarSign, Monitor, ChevronLeft, ChevronRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const features = [
  { 
    icon: Users, 
    title: 'Player Management Tools', 
    desc: 'Complete player lifecycle management with advanced segmentation and engagement tools.',
    gradient: 'from-purple-500 to-purple-600'
  },
  { 
    icon: Settings, 
    title: 'Casino Management Tools', 
    desc: 'Comprehensive casino operations dashboard with real-time monitoring and control.',
    gradient: 'from-purple-500 to-purple-600'
  },
  { 
    icon: Shield, 
    title: 'Customer Relationship Management Tools', 
    desc: 'Advanced CRM integration for player retention and lifetime value optimization.',
    gradient: 'from-blue-500 to-blue-600'
  },
  { 
    icon: Wrench, 
    title: 'Content Management Systems', 
    desc: 'Easy-to-use CMS for managing games, promotions, and player communications.',
    gradient: 'from-purple-500 to-purple-600'
  },
  { 
    icon: Gift, 
    title: 'Bonus Management Tools', 
    desc: 'Flexible bonus and promotion engine with automated campaign management.',
    gradient: 'from-yellow-500 via-red-500 to-yellow-500'
  },
  { 
    icon: BarChart3, 
    title: 'Admin Dashboard', 
    desc: 'Powerful analytics dashboard with real-time KPIs and business intelligence.',
    gradient: 'from-green-500 via-pink-500 to-blue-500'
  },
  { 
    icon: TrendingUp, 
    title: 'Reports & Analytics', 
    desc: 'Comprehensive reporting suite with custom dashboards and data visualization.',
    gradient: 'from-purple-500 to-purple-600'
  },
  { 
    icon: Lock, 
    title: 'Anti-fraud Systems', 
    desc: 'Advanced fraud detection and prevention with machine learning algorithms.',
    gradient: 'from-orange-500 to-orange-600'
  },
  { 
    icon: DollarSign, 
    title: 'Coin Subscription Packages', 
    desc: 'Flexible monetization options with subscription and package management.',
    gradient: 'from-yellow-500 to-yellow-600'
  },
  { 
    icon: Monitor, 
    title: 'Alternate Mode of Entry', 
    desc: 'AMOE compliance tools ensuring legal operation across all jurisdictions.',
    gradient: 'from-blue-500 to-blue-600'
  },
];

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const IconComponent = feature.icon;

  return (
    <motion.div
      initial={{ opacity: 1, y: 0 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{
        y: -12,
        scale: 1.02,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 25,
      }}
      className="relative group h-full"
      style={{ zIndex: isHovered ? 10 : 1 }}
    >
      {/* Glow effect on hover */}
      <motion.div
        className={`absolute -inset-1 rounded-3xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`}
        animate={isHovered ? {
          scale: [1, 1.05, 1],
        } : {}}
        transition={{ duration: 2, repeat: Infinity }}
      />
      
      <div className="relative bg-white rounded-3xl p-6 sm:p-7 lg:p-8 h-full flex flex-col shadow-md hover:shadow-2xl transition-all duration-500 border border-gray-100 overflow-hidden">
        {/* Animated background gradient */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
        />
        
        {/* Gradient Icon */}
        <motion.div
          className={`relative w-16 h-16 sm:w-20 sm:h-20 mb-4 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center shadow-lg`}
          animate={isHovered ? {
            scale: [1, 1.15, 1],
            rotate: [0, 10, -10, 0],
          } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <IconComponent className="w-8 h-8 sm:w-10 sm:h-10 text-white" strokeWidth={2.5} />
          {/* Inner glow */}
          <motion.div
            className="absolute inset-0 rounded-xl bg-white/20"
            animate={isHovered ? {
              opacity: [0.2, 0.4, 0.2],
            } : {}}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>

        {/* Title */}
        <h3 className="text-lg sm:text-xl lg:text-2xl font-black heading-display mb-3 sm:mb-4 text-gray-900 leading-tight relative z-10">
          {feature.title}
        </h3>

        {/* Description */}
        <p className="text-sm sm:text-base text-gray-600 leading-relaxed flex-1 relative z-10">
          {feature.desc}
        </p>

        {/* Decorative corner accent */}
        <motion.div
          className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 rounded-bl-full transition-opacity duration-500`}
        />
      </div>
    </motion.div>
  );
}

export default function FeaturesGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [100, 0, 0, -100]);

  return (
    <section ref={ref} className="py-12 sm:py-16 lg:py-20 bg-white relative overflow-visible">
      <motion.div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 overflow-visible" style={{ opacity, y }}>
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.2 }}
          className="text-center mb-8 sm:mb-10 lg:mb-12"
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block mb-4 px-4 py-2 rounded-lg bg-brand-blue-50 text-brand-blue-700 text-sm font-black uppercase tracking-widest"
          >
            Platform Tools
          </motion.span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl heading-display font-black leading-tight tracking-tight mb-6 sm:mb-8">
            Platform <span className="text-gradient">Features</span>
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto font-medium leading-relaxed">
            Everything you need to build, launch, and scale your sweepstakes platform
          </p>
        </motion.div>

        <div className="relative overflow-visible max-w-6xl mx-auto">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            slidesPerGroup={1}
            breakpoints={{
              640: {
                slidesPerView: 2,
                // Keep group size at 1 for seamless infinite looping
                slidesPerGroup: 1,
                spaceBetween: 24,
              },
              1024: {
                slidesPerView: 3,
                // Keep group size at 1 for seamless infinite looping
                slidesPerGroup: 1,
                spaceBetween: 30,
              },
              1280: {
                slidesPerView: 3,
                // Keep group size at 1 for seamless infinite looping
                slidesPerGroup: 1,
                spaceBetween: 30,
              },
            }}
            navigation={{
              nextEl: '.swiper-button-next-custom',
              prevEl: '.swiper-button-prev-custom',
            }}
            pagination={{
              clickable: true,
              el: '.swiper-pagination-custom',
              bulletClass: 'swiper-pagination-bullet-custom',
              bulletActiveClass: 'swiper-pagination-bullet-active-custom',
            }}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            loop={true}
            loopAdditionalSlides={6}
            loopAddBlankSlides={false}
            speed={800}
            centeredSlides={false}
            className="!pb-16 !overflow-visible"
            style={{ overflow: 'visible', paddingLeft: '4.5rem', paddingRight: '4.5rem' }}
          >
            {features.map((feature, i) => (
              <SwiperSlide key={i} className="!h-auto !overflow-visible" style={{ overflow: 'visible', padding: '20px 8px' }}>
                <FeatureCard feature={feature} index={i} />
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Buttons */}
          <button className="swiper-button-prev-custom absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 sm:w-14 sm:h-14 bg-white rounded-full shadow-xl flex items-center justify-center hover:bg-gray-50 hover:shadow-2xl transition-all duration-300 group hover:scale-110">
            <ChevronLeft className="w-6 h-6 text-gray-700 group-hover:text-gray-900" strokeWidth={3} />
          </button>
          <button className="swiper-button-next-custom absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 sm:w-14 sm:h-14 bg-white rounded-full shadow-xl flex items-center justify-center hover:bg-gray-50 hover:shadow-2xl transition-all duration-300 group hover:scale-110">
            <ChevronRight className="w-6 h-6 text-gray-700 group-hover:text-gray-900" strokeWidth={3} />
          </button>

          {/* Custom Pagination */}
          <div className="swiper-pagination-custom flex justify-center gap-2 mt-8"></div>
        </div>

      </motion.div>
    </section>
  );
}

