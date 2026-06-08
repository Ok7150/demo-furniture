import React from 'react';

const Button = ({ 
  children, 
  variant = 'primary', 
  onClick, 
  type = 'button',
  className = '', 
  ...props 
}) => {
  const baseStyles = 'px-8 py-3.5 text-sm font-semibold tracking-widest uppercase transition-all duration-500 ease-out inline-flex items-center justify-center cursor-pointer';
  
  const variants = {
    primary: 'bg-primary-charcoal text-text-light border border-primary-charcoal hover:bg-transparent hover:text-primary-charcoal',
    secondary: 'bg-transparent text-primary-charcoal border border-primary-charcoal hover:bg-primary-charcoal hover:text-text-light',
    gold: 'bg-accent-gold text-primary-charcoal font-bold border border-accent-gold hover:bg-transparent hover:text-accent-gold',
    goldOutline: 'bg-transparent text-accent-gold border border-accent-gold/40 hover:border-accent-gold hover:bg-accent-gold hover:text-primary-charcoal',
    text: 'bg-transparent text-primary-charcoal border-none hover:text-accent-gold hover:translate-x-1.5 p-0'
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>
    </button>
  );
};

export default Button;
