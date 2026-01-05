'use client';

import { motion } from 'framer-motion';
import LogoLoop from './LogoLoop';

const partners = [
  { src: '/partners/alea.webp', alt: 'Alea', title: 'Alea' },
  { src: '/partners/approvely.svg', alt: 'Approvely', title: 'Approvely' },
  { src: '/partners/aws.png', alt: 'AWS', title: 'AWS' },
  { src: '/partners/chargebacks911.svg', alt: 'Chargebacks911', title: 'Chargebacks911' },
  { src: '/partners/customerio.svg', alt: 'Customer.io', title: 'Customer.io' },
  { src: '/partners/Finix.png', alt: 'Finix', title: 'Finix' },
  { src: '/partners/geocomply.png', alt: 'GeoComply', title: 'GeoComply' },
  { src: '/partners/hacksaw.png', alt: 'Hacksaw', title: 'Hacksaw' },
  { src: '/partners/iconic21.svg', alt: 'Iconic21', title: 'Iconic21' },
  { src: '/partners/intercom.jpg', alt: 'Intercom', title: 'Intercom' },
  { src: '/partners/justtai.svg', alt: 'Justtai', title: 'Justtai' },
  { src: '/partners/logo-paysafe.svg', alt: 'Paysafe', title: 'Paysafe' },
  { src: '/partners/optimove.png', alt: 'Optimove', title: 'Optimove' },
  { src: '/partners/pragmatic play.png', alt: 'Pragmatic Play', title: 'Pragmatic Play' },
  { src: '/partners/scaleo.svg', alt: 'Scaleo', title: 'Scaleo' },
  { src: '/partners/seon-full-1.svg', alt: 'SEON', title: 'SEON' },
  { src: '/partners/Shufti pro.webp', alt: 'Shufti Pro', title: 'Shufti Pro' },
  { src: '/partners/signature-payments-logo_main.svg', alt: 'Signature Payments', title: 'Signature Payments' },
  { src: '/partners/smartico-logo.webp', alt: 'Smartico', title: 'Smartico' },
  { src: '/partners/sumsub.png', alt: 'Sumsub', title: 'Sumsub' },
  { src: '/partners/Worldpay_logo_c_rgb.svg', alt: 'Worldpay', title: 'Worldpay' },
  { src: '/partners/xtremepush-logo-website.svg', alt: 'Xtremepush', title: 'Xtremepush' },
  { src: '/partners/zocket.svg', alt: 'Zocket', title: 'Zocket' },
];


export default function PartnerLogos() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white relative overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-brand-blue-400/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.random() * 20 - 10, 0],
              opacity: [0.2, 0.5, 0.2],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.2 }}
          className="text-center mb-6 sm:mb-8"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg glass text-xs font-black text-gray-900 uppercase tracking-widest bg-white/90 mb-3 sm:mb-4"
          >
            <motion.span
              className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-brand-green-500 rounded-full"
              animate={{ scale: [1, 1.15, 1], opacity: [1, 0.8, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            TRUSTED BY INDUSTRY LEADERS
          </motion.span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black heading-display mb-2 sm:mb-3">
            Our <span className="text-gradient">Partners</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            Trusted by leading operators worldwide
          </p>
        </motion.div>

        {/* Logo Loop */}
        <div className="relative h-16 sm:h-20 md:h-24 overflow-hidden">
          <LogoLoop
            logos={partners}
            speed={120}
            direction="left"
            logoHeight={40}
            gap={32}
            hoverSpeed={20}
            scaleOnHover
            fadeOut
            fadeOutColor="#ffffff"
            ariaLabel="Technology partners"
          />
        </div>
      </div>
    </section>
  );
}
