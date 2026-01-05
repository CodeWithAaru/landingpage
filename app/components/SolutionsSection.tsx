'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';

const solutions = [
  {
    title: 'Ready-To-Launch Sweepstakes Solution',
    icon: '🚀',
    description: 'Complete turnkey platform ready in 4-6 weeks with all compliance and integrations included.',
    features: [
      'Pre-built casino games',
      'Payment processing',
      'KYC/AML compliance',
      'AMOE compliance',
    ],
    cta: 'Launch Now',
    gradient: 'from-brand-blue-600 to-brand-blue-700',
  },
  {
    title: 'On-Demand Customizations',
    icon: '⚙️',
    description: 'Tailor the platform to your brand and specific business requirements.',
    features: [
      'Custom branding',
      'Unique game mechanics',
      'API integrations',
      'White-label solutions',
    ],
    cta: 'Customize',
    gradient: 'from-brand-green-600 to-brand-green-700',
  },
  {
    title: 'Legal Support & Compliance',
    icon: '🛡️',
    description: 'Navigate complex regulations with our expert legal and compliance team.',
    features: [
      'Regulatory guidance',
      'License assistance',
      'Ongoing compliance',
      'Risk management',
    ],
    cta: 'Get Protected',
    gradient: 'from-brand-blue-600 to-brand-green-600',
  },
  {
    title: 'Ongoing Support & Maintenance',
    icon: '✅',
    description: '24/7 technical support and platform maintenance to keep your casino running smoothly.',
    features: [
      '24/7 monitoring',
      'Regular updates',
      'Performance optimization',
      'Technical support',
    ],
    cta: 'Get Support',
    gradient: 'from-brand-green-600 to-brand-blue-600',
  },
];

function SolutionCard({ solution, index }: { solution: typeof solutions[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{
        y: -16,
        scale: 1.03,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      className="relative group h-full"
    >
      {/* Subtle glow effect on hover */}
      <motion.div
        className={`absolute -inset-1 rounded-3xl bg-gradient-to-br ${solution.gradient} opacity-0 group-hover:opacity-15 blur-xl transition-opacity duration-500`}
      />
      
      <motion.div 
        className="relative glass rounded-3xl p-5 sm:p-6 lg:p-7 bg-white/90 h-full flex flex-col shadow-lg hover:shadow-2xl transition-all duration-500 border-2 border-gray-200 overflow-hidden"
        whileHover={{
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
        }}
      >
        {/* Subtle background gradient */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${solution.gradient} opacity-0 group-hover:opacity-3 transition-opacity duration-500`}
        />
        
        {/* Icon - minimal animation */}
        <div className="text-4xl sm:text-5xl lg:text-6xl mb-4 sm:mb-5 relative z-10">
          {solution.icon}
        </div>

        {/* Title */}
        <motion.h3 
          className="text-base sm:text-lg lg:text-xl font-black heading-display mb-3 sm:mb-4 text-gray-900 relative z-10"
          animate={isHovered ? {
            color: ["#111827", "#1e40af", "#111827"],
          } : {}}
          transition={{ duration: 0.5 }}
        >
          {solution.title}
        </motion.h3>

        {/* Description */}
        <motion.p 
          className="text-xs sm:text-sm text-gray-700 mb-4 sm:mb-5 flex-1 relative z-10"
          animate={isHovered ? {
            color: ["#374151", "#1f2937", "#374151"],
          } : {}}
          transition={{ duration: 0.5 }}
        >
          {solution.description}
        </motion.p>

        {/* Features */}
        <ul className="space-y-2 sm:space-y-3 mb-6 sm:mb-7 relative z-10">
          {solution.features.map((feature, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 1, x: 0 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-3"
            >
              <motion.span
                className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-brand-green-500 flex items-center justify-center text-white font-black text-xs sm:text-sm flex-shrink-0 shadow-md"
                animate={isHovered ? {
                  scale: [1, 1.2, 1],
                  x: [0, 2, 0],
                } : {}}
                transition={{ duration: 0.4, delay: i * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              >
                ✓
              </motion.span>
              <span className="text-xs sm:text-sm text-gray-700 font-medium">{feature}</span>
            </motion.li>
          ))}
        </ul>

        {/* CTA Button */}
        <motion.button
          className={`w-full py-3 sm:py-4 bg-gradient-to-r ${solution.gradient} text-white rounded-xl font-black text-sm sm:text-base hover:shadow-lg transition-all duration-200 relative overflow-hidden group/btn relative z-10`}
          whileHover={{ scale: 1.02, y: -2 }}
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
            {solution.cta}
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
          </span>
        </motion.button>

        {/* Decorative corner accent - subtle */}
        <motion.div
          className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${solution.gradient} opacity-0 group-hover:opacity-8 rounded-bl-full transition-opacity duration-500`}
        />
      </motion.div>
    </motion.div>
  );
}

export default function SolutionsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [100, 0, 0, -100]);

  return (
    <section ref={ref} className="py-12 sm:py-16 lg:py-20 bg-white relative overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10" style={{ opacity, y }}>
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.2 }}
          className="text-center mb-8 sm:mb-10 lg:mb-12"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl heading-display font-black leading-[0.9] tracking-tight mb-4 sm:mb-6">
            UNLOCK <span className="text-gradient">EXTRAORDINARY</span>
          </h2>
          <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl heading-display font-black text-gray-900 mb-6 sm:mb-8">
            ADVANTAGES WITH GAMMASWEEP
          </h3>
          <p className="text-xs sm:text-sm md:text-base text-gray-700 max-w-3xl mx-auto font-medium">
            Everything you need to launch and scale your social sweepstakes casino, from initial setup to ongoing growth and compliance.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {solutions.map((solution, i) => (
            <SolutionCard key={i} solution={solution} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

