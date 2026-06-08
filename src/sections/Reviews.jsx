import React, { useEffect, useRef } from 'react';
import Section from '../components/Section';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote, Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Reviews = () => {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  const reviews = [
    {
      quote: "Finding furniture that respects our traditional roots while fitting into our modern, minimalist apartment was a challenge. Vriksha customized the Sanskriti Dining table for our space, and it is now the talking point of all our gatherings.",
      name: "Aditi & Rahul Sharma",
      role: "Homeowners, Bandra (Mumbai)",
      stars: 5,
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop"
    },
    {
      quote: "As an architect, I appreciate structural integrity and premium details. Vriksha's joinery is absolutely impeccable. The wood's natural grain is celebrated beautifully without any heavy artificial stains. Extremely satisfied with their designs.",
      name: "Ar. Vikram Mehta",
      role: "Principal Architect, Studio Shunya (Delhi)",
      stars: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop"
    },
    {
      quote: "We furnished our entire new villa in Whitefield with Vriksha. The white-glove delivery team assembled everything in a single day, and the attention to detail was top-notch. The teak wood beds and wardrobes are masterpieces.",
      name: "Preeti Sen",
      role: "Homeowner, Bengaluru",
      stars: 5,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop"
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal header
      gsap.fromTo('.reviews-header', 
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1.2, 
          scrollTrigger: {
            trigger: '.reviews-header',
            start: 'top 85%'
          }
        }
      );

      // Animate reviews cards from alternate directions
      cardsRef.current.forEach((card, index) => {
        if (!card) return;
        
        // Odd cards slide from left (-80px), Even cards slide from right (80px)
        const isLeft = index % 2 === 0;
        const xOffset = isLeft ? -80 : 80;

        gsap.fromTo(card,
          { 
            opacity: 0, 
            x: xOffset 
          },
          {
            opacity: 1,
            x: 0,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              // Toggle actions reset on scroll out for interactive play
              toggleActions: 'play none none none'
            }
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section id="experience" variant="dark" className="border-t border-white/5 relative z-10 overflow-hidden" ref={containerRef}>
      
      {/* Decorative gold background glow */}
      <div className="absolute top-1/3 left-[-10%] w-[50vw] h-[50vw] rounded-full bg-accent-gold/5 blur-[120px] pointer-events-none"></div>

      {/* Title Header */}
      <div className="reviews-header text-center max-w-2xl mx-auto mb-16 md:mb-20">
        <span className="text-[11px] font-bold tracking-[0.25em] text-accent-gold block mb-3 uppercase">
          04 / Showroom Experiences
        </span>
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight text-text-light mb-4">
          Client Stories
        </h2>
        <div className="w-12 h-[1px] bg-accent-gold mx-auto mb-6"></div>
        <p className="text-muted-gray font-light text-sm md:text-base leading-relaxed">
          Discover how Vriksha bespoke furniture brings comfort, quality, and heritage into contemporary Indian homes.
        </p>
      </div>

      {/* Vertical Testimonial Card Stack */}
      <div className="flex flex-col gap-8 md:gap-10 max-w-4xl mx-auto">
        {reviews.map((rev, idx) => (
          <div
            key={idx}
            ref={el => cardsRef.current[idx] = el}
            className="w-full glass-panel-dark p-8 md:p-10 border border-white/5 flex flex-col gap-6 relative will-change-all"
          >
            {/* Elegant Quote background mark */}
            <Quote size={48} className="text-accent-gold/10 absolute top-6 right-6 pointer-events-none" />

            {/* Stars */}
            <div className="flex items-center gap-1.5">
              {[...Array(rev.stars)].map((_, i) => (
                <Star key={i} size={14} className="text-accent-gold fill-accent-gold" />
              ))}
            </div>

            {/* Quote body text */}
            <p className="font-serif text-base sm:text-lg md:text-xl font-light text-text-light/90 italic leading-relaxed text-left">
              "{rev.quote}"
            </p>

            {/* User Profile Info */}
            <div className="flex items-center gap-4 border-t border-white/10 pt-6 mt-2">
              <img
                src={rev.avatar}
                alt={`Portrait of ${rev.name}`}
                className="w-12 h-12 rounded-full object-cover border border-accent-gold/25"
                loading="lazy"
              />
              <div className="text-left">
                <h4 className="font-serif text-sm sm:text-base font-semibold text-text-light">
                  {rev.name}
                </h4>
                <p className="text-[9px] tracking-wider uppercase text-accent-gold font-bold">
                  {rev.role}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

    </Section>
  );
};

export default Reviews;
