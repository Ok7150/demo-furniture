import React, { useEffect, useRef } from 'react';
import Section from '../components/Section';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Truck, ShieldCheck, PenTool, CheckCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Delivery = () => {
  const containerRef = useRef(null);
  const lineRef = useRef(null);
  const stepsRef = useRef([]);

  const steps = [
    {
      icon: <ShieldCheck size={20} className="text-accent-gold" />,
      title: 'Handcrafted Quality Inspection',
      desc: 'Before dispatch, each custom piece undergoes a 12-point inspection, checking joinery strength, wood grain detailing, and fabric/polish finish in our central studio.'
    },
    {
      icon: <Truck size={20} className="text-accent-gold" />,
      title: 'Secure Premium Transit',
      desc: 'Wrapped in multi-layered, shockproof protective casing and transported in our proprietary climate-controlled vans to avoid moisture exposure or impact scratches.'
    },
    {
      icon: <PenTool size={20} className="text-accent-gold" />,
      title: 'Expert In-Home Assembly',
      desc: 'Our trained in-house carpenters carry, unwrap, place, and assemble the furniture exactly where you want it. No third-party contractors, no hassle, no mess.'
    },
    {
      icon: <CheckCircle size={20} className="text-accent-gold" />,
      title: 'Lifetime Care Checkups',
      desc: 'Includes a complimentary polish check-up 30 days after placement, followed by an annual check-in to ensure your teakwood adjusts perfectly to your home.'
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal header
      gsap.fromTo('.delivery-header', 
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1.2, 
          scrollTrigger: {
            trigger: '.delivery-header',
            start: 'top 85%'
          }
        }
      );

      // Line drawing animation
      gsap.fromTo(lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.timeline-container',
            start: 'top 30%',
            end: 'bottom 70%',
            scrub: true
          }
        }
      );

      // Light up timeline nodes and cards
      stepsRef.current.forEach((step, index) => {
        if (!step) return;
        
        const node = step.querySelector('.timeline-node');
        const content = step.querySelector('.timeline-content');

        gsap.fromTo(node,
          { backgroundColor: '#FDFBF7', borderColor: 'rgba(197, 155, 39, 0.2)' },
          {
            backgroundColor: '#C59B27',
            borderColor: '#C59B27',
            scrollTrigger: {
              trigger: step,
              start: 'top 55%',
              end: 'top 45%',
              scrub: true
            }
          }
        );

        gsap.fromTo(content,
          { opacity: 0.4, x: index % 2 === 0 ? -30 : 30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            scrollTrigger: {
              trigger: step,
              start: 'top 60%',
              toggleActions: 'play reverse play reverse'
            }
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section id="delivery" className="bg-bg-cream border-t border-accent-gold/10" ref={containerRef}>
      
      {/* Editorial Header */}
      <div className="delivery-header text-center max-w-2xl mx-auto mb-20">
        <span className="text-[11px] font-bold tracking-[0.25em] text-accent-gold block mb-3 uppercase">
          05 / Seamless Experience
        </span>
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight text-primary-charcoal mb-4">
          White-Glove Service
        </h2>
        <div className="w-12 h-[1px] bg-accent-gold mx-auto mb-6"></div>
        <p className="text-muted-gray font-light text-sm md:text-base leading-relaxed">
          From our finishing floor to your doorstep, we manage every detail. Relax while our expert team sets up your premium furniture.
        </p>
      </div>

      {/* Timeline Section */}
      <div className="timeline-container relative max-w-4xl mx-auto py-8">
        
        {/* Continuous vertical center line background */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[1px] bg-accent-gold/10 -translate-x-1/2"></div>
        
        {/* Animated drawing line */}
        <div 
          ref={lineRef}
          className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[1.5px] bg-accent-gold -translate-x-1/2 origin-top scale-y-0 will-change-transform"
        ></div>

        {/* Steps */}
        <div className="flex flex-col gap-12 md:gap-16">
          {steps.map((step, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div 
                key={step.title}
                ref={el => stepsRef.current[idx] = el}
                className={`flex flex-col md:flex-row relative items-start ${
                  isEven ? 'md:flex-row-reverse' : ''
                }`}
              >
                
                {/* Timeline node dot */}
                <div className="timeline-node absolute left-6 md:left-1/2 w-4 h-4 rounded-full border-2 border-accent-gold/20 bg-bg-cream -translate-x-1/2 z-10 transition-colors duration-500 top-2 shadow-sm will-change-transform"></div>

                {/* Left/Right content space */}
                <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-10">
                  <div className={`timeline-content text-left will-change-transform ${
                    isEven ? 'md:text-right flex md:flex-col md:items-end' : 'flex flex-col items-start'
                  }`}>
                    
                    {/* Icon bubble */}
                    <div className="w-10 h-10 rounded-full border border-accent-gold/20 flex items-center justify-center mb-4 bg-bg-cream shadow-sm" aria-hidden="true" role="presentation">
                      {step.icon}
                    </div>

                    <span className="text-[10px] font-bold tracking-widest text-accent-gold uppercase mb-1">
                      Step 0{idx + 1}
                    </span>
                    <h3 className="font-serif text-lg md:text-xl font-semibold text-primary-charcoal mb-2">
                      {step.title}
                    </h3>
                    <p className="text-muted-gray text-xs md:text-sm font-light leading-relaxed max-w-md">
                      {step.desc}
                    </p>
                  </div>
                </div>

                {/* Empty block for layout balancing on desktop */}
                <div className="hidden md:block w-1/2"></div>

              </div>
            );
          })}
        </div>

      </div>

    </Section>
  );
};

export default Delivery;
