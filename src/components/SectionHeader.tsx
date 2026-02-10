import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  subtitle: string;
  title: string;
  highlight: string;
  align?: 'left' | 'center';
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ subtitle, title, highlight, align = 'center' }) => {
  return (
    <div className={`mb-12 ${align === 'center' ? 'text-center' : 'text-left'}`}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="inline-block relative mb-2"
      >
        <div className="absolute -left-4 top-1/2 w-8 h-1 bg-brand -z-10 skew-x-12 opacity-80"></div>
        <span className="font-display font-bold uppercase text-sm tracking-[0.2em] text-white relative z-10 px-2">
          {subtitle}
        </span>
        <div className="absolute -right-4 top-1/2 w-8 h-1 bg-brand -z-10 skew-x-12 opacity-80"></div>
      </motion.div>
      <motion.h2 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-4xl md:text-5xl font-display font-bold text-white uppercase leading-tight"
      >
        {title} <span className="text-brand">{highlight}</span>
      </motion.h2>
    </div>
  );
};

export default SectionHeader;