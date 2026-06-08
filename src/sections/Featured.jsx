import React, { useEffect, useRef } from 'react';
import Button from '../components/Button';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Star, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Featured = () => {
  const scrollSectionRef = useRef(null);
  const triggerRef = useRef(null);

  const products = [
    {
      id: '01',
      tag: 'Living Heritage',
      title: 'Maharaja Luxury Sofa',
      desc: 'Bespoke 3-seater teak frame wrapped in royal velvet upholstery. Features hand-carved fluted legs and high-density pocket spring cushioning.',
      price: '₹75,000',
      img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: '02',
      tag: 'Grand Bedroom',
      title: 'Imperial King Bed',
      desc: 'Heirloom-quality solid teak frame featuring brass-inlaid headboard design and hidden organic mortise joints. Integrated wood under-storage.',
      price: '₹1,45,000',
      img: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: '03',
      tag: 'Bespoke Dining',
      title: 'Sanskriti Dining Set',
      desc: 'An exquisite 6-seater dining suite. Seasoned rosewood tabletop showing natural grain figuring, paired with minimalist upholstered chairs.',
      price: '₹1,20,000',
      img: 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: '04',
      tag: 'Study & Office',
      title: 'Akshara Study Table',
      desc: 'Clean mid-century write console in natural oak wood finish. Features three slide-out drawer cells and integrated wire-routing portals.',
      price: '₹38,000',
      img: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: '05',
      tag: 'Executive Posture',
      title: 'Udyog Office Chair',
      desc: 'Premium full-grain Italian leather posture chair. Seasoned teak base, smooth gas lift, tilt lock, and silent solid wood rolling casters.',
      price: '₹28,500',
      img: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: '06',
      tag: 'Bespoke Storage',
      title: 'Darpana Glass Wardrobe',
      desc: 'Premium walk-in wardrobe with gold-finished aluminum frame and fluted safety glass doors. Smart LED lights, solid wood interior drawers.',
      price: '₹1,85,000',
      img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?q=80&w=800&auto=format&fit=crop'
    }
  ];

  useEffect(() => {
    // Only apply GSAP pinning scroll effect on screens 1024px or wider
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const pin = gsap.fromTo(
        scrollSectionRef.current,
        { x: 0 },
        {
          x: () => -(scrollSectionRef.current.clientWidth - window.innerWidth),
          ease: 'none',
          scrollTrigger: {
            trigger: triggerRef.current,
            pin: true,
            scrub: 1,
            start: 'top top',
            end: () => `+=${scrollSectionRef.current.clientWidth - window.innerWidth}`,
            invalidateOnRefresh: true,
          }
        }
      );

      return () => {
        pin.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={triggerRef} id="collections" className="relative overflow-hidden bg-primary-charcoal text-text-light">
      
      {/* Desktop View: Pinned Horizontal Scroll (Hidden on Mobile/Tablet) */}
      <div 
        ref={scrollSectionRef} 
        className="hidden lg:flex h-screen items-center justify-start relative select-none will-change-transform"
        style={{ width: 'calc(100vw + 6 * 55vw)' }}
      >
        
        {/* Intro Panel */}
        <div className="w-[100vw] h-full flex flex-col justify-center px-20 lg:px-32 relative z-10 bg-gradient-to-r from-primary-charcoal via-primary-charcoal to-transparent">
          <span className="text-[11px] font-bold tracking-[0.25em] text-accent-gold block mb-3 uppercase">
            02 / Signature Series
          </span>
          <h2 className="font-serif text-4xl md:text-6xl font-normal leading-tight max-w-2xl mb-6 tracking-tight">
            The Bespoke <br />
            <span className="italic font-light text-accent-gold text-gradient-gold">Showroom Collection</span>
          </h2>
          <p className="text-muted-gray max-w-lg mb-8 font-light text-sm md:text-base leading-relaxed">
            Scroll down to view our 6 signature furniture products. Individually tailored by master carpenters for luxury living.
          </p>
          <div className="flex items-center gap-4 text-xs font-bold tracking-widest uppercase text-accent-gold">
            <span>Scroll vertically to view</span>
            <ArrowRight size={16} className="animate-pulse" />
          </div>
        </div>

        {/* Product Panels */}
        {products.map((prod) => (
          <div 
            key={prod.id} 
            className="w-[55vw] h-[85vh] flex items-center px-12 border-l border-white/5 relative z-10"
          >
            <div className="grid grid-cols-12 gap-8 items-center w-full">
              
              {/* Product Card Image */}
              <div className="col-span-7 relative aspect-[4/3] overflow-hidden border border-white/10 shadow-2xl group">
                <img
                  src={prod.img}
                  alt={`Vriksha bespoke ${prod.title} showing teakwood details`}
                  className="w-full h-full object-cover pointer-events-none transform transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4 bg-primary-charcoal/85 border border-accent-gold/20 px-3 py-1.5 flex items-center gap-1.5">
                  <Star size={10} className="text-accent-gold fill-accent-gold" />
                  <span className="text-[8px] font-bold tracking-widest uppercase text-accent-gold">Signature {prod.id}</span>
                </div>
              </div>

              {/* Product Card Details */}
              <div className="col-span-5 text-left flex flex-col items-start pl-4">
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-accent-gold mb-2 block">
                  {prod.tag}
                </span>
                <h3 className="font-serif text-2xl md:text-3xl font-light text-text-light mb-4 tracking-wide">
                  {prod.title}
                </h3>
                <p className="text-muted-gray text-xs md:text-sm font-light leading-relaxed mb-6">
                  {prod.desc}
                </p>
                <div className="flex items-baseline gap-4 mb-6">
                  <span className="font-serif text-xl md:text-2xl text-accent-gold">{prod.price}</span>
                  <span className="text-[10px] text-muted-gray line-through">Custom Crafted</span>
                </div>
                <a href="#contact">
                  <Button variant="goldOutline" className="!px-6 !py-2.5 text-xs">
                    Book Viewing <ArrowUpRight size={12} className="ml-1" />
                  </Button>
                </a>
              </div>

            </div>
          </div>
        ))}

      </div>

      {/* Mobile & Tablet View: Native horizontal scroll layout (Hidden on Desktop) */}
      <div className="lg:hidden w-full py-16 px-6 text-left">
        <span className="text-[10px] font-bold tracking-[0.25em] text-accent-gold block mb-2 uppercase">
          02 / Curated Collection
        </span>
        <h2 className="font-serif text-3xl font-normal leading-tight text-text-light mb-4">
          The Bespoke Series
        </h2>
        <p className="text-muted-gray text-xs font-light max-w-md mb-8 leading-relaxed">
          Swipe horizontally to explore our 6 signature furniture products, hand-made to suit luxury spaces.
        </p>

        {/* Scroll swipe track */}
        <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-none snap-x snap-mandatory">
          {products.map((prod) => (
            <div 
              key={prod.id} 
              className="min-w-[280px] sm:min-w-[400px] bg-card-dark border border-white/5 p-4 flex flex-col gap-4 snap-start shadow-xl"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden border border-white/5">
                <img
                  src={prod.img}
                  alt={`Vriksha bespoke ${prod.title}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* Specs */}
              <div className="flex flex-col items-start text-left">
                <span className="text-[8px] font-bold tracking-widest text-accent-gold uppercase mb-1">{prod.tag}</span>
                <h3 className="font-serif text-xl text-text-light font-normal mb-2">{prod.title}</h3>
                <p className="text-muted-gray text-[11px] font-light leading-relaxed mb-4 min-h-[50px]">{prod.desc}</p>
                
                <div className="flex items-center justify-between w-full border-t border-white/5 pt-4">
                  <span className="font-serif text-base text-accent-gold">{prod.price}</span>
                  <a href="#contact">
                    <span className="text-[9px] font-bold tracking-widest uppercase text-text-light flex items-center gap-1 hover:text-accent-gold transition-colors">
                      Inquire <ArrowUpRight size={10} />
                    </span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Featured;
