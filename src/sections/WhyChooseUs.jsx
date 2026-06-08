import React, { useEffect, useRef } from 'react';
import Section from '../components/Section';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Shield, Tag, Zap, Hammer, Users } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const WhyChooseUs = () => {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);
  const iconsRef = useRef([]);

  const features = [
    {
      icon: <Award className="text-accent-gold" size={24} />,
      title: 'Premium Quality',
      desc: 'Handcrafted from seasoned Nilambur teak and premium hardwoods, showcasing organic grain detailing and flawless matte polish.'
    },
    {
      icon: <Shield className="text-accent-gold" size={24} />,
      title: 'Durable Materials',
      desc: 'Built using heritage mortise-and-tenon joinery and chemically treated to resist moisture, termites, and pests for generations.'
    },
    {
      icon: <Tag className="text-accent-gold" size={24} />,
      title: 'Affordable Pricing',
      desc: 'Direct-from-workshop model bypasses luxury showroom markups and distributors, delivering absolute value for solid woodcraft.'
    },
    {
      icon: <Zap className="text-accent-gold" size={24} />,
      title: 'Fast Delivery',
      desc: 'Expedited shipping across metropolitan areas using our dedicated logistics fleet to ensure items are safely hauled and transported.'
    },
    {
      icon: <Hammer className="text-accent-gold" size={24} />,
      title: 'Professional Installation',
      desc: 'Complementary white-glove setup. Our expert carpenters unwrap, assemble, and position each heavy piece in your layout.'
    },
    {
      icon: <Users className="text-accent-gold" size={24} />,
      title: 'Trusted by Thousands',
      desc: 'Furnished over 10,000+ modern apartments, luxury villas, corporate offices, and design projects across Mumbai, Delhi, and Bengaluru.'
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal header
      gsap.fromTo('.why-header', 
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1.2, 
          scrollTrigger: {
            trigger: '.why-header',
            start: 'top 85%'
          }
        }
      );

      // Staggered cards reveal & icon pop scaling
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.why-grid',
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      });

      tl.fromTo(cardsRef.current,
        { opacity: 0, y: 45 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out'
        }
      );

      tl.fromTo(iconsRef.current,
        { scale: 0 },
        {
          scale: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'back.out(1.8)'
        },
        '-=0.8' // overlap with cards fading in
      );

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section id="heritage" className="bg-bg-cream border-t border-accent-gold/10" ref={containerRef}>
      
      {/* Section Title Header */}
      <div className="why-header text-center max-w-2xl mx-auto mb-16 md:mb-20">
        <span className="text-[11px] font-bold tracking-[0.25em] text-accent-gold block mb-3 uppercase">
          03 / The Pillars of Vriksha
        </span>
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight text-primary-charcoal mb-4">
          Why Choose Us
        </h2>
        <div className="w-12 h-[1px] bg-accent-gold mx-auto mb-6"></div>
        <p className="text-muted-gray font-light text-sm md:text-base leading-relaxed">
          Crafting luxury furniture with seasoned materials, direct-to-home convenience, and customer-first support terms.
        </p>
      </div>

      {/* Grid of features (3 Cols on Desktop, 2 on Tablet, 1 on Mobile) */}
      <div className="why-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((item, idx) => (
          <div
            key={item.title}
            ref={el => cardsRef.current[idx] = el}
            className="group text-left p-8 border border-accent-gold/15 bg-bg-cream hover:border-accent-gold transition-luxury flex flex-col items-start relative hover-lift will-change-transform"
          >
            {/* Elegant corner highlights visible on card hover */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-accent-gold opacity-0 group-hover:opacity-100 transition-luxury"></div>
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-accent-gold opacity-0 group-hover:opacity-100 transition-luxury"></div>

            {/* Icon Circle Container (Animated by GSAP scale) */}
            <div 
              ref={el => iconsRef.current[idx] = el}
              className="w-12 h-12 rounded-full border border-accent-gold/20 flex items-center justify-center mb-6 bg-bg-cream group-hover:bg-accent-gold group-hover:text-primary-charcoal transition-luxury will-change-transform"
            >
              {item.icon}
            </div>

            {/* Title */}
            <h3 className="font-serif text-lg md:text-xl font-normal tracking-wide text-primary-charcoal mb-3">
              {item.title}
            </h3>
            
            {/* Description */}
            <p className="text-muted-gray text-xs md:text-sm font-light leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>

    </Section>
  );
};

export default WhyChooseUs;
