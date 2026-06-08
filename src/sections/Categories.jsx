import React, { useEffect, useRef } from 'react';
import Section from '../components/Section';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Categories = () => {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  const categories = [
    { 
      name: 'Sofas', 
      count: '24 Designs', 
      img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=800&auto=format&fit=crop'
    },
    { 
      name: 'Beds', 
      count: '18 Designs', 
      img: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=800&auto=format&fit=crop'
    },
    { 
      name: 'Chairs', 
      count: '32 Designs', 
      img: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=800&auto=format&fit=crop'
    },
    { 
      name: 'Dining Tables', 
      count: '14 Designs', 
      img: 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?q=80&w=800&auto=format&fit=crop'
    },
    { 
      name: 'Study Tables', 
      count: '12 Designs', 
      img: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=800&auto=format&fit=crop'
    },
    { 
      name: 'Wardrobes', 
      count: '16 Designs', 
      img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?q=80&w=800&auto=format&fit=crop'
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header fade-up
      gsap.fromTo('.categories-header', 
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1.2, 
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.categories-header',
            start: 'top 85%'
          }
        }
      );

      // Staggered reveal of category cards
      gsap.fromTo(cardsRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.categories-grid',
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section id="categories" className="border-t border-accent-gold/10 bg-bg-cream" ref={containerRef}>
      
      {/* Editorial Section Header */}
      <div className="categories-header flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div className="text-left">
          <span className="text-[11px] font-bold tracking-[0.25em] text-accent-gold block mb-3 uppercase">
            01 / Curated Living
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight text-primary-charcoal">
            Product Categories
          </h2>
        </div>
        <p className="text-muted-gray max-w-md text-left text-sm md:text-base font-light leading-relaxed">
          Exquisite solid teak furniture tailored for contemporary Indian apartments and heritage estates alike. 
        </p>
      </div>

      {/* Responsive Grid Layout (3 Columns on Desktop, 2 on Tablet, 1 on Mobile) */}
      <div className="categories-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((cat, idx) => (
          <div
            key={cat.name}
            ref={el => cardsRef.current[idx] = el}
            className="group relative overflow-hidden cursor-pointer aspect-[3/4] border border-accent-gold/5 shadow-sm hover:shadow-xl hover-lift bg-primary-charcoal will-change-transform"
          >
            {/* Large Product Image with smooth zoom-on-hover */}
            <img
              src={cat.img}
              alt={`Vriksha luxury ${cat.name} furniture collection`}
              className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105 will-change-transform"
              loading="lazy"
            />

            {/* Premium Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary-charcoal/90 via-primary-charcoal/30 to-transparent opacity-70 group-hover:opacity-85 transition-opacity duration-750"></div>

            {/* Card Content (Aligned Bottom Left) */}
            <div className="absolute inset-0 flex flex-col justify-end p-8 text-left z-10">
              
              {/* Product Counter Tag */}
              <span className="text-[9px] font-bold tracking-[0.2em] text-accent-gold/90 uppercase block mb-1">
                {cat.count}
              </span>

              {/* Title & Arrow Trigger */}
              <div className="flex items-end justify-between w-full">
                <h3 className="font-serif text-2xl text-text-light font-normal tracking-wide group-hover:text-accent-gold transition-colors duration-300">
                  {cat.name}
                </h3>
                
                {/* Gold Trim Arrow Button */}
                <div className="w-10 h-10 rounded-full border border-text-light/20 flex items-center justify-center text-text-light group-hover:bg-accent-gold group-hover:border-accent-gold group-hover:text-primary-charcoal transition-all duration-500 transform group-hover:-translate-y-1">
                  <ArrowUpRight size={18} className="transform transition-transform duration-500 group-hover:rotate-45" />
                </div>
              </div>

            </div>

            {/* Delicate Gold Inner Frame Reveal on Hover */}
            <div className="absolute top-4 left-4 right-4 bottom-4 border border-accent-gold/0 group-hover:border-accent-gold/15 pointer-events-none transition-all duration-700"></div>

          </div>
        ))}
      </div>

    </Section>
  );
};

export default Categories;
