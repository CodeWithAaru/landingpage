'use client';

import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { CheckCircle2, Star, Zap, TrendingUp, Users, Star as StarIcon } from 'lucide-react';

// Count up hook
function useCountUp(end: number, duration: number = 2, start: number = 0, trigger: number = 0) {
  const [count, setCount] = useState(start);

  useEffect(() => {
    // Reset count when trigger changes
    setCount(start);
    
    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);
      
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(start + (end - start) * easeOutQuart));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    // Small delay to ensure reset happens first
    const timeoutId = setTimeout(() => {
      animationFrame = requestAnimationFrame(animate);
    }, 50);

    return () => {
      clearTimeout(timeoutId);
      cancelAnimationFrame(animationFrame);
    };
  }, [end, duration, start, trigger]);

  return count;
}

const topStats = [
  { value: '3,000+', label: 'GAMES', icon: CheckCircle2, iconColor: 'text-brand-green-600', valueParts: ['3,000', '+'] },
  { value: '50+', label: 'ACCLAIMED PROVIDERS', icon: Star, iconColor: 'text-yellow-500', valueParts: ['50', '+'] },
  { value: '20+', label: 'DEPLOYMENTS', icon: Zap, iconColor: 'text-orange-500', valueParts: ['20', '+'] },
  { value: '13+', label: 'YEARS OF EXPERIENCE', icon: TrendingUp, iconColor: 'text-purple-500', valueParts: ['13', '+'] },
  { value: '600+', label: 'PROFESSIONALS', icon: Users, iconColor: 'text-purple-500', valueParts: ['600', '+'] },
];

const bottomStats = [
  { value: '98%', label: 'CLIENT SATISFACTION', valueParts: ['98', '%'] },
  { value: '5.0', label: 'AVERAGE RATING', valueParts: ['5.0'], hasStar: true },
  { value: '45', label: 'DAYS', valueParts: ['45'] },
];

function StatCard({ stat, index, isBottom = false, animationTrigger }: { 
  stat: typeof topStats[0] | typeof bottomStats[0]; 
  index: number; 
  isBottom?: boolean;
  animationTrigger: number;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const IconComponent = !isBottom && 'icon' in stat ? stat.icon : null;
  const iconColor = !isBottom && 'iconColor' in stat ? stat.iconColor : '';
  
  // Extract numeric value for count-up
  const getNumericValue = () => {
    if ('valueParts' in stat && stat.valueParts) {
      const numStr = stat.valueParts[0].replace(/,/g, '');
      return parseInt(numStr) || 0;
    }
    const numStr = stat.value.replace(/[^0-9.]/g, '');
    return parseFloat(numStr) || 0;
  };

  const numericValue = getNumericValue();
  const count = useCountUp(numericValue, 2, 0, animationTrigger);

  // Format the count with commas and preserve decimals
  const formatCount = (num: number) => {
    if (stat.value.includes('.')) {
      return num.toFixed(1);
    }
    if (stat.value.includes(',')) {
      return num.toLocaleString();
    }
    return num.toString();
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: '-50px' }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ 
        scale: 1.03,
        y: -5,
      }}
      className="relative group"
    >
      <div className="relative bg-white rounded-xl p-5 sm:p-6 lg:p-7 border border-gray-200/80 shadow-sm hover:shadow-xl hover:border-gray-300 transition-all duration-300 h-full flex flex-col">
        {/* Subtle gradient overlay on hover */}
        <motion.div
          className="absolute inset-0 rounded-xl bg-gradient-to-br from-brand-blue-50/0 to-brand-green-50/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
        
        {/* Icon for top row */}
        {IconComponent && (
          <motion.div
            className={`mb-3 sm:mb-4 ${iconColor} relative z-10`}
            animate={isHovered ? { 
              scale: [1, 1.2, 1],
              rotate: [0, 8, -8, 0],
            } : {}}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <IconComponent className="w-7 h-7 sm:w-8 sm:h-8" strokeWidth={2.5} />
          </motion.div>
        )}

        {/* Value with gradient colors and count-up */}
        <div className="mb-2 sm:mb-3 relative z-10">
          {('valueParts' in stat && stat.valueParts) ? (
            <div className="flex items-baseline gap-0.5">
              <span className="text-3xl sm:text-4xl lg:text-5xl font-black text-brand-green-600 heading-display">
                {formatCount(count)}
                {stat.valueParts[0].includes(',') && !formatCount(count).includes(',') ? ',' : ''}
              </span>
              {stat.valueParts[1] && (
                <span className="text-3xl sm:text-4xl lg:text-5xl font-black text-brand-blue-600 heading-display">
                  {stat.valueParts[1]}
                </span>
              )}
              {'hasStar' in stat && stat.hasStar && (
                <StarIcon className="inline-block w-5 h-5 sm:w-6 sm:h-6 text-yellow-500 ml-1" fill="currentColor" />
              )}
            </div>
          ) : (
            <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-brand-green-600 heading-display">
              {formatCount(count)}
              {stat.value.includes('%') ? '%' : ''}
            </div>
          )}
        </div>

        {/* Label */}
        <div className="text-xs sm:text-sm font-bold text-gray-600 uppercase tracking-wider relative z-10 mt-auto">
          {stat.label}
        </div>
      </div>
    </motion.div>
  );
}

export default function StatisticsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [animationTrigger, setAnimationTrigger] = useState(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [30, 0, 0, -30]);

  // Trigger animation whenever section enters viewport (scroll up or down)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Increment trigger to restart all animations
            setAnimationTrigger((prev) => prev + 1);
          }
        });
      },
      { 
        threshold: 0.2, // Trigger when 20% of section is visible
        rootMargin: '0px'
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return (
    <section ref={ref} className="py-12 sm:py-16 lg:py-20 bg-white relative overflow-hidden">
      {/* Subtle background dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 bg-brand-blue-300/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.1, 0.3, 0.1],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10" style={{ opacity, y }}>
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center mb-8 sm:mb-10 lg:mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl heading-display font-black leading-tight tracking-tight mb-2">
            <span className="text-brand-green-600">LEA</span>
            <span className="text-brand-blue-600">DING</span>
          </h2>
          <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl heading-display font-black text-gray-900">
            THROUGH IMPACT
          </h3>
        </motion.div>

        {/* Top row stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 lg:gap-6 mb-6 sm:mb-8">
          {topStats.map((stat, i) => (
            <StatCard key={i} stat={stat} index={i} animationTrigger={animationTrigger} />
          ))}
        </div>

        {/* Bottom row stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {bottomStats.map((stat, i) => (
            <StatCard key={i} stat={stat} index={i} isBottom animationTrigger={animationTrigger} />
          ))}
        </div>
      </div>
    </section>
  );
}
