import React, { useState, useEffect } from 'react';
import Button from '../components/Button';
import { Menu, X, ArrowRight } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Collections', href: '#collections' },
    { name: 'Categories', href: '#categories' },
    { name: 'Heritage', href: '#heritage' },
    { name: 'Experience', href: '#experience' },
    { name: 'Showrooms', href: '#contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-luxury ${
        isScrolled 
          ? 'py-4 glass-panel border-b border-accent-gold/10 shadow-sm' 
          : 'py-6 md:py-8 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 flex items-center justify-between">
        {/* Brand Logo */}
        <a 
          href="#" 
          className="font-serif text-xl md:text-2xl font-semibold tracking-[0.25em] text-primary-charcoal relative group"
        >
          VRIKSHA
          <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-accent-gold transition-all duration-500 group-hover:w-full"></span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Desktop Navigation" className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-semibold tracking-widest uppercase text-primary-charcoal/80 hover:text-accent-gold transition-all duration-300 relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-accent-gold/50 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:block">
          <a href="#contact">
            <Button variant="goldOutline" className="!px-6 !py-2.5 text-xs">
              Book Consultation <ArrowRight size={14} className="ml-1" />
            </Button>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-primary-charcoal hover:text-accent-gold transition-colors focus:outline-none cursor-pointer"
          aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X size={24} role="presentation" /> : <Menu size={24} role="presentation" />}
        </button>
      </div>

      {/* Mobile Menu overlay */}
      <div 
        aria-hidden={!isMobileMenuOpen}
        className={`fixed inset-0 top-[68px] z-40 bg-bg-cream/95 backdrop-blur-lg md:hidden transition-luxury flex flex-col justify-between p-8 border-t border-accent-gold/10 ${
          isMobileMenuOpen 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 -translate-y-6 pointer-events-none'
        }`}
      >
        <nav aria-label="Mobile Navigation" className="flex flex-col gap-6 pt-8">
          {navLinks.map((link, index) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="font-serif text-2xl font-medium text-primary-charcoal hover:text-accent-gold transition-colors flex items-center justify-between group"
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              {link.name}
              <ArrowRight size={20} role="presentation" className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-luxury text-accent-gold" />
            </a>
          ))}
        </nav>
        
        <div className="flex flex-col gap-4 border-t border-accent-gold/10 pt-8 text-left">
          <p className="text-xs uppercase tracking-widest text-muted-gray font-semibold">Mumbai • New Delhi • Bengaluru</p>
          <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>
            <Button variant="gold" className="w-full">
              Book Studio Visit
            </Button>
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
