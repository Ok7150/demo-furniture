import React, { useEffect, useRef } from 'react';
import Button from '../components/Button';
import { ArrowRight, Sparkles } from 'lucide-react';
import gsap from 'gsap';

const Hero = () => {
  const containerRef = useRef(null);
  const bgImgRef = useRef(null);
  const titleLine1Ref = useRef(null);
  const titleLine2Ref = useRef(null);
  const subtitleRef = useRef(null);
  const buttonsRef = useRef(null);
  const badgeRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      // 1. Background image zoom on load (scale 1.15 down to 1)
      gsap.fromTo(bgImgRef.current,
        { scale: 1.15 },
        { scale: 1, duration: 2.5, ease: 'power3.out' }
      );

      // 2. Decorative elements reveal
      tl.fromTo(badgeRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 1, delay: 0.2 }
      );

      // 3. Headline reveals upward (mask effect)
      tl.fromTo([titleLine1Ref.current, titleLine2Ref.current],
        { yPercent: 100 },
        { yPercent: 0, duration: 1.5, stagger: 0.15 },
        '-=0.8'
      );

      // 4. Subheadline fades in & slides up
      tl.fromTo(subtitleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.2 },
        '-=1.1'
      );

      // 5. Buttons scale smoothly & fade in
      tl.fromTo(buttonsRef.current.querySelectorAll('.hero-btn'),
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 1, stagger: 0.1, ease: 'back.out(1.7)' },
        '-=0.9'
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden flex items-center justify-center text-center px-6"
    >
      {/* Full-screen Background Image with slight overlay */}
      <div className="absolute inset-0 z-0">
        <img
          ref={bgImgRef}
          src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1600&auto=format&fit=crop"
          alt="Luxury modern furniture showroom set up showing elegant sofas and tables"
          className="w-full h-full object-cover object-center will-change-transform"
          loading="eager"
          fetchPriority="high"
        />
        {/* Soft, premium charcoal wash overlay with slight blur */}
        <div className="absolute inset-0 bg-primary-charcoal/50 backdrop-blur-[2px]"></div>
      </div>

      {/* Decorative vertical lines for a luxury showroom architecture feel */}
      <div className="absolute left-[10%] top-0 bottom-0 w-[1px] bg-white/5 pointer-events-none hidden md:block"></div>
      <div className="absolute right-[10%] top-0 bottom-0 w-[1px] bg-white/5 pointer-events-none hidden md:block"></div>

      {/* Centered Content Overlay */}
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        
        {/* Tagline Badge */}
        <div 
          ref={badgeRef}
          className="flex items-center gap-2 px-4 py-2 border border-accent-gold/30 bg-primary-charcoal/70 backdrop-blur-md shadow-lg mb-6 rounded-full"
        >
          <Sparkles size={12} className="text-accent-gold" />
          <span className="text-[9px] font-bold tracking-[0.25em] uppercase text-accent-gold">
            Vriksha Bespoke Furniture
          </span>
        </div>

        {/* Headline with slide-up reveal masks */}
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal leading-[1.15] text-text-light tracking-tight mb-6">
          <div className="text-mask">
            <span ref={titleLine1Ref} className="block">Transform Your House</span>
          </div>
          <br className="sm:hidden" />
          <span className="text-accent-gold font-medium italic text-gradient-gold inline-block mx-3">
            <div className="text-mask">
              <span ref={titleLine2Ref} className="block">Into a Dream Home</span>
            </div>
          </span>
        </h1>

        {/* Subheadline */}
        <p 
          ref={subtitleRef}
          className="text-sm sm:text-base md:text-lg text-text-light/85 font-light leading-relaxed max-w-2xl mb-10 tracking-wide"
        >
          Discover premium sofas, beds, dining sets, study tables and modern furniture designed for Indian homes.
        </p>

        {/* Interactive Buttons */}
        <div 
          ref={buttonsRef}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto items-center justify-center"
        >
          <div className="hero-btn w-full sm:w-auto">
            <a href="#collections">
              <Button variant="gold" className="w-full sm:w-auto shadow-lg hover:shadow-accent-gold/25">
                Explore Collection <ArrowRight size={16} className="ml-2" />
              </Button>
            </a>
          </div>
          <div className="hero-btn w-full sm:w-auto">
            <a href="#contact">
              <Button variant="goldOutline" className="w-full sm:w-auto glass-panel border-white/20 hover:border-accent-gold text-text-light hover:text-primary-charcoal">
                Contact Us
              </Button>
            </a>
          </div>
        </div>

      </div>

      {/* Elegant bottom indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 pointer-events-none opacity-60">
        <span className="text-[9px] font-semibold tracking-[0.3em] uppercase text-text-light/50">Scroll to Explore</span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-white/60 to-transparent"></div>
      </div>

    </section>
  );
};

export default Hero;
