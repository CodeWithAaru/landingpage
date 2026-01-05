'use client';

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import type { MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent, ReactNode } from 'react';
import { useMemo, useRef, useState } from 'react';
import { BarChart3, BookOpen, Cpu, Rocket, ShieldCheck, Terminal, Zap } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Navigation from '../components/Navigation';
import { Hero3DBackground } from '../components/ThreeScene';
import PartnerLogos from '../components/PartnerLogos';
import TrustBadges from '../components/TrustBadges';
import StatisticsSection from '../components/StatisticsSection';
import SolutionsSection from '../components/SolutionsSection';
import BenefitsSection from '../components/BenefitsSection';
import FeaturesGrid from '../components/FeaturesGrid';
import Footer from '../components/Footer';

// Brutalist morphing shapes with enhanced animations
function MorphingShape({
  delay = 0,
  size = 256,
  reduceMotion = false,
}: {
  delay?: number;
  size?: number;
  reduceMotion?: boolean;
}) {
  return (
    <motion.div
      className="absolute bg-gradient-to-br from-brand-blue-400/20 to-brand-green-400/20"
      style={{ width: size, height: size }}
      animate={
        reduceMotion
          ? undefined
          : {
              borderRadius: [
                '30% 70% 70% 30% / 30% 30% 70% 70%',
                '70% 30% 30% 70% / 70% 70% 30% 30%',
                '30% 70% 70% 30% / 30% 30% 70% 70%',
              ],
              rotate: [0, 180, 360],
              scale: [1, 1.2, 1],
              x: [0, 30, 0],
              y: [0, -30, 0],
            }
      }
      transition={
        reduceMotion
          ? undefined
          : {
              duration: 20 + delay,
              repeat: Infinity,
              ease: 'easeInOut',
              delay,
            }
      }
    />
  );
}

// Enhanced scroll-driven narrative text reveal
function NarrativeText({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [50, 0, 0, -50]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.9, 1, 1, 0.9]);

  return (
    <motion.div ref={ref} className={className} style={{ opacity, y, scale }}>
      {children}
    </motion.div>
  );
}

// Animated metric card with 3D effect
function MetricCard({ metric, value, description, delay = 0 }: {
  metric: string;
  value: string;
  description: string;
  delay?: number;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), { stiffness: 300, damping: 30 });

  const handleMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ delay, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        mouseX.set(0);
        mouseY.set(0);
      }}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      whileHover={{ scale: 1.05, z: 50 }}
      className="relative"
    >
      <div className="glass-card gradient-border rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 hover:shadow-2xl transition-all duration-500 bg-white/85 relative overflow-hidden">
        {/* Sheen */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 opacity-0"
          animate={isHovered ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            className="absolute -inset-y-16 -left-1/2 w-[60%] bg-gradient-to-r from-transparent via-white/35 to-transparent rotate-[18deg]"
            animate={isHovered ? { x: ['-40%', '160%'] } : { x: '-40%' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          />
        </motion.div>
        <motion.div
          animate={isHovered ? { scale: 1.05 } : { scale: 1 }}
          transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-xl sm:text-2xl lg:text-3xl font-black text-gradient heading-display mb-2 sm:mb-3"
        >
          {value}
        </motion.div>
        <h3 className="text-base sm:text-lg lg:text-xl font-black mb-2 sm:mb-3 heading-display">{metric}</h3>
        <p className="text-[10px] sm:text-xs lg:text-sm text-gray-700 leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}

function FloatingHighlightCard({
  icon: Icon,
  title,
  desc,
  className = '',
  x,
  y,
  reduceMotion,
}: {
  icon: LucideIcon;
  title: string;
  desc: string;
  className?: string;
  x?: MotionValue<number>;
  y?: MotionValue<number>;
  reduceMotion: boolean;
}) {
  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={[
        'pointer-events-none select-none absolute hidden xl:block',
        'rounded-2xl glass-card gradient-border bg-white/70',
        'px-4 py-4 w-[260px]',
        'shadow-[0_30px_80px_-45px_rgba(0,0,0,0.4)]',
        'opacity-90',
        className,
      ].join(' ')}
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-brand-blue-600 to-brand-green-600 text-white flex items-center justify-center shadow-lg shrink-0">
          <Icon className="w-5 h-5" strokeWidth={2.5} />
        </div>
        <div>
          <div className="text-xs font-black heading-display text-gray-900">{title}</div>
          <div className="text-[10px] text-gray-700 leading-relaxed mt-1">{desc}</div>
        </div>
      </div>
      {!reduceMotion && (
        <motion.div
          className="absolute -inset-1 rounded-[20px] bg-gradient-to-r from-brand-blue-500/15 to-brand-green-500/15 blur-xl -z-10"
          animate={{ opacity: [0.25, 0.55, 0.25] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
      )}
    </motion.div>
  );
}

// Animated feature grid
function PlatformFeatureGrid() {
  const features = useMemo(
    () => [
      { icon: Zap, title: 'High Performance', desc: 'Sub-millisecond latency for critical flows' },
      { icon: ShieldCheck, title: 'Compliance Built-In', desc: 'Guardrails for regulated operations' },
      { icon: BarChart3, title: 'Real-Time Analytics', desc: 'Live insights across funnels and cohorts' },
      { icon: Rocket, title: 'Scalable Infrastructure', desc: 'Grows with your operator footprint' },
    ],
    []
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
      {features.map((feature, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ delay: i * 0.1, duration: 0.6 }}
          whileHover={{ y: -3, scale: 1.01, transition: { duration: 0.2, ease: [0.25, 0.1, 0.25, 1] } }}
          className="glass-card gradient-border rounded-xl sm:rounded-2xl p-4 sm:p-6 transition-all duration-200 bg-white/80"
        >
          <div className="mb-3 sm:mb-4">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-brand-blue-600 to-brand-green-600 text-white flex items-center justify-center shadow-lg">
              <feature.icon className="w-6 h-6 sm:w-7 sm:h-7" strokeWidth={2.5} />
            </div>
          </div>
          <h4 className="text-sm sm:text-base font-black mb-2 heading-display">{feature.title}</h4>
          <p className="text-gray-600 text-[10px] sm:text-xs">{feature.desc}</p>
        </motion.div>
      ))}
    </div>
  );
}

export default function Concept03() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const reduceMotion = useReducedMotion() ?? false;

  const heroRef = useRef<HTMLDivElement>(null);
  const heroScrollProgress = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const heroScale = useTransform(heroScrollProgress, [0, 1], [1, 0.95]);
  const heroOpacity = useTransform(heroScrollProgress, [0, 1], [1, 0]);

  // Pointer-driven spotlight (motion values = no re-render per move)
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.35);
  const pointerXSmooth = useSpring(pointerX, { stiffness: 120, damping: 28, mass: 0.2 });
  const pointerYSmooth = useSpring(pointerY, { stiffness: 120, damping: 28, mass: 0.2 });
  const pointerXPct = useTransform(pointerXSmooth, (v) => v * 100);
  const pointerYPct = useTransform(pointerYSmooth, (v) => v * 100);

  const heroSpotlight = useMotionTemplate`radial-gradient(900px circle at ${pointerXPct}% ${pointerYPct}%, rgba(72, 91, 255, 0.18), transparent 55%), radial-gradient(700px circle at ${pointerYPct}% ${pointerXPct}%, rgba(21, 245, 186, 0.12), transparent 60%)`;
  const heroFilmPosition = useMotionTemplate`${pointerXPct}% ${pointerYPct}%`;
  const parallaxX1 = useTransform(pointerXSmooth, [0, 1], [-40, 40]);
  const parallaxY1 = useTransform(pointerYSmooth, [0, 1], [-30, 30]);
  const parallaxX2 = useTransform(pointerXSmooth, [0, 1], [35, -35]);
  const parallaxY2 = useTransform(pointerYSmooth, [0, 1], [25, -25]);
  const parallaxX3 = useTransform(pointerXSmooth, [0, 1], [-22, 22]);
  const parallaxY3 = useTransform(pointerYSmooth, [0, 1], [18, -18]);

  // Safer parallax for hero floating highlight cards (keeps them away from edges)
  const cardXLeft = useTransform(pointerXSmooth, [0, 1], [-16, 16]);
  const cardYLeft = useTransform(pointerYSmooth, [0, 1], [10, -10]);
  const cardXRight = useTransform(pointerXSmooth, [0, 1], [16, -16]);
  const cardYRight = useTransform(pointerYSmooth, [0, 1], [-10, 10]);

  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.25 });
  const toTopOpacity = useTransform(scrollYProgress, [0.12, 0.18], [0, 1]);
  const toTopY = useTransform(scrollYProgress, [0.12, 0.18], [14, 0]);

  const handleHeroPointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    pointerX.set(Math.max(0, Math.min(1, x)));
    pointerY.set(Math.max(0, Math.min(1, y)));
  };

  const handleHeroPointerLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.35);
  };

  return (
    <main id="top" ref={containerRef} className="relative min-h-screen overflow-x-hidden bg-gradient-to-b from-white via-white to-gray-50">
      <Navigation />

      {/* Scroll progress bar */}
      <motion.div
        aria-hidden="true"
        className="fixed left-0 right-0 top-16 h-[2px] z-[60] origin-left bg-gradient-to-r from-brand-blue-600 via-brand-green-600 to-brand-blue-600"
        style={{ scaleX: progress }}
      />

      {/* Hero Section - Enhanced with 3D Background */}
      <motion.section
        ref={heroRef}
        onPointerMove={handleHeroPointerMove}
        onPointerLeave={handleHeroPointerLeave}
        className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-white"
        style={{ scale: heroScale, opacity: heroOpacity }}
      >
        {/* 3D Background */}
        <div className="absolute inset-0 opacity-30 hidden md:block">
          <Hero3DBackground />
        </div>

        {/* Spotlight + grain */}
        <motion.div className="absolute inset-0" style={{ background: heroSpotlight }} />
        <div className="absolute inset-0 noise-overlay pointer-events-none" />
        {/* Holographic film */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-0 md:opacity-100 mix-blend-overlay"
          style={{
            backgroundImage:
              'linear-gradient(120deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.16) 18%, rgba(72,91,255,0.10) 50%, rgba(21,245,186,0.10) 82%, rgba(255,255,255,0) 100%)',
            backgroundSize: '220% 220%',
            backgroundPosition: heroFilmPosition,
          }}
        />
        {/* Vignette */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(circle at 50% 40%, rgba(0,0,0,0), rgba(0,0,0,0.06) 70%, rgba(0,0,0,0.10) 100%)' }}
        />

        {/* Morphing background shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="hidden sm:block">
            <MorphingShape delay={0} size={420} reduceMotion={reduceMotion} />
          </div>
          <div className="block sm:hidden">
            <MorphingShape delay={0} size={220} reduceMotion={reduceMotion} />
          </div>
          <motion.div
            className="absolute top-1/4 right-1/4 hidden md:block"
            style={{ x: parallaxX1, y: parallaxY1 }}
            transition={{ type: 'spring', stiffness: 50, damping: 20 }}
          >
            <MorphingShape delay={5} size={340} reduceMotion={reduceMotion} />
          </motion.div>
          <motion.div
            className="absolute bottom-1/4 left-1/4 hidden md:block"
            style={{ x: parallaxX2, y: parallaxY2 }}
            transition={{ type: 'spring', stiffness: 50, damping: 20 }}
          >
            <MorphingShape delay={10} size={300} reduceMotion={reduceMotion} />
          </motion.div>
        </div>

        {/* Floating highlights */}
        <div className="absolute inset-0 pointer-events-none">
          <FloatingHighlightCard
            icon={Cpu}
            title="Payments + KYC ready"
            desc="Stripe/ACH flows, identity verification, risk rules — integrated."
            className="top-1/2 -translate-y-1/2 left-[clamp(1.25rem,6vw,6rem)]"
            x={cardXLeft}
            y={cardYLeft}
            reduceMotion={reduceMotion}
          />
          <FloatingHighlightCard
            icon={Rocket}
            title="Launch in 4–6 weeks"
            desc="Turnkey platform + operator support to get to revenue fast."
            className="top-1/2 -translate-y-1/2 right-[clamp(1.25rem,6vw,6rem)]"
            x={cardXRight}
            y={cardYRight}
            reduceMotion={reduceMotion}
          />
        </div>

        {/* Animated gradient overlays */}
        <motion.div
          className="absolute inset-0"
          animate={
            reduceMotion
              ? undefined
              : {
                  background: [
                    'radial-gradient(circle at 20% 30%, rgba(72, 91, 255, 0.10), transparent 55%)',
                    'radial-gradient(circle at 80% 70%, rgba(21, 245, 186, 0.08), transparent 55%)',
                    'radial-gradient(circle at 20% 30%, rgba(72, 91, 255, 0.10), transparent 55%)',
                  ],
                }
          }
          transition={reduceMotion ? undefined : { duration: 10, repeat: Infinity }}
        />

        {/* Brutalist grid */}
        <div className="absolute inset-0 opacity-[0.035] bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:64px_64px]" />

        {/* Content */}
        <div className="relative z-10 max-w-[95vw] sm:max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-16 sm:pt-20 lg:pt-24 pb-16 sm:pb-20 lg:pb-24 overflow-x-hidden">
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="text-center w-full"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="mb-12"
            >
              <motion.span 
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg glass-card gradient-border text-[10px] sm:text-xs font-black text-gray-900 uppercase tracking-widest"
                whileHover={{ scale: 1.05, y: -2 }}
                transition={{ duration: 0.2 }}
              >
                <motion.span
                  className="w-2 h-2 sm:w-3 sm:h-3 bg-brand-green-500 rounded-full"
                  animate={reduceMotion ? undefined : { scale: [1, 1.3, 1], opacity: [1, 0.8, 1] }}
                  transition={reduceMotion ? undefined : { duration: 2, repeat: Infinity }}
                />
                ENTERPRISE INFRASTRUCTURE
              </motion.span>
            </motion.div>

            <h1 className="font-black heading-display leading-[0.88] tracking-[-0.03em] mb-5 sm:mb-8 lg:mb-10 w-full px-0">
              {[
                { text: 'Ready‑to‑Launch', className: 'text-gradient' },
                { text: 'B2B Turnkey', className: 'text-gray-900' },
                { text: 'Sweepstakes', className: 'text-gradient' },
                { text: 'Casino', className: 'text-brand-blue-600' },
                { text: 'Software', className: 'text-gray-900' },
              ].map((line, idx) => (
                <motion.span
                  key={line.text}
                  initial={
                    idx % 2 === 0
                      ? { opacity: 0, x: -26, filter: 'blur(10px)' }
                      : { opacity: 0, x: 26, filter: 'blur(10px)' }
                  }
                  animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.25 + idx * 0.08 }}
                  className={`block ${line.className} ${idx === 0 ? '' : 'mt-1 sm:mt-2'}`}
                  style={{
                    fontSize: 'clamp(1.45rem, 4.6vw, 5.75rem)',
                    lineHeight: '0.88',
                    letterSpacing: '-0.03em',
                    wordBreak: 'break-word',
                    overflowWrap: 'break-word',
                  }}
                >
                  {line.text}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
              className="text-[10px] sm:text-xs md:text-sm lg:text-base text-gray-700 max-w-2xl mx-auto font-medium leading-relaxed mb-6 sm:mb-10 px-4"
            >
              Launch your compliant, revenue-ready social sweepstakes casino in as little as 4-6 weeks. Complete platform, payments, compliance, and ongoing support included.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.9 }}
              className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-7 sm:mb-10 px-4"
            >
              {[
                '4–6 week launch',
                'Payments + KYC ready',
                'Compliance-first',
                'Operator support included',
              ].map((chip) => (
                <span
                  key={chip}
                  className="glass-card gradient-border rounded-full px-3 sm:px-4 py-1.5 text-[10px] sm:text-xs font-bold text-gray-800 bg-white/80"
                >
                  {chip}
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.9 }}
              className="flex flex-wrap justify-center gap-4 sm:gap-6 px-4"
            >
              <motion.a
                href="#docs"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 1 }}
                whileHover={{ scale: 1.05, y: -2, boxShadow: '0 10px 25px rgba(0,0,0,0.2)' }}
                whileTap={{ scale: 0.95 }}
                role="button"
                className="inline-flex items-center justify-center px-6 sm:px-8 md:px-10 py-3 sm:py-4 md:py-5 bg-gradient-to-r from-brand-blue-500 to-brand-green-500 text-white rounded-xl font-black text-sm sm:text-base transition-all duration-200 relative overflow-hidden group w-full sm:w-auto shadow-lg hover:shadow-2xl"
              >
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-brand-blue-600 to-brand-green-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={false}
                />
                <motion.span 
                  className="relative z-10 flex items-center gap-2"
                  whileHover={{ x: 2 }}
                >
                  SCHEDULE DEMO
                  <motion.span
                    animate={reduceMotion ? undefined : { x: [0, 4, 0] }}
                    transition={reduceMotion ? undefined : { duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </motion.span>
              </motion.a>
              <motion.a
                href="#docs"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 1.1 }}
                whileHover={{ scale: 1.05, y: -2, boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
                whileTap={{ scale: 0.95 }}
                role="button"
                className="inline-flex items-center justify-center px-6 sm:px-8 md:px-10 py-3 sm:py-4 md:py-5 bg-white text-brand-dark rounded-xl font-black text-sm sm:text-base hover:bg-brand-light border border-brand-blue-200 hover:border-brand-blue-300 transition-all duration-200 w-full sm:w-auto gradient-border shadow-sm"
              >
                VIEW DOCS
              </motion.a>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.5 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2 text-gray-600"
        >
          <span className="text-[10px] font-bold tracking-[0.25em] uppercase">Scroll</span>
          <motion.div
            animate={reduceMotion ? undefined : { y: [0, 6, 0] }}
            transition={reduceMotion ? undefined : { duration: 1.6, repeat: Infinity }}
            className="w-5 h-9 rounded-full border border-gray-300 flex items-start justify-center p-1 bg-white/60 backdrop-blur"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-gray-500" />
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Trust Badges */}
      <TrustBadges />

      {/* Statistics Section */}
      <StatisticsSection />

      {/* Solutions Section */}
      <SolutionsSection />

      {/* Benefits Section */}
      <BenefitsSection />

      {/* Features Grid */}
      <FeaturesGrid />

      {/* Platform Overview */}
      <section id="platform" className="scroll-mt-24 py-12 sm:py-16 lg:py-20 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <NarrativeText>
            <div className="text-center mb-8 sm:mb-10 lg:mb-12">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl heading-display font-black leading-[0.95] tracking-tight mb-3 sm:mb-5 lg:mb-6 px-4">
                PLATFORM <span className="text-gradient">FEATURES</span>
              </h2>
              <p className="text-[10px] sm:text-xs md:text-sm text-gray-700 font-medium leading-relaxed max-w-2xl mx-auto px-4">
                Everything you need to build, launch, and scale your sweepstakes platform
              </p>
            </div>
          </NarrativeText>

          <div className="px-4">
            <PlatformFeatureGrid />
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section
        id="capabilities"
        className="scroll-mt-24 py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-gray-50 via-gray-50 to-white relative overflow-hidden"
      >
        <motion.div
          className="absolute inset-0"
          animate={
            reduceMotion
              ? undefined
              : {
                  background: [
                    'radial-gradient(circle at 20% 25%, rgba(72, 91, 255, 0.08), transparent 55%)',
                    'radial-gradient(circle at 80% 70%, rgba(21, 245, 186, 0.06), transparent 55%)',
                    'radial-gradient(circle at 20% 25%, rgba(72, 91, 255, 0.08), transparent 55%)',
                  ],
                }
          }
          transition={reduceMotion ? undefined : { duration: 12, repeat: Infinity }}
        />
        <div className="absolute inset-0 noise-overlay opacity-30 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <NarrativeText>
            <div className="text-center mb-8 sm:mb-10 lg:mb-12">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl heading-display font-black leading-[0.95] tracking-tight mb-3 sm:mb-5 lg:mb-6 px-4">
                PLATFORM <span className="text-gradient">CAPABILITIES</span>
              </h2>
              <p className="text-[10px] sm:text-xs md:text-sm text-gray-700 font-medium leading-relaxed max-w-2xl mx-auto px-4">
                Everything you need to build, launch, and scale your sweepstakes platform.
              </p>
            </div>
          </NarrativeText>

          <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-12 px-4">
            <MetricCard
              metric="Sweepstakes Engine"
              value="99.9%"
              description="Core infrastructure for compliant sweepstakes at scale. Built for millions of transactions."
              delay={0}
            />
            <MetricCard
              metric="User Management"
              value="2.5M+"
              description="Identity verification, authentication, and user lifecycle management. Enterprise-grade security."
              delay={0.2}
            />
            <MetricCard
              metric="Analytics & Reporting"
              value="Real-time"
              description="Compliance reporting, insights, and business intelligence. Make data-driven decisions."
              delay={0.4}
            />
          </div>
        </div>
      </section>

      {/* Partner Logos Section - Grid with Futuristic Animations */}
      <PartnerLogos />

      {/* Docs Section */}
      <section id="docs" className="scroll-mt-24 py-12 sm:py-16 lg:py-20 bg-white relative overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 aurora-bg opacity-70" />
        <div aria-hidden="true" className="absolute inset-0 noise-overlay opacity-25 pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <NarrativeText className="text-center mb-8 sm:mb-10 lg:mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg glass-card gradient-border text-[10px] sm:text-xs font-black text-gray-900 uppercase tracking-widest">
              <BookOpen className="w-4 h-4 text-brand-blue-700" />
              Documentation & API
            </div>
            <h2 className="mt-4 text-2xl sm:text-3xl md:text-4xl lg:text-5xl heading-display font-black leading-[0.95] tracking-tight">
              Integrate in days, <span className="text-gradient">not weeks</span>
            </h2>
            <p className="mt-4 text-[10px] sm:text-xs md:text-sm text-gray-700 font-medium leading-relaxed max-w-2xl mx-auto px-4">
              Clear SDK patterns, compliant defaults, and production-ready endpoints. Start with our “Quickstart” and ship confidently.
            </p>
          </NarrativeText>

          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card gradient-border rounded-3xl p-6 sm:p-8 bg-white/80 relative overflow-hidden"
            >
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-brand-blue-600 to-brand-green-600 text-white flex items-center justify-center shadow-lg">
                  <Terminal className="w-5 h-5" strokeWidth={2.5} />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-black heading-display">Quickstart</h3>
                  <p className="text-[10px] sm:text-xs text-gray-700 leading-relaxed mt-1">
                    Example flow: create player → KYC → wallet → sweepstakes entry → payout.
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-gray-950 text-gray-100 border border-white/10 overflow-hidden">
                <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
                  <span className="text-[10px] font-bold tracking-widest uppercase text-gray-300">API example</span>
                  <span className="text-[10px] text-gray-400">v1</span>
                </div>
                <pre className="p-4 text-[10px] sm:text-xs leading-relaxed overflow-auto">
{`# Create player
POST /v1/players
{ "email": "user@site.com" }

# Start KYC
POST /v1/kyc/sessions
{ "playerId": "plr_123" }

# Credit wallet (promo)
POST /v1/wallet/credits
{ "playerId": "plr_123", "amount": 20 }

# Record sweepstakes entry
POST /v1/sweeps/entries
{ "playerId": "plr_123", "gameId": "g_456" }`}
                </pre>
              </div>
            </motion.div>

            <div className="grid sm:grid-cols-2 gap-6">
              {[
                {
                  icon: ShieldCheck,
                  title: 'Compliance Defaults',
                  desc: 'Geo/KYC gating, audit trails, reporting & retention settings baked in.',
                },
                {
                  icon: Cpu,
                  title: 'Webhooks & Events',
                  desc: 'Real-time events for ledger, KYC state changes, chargebacks, and fraud signals.',
                },
                {
                  icon: BarChart3,
                  title: 'Analytics Starter Kit',
                  desc: 'Funnels, cohort retention, LTV, and exportable compliance reports.',
                },
                {
                  icon: Rocket,
                  title: 'Launch Playbook',
                  desc: 'Operator checklist: payments, AML, support ops, and go-live runbook.',
                },
              ].map((card, i) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ delay: 0.05 * i, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -3, scale: 1.01 }}
                  className="glass-card gradient-border rounded-2xl p-5 sm:p-6 bg-white/75 relative overflow-hidden"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-white text-gray-900 border border-gray-200 flex items-center justify-center shadow-sm">
                      <card.icon className="w-5 h-5 text-brand-blue-700" strokeWidth={2.5} />
                    </div>
                    <div>
                      <div className="text-sm font-black heading-display">{card.title}</div>
                      <div className="text-[10px] sm:text-xs text-gray-700 leading-relaxed mt-1">{card.desc}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Ready to Launch CTA Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white relative overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 aurora-bg opacity-80" />
        <motion.div
          aria-hidden="true"
          className="absolute inset-0"
          animate={
            reduceMotion
              ? undefined
              : {
                  opacity: [0.55, 0.85, 0.55],
                }
          }
          transition={reduceMotion ? undefined : { duration: 10, repeat: Infinity }}
        />
        <div aria-hidden="true" className="absolute inset-0 noise-overlay opacity-20 pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden glass-card gradient-border rounded-3xl p-6 sm:p-10 lg:p-14 bg-white/80"
          >
            {/* Decorative blobs */}
            <div aria-hidden="true" className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-brand-blue-500/15 blur-3xl" />
            <div aria-hidden="true" className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-brand-green-500/15 blur-3xl" />
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none opacity-[0.06] bg-[radial-gradient(circle_at_1px_1px,#000_1px,transparent_0)] bg-[size:24px_24px]" />

            <div className="relative z-10 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center text-center lg:text-left">
              <div className="lg:col-span-7">
                <motion.span
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-lg glass-card gradient-border text-[10px] sm:text-xs font-black text-gray-900 uppercase tracking-widest mb-5"
                >
                  <motion.span
                    className="w-2 h-2 bg-brand-blue-600 rounded-full"
                    animate={reduceMotion ? undefined : { scale: [1, 1.3, 1], opacity: [1, 0.7, 1] }}
                    transition={reduceMotion ? undefined : { duration: 2, repeat: Infinity }}
                  />
                  Only 12 demo slots left this week!
                </motion.span>

                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl heading-display font-black leading-tight">
                  Ready to Launch Your <span className="text-gradient">Social Casino?</span>
                </h2>
                <p className="text-xs sm:text-sm lg:text-base text-gray-700 mt-4 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                  Join the 50+ operators who chose GammaSweep for their social casino platform. Get started with a free consultation and see how we can accelerate your launch.
                </p>

                <div className="mt-6 flex flex-wrap justify-center lg:justify-start gap-2 sm:gap-3">
                  {['Compliance-first', 'Payments + KYC', 'Operator support', 'Launch playbook'].map((chip) => (
                    <span
                      key={chip}
                      className="glass-card gradient-border rounded-full px-3 sm:px-4 py-1.5 text-[10px] sm:text-xs font-bold text-gray-800 bg-white/75"
                    >
                      {chip}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-col sm:flex-row justify-center lg:justify-start gap-3 sm:gap-4">
                  <motion.a
                    href="#docs"
                    whileHover={{ y: -2, scale: 1.03, boxShadow: '0 20px 45px rgba(72, 91, 255, 0.26)' }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center justify-center gap-2 px-7 sm:px-9 py-3.5 sm:py-4 bg-gradient-to-r from-brand-blue-600 to-brand-green-600 text-white rounded-xl font-black text-sm sm:text-base hover:shadow-2xl transition-all duration-300 relative overflow-hidden group"
                  >
                    <motion.span
                      className="absolute inset-0 bg-white/20"
                      initial={{ x: '-100%' }}
                      whileHover={{ x: '100%' }}
                      transition={{ duration: 0.6 }}
                    />
                    <span className="relative z-10">Schedule Free Consultation</span>
                    <motion.span
                      className="relative z-10"
                      animate={reduceMotion ? undefined : { x: [0, 5, 0] }}
                      transition={reduceMotion ? undefined : { duration: 1.5, repeat: Infinity }}
                    >
                      →
                    </motion.span>
                  </motion.a>

                  <motion.a
                    href="#docs"
                    whileHover={{ y: -2, scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center justify-center px-7 sm:px-9 py-3.5 sm:py-4 bg-white/70 text-gray-900 rounded-xl font-black text-sm sm:text-base border border-gray-200 hover:bg-white transition-all duration-300 gradient-border"
                  >
                    View Docs & API
                  </motion.a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative rounded-3xl bg-white/65 border border-white/40 backdrop-blur-2xl shadow-[0_35px_80px_-55px_rgba(0,0,0,0.35)] overflow-hidden">
                  <div className="absolute inset-0 opacity-[0.07] bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:40px_40px]" />
                  <div className="relative p-6 sm:p-8">
                    <div className="text-xs font-black tracking-widest uppercase text-gray-800">What you get</div>
                    <div className="mt-4 space-y-3 text-left">
                      {[
                        'Full platform + operator onboarding',
                        'Compliance reporting + audit trails',
                        'Payments / risk / fraud integrations',
                        'Dedicated launch & support team',
                      ].map((item) => (
                        <div key={item} className="flex items-start gap-3">
                          <span className="mt-0.5 w-5 h-5 rounded-full bg-gradient-to-br from-brand-blue-600 to-brand-green-600 text-white flex items-center justify-center text-[10px] font-black">
                            ✓
                          </span>
                          <span className="text-xs sm:text-sm text-gray-700 leading-relaxed">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gray-950 text-white relative overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 noise-overlay opacity-12 pointer-events-none" />
        <div aria-hidden="true" className="absolute inset-0 opacity-[0.08] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:56px_56px]" />
        <motion.div
          aria-hidden="true"
          className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-brand-blue-600/25 blur-3xl"
          animate={reduceMotion ? undefined : { x: [0, -30, 0], y: [0, 20, 0], opacity: [0.35, 0.55, 0.35] }}
          transition={reduceMotion ? undefined : { duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          aria-hidden="true"
          className="absolute -bottom-40 -left-40 w-[520px] h-[520px] rounded-full bg-brand-green-600/25 blur-3xl"
          animate={reduceMotion ? undefined : { x: [0, 25, 0], y: [0, -15, 0], opacity: [0.35, 0.55, 0.35] }}
          transition={reduceMotion ? undefined : { duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl p-7 sm:p-10 lg:p-14"
          >
            <div aria-hidden="true" className="absolute inset-0 opacity-[0.15] bg-[radial-gradient(circle_at_1px_1px,#fff_1px,transparent_0)] bg-[size:26px_26px]" />
            <div aria-hidden="true" className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-brand-blue-500/70 to-transparent" />
            <div aria-hidden="true" className="absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-brand-green-500/70 to-transparent" />

            <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 text-center lg:text-left">
                <motion.h2
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl heading-display font-black leading-tight"
                >
                  READY TO BUILD <span className="text-gradient">AT SCALE</span>?
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="text-xs sm:text-sm md:text-base text-gray-300 mt-4 max-w-2xl mx-auto lg:mx-0"
                >
                  Join leading operators who trust GammaSweep for infrastructure, compliance, and ongoing support.
                </motion.p>

                <div className="mt-6 flex flex-wrap justify-center lg:justify-start gap-2 sm:gap-3">
                  {['99.9% uptime', 'Real-time analytics', 'Compliance reporting', 'Operator support'].map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full px-3 sm:px-4 py-1.5 text-[10px] sm:text-xs font-bold text-white/90 bg-white/10 border border-white/10"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col justify-center gap-3">
                <motion.a
                  href="#docs"
                  whileHover={{ y: -2, scale: 1.02, boxShadow: '0 25px 55px rgba(72, 91, 255, 0.22)' }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-4 bg-white text-gray-950 rounded-xl font-black text-sm sm:text-base hover:bg-gray-100 transition-all duration-300 relative overflow-hidden group gradient-border shadow-lg"
                >
                  <motion.span
                    className="absolute inset-0 bg-gradient-to-r from-brand-blue-600 to-brand-green-600 opacity-0 group-hover:opacity-100 transition-opacity"
                    initial={false}
                  />
                  <span className="relative z-10">SCHEDULE DEMO</span>
                  <motion.span
                    className="relative z-10"
                    animate={reduceMotion ? undefined : { x: [0, 4, 0] }}
                    transition={reduceMotion ? undefined : { duration: 1.6, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </motion.a>

                <motion.a
                  href="#platform"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center justify-center px-6 sm:px-8 py-4 rounded-xl font-black text-sm sm:text-base text-white bg-white/10 border border-white/15 hover:bg-white/15 transition-all duration-300"
                >
                  Explore Platform
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Back to top */}
      <motion.a
        href="#top"
        role="button"
        className="fixed bottom-6 right-6 z-[70] hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-brand-dark text-white text-xs font-black shadow-xl hover:bg-brand-blue-700 transition-colors"
        style={{ opacity: toTopOpacity, y: toTopY }}
        whileHover={{ y: -2, scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
      >
        ↑ Top
      </motion.a>

      {/* Footer */}
      <Footer />
    </main>
  );
}
