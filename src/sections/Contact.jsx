import React, { useState, useEffect, useRef } from 'react';
import Section from '../components/Section';
import Button from '../components/Button';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, MapPin, Phone, Clock, MessageSquare, Compass } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const containerRef = useRef(null);
  const formRef = useRef(null);
  const detailsRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    showroom: 'mumbai',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        showroom: 'mumbai',
        message: ''
      });
    }, 4000);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header reveal
      gsap.fromTo('.contact-header', 
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1,
          scrollTrigger: {
            trigger: '.contact-header',
            start: 'top 85%'
          }
        }
      );

      // Form slide in from left
      gsap.fromTo(formRef.current,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: formRef.current,
            start: 'top 80%'
          }
        }
      );

      // Info details and map slide in from right
      gsap.fromTo(detailsRef.current,
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: detailsRef.current,
            start: 'top 80%'
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section id="contact" className="bg-bg-cream border-t border-accent-gold/10" ref={containerRef}>
      
      {/* Section Header */}
      <div className="contact-header text-left mb-16">
        <span className="text-[11px] font-bold tracking-[0.25em] text-accent-gold block mb-3 uppercase">
          06 / Connect with us
        </span>
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight text-primary-charcoal">
          Inquire & Visit
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-start">
        
        {/* Left Side: Booking Form */}
        <div ref={formRef} className="lg:col-span-7 text-left w-full will-change-transform">
          <h3 className="font-serif text-2xl font-normal text-primary-charcoal mb-6">
            Bespoke Consultation
          </h3>
          <p className="text-muted-gray text-xs md:text-sm font-light leading-relaxed mb-10 max-w-xl">
            Register your interest below. Our design concierge will reach out to schedule a private walkthrough at one of our showrooms or set up a digital video consultation.
          </p>

          {submitted ? (
            <div className="p-8 border border-accent-gold bg-bg-cream shadow-md text-left transition-luxury">
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-accent-gold block mb-2">Inquiry Sent</span>
              <h3 className="font-serif text-xl font-normal text-primary-charcoal mb-3">Our concierge will contact you shortly.</h3>
              <p className="text-muted-gray text-xs font-light">Expect a message on WhatsApp or a callback within 2 hours to confirm your schedule.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-8">
              
              {/* Name Input */}
              <div className="relative border-b border-primary-charcoal/20 focus-within:border-accent-gold transition-colors duration-500 py-2">
                <label htmlFor="form-name" className="sr-only">Your Full Name</label>
                <input
                  id="form-name"
                  type="text"
                  required
                  placeholder="Your Full Name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-transparent border-none text-sm focus:outline-none text-primary-charcoal placeholder-muted-gray/50 pb-1"
                />
              </div>

              {/* Email & Phone grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="relative border-b border-primary-charcoal/20 focus-within:border-accent-gold transition-colors duration-500 py-2">
                  <label htmlFor="form-email" className="sr-only">Email Address</label>
                  <input
                    id="form-email"
                    type="email"
                    required
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-transparent border-none text-sm focus:outline-none text-primary-charcoal placeholder-muted-gray/50 pb-1"
                  />
                </div>
                <div className="relative border-b border-primary-charcoal/20 focus-within:border-accent-gold transition-colors duration-500 py-2">
                  <label htmlFor="form-phone" className="sr-only">Phone Number</label>
                  <input
                    id="form-phone"
                    type="tel"
                    required
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full bg-transparent border-none text-sm focus:outline-none text-primary-charcoal placeholder-muted-gray/50 pb-1"
                  />
                </div>
              </div>

              {/* Showroom Selector */}
              <div className="flex flex-col gap-2 text-left">
                <label htmlFor="form-showroom" className="text-[9px] font-bold tracking-widest uppercase text-accent-gold cursor-pointer">
                  Preferred Showroom
                </label>
                <div className="relative border-b border-primary-charcoal/20 focus-within:border-accent-gold transition-colors duration-500 py-2">
                  <select
                    id="form-showroom"
                    value={formData.showroom}
                    onChange={(e) => setFormData({...formData, showroom: e.target.value})}
                    className="w-full bg-transparent border-none text-sm focus:outline-none text-primary-charcoal cursor-pointer uppercase tracking-wider"
                  >
                    <option value="mumbai" className="bg-bg-cream text-primary-charcoal">Mumbai — Mahalaxmi Studio</option>
                    <option value="delhi" className="bg-bg-cream text-primary-charcoal">New Delhi — MG Road Gallery</option>
                    <option value="bengaluru" className="bg-bg-cream text-primary-charcoal">Bengaluru — Koramangala Showroom</option>
                    <option value="virtual" className="bg-bg-cream text-primary-charcoal">Virtual Consultation</option>
                  </select>
                </div>
              </div>

              {/* Message Input */}
              <div className="relative border-b border-primary-charcoal/20 focus-within:border-accent-gold transition-colors duration-500 py-2">
                <label htmlFor="form-message" className="sr-only">Details of your furnishing requirement</label>
                <textarea
                  id="form-message"
                  placeholder="Details of your furnishing requirement (e.g. 3BHK living room)"
                  rows="3"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-transparent border-none text-sm focus:outline-none text-primary-charcoal placeholder-muted-gray/50 resize-none pb-1"
                ></textarea>
              </div>

              {/* Submit Button */}
              <div className="mt-4">
                <Button type="submit" variant="gold" className="w-full sm:w-auto">
                  Submit Inquiry
                </Button>
              </div>

            </form>
          )}
        </div>

        {/* Right Side: Studio Locations & Map */}
        <div ref={detailsRef} className="lg:col-span-5 text-left flex flex-col gap-8 lg:pl-6 w-full will-change-transform">
          
          {/* Main Contacts */}
          <div className="flex flex-col gap-4">
            <h3 className="font-serif text-2xl font-normal text-primary-charcoal">
              Studio Ledger
            </h3>
            
            {/* Phone */}
            <div className="flex items-center gap-3 text-xs text-muted-gray font-light">
              <Phone size={14} className="text-accent-gold shrink-0" />
              <span>Inquiry Hotline:</span>
              <a href="tel:+912249201888" className="hover:text-accent-gold font-medium transition-colors text-primary-charcoal">
                +91 22 4920 1888
              </a>
            </div>

            {/* Email */}
            <div className="flex items-center gap-3 text-xs text-muted-gray font-light">
              <Mail size={14} className="text-accent-gold shrink-0" />
              <span>Concierge Mail:</span>
              <a href="mailto:concierge@vriksha.in" className="hover:text-accent-gold font-medium transition-colors text-primary-charcoal">
                concierge@vriksha.in
              </a>
            </div>

            {/* WhatsApp CTA Button */}
            <div className="mt-2">
              <a 
                href="https://wa.me/912249201888" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3 border border-emerald-500/25 bg-emerald-50/50 hover:bg-emerald-500 hover:text-white transition-all duration-300 text-xs font-bold uppercase tracking-widest text-emerald-600 rounded-sm cursor-pointer"
              >
                <MessageSquare size={14} />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Premium Google Maps Placeholder (Styled Blueprint Map) */}
          <div className="relative aspect-[16/9] w-full overflow-hidden border border-accent-gold/20 bg-primary-charcoal/5 flex flex-col items-center justify-center p-6 shadow-sm group">
            {/* Grid blueprint style background */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(197,155,39,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(197,155,39,0.04)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
            
            {/* Stylized geometric blueprint circles */}
            <div className="absolute w-40 h-40 rounded-full border border-accent-gold/5 top-[-10%] right-[-10%] pointer-events-none"></div>
            
            {/* Content info */}
            <div className="relative z-10 flex flex-col items-center gap-2.5 text-center">
              <Compass size={32} className="text-accent-gold/60 animate-spin-slow" />
              <span className="text-[10px] font-bold tracking-[0.2em] text-accent-gold uppercase">Showrooms Map Directory</span>
              <p className="text-[11px] text-muted-gray max-w-[220px] font-light leading-relaxed">
                Click map to navigate driving routes to Mumbai, Delhi, & Bengaluru studios.
              </p>
              <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[9px] font-bold tracking-widest text-primary-charcoal uppercase border-b border-accent-gold pb-0.5 hover:text-accent-gold transition-colors mt-2"
              >
                Open Google Maps
              </a>
            </div>

            {/* Glowing Map pin marker */}
            <div className="absolute top-1/3 left-1/4 flex flex-col items-center">
              <MapPin size={16} className="text-accent-gold fill-accent-gold animate-bounce" />
              <div className="w-1.5 h-1.5 rounded-full bg-accent-gold/40 scale-x-150 blur-[1px]"></div>
            </div>

            <div className="absolute bottom-1/4 right-1/3 flex flex-col items-center hidden sm:flex">
              <MapPin size={16} className="text-accent-gold fill-accent-gold animate-bounce" style={{ animationDelay: '0.4s' }} />
              <div className="w-1.5 h-1.5 rounded-full bg-accent-gold/40 scale-x-150 blur-[1px]"></div>
            </div>
          </div>

          {/* Addresses */}
          <div className="flex flex-col gap-4 border-t border-accent-gold/15 pt-6 text-xs text-muted-gray font-light">
            <div className="flex gap-2">
              <MapPin size={14} className="text-accent-gold shrink-0 mt-0.5" />
              <span>
                <strong>Mumbai:</strong> Mahalaxmi Studio, Shakti Mills Lane (11:00 AM — 8:00 PM)
              </span>
            </div>
            <div className="flex gap-2">
              <MapPin size={14} className="text-accent-gold shrink-0 mt-0.5" />
              <span>
                <strong>New Delhi:</strong> MG Road Gallery, Sultanpur (11:00 AM — 8:00 PM)
              </span>
            </div>
          </div>

        </div>

      </div>

    </Section>
  );
};

export default Contact;
