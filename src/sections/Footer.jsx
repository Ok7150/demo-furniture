import React, { useState } from 'react';
import { ArrowRight, Instagram, Facebook } from 'lucide-react';

const PinterestIcon = ({ size = 16, className = "" }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
  >
    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.237 2.637 7.853 6.387 9.3-.122-.797-.232-2.02-.048-2.887.165-.7 1.07-4.53 1.07-4.53s-.273-.547-.273-1.354c0-1.27.735-2.215 1.65-2.215.776 0 1.15.584 1.15 1.285 0 .78-.497 1.947-.753 3.03-.214.904.453 1.64 1.346 1.64 1.614 0 2.855-1.7 2.855-4.156 0-2.174-1.562-3.693-3.792-3.693-2.585 0-4.102 1.94-4.102 3.943 0 .78.3 1.618.676 2.072.074.09.085.168.062.258l-.26 1.063c-.042.17-.138.21-.318.127-1.18-.548-1.92-2.27-1.92-3.65 0-2.972 2.16-5.7 6.223-5.7 3.267 0 5.807 2.328 5.807 5.44 0 3.245-2.046 5.856-4.887 5.856-1.002 0-1.945-.52-2.267-1.135l-.618 2.353c-.223.858-.828 1.93-1.233 2.588C10.04 21.82 10.995 22 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"/>
  </svg>
);

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setSubscribed(false);
      }, 3000);
    }
  };

  const linkGroups = [
    {
      title: 'Collections',
      links: [
        { name: 'Sofas & Seating', href: '#categories' },
        { name: 'Luxury Beds', href: '#categories' },
        { name: 'Dining Suites', href: '#categories' },
        { name: 'Wardrobes & TV Units', href: '#categories' },
        { name: 'Home Decor', href: '#categories' },
      ]
    },
    {
      title: 'Our Heritage',
      links: [
        { name: 'Teak Sourcing', href: '#heritage' },
        { name: 'Karigari Craft', href: '#heritage' },
        { name: 'Sustainability', href: '#heritage' },
        { name: 'Studio Locations', href: '#contact' },
        { name: 'Custom Services', href: '#heritage' },
      ]
    },
    {
      title: 'Customer Care',
      links: [
        { name: 'White-Glove Delivery', href: '#delivery' },
        { name: 'Lifetime Guarantee', href: '#delivery' },
        { name: 'Complimentary Detailing', href: '#delivery' },
        { name: 'Contact Concierge', href: '#contact' },
        { name: 'FAQs', href: '#' },
      ]
    }
  ];

  return (
    <footer className="bg-primary-charcoal text-text-light pt-20 pb-10 px-6 md:px-12 lg:px-20 border-t border-white/5 relative z-10 overflow-hidden">
      
      {/* Decorative Glow */}
      <div className="absolute top-[-10%] right-[-10%] w-[30vw] h-[30vw] rounded-full bg-accent-gold/5 blur-[80px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto">
        
        {/* Upper Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-white/10">
          
          {/* Brand Info & Newsletter */}
          <div className="lg:col-span-5 text-left flex flex-col items-start gap-6">
            <h3 className="font-serif text-2xl md:text-3xl font-semibold tracking-[0.25em] text-text-light">
              VRIKSHA
            </h3>
            <p className="text-muted-gray text-xs md:text-sm font-light leading-relaxed max-w-sm">
              Crafting premium heirloom furniture from seasoned Indian teak. Designed for contemporary lives, built for generations.
            </p>

            {/* Newsletter Sign Up */}
            <div className="w-full max-w-sm mt-4">
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-accent-gold block mb-3">
                Join the Showroom Ledger
              </span>
              
              {subscribed ? (
                <span className="text-xs text-accent-gold font-medium block transition-all">Thank you for subscribing. Catalog sent.</span>
              ) : (
                <form onSubmit={handleSubscribe} className="flex border-b border-white/20 focus-within:border-accent-gold transition-colors duration-500 py-1.5 w-full items-center justify-between">
                  <label htmlFor="footer-email" className="sr-only">Enter email for private catalogs</label>
                  <input
                    id="footer-email"
                    type="email"
                    required
                    placeholder="Enter email for private catalogs"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-transparent border-none text-xs focus:outline-none text-text-light w-full placeholder-muted-gray/50 pb-1"
                  />
                  <button type="submit" className="text-text-light hover:text-accent-gold p-1 transition-colors cursor-pointer" aria-label="Subscribe to private catalogs">
                    <ArrowRight size={16} role="presentation" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Spacer for layout */}
          <div className="hidden lg:block lg:col-span-1"></div>

          {/* Links Grid */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-8 text-left">
            {linkGroups.map((group) => (
              <div key={group.title} className="flex flex-col gap-4">
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-accent-gold">
                  {group.title}
                </span>
                <nav className="flex flex-col gap-2.5">
                  {group.links.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      className="text-xs text-muted-gray hover:text-accent-gold transition-colors font-light"
                    >
                      {link.name}
                    </a>
                  ))}
                </nav>
              </div>
            ))}
          </div>

        </div>

        {/* Lower copyright bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-10 gap-6 text-xs text-muted-gray">
          
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 text-center sm:text-left">
            <span>© {new Date().getFullYear()} Vriksha Furniture India. All rights reserved.</span>
            <span className="hidden sm:inline text-white/10">|</span>
            <span className="italic font-light">100% sustainably sourced Kerala teakwood.</span>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-accent-gold transition-colors" aria-label="Follow us on Instagram">
              <Instagram size={16} role="img" aria-hidden="true" />
            </a>
            <a href="#" className="hover:text-accent-gold transition-colors" aria-label="Follow us on Pinterest">
              <PinterestIcon size={16} className="text-muted-gray hover:text-accent-gold transition-colors" />
            </a>
            <a href="#" className="hover:text-accent-gold transition-colors" aria-label="Follow us on Facebook">
              <Facebook size={16} role="img" aria-hidden="true" />
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
