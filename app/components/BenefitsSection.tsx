'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const benefits = [
  'Range of Customizable Templates',
  'On-demand Customizations',
  'Low GGR',
  'Deployment Within Weeks',
  'Authentic Casino-like Experiences',
  'Wide Selection of Games, Game types & Game Providers',
];

const features = [
  { icon: '👥', title: 'Personal Partnership', desc: 'Direct access to our team - no faceless corporation, real relationships.' },
  { icon: '🛡️', title: 'Full Compliance', desc: 'Navigate complex regulations with our expert legal and compliance support.' },
  { icon: '⚡', title: 'Proven Ecosystem', desc: 'Trusted partnerships with payments, fraud prevention, and CRM providers.' },
  { icon: '✓', title: '13+ Years Experience', desc: 'Deep industry expertise with 20+ successful deployments and counting.' },
];

export default function BenefitsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.9, 1, 1, 0.9]);

  return (
    <section ref={ref} className="py-12 sm:py-16 lg:py-20 bg-gray-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <motion.div className="grid lg:grid-cols-2 gap-12 sm:gap-16 lg:gap-20" style={{ opacity, scale }}>
          {/* Left: Benefits List */}
          <motion.div
            initial={{ opacity: 1, x: 0 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.2 }}
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl heading-display font-black mb-6 sm:mb-8">
              WHY <span className="text-gradient">GAMMASWEEP?</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-700 mb-8 sm:mb-10 leading-relaxed">
              Sweepstudio offers everything you need to run a successful business, while ensuring authentic casino-like experiences for your users. Here are some unique benefits you enjoy when you opt for GammaSweep:
            </p>
            <ul className="space-y-4 sm:space-y-5 mb-8 sm:mb-10">
              {benefits.map((benefit, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 1, x: 0 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.2 }}
                  className="flex items-start gap-4 group"
                >
                  <motion.div
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-brand-green-500 flex items-center justify-center text-white font-black text-lg sm:text-xl flex-shrink-0 mt-1"
                    whileHover={{
                      scale: [1, 1.2, 1],
                      x: [0, 2, 0],
                    }}
                    transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                  >
                    ✓
                  </motion.div>
                  <span className="text-base sm:text-lg text-gray-700 font-medium pt-1 group-hover:text-gray-900 transition-colors">
                    {benefit}
                  </span>
                </motion.li>
              ))}
            </ul>
            <motion.button
              className="w-full sm:w-auto px-8 sm:px-12 py-4 sm:py-5 bg-gradient-to-r from-brand-blue-600 to-brand-green-600 text-white rounded-xl font-black text-base sm:text-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden group"
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <motion.span
                className="absolute inset-0 bg-white/20"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.6 }}
              />
              <span className="relative z-10 flex items-center justify-center gap-2">
                Start Your Project Today
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </span>
            </motion.button>
          </motion.div>

          {/* Right: Feature Cards */}
          <div className="space-y-6 sm:space-y-8">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 1, x: 0, scale: 1 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.2,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                whileHover={{
                  scale: 1.02,
                  y: -3,
                }}
                className="glass rounded-3xl p-6 sm:p-8 bg-white/90 relative group"
              >
                <div className="flex items-start gap-4 sm:gap-6">
                  <motion.div
                    className="text-5xl sm:text-6xl flex-shrink-0"
                    animate={{
                      scale: [1, 1.1, 1],
                      y: [0, -4, 0],
                    }}
                    transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                  >
                    {feature.icon}
                  </motion.div>
                  <div className="flex-1">
                    <h3 className="text-xl sm:text-2xl font-black heading-display mb-2 sm:mb-3 text-gray-900">
                      {feature.title}
                    </h3>
                    <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                      {feature.desc}
                    </p>
                  </div>
                </div>

                {/* Glow effect on hover */}
                <motion.div
                  className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-brand-blue-400/20 to-brand-green-400/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

