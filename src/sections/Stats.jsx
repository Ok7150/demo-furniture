import React, { useEffect, useRef } from 'react';
import Section from '../components/Section';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Stats = () => {
  const containerRef = useRef(null);

  const stats = [
    {
      value: 10000,
      suffix: '+',
      label: 'Happy Customers'
    },
    {
      value: 5000,
      suffix: '+',
      label: 'Furniture Deliveries'
    },
    {
      value: 15,
      suffix: '+',
      label: 'Years Experience'
    },
    {
      value: 500,
      suffix: '+',
      label: 'Product Designs'
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const elements = containerRef.current.querySelectorAll('.stat-number');
      
      elements.forEach((el) => {
        const targetValue = parseInt(el.getAttribute('data-target'), 10);
        const suffix = el.getAttribute('data-suffix');
        const counter = { val: 0 };

        gsap.to(counter, {
          val: targetValue,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            toggleActions: 'play none none none'
          },
          onUpdate: () => {
            // Using standard integer formatting for numbers
            el.innerText = Math.floor(counter.val).toLocaleString('en-IN') + suffix;
          }
        });
      });

      // Subtle container fade up
      gsap.fromTo('.stats-grid',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.stats-grid',
            start: 'top 85%'
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section 
      id="stats" 
      variant="dark" 
      className="bg-primary-charcoal py-20 border-t border-b border-white/5 relative z-10"
      ref={containerRef}
    >
      {/* Decorative gold background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2/3 h-1/2 rounded-full bg-accent-gold/5 blur-[120px] pointer-events-none"></div>

      <div className="stats-grid grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-6 text-center relative z-10">
        {stats.map((stat, idx) => (
          <div 
            key={idx} 
            className="flex flex-col items-center gap-2"
            aria-label={`${stat.value.toLocaleString('en-IN')}${stat.suffix} ${stat.label}`}
          >
            {/* Animated counter element */}
            <span 
              className="stat-number font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-accent-gold text-gradient-gold tracking-tight will-change-transform"
              data-target={stat.value}
              data-suffix={stat.suffix}
              aria-hidden="true"
            >
              0{stat.suffix}
            </span>
            <span className="text-[10px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-text-light/60" aria-hidden="true">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Stats;
