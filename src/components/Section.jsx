import React from 'react';

const Section = ({ 
  children, 
  id, 
  variant = 'light', // 'light' (cream) or 'dark' (charcoal)
  className = '', 
  ...props 
}) => {
  const bgStyles = variant === 'dark' 
    ? 'bg-primary-charcoal text-text-light' 
    : 'bg-bg-cream text-text-dark';

  return (
    <section
      id={id}
      className={`relative py-24 md:py-36 lg:py-40 px-6 md:px-12 lg:px-20 overflow-hidden ${bgStyles} ${className}`}
      {...props}
    >
      <div className="max-w-7xl mx-auto w-full">
        {children}
      </div>
    </section>
  );
};

export default Section;
