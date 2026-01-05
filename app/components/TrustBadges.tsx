'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const badges = [
  { 
    text: 'Trusted by 50+ Gaming Operators', 
    icon: '✓',
    color: 'blue',
    gradient: 'from-brand-blue-400/20 to-brand-blue-600/20'
  },
  { 
    text: '4-6 Week Launch', 
    icon: '⏱',
    color: 'green',
    gradient: 'from-brand-green-400/20 to-brand-green-600/20'
  },
  { 
    text: '$ 90% Cost Savings', 
    icon: '$',
    color: 'blue',
    gradient: 'from-brand-blue-400/20 to-brand-blue-600/20'
  },
  { 
    text: 'Full Compliance', 
    icon: '✓',
    color: 'green',
    gradient: 'from-brand-green-400/20 to-brand-green-600/20'
  },
];

export default function TrustBadges() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [30, 0, 0, -30]);

  return (
    <section ref={ref} className="py-16 sm:py-20 lg:py-24 bg-white relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>
      
      {/* Background dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 bg-brand-blue-300/40 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.3, 0.6, 0.3],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10" style={{ opacity, y }}>
        {/* Top row - 3 badges */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-4 sm:mb-6">
          {badges.slice(0, 3).map((badge, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 1, y: 0 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.3,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              whileHover={{
                scale: 1.02,
                y: -2,
              }}
              className="relative group"
            >
              {/* Soft gradient glow - enhanced on hover */}
              <motion.div
                className={`absolute -inset-1 rounded-2xl bg-gradient-to-r ${badge.gradient} blur-lg transition-opacity duration-300`}
                animate={{
                  opacity: [0.2, 0.4, 0.2],
                }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}
              />
              <motion.div
                className={`absolute -inset-1 rounded-2xl bg-gradient-to-r ${badge.gradient} blur-xl opacity-0 group-hover:opacity-60 transition-opacity duration-300`}
              />
              
              <div className="relative bg-white rounded-2xl px-6 sm:px-8 py-4 sm:py-5 shadow-lg border border-gray-200 flex items-center gap-3 sm:gap-4">
                <motion.div
                  className={`text-2xl sm:text-3xl ${
                    badge.color === 'blue' ? 'text-brand-blue-600' : 'text-brand-green-600'
                  }`}
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.2, ease: [0.25, 0.1, 0.25, 1] }}
                >
                  {badge.icon}
                </motion.div>
                <span className="text-sm sm:text-base font-semibold text-gray-900 whitespace-nowrap">
                  {badge.text}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom row - 1 centered badge */}
        <div className="flex justify-center">
          {badges.slice(3, 4).map((badge, i) => (
            <motion.div
              key={i + 3}
              initial={{ opacity: 1, y: 0 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.3,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              whileHover={{
                scale: 1.02,
                y: -2,
              }}
              className="relative group"
            >
              {/* Soft gradient glow - enhanced on hover */}
              <motion.div
                className={`absolute -inset-1 rounded-2xl bg-gradient-to-r ${badge.gradient} blur-lg transition-opacity duration-300`}
                animate={{
                  opacity: [0.2, 0.4, 0.2],
                }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
              />
              <motion.div
                className={`absolute -inset-1 rounded-2xl bg-gradient-to-r ${badge.gradient} blur-xl opacity-0 group-hover:opacity-60 transition-opacity duration-300`}
              />
              
              <div className="relative bg-white rounded-2xl px-6 sm:px-8 py-4 sm:py-5 shadow-lg border border-gray-200 flex items-center gap-3 sm:gap-4">
                <motion.div
                  className={`text-2xl sm:text-3xl ${
                    badge.color === 'blue' ? 'text-brand-blue-600' : 'text-brand-green-600'
                  }`}
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                >
                  {badge.icon}
                </motion.div>
                <span className="text-sm sm:text-base font-semibold text-gray-900 whitespace-nowrap">
                  {badge.text}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
