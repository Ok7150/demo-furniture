import React, { useEffect } from 'react';
import Lenis from 'lenis';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import Featured from './sections/Featured';
import Categories from './sections/Categories';
import WhyChooseUs from './sections/WhyChooseUs';
import Stats from './sections/Stats';
import Reviews from './sections/Reviews';
import Delivery from './sections/Delivery';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // easeOutQuart
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      smoothTouch: false,
      touchMultiplier: 2,
    });

    // Update ScrollTrigger on scroll
    lenis.on('scroll', ScrollTrigger.update);

    // Binds Lenis scroll updates to GSAP ticker
    const gsapTicker = (time) => {
      lenis.raf(time * 1000);
    };
    
    gsap.ticker.add(gsapTicker);
    gsap.ticker.lagSmoothing(0);

    // Scroll to top on refresh
    window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(gsapTicker);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-bg-cream selection:bg-accent-gold selection:text-primary-charcoal">
      {/* Premium floating glass navbar */}
      <Navbar />
      
      <main>
        {/* Hero section with landing typography and image reveals */}
        <Hero />
        
        {/* Featured series with horizontal scrolling showcase */}
        <Featured />

        {/* Dynamic categories grid with mosaic cards */}
        <Categories />
        
        {/* Heritage pillars / craft highlights */}
        <WhyChooseUs />
        
        {/* Animated statistics section */}
        <Stats />
        
        {/* Draggable/animated client reviews */}
        <Reviews />
        
        {/* Timeline-driven white-glove installation tracking */}
        <Delivery />
        
        {/* Inquiry forms & showroom details */}
        <Contact />
      </main>

      {/* Luxury branding footer */}
      <Footer />
    </div>
  );
}

export default App;
