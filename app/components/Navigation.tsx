'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';

function NavItem({ href, label }: { href: string; label: string }) {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.a
      href={href}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative px-3 py-1.5 text-xs sm:text-sm font-semibold text-gray-700 hover:text-gray-900 transition-colors group/nav"
    >
      {/* Background glow on hover */}
      <motion.div
        className="absolute inset-0 rounded-lg bg-gradient-to-r from-brand-blue-500/10 to-brand-green-500/10 opacity-0 group-hover/nav:opacity-100 transition-opacity duration-300"
        animate={isHovered ? {
          scale: [1, 1.05, 1],
        } : {}}
        transition={{ duration: 1.5, repeat: Infinity }}
      />

      {/* Text with gradient on hover */}
      <motion.span
        className="relative z-10 inline-block"
        style={
          isHovered
            ? {
                backgroundImage: 'linear-gradient(90deg, #485BFF, #15F5BA, #485BFF)',
                backgroundSize: '200% 100%',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                color: 'transparent',
                WebkitTextFillColor: 'transparent',
              }
            : undefined
        }
        animate={isHovered ? { backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] } : { backgroundPosition: '0% 50%' }}
        transition={isHovered ? { duration: 2, repeat: Infinity } : { duration: 0.2 }}
      >
        {label}
      </motion.span>

      {/* Bottom indicator line */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-blue-500 to-brand-green-500 opacity-0 group-hover/nav:opacity-100"
        initial={{ scaleX: 0 }}
        animate={isHovered ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.3 }}
      />
    </motion.a>
  );
}

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (navRef.current) {
        const rect = navRef.current.getBoundingClientRect();
        setMousePosition({
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        });
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const navItems = [
    { href: '#platform', label: 'Platform' },
    { href: '#capabilities', label: 'Capabilities' },
    { href: '#docs', label: 'Docs' },
  ];

  return (
    <motion.nav
      ref={navRef}
      initial={{ y: 0, opacity: 1 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.2 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'backdrop-blur-2xl bg-white/90 shadow-md border-b border-gray-100/50' 
          : 'backdrop-blur-md bg-white/50'
      }`}
    >
      {/* Animated gradient border bottom */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-brand-blue-500 to-transparent"
        animate={{
          opacity: [0.3, 1, 0.3],
          scaleX: [0.8, 1, 0.8],
        }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      {/* Scanning line effect */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-brand-green-400 to-transparent"
        animate={{
          x: ['-100%', '200%'],
          opacity: [0, 0.6, 0],
        }}
        transition={{ duration: 3, repeat: Infinity, repeatDelay: 1 }}
      />

      {/* Holographic overlay */}
      <motion.div
        className="absolute inset-0 opacity-0 pointer-events-none"
        animate={{
          background: [
            'linear-gradient(90deg, transparent, rgba(72, 91, 255, 0.10), transparent)',
            'linear-gradient(90deg, transparent, rgba(21, 245, 186, 0.10), transparent)',
            'linear-gradient(90deg, transparent, rgba(72, 91, 255, 0.10), transparent)',
          ],
        }}
        transition={{ duration: 4, repeat: Infinity }}
        style={{
          backgroundPosition: `${mousePosition.x * 100}% ${mousePosition.y * 100}%`,
        }}
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Logo with futuristic glow */}
          <Link href="/">
            <motion.div
              className="relative flex items-center group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            >
              {/* Glow effect behind logo */}
              <motion.div
                className="absolute -inset-2 bg-gradient-to-r from-brand-blue-500/20 to-brand-green-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              
              <div className="relative z-10">
                <Image
                  src="/logos/Primary logo color.svg"
                  alt="GammaSweep"
                  width={140}
                  height={32}
                  className="h-6 sm:h-7 w-auto"
                  priority
                  unoptimized
                />
              </div>

              {/* Corner accent lines */}
              <motion.div
                className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-brand-blue-500 opacity-0 group-hover:opacity-100"
                animate={{
                  scale: [0, 1],
                }}
                transition={{ duration: 0.3 }}
              />
              <motion.div
                className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-brand-green-500 opacity-0 group-hover:opacity-100"
                animate={{
                  scale: [0, 1],
                }}
                transition={{ duration: 0.3, delay: 0.1 }}
              />
            </motion.div>
          </Link>

          {/* Navigation items */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {navItems.map((item, i) => (
              <NavItem key={item.href} href={item.href} label={item.label} />
            ))}

            {/* CTA Button with futuristic design */}
            <motion.button
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
              className="relative ml-2 px-4 sm:px-5 py-1.5 sm:py-2 bg-gradient-to-r from-brand-blue-600 to-brand-green-600 text-white rounded-lg text-xs sm:text-sm font-semibold overflow-hidden group/btn"
            >
              {/* Animated gradient overlay */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-brand-green-600 to-brand-blue-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />

              {/* Scanning line */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                animate={{
                  x: ['-100%', '200%'],
                }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
              />

              {/* Glow effect */}
              <motion.div
                className="absolute -inset-1 bg-gradient-to-r from-brand-blue-500 to-brand-green-500 blur-md opacity-0 group-hover/btn:opacity-50 transition-opacity duration-300"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0, 0.3, 0],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />

              <span className="relative z-10 flex items-center gap-2">
                Get Started
                <motion.span
                  animate={{ x: [0, 3, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </span>

              {/* Corner accents */}
              <motion.div
                className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/50 opacity-0 group-hover/btn:opacity-100"
                animate={{
                  scale: [0, 1],
                }}
                transition={{ duration: 0.3 }}
              />
              <motion.div
                className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/50 opacity-0 group-hover/btn:opacity-100"
                animate={{
                  scale: [0, 1],
                }}
                transition={{ duration: 0.3, delay: 0.1 }}
              />
            </motion.button>
          </div>

          {/* Mobile menu button (optional) */}
          <motion.button
            className="md:hidden p-2 text-gray-700"
            whileTap={{ scale: 0.9 }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </motion.button>
        </div>
      </div>

      {/* Particle effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 5 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-brand-blue-400 rounded-full"
            style={{
              left: `${20 + i * 15}%`,
              top: '50%',
            }}
            animate={{
              y: [0, -10, 0],
              opacity: [0.3, 0.8, 0.3],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 2 + i * 0.3,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
      </div>
    </motion.nav>
  );
}
