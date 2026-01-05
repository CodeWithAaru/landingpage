'use client';

import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

// Onramper-style floating shapes with purple/pink gradients
function FloatingShape({ delay = 0, size = 256 }: { delay?: number; size?: number }) {
  return (
    <motion.div
      className="absolute bg-gradient-to-br from-purple-400/20 via-pink-400/20 to-purple-400/20 rounded-full blur-3xl"
      style={{ width: size, height: size }}
      animate={{
        borderRadius: ['50%', '40% 60% 40% 60%', '50%'],
        scale: [1, 1.2, 1],
        opacity: [0.3, 0.5, 0.3],
      }}
      transition={{
        duration: 15 + delay,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
    />
  );
}

function InteractiveStatCard({
  value,
  label,
  delay = 0,
}: {
  value: string;
  label: string;
  delay?: number;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-60, 60], [8, -8]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(x, [-60, 60], [-8, 8]), {
    stiffness: 200,
    damping: 20,
  });

  const glow = useMotionTemplate`radial-gradient(220px circle at ${x}px ${y}px, rgba(168, 85, 247, 0.18), transparent 60%)`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -10, scale: 1.03 }}
      onMouseMove={(e) => {
        const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
        x.set(e.clientX - rect.left);
        y.set(e.clientY - rect.top);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className="relative bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden will-change-transform"
    >
      <motion.div className="absolute inset-0" style={{ backgroundImage: glow }} />
      <div className="absolute inset-0 opacity-[0.06] bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:32px_32px]" />
      <div className="relative">
        <div className="text-3xl sm:text-4xl lg:text-5xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
          {value}
        </div>
        <div className="text-xs sm:text-sm font-bold text-gray-600 uppercase tracking-wider">{label}</div>
      </div>
    </motion.div>
  );
}

// Concept-03 Content
const content = {
  hero: {
    badge: 'Enterprise Infrastructure',
    headline: ['READY-TO-LAUNCH', 'B2B TURNKEY', 'SWEEPSTAKES', 'CASINO', 'SOFTWARE'],
    description: 'Launch your compliant, revenue-ready social sweepstakes casino in as little as 4-6 weeks. Complete platform, payments, compliance, and ongoing support included.',
    cta1: 'SCHEDULE DEMO',
    cta2: 'VIEW DOCS'
  },
  trustBadges: [
    { text: 'Trusted by 50+ Gaming Operators', icon: '✓' },
    { text: '4-6 Week Launch', icon: '⏱' },
    { text: '$ 90% Cost Savings', icon: '$' },
    { text: 'Full Compliance', icon: '✓' }
  ],
  stats: {
    top: [
      { value: '3,000+', label: 'GAMES' },
      { value: '50+', label: 'ACCLAIMED PROVIDERS' },
      { value: '20+', label: 'DEPLOYMENTS' },
      { value: '13+', label: 'YEARS OF EXPERIENCE' },
      { value: '600+', label: 'PROFESSIONALS' }
    ],
    bottom: [
      { value: '98%', label: 'CLIENT SATISFACTION' },
      { value: '5.0', label: 'AVERAGE RATING', hasStar: true },
      { value: '45', label: 'Days' }
    ]
  },
  solutions: [
    {
      title: 'Ready-To-Launch Sweepstakes Solution',
      description: 'Complete turnkey platform ready in 4-6 weeks with all compliance and integrations included.',
      features: ['Pre-built casino games', 'Payment processing', 'KYC/AML compliance', 'AMOE compliance']
    },
    {
      title: 'On-Demand Customizations',
      description: 'Tailor the platform to your brand and specific business requirements.',
      features: ['Custom branding', 'Unique game mechanics', 'API integrations', 'White-label solutions']
    },
    {
      title: 'Legal Support & Compliance',
      description: 'Navigate complex regulations with our expert legal and compliance team.',
      features: ['Regulatory guidance', 'License assistance', 'Ongoing compliance', 'Risk management']
    },
    {
      title: 'Ongoing Support & Maintenance',
      description: '24/7 technical support and platform maintenance to keep your casino running smoothly.',
      features: ['24/7 monitoring', 'Regular updates', 'Performance optimization', 'Technical support']
    }
  ],
  benefits: [
    'Range of Customizable Templates',
    'On-demand Customizations',
    'Low GGR',
    'Deployment Within Weeks',
    'Authentic Casino-like Experiences',
    'Wide Selection of Games, Game types & Game Providers'
  ],
  benefitsFeatures: [
    { icon: '👥', title: 'Personal Partnership', desc: 'Direct access to our team - no faceless corporation, real relationships.' },
    { icon: '🛡️', title: 'Full Compliance', desc: 'Navigate complex regulations with our expert legal and compliance support.' },
    { icon: '⚡', title: 'Proven Ecosystem', desc: 'Trusted partnerships with payments, fraud prevention, and CRM providers.' },
    { icon: '✓', title: '13+ Years Experience', desc: 'Deep industry expertise with 20+ successful deployments and counting.' }
  ],
  platformFeatures: [
    { icon: '👥', title: 'Player Management Tools', desc: 'Complete player lifecycle management with advanced segmentation and engagement tools.' },
    { icon: '⚙️', title: 'Casino Management Tools', desc: 'Comprehensive casino operations dashboard with real-time monitoring and control.' },
    { icon: '🛡️', title: 'Customer Relationship Management Tools', desc: 'Advanced CRM integration for player retention and lifetime value optimization.' },
    { icon: '🔧', title: 'Content Management Systems', desc: 'Easy-to-use CMS for managing games, promotions, and player communications.' },
    { icon: '🎁', title: 'Bonus Management Tools', desc: 'Flexible bonus and promotion engine with automated campaign management.' },
    { icon: '📊', title: 'Admin Dashboard', desc: 'Powerful analytics dashboard with real-time KPIs and business intelligence.' },
    { icon: '📈', title: 'Reports & Analytics', desc: 'Comprehensive reporting suite with custom dashboards and data visualization.' },
    { icon: '🔒', title: 'Anti-fraud Systems', desc: 'Advanced fraud detection and prevention with machine learning algorithms.' },
    { icon: '💰', title: 'Coin Subscription Packages', desc: 'Flexible monetization options with subscription and package management.' },
    { icon: '🖥️', title: 'Alternate Mode of Entry', desc: 'AMOE compliance tools ensuring legal operation across all jurisdictions.' }
  ],
  capabilities: [
    { metric: 'Sweepstakes Engine', value: '99.9%', description: 'Core infrastructure for compliant sweepstakes at scale. Built for millions of transactions.' },
    { metric: 'User Management', value: '2.5M+', description: 'Identity verification, authentication, and user lifecycle management. Enterprise-grade security.' },
    { metric: 'Analytics & Reporting', value: 'Real-time', description: 'Compliance reporting, insights, and business intelligence. Make data-driven decisions.' }
  ],
  partners: [
    { name: 'Alea', logo: '/partners/alea.webp' },
    { name: 'Approvely', logo: '/partners/approvely.svg' },
    { name: 'AWS', logo: '/partners/aws.png' },
    { name: 'Chargebacks911', logo: '/partners/chargebacks911.svg' },
    { name: 'Customer.io', logo: '/partners/customerio.svg' },
    { name: 'Finix', logo: '/partners/Finix.png' },
    { name: 'GeoComply', logo: '/partners/geocomply.png' },
    { name: 'Hacksaw', logo: '/partners/hacksaw.png' },
    { name: 'Iconic21', logo: '/partners/iconic21.svg' },
    { name: 'Intercom', logo: '/partners/intercom.jpg' },
    { name: 'Justtai', logo: '/partners/justtai.svg' },
    { name: 'Paysafe', logo: '/partners/logo-paysafe.svg' },
    { name: 'Optimove', logo: '/partners/optimove.png' },
    { name: 'Pragmatic Play', logo: '/partners/pragmatic play.png' },
    { name: 'Scaleo', logo: '/partners/scaleo.svg' },
    { name: 'SEON', logo: '/partners/seon-full-1.svg' },
    { name: 'Shufti Pro', logo: '/partners/Shufti pro.webp' },
    { name: 'Signature Payments', logo: '/partners/signature-payments-logo_main.svg' },
    { name: 'Smartico', logo: '/partners/smartico-logo.webp' },
    { name: 'Sumsub', logo: '/partners/sumsub.png' },
    { name: 'Worldpay', logo: '/partners/Worldpay_logo_c_rgb.svg' },
    { name: 'Xtremepush', logo: '/partners/xtremepush-logo-website.svg' },
    { name: 'Zocket', logo: '/partners/zocket.svg' }
  ]
};

export default function Concept09() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const [scrolled, setScrolled] = useState(false);
  const [hoveredUnlockTile, setHoveredUnlockTile] = useState<number | null>(null);
  const platformViewportRef = useRef<HTMLDivElement>(null);

  const heroRef = useRef<HTMLDivElement>(null);
  const heroScrollProgress = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const heroScale = useTransform(heroScrollProgress, [0, 1], [1, 0.95]);
  const heroOpacity = useTransform(heroScrollProgress, [0, 1], [1, 0]);

  // Hero cursor spotlight (smooth, no re-render on mouse move)
  const heroCursorX = useMotionValue(-999);
  const heroCursorY = useMotionValue(-999);
  const heroCursorXSpring = useSpring(heroCursorX, { stiffness: 140, damping: 22 });
  const heroCursorYSpring = useSpring(heroCursorY, { stiffness: 140, damping: 22 });
  const heroSpotlight = useMotionTemplate`radial-gradient(520px circle at ${heroCursorXSpring}px ${heroCursorYSpring}px, rgba(168, 85, 247, 0.22), transparent 60%)`;

  const statsCursorX = useMotionValue(-999);
  const statsCursorY = useMotionValue(-999);
  const statsCursorXSpring = useSpring(statsCursorX, { stiffness: 120, damping: 20 });
  const statsCursorYSpring = useSpring(statsCursorY, { stiffness: 120, damping: 20 });

  const unlockCursorX = useMotionValue(-999);
  const unlockCursorY = useMotionValue(-999);
  const unlockCursorXSpring = useSpring(unlockCursorX, { stiffness: 120, damping: 18 });
  const unlockCursorYSpring = useSpring(unlockCursorY, { stiffness: 120, damping: 18 });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        heroCursorX.set(e.clientX - rect.left);
        heroCursorY.set(e.clientY - rect.top);
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <main ref={containerRef} className="relative bg-white min-h-screen">
      {/* Header - Sticky positioning with glass effect, centered */}
      <div className="sticky top-0 z-50 w-full flex justify-center px-4 sm:px-6 lg:px-8 py-2">
        <motion.header
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="transition-all duration-300 group w-fit max-w-[calc(100vw-2rem)]"
        >
          {/* Glass effect container - always visible, centered */}
          <div className="relative backdrop-blur-xl bg-white/20 border border-white/30 shadow-lg rounded-2xl px-4 sm:px-6 md:px-8 lg:px-10 py-3 sm:py-4 w-fit max-w-full">
          <div className="grid grid-cols-2 md:grid-cols-[auto_auto_auto] items-center h-14 sm:h-16 relative w-full gap-2 sm:gap-4 md:gap-10">
            {/* Logo - GAMMA SWEEP */}
            <Link href="/" className="flex items-center gap-1 sm:gap-2 z-10 relative flex-shrink-0 justify-self-start">
              <div className="flex items-center gap-0.5 sm:gap-1">
                <span className="text-lg sm:text-xl md:text-2xl font-black text-blue-600">GAMMA</span>
                <span className="text-lg sm:text-xl md:text-2xl font-black text-teal-500">SWEEP</span>
              </div>
              {/* Blue triangular shape */}
              <div className="w-0 h-0 border-l-[4px] sm:border-l-[6px] border-l-blue-600 border-t-[3px] sm:border-t-[4px] border-t-transparent border-b-[3px] sm:border-b-[4px] border-b-transparent ml-0.5 sm:ml-1" />
              {/* Light blue circular dot */}
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-blue-400 rounded-full ml-0.5 sm:ml-1" />
            </Link>

            {/* Centered Navigation - Highlighted container */}
            <nav className="hidden md:flex items-center justify-center gap-4 lg:gap-6 xl:gap-8 z-20 whitespace-nowrap justify-self-center w-fit max-w-full">
              <motion.a
                href="#platform"
                whileHover={{ y: -2, scale: 1.05 }}
                className="text-xs lg:text-sm font-semibold text-gray-800 hover:text-gray-900 transition-colors uppercase tracking-wide relative"
              >
                Platform
              </motion.a>
              <motion.a
                href="#docs"
                whileHover={{ y: -2, scale: 1.05 }}
                className="text-xs lg:text-sm font-semibold text-gray-800 hover:text-gray-900 transition-colors uppercase tracking-wide relative z-20"
              >
                Docs
              </motion.a>
            </nav>

            {/* Get Started Button */}
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="relative px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 bg-gradient-to-r from-blue-600 to-green-500 text-white rounded-lg text-xs sm:text-sm font-semibold hover:shadow-lg transition-all duration-200 flex items-center gap-1 sm:gap-2 z-10 flex-shrink-0 justify-self-end"
            >
              <span className="hidden sm:inline">Get Started</span>
              <span className="sm:hidden">Start</span>
              <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>
        </div>
        </motion.header>
      </div>

      {/* Hero Section - Concept-03 content with Onramper design */}
      <motion.section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-x-hidden overflow-y-auto bg-white -mt-28 pt-28 sm:-mt-32 sm:pt-32"
        style={{ scale: heroScale, opacity: heroOpacity }}
      >
        {/* Purple/Pink gradient background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Cursor spotlight */}
          <motion.div className="absolute inset-0" style={{ backgroundImage: heroSpotlight }} />

          <motion.div
            className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-purple-500/30 via-pink-500/30 to-purple-500/30 rounded-full blur-3xl"
            animate={{
              x: [0, 50, 0],
              y: [0, -50, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 20, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-pink-500/20 via-purple-500/20 to-pink-500/20 rounded-full blur-3xl"
            animate={{
              x: [0, -30, 0],
              y: [0, 30, 0],
              scale: [1, 1.15, 1],
            }}
            transition={{ duration: 25, repeat: Infinity }}
          />
          <FloatingShape delay={0} size={400} />
          <FloatingShape delay={5} size={320} />
          <FloatingShape delay={10} size={280} />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-20 sm:py-24 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center"
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/90 text-xs font-black text-gray-900 uppercase tracking-widest mb-6"
            >
              <motion.span
                className="w-2 h-2 bg-green-500 rounded-full"
                animate={{ scale: [1, 1.3, 1], opacity: [1, 0.8, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              {content.hero.badge}
            </motion.span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 mb-6 leading-tight">
              {content.hero.headline.map((line, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
                  className="block"
                >
                  {line}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="text-lg sm:text-xl text-gray-700 mb-8 max-w-2xl mx-auto leading-relaxed"
            >
              {content.hero.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="flex flex-wrap justify-center gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-black text-white rounded-lg font-semibold text-lg hover:bg-gray-800 transition-all duration-200"
              >
                {content.hero.cta1}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-black rounded-lg font-semibold text-lg border-2 border-gray-200 hover:border-gray-300 transition-all duration-200"
              >
                {content.hero.cta2}
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Trust Badges Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-4">
            {content.trustBadges.slice(0, 3).map((badge, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ scale: 1.02, y: -2 }}
                className="bg-white rounded-2xl px-6 sm:px-8 py-4 sm:py-5 shadow-lg border border-gray-200 flex items-center gap-3 sm:gap-4"
              >
                <div className="text-2xl sm:text-3xl text-green-500">{badge.icon}</div>
                <span className="text-sm sm:text-base font-semibold text-gray-900 whitespace-nowrap">{badge.text}</span>
              </motion.div>
            ))}
          </div>
          <div className="flex justify-center">
            {content.trustBadges.slice(3, 4).map((badge, i) => (
              <motion.div
                key={i + 3}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                whileHover={{ scale: 1.02, y: -2 }}
                className="bg-white rounded-2xl px-6 sm:px-8 py-4 sm:py-5 shadow-lg border border-gray-200 flex items-center gap-3 sm:gap-4"
              >
                <div className="text-2xl sm:text-3xl text-green-500">{badge.icon}</div>
                <span className="text-sm sm:text-base font-semibold text-gray-900 whitespace-nowrap">{badge.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white relative overflow-hidden">
        <div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative"
          onMouseMove={(e) => {
            const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
            statsCursorX.set(e.clientX - rect.left);
            statsCursorY.set(e.clientY - rect.top);
          }}
          onMouseLeave={() => {
            statsCursorX.set(-999);
            statsCursorY.set(-999);
          }}
        >
          {/* Cursor spotlight */}
          <motion.div
            className="pointer-events-none absolute w-[520px] h-[520px] rounded-full blur-3xl opacity-70"
            style={{
              left: statsCursorXSpring,
              top: statsCursorYSpring,
              transform: 'translate(-50%, -50%)',
              background:
                'radial-gradient(circle at 30% 30%, rgba(168,85,247,0.28), transparent 60%), radial-gradient(circle at 70% 70%, rgba(236,72,153,0.20), transparent 55%)',
            }}
          />

          {/* Ambient shapes */}
          <motion.div
            className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full blur-3xl bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-purple-500/10"
            animate={{ scale: [1, 1.05, 1], rotate: [0, 8, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="pointer-events-none absolute -bottom-28 -left-28 w-[480px] h-[480px] rounded-full blur-3xl bg-gradient-to-br from-sky-500/10 via-purple-500/10 to-pink-500/10"
            animate={{ scale: [1, 1.08, 1], rotate: [0, -8, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-gray-900 mb-4">
              LEADING{' '}
              <motion.span
                className="bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 bg-clip-text text-transparent inline-block"
                animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                style={{ backgroundSize: '200% 200%' }}
              >
                THROUGH IMPACT
              </motion.span>
            </h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="text-base sm:text-lg text-gray-700 max-w-3xl mx-auto"
            >
              A quick snapshot of our scale — hover each card for interactive details and cursor-reactive effects.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 mb-8 relative">
            {content.stats.top.map((stat, i) => (
              <InteractiveStatCard key={i} value={stat.value} label={stat.label} delay={i * 0.05} />
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 relative">
            {content.stats.bottom.map((stat, i) => (
              <motion.div key={i} className="relative">
                <InteractiveStatCard value={stat.value} label={stat.label} delay={i * 0.06} />
                {stat.hasStar && (
                  <motion.div
                    className="pointer-events-none absolute -top-3 right-4 text-xl"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.25 + i * 0.06, duration: 0.4 }}
                    animate={{ y: [0, -2, 0] }}
                    style={{ transformOrigin: 'center' }}
                  >
                    ⭐
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#f3f4f6] relative overflow-hidden">
        {/* subtle background wash like the reference */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-40 -right-40 w-[520px] h-[520px] bg-pink-500/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-48 -left-48 w-[560px] h-[560px] bg-sky-500/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-gray-900 leading-tight">
              UNLOCK{' '}
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                EXTRAORDINARY
              </span>
            </h2>
            <h3 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 leading-tight">
              ADVANTAGES WITH GAMMASWEEP
            </h3>
          </motion.div>

          {/* 2x2 tile layout (stable hover + cursor spotlight) */}
          <div className="mt-12 relative">
            {/* cursor spotlight over the whole block */}
            <motion.div
              className="pointer-events-none hidden md:block absolute w-[520px] h-[520px] rounded-full blur-3xl opacity-60"
              style={{
                left: unlockCursorXSpring,
                top: unlockCursorYSpring,
                transform: 'translate(-50%, -50%)',
                background:
                  'radial-gradient(circle at 30% 30%, rgba(59,130,246,0.22), transparent 60%), radial-gradient(circle at 70% 70%, rgba(236,72,153,0.18), transparent 55%)',
              }}
            />

            <div
              className="grid grid-cols-1 md:grid-cols-2 md:grid-rows-2 gap-6 md:h-[760px]"
              onMouseMove={(e) => {
                const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
                unlockCursorX.set(e.clientX - rect.left);
                unlockCursorY.set(e.clientY - rect.top);
              }}
              onMouseLeave={() => {
                setHoveredUnlockTile(null);
                unlockCursorX.set(-999);
                unlockCursorY.set(-999);
              }}
            >
              {[0, 1, 2, 3].map((tileIdx) => {
                const solution = content.solutions[tileIdx];
                const isDark = tileIdx === 1 || tileIdx === 2;
                const isActive = hoveredUnlockTile === tileIdx;
                const isDimmed = hoveredUnlockTile !== null && !isActive;

                return (
                  <motion.div
                    key={tileIdx}
                    onMouseEnter={() => setHoveredUnlockTile(tileIdx)}
                    whileHover={{ y: -8, scale: 1.02 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                    className={[
                      'relative h-full min-h-[320px] overflow-hidden rounded-3xl p-8 shadow-sm border will-change-transform',
                      isDark ? 'bg-[#101114] text-white border-white/10' : 'text-gray-900',
                      tileIdx === 0 ? 'bg-gradient-to-br from-sky-400/70 via-indigo-400/50 to-pink-400/60' : '',
                      tileIdx === 3 ? 'bg-gradient-to-br from-indigo-400/50 via-sky-300/55 to-fuchsia-400/50' : '',
                      isDimmed ? 'opacity-55' : 'opacity-100',
                    ].join(' ')}
                  >
                    {/* subtle hover ring */}
                    <motion.div
                      className="pointer-events-none absolute -inset-[2px] rounded-[26px] opacity-0"
                      animate={isActive ? { opacity: 1 } : { opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      style={{
                        background:
                          'linear-gradient(135deg, rgba(59,130,246,0.35), rgba(236,72,153,0.28), rgba(168,85,247,0.22))',
                      }}
                    />
                    <div className="absolute inset-[1px] rounded-3xl bg-transparent" />

                    {/* decorations */}
                    {!isDark && tileIdx === 0 && (
                      <>
                        <div className="absolute -right-14 -top-16 w-[260px] h-[260px] rounded-full bg-gradient-to-br from-pink-300/70 to-orange-200/30 blur-[1px]" />
                        <div className="absolute -right-24 top-20 w-[320px] h-[320px] rounded-full bg-gradient-to-br from-sky-300/70 to-indigo-300/20 blur-[1px]" />
                        <div className="absolute inset-0 bg-white/10" />
                      </>
                    )}
                    {isDark && tileIdx === 1 && (
                      <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.12),transparent_45%),radial-gradient(circle_at_80%_0%,rgba(255,255,255,0.08),transparent_50%)]" />
                    )}
                    {isDark && tileIdx === 2 && (
                      <div className="absolute inset-0 opacity-35 bg-[radial-gradient(circle_at_0%_80%,rgba(255,255,255,0.12),transparent_45%),radial-gradient(circle_at_90%_30%,rgba(255,255,255,0.08),transparent_50%)]" />
                    )}
                    {!isDark && tileIdx === 3 && (
                      <>
                        <div className="absolute -left-16 -bottom-20 w-[360px] h-[360px] rounded-full bg-gradient-to-br from-pink-300/60 to-purple-200/20 blur-[1px]" />
                        <div className="absolute right-6 top-8 w-[220px] h-[140px] rounded-2xl bg-white/70 backdrop-blur-md shadow-lg" />
                        <div className="absolute inset-0 bg-white/10" />
                      </>
                    )}

                    <div className={['relative', isDark ? 'flex flex-col h-full' : ''].join(' ')}>
                      <h4 className={isDark ? 'text-xl sm:text-2xl font-black leading-snug' : 'text-lg sm:text-xl font-black leading-snug max-w-[20rem]'}>
                        {solution.title}
                      </h4>
                      <p className={isDark ? 'mt-4 text-sm sm:text-base text-white/70 leading-relaxed' : 'mt-3 text-sm sm:text-base text-gray-900/70 max-w-[24rem]'}>
                        {solution.description}
                      </p>

                      <ul className="mt-6 space-y-3">
                        {solution.features.map((f, idx) => (
                          <li key={idx} className="flex items-center gap-3">
                            <span className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center text-white font-black text-sm flex-shrink-0 shadow-md">
                              ✓
                            </span>
                            <span className={isDark ? 'text-sm text-white/80 font-medium' : 'text-sm text-gray-900/80 font-medium'}>
                              {f}
                            </span>
                          </li>
                        ))}
                      </ul>

                      {/* removed mock "10w" widget */}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gray-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-gray-900 mb-6">
                WHY <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">GAMMASWEEP?</span>
              </h2>
              <p className="text-lg sm:text-xl text-gray-700 mb-8 leading-relaxed">
                Sweepstudio offers everything you need to run a successful business, while ensuring authentic casino-like experiences for your users. Here are some unique benefits you enjoy when you opt for GammaSweep:
              </p>
              <ul className="space-y-4 mb-8">
                {content.benefits.map((benefit, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white font-black flex-shrink-0 mt-1">
                      ✓
                    </div>
                    <span className="text-base sm:text-lg text-gray-700 font-medium pt-1">{benefit}</span>
                  </motion.li>
                ))}
              </ul>
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-black text-white rounded-lg font-semibold text-lg hover:bg-gray-800 transition-all duration-200"
              >
                Start Your Project Today
              </motion.button>
            </motion.div>

            <div className="space-y-6">
              {content.benefitsFeatures.map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  whileHover={{ y: -3, scale: 1.02 }}
                  className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-lg transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="text-4xl flex-shrink-0">{feature.icon}</div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                      <p className="text-gray-700">{feature.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Platform Features Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-gray-900 mb-4">
              PLATFORM <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">FEATURES</span>
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Everything you need to build, launch, and scale your sweepstakes platform
            </p>
          </motion.div>

          {/* Infinite slider */}
          <div className="relative">
            <style jsx>{`
              @keyframes platform-marquee {
                0% {
                  transform: translateX(0);
                }
                100% {
                  transform: translateX(-50%);
                }
              }
              .platform-track {
                animation: platform-marquee 75s linear infinite;
              }
              .platform-marquee:hover .platform-track {
                animation-play-state: paused;
              }
              /* Hide scrollbar but keep scrollability */
              .platform-marquee {
                scrollbar-width: none;
              }
              .platform-marquee::-webkit-scrollbar {
                display: none;
              }
              @media (prefers-reduced-motion: reduce) {
                .platform-track {
                  animation: none;
                  transform: translateX(0);
                }
              }
            `}</style>

            {/* edge fade */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-14 sm:w-24 bg-gradient-to-r from-white to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-14 sm:w-24 bg-gradient-to-l from-white to-transparent z-10" />

            {/* Simple arrows (only) */}
            <div className="absolute inset-y-0 left-0 w-14 sm:w-24 z-20 flex items-center justify-center pointer-events-none">
              <button
                type="button"
                className="pointer-events-auto w-10 h-10 rounded-full bg-white/90 border border-gray-200 shadow-sm hover:shadow-md transition flex items-center justify-center"
                onClick={() => platformViewportRef.current?.scrollBy({ left: -420, behavior: 'smooth' })}
                aria-label="Scroll left"
              >
                <svg className="w-5 h-5 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            </div>
            <div className="absolute inset-y-0 right-0 w-14 sm:w-24 z-20 flex items-center justify-center pointer-events-none">
              <button
                type="button"
                className="pointer-events-auto w-10 h-10 rounded-full bg-white/90 border border-gray-200 shadow-sm hover:shadow-md transition flex items-center justify-center"
                onClick={() => platformViewportRef.current?.scrollBy({ left: 420, behavior: 'smooth' })}
                aria-label="Scroll right"
              >
                <svg className="w-5 h-5 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            <div
              ref={platformViewportRef}
              className="platform-marquee overflow-x-auto overflow-y-visible py-8"
            >
              <div className="platform-track flex items-stretch gap-6 w-max pr-6">
                {[...content.platformFeatures, ...content.platformFeatures].map((feature, i) => (
                  <motion.div
                    key={`${feature.title}-${i}`}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: Math.min(i, 10) * 0.04 }}
                    whileHover={{ scale: 1.04, y: -6 }}
                    className="relative w-[280px] sm:w-[320px] lg:w-[360px] rounded-3xl bg-[#f3f4f6] p-6 sm:p-7 shadow-sm border border-gray-200/60 overflow-hidden origin-center"
                  >
                    {/* top row (like reference: label + arrow button) */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-white/80 border border-gray-200 flex items-center justify-center text-sm">
                          {feature.icon}
                        </div>
                        <span className="text-sm font-semibold text-gray-900 lowercase">
                          {feature.title.split(' ')[0]}
                        </span>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center shadow-md">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H9M17 7V15" />
                        </svg>
                      </div>
                    </div>

                    <h3 className="mt-4 text-lg sm:text-xl font-black text-gray-900 leading-snug">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-gray-600 leading-relaxed">
                      {feature.desc}
                    </p>

                    {/* “preview” area (image-like block) */}
                    <div className="mt-6 relative h-28 rounded-2xl bg-white/70 border border-gray-200 overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/10 to-pink-500/20" />
                      <div className="absolute -left-10 -bottom-12 w-48 h-48 rounded-full bg-gradient-to-br from-blue-400/30 to-indigo-400/10 blur-[1px]" />
                      <div className="absolute right-6 top-5 w-20 h-12 rounded-xl bg-white shadow-sm border border-gray-200/80" />
                      <div className="absolute right-10 bottom-5 w-24 h-2 rounded-full bg-gray-200" />
                      <div className="absolute right-10 bottom-9 w-16 h-2 rounded-full bg-gray-300" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gray-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-gray-900 mb-4">
              PLATFORM <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">CAPABILITIES</span>
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Everything you need to build, launch, and scale your sweepstakes platform.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {content.capabilities.map((cap, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white rounded-2xl p-6 lg:p-8 border border-gray-200 shadow-sm hover:shadow-lg transition-all"
              >
                <div className="text-4xl sm:text-5xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
                  {cap.value}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{cap.metric}</h3>
                <p className="text-gray-700">{cap.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Logos Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-gray-900 mb-4">
              Our <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Partners</span>
            </h2>
            <p className="text-lg text-gray-700">Trusted by leading operators worldwide</p>
          </motion.div>

          {/* Infinite logo loop */}
          <div className="relative">
            <style jsx>{`
              @keyframes partner-marquee {
                0% {
                  transform: translateX(0);
                }
                100% {
                  transform: translateX(-50%);
                }
              }
              .partner-track {
                animation: partner-marquee 35s linear infinite;
              }
              .partner-marquee:hover .partner-track {
                animation-play-state: paused;
              }
            `}</style>

            {/* edge fade */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-white to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-white to-transparent z-10" />

            <div className="partner-marquee overflow-hidden">
              <div className="partner-track flex items-center gap-10 sm:gap-12 opacity-60 w-max">
                {[...content.partners, ...content.partners].map((partner, i) => (
                  <motion.div
                    key={`${partner.name}-${i}`}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: Math.min(i, 12) * 0.03 }}
                    whileHover={{ scale: 1.08, opacity: 1 }}
                    className="h-12 w-auto grayscale hover:grayscale-0 transition-all duration-300 shrink-0"
                  >
                    <Image
                      src={partner.logo}
                      alt={partner.name}
                      width={140}
                      height={48}
                      className="h-12 w-auto object-contain"
                      unoptimized
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-purple-500/10 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <FloatingShape delay={0} size={400} />
          <FloatingShape delay={5} size={320} />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-gray-900 mb-6">
              Ready to Launch Your <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Social Casino?</span>
            </h2>
            <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
              Join the 50+ operators who chose GammaSweep for their social casino platform. Get started with a free consultation and see how we can accelerate your launch.
            </p>
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-black text-white rounded-lg font-semibold text-lg hover:bg-gray-800 transition-all duration-200"
            >
              Schedule Free Consultation
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gray-900 text-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black mb-8">
              READY TO BUILD AT SCALE?
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              Join leading operators who trust GammaSweep for their infrastructure needs.
            </p>
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-gray-900 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-200"
            >
              SCHEDULE DEMO
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-8">
            {/* Logo */}
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-1 mb-4">
                <span className="text-2xl font-black text-blue-600">GAMMA</span>
                <span className="text-2xl font-black text-teal-500">SWEEP</span>
              </div>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-4">Company</h4>
              <ul className="space-y-2">
                {['About Us', 'Careers', 'Blog', 'Enterprise', 'Brand Assets'].map((link, i) => (
                  <li key={i}>
                    <a href="#" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Products */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-4">Products</h4>
              <ul className="space-y-2">
                {['Platform', 'Capabilities', 'Solutions', 'Pricing', 'Features'].map((link, i) => (
                  <li key={i}>
                    <a href="#" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Developers */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-4">Developers</h4>
              <ul className="space-y-2">
                {['Docs', 'Knowledge Base', 'API', 'SDKs', 'Webhooks'].map((link, i) => (
                  <li key={i}>
                    <a href="#" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-4">Legal</h4>
              <ul className="space-y-2">
                {['Terms', 'Privacy', 'AML/KYC'].map((link, i) => (
                  <li key={i}>
                    <a href="#" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-600">
              © 2023 GammaSweep. All rights reserved.
            </p>
            <div className="flex gap-6">
              {['Twitter', 'LinkedIn', 'Telegram'].map((social, i) => (
                <a key={i} href="#" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
