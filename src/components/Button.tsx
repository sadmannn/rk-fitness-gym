import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'outline' | 'dark';
  className?: string;
  onClick?: () => void;
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className = '', onClick }) => {
  const baseClasses = "relative px-8 py-3 font-display uppercase font-bold tracking-wider text-sm transition-all duration-300 group overflow-hidden";
  
  const variants = {
    primary: "bg-brand text-white hover:bg-brand-hover",
    outline: "border-2 border-brand text-white hover:bg-brand hover:text-white",
    dark: "bg-brand-card text-white hover:bg-white hover:text-black"
  };

  return (
    <motion.button 
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`${baseClasses} ${variants[variant]} skew-bg ${className}`}
    >
      <span className="block unskew-content">
        {children}
      </span>
    </motion.button>
  );
};

export default Button;