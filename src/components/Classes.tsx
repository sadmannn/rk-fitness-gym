import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeader from './SectionHeader';
import Button from './Button';
import { CLASSES_LIST } from '../constants';

const Classes: React.FC = () => {
  const [activeClass, setActiveClass] = useState(CLASSES_LIST[0]);

  return (
    <section id="classes" className="py-24 bg-black relative">
       {/* Texture overlay */}
       <div className="absolute inset-0 bg-gym-texture opacity-10 pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <SectionHeader subtitle="Fitness and Gym Training" title="Our" highlight="Classes" />

        <div className="grid lg:grid-cols-12 gap-8 mt-16">
          
          {/* Active Class Display - Left Side */}
          <div className="lg:col-span-7 relative min-h-[500px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeClass.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.4 }}
                className="relative h-full w-full rounded-lg overflow-hidden group"
              >
                <img 
                    src={activeClass.image} 
                    alt={activeClass.name} 
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
                
                <div className="absolute bottom-0 left-0 p-8 md:p-12">
                   <div className="w-16 h-16 bg-brand mb-6 flex items-center justify-center skew-bg">
                      <activeClass.icon className="text-white w-8 h-8 unskew-content" />
                   </div>
                   <h3 className="text-4xl font-display font-bold uppercase text-white mb-4">{activeClass.name}</h3>
                   <p className="text-gray-300 max-w-md mb-8">{activeClass.description}</p>
                   <Button>View Details</Button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Class List - Right Side */}
          <div className="lg:col-span-5 flex flex-col justify-center gap-2">
             <h4 className="text-brand font-display uppercase font-bold text-xl mb-6 px-4">Class List</h4>
             {CLASSES_LIST.map((cls) => (
                <button
                    key={cls.id}
                    onClick={() => setActiveClass(cls)}
                    className={`w-full text-left p-5 transition-all duration-300 border-l-4 flex items-center gap-4 group ${
                        activeClass.id === cls.id 
                        ? 'bg-brand border-white shadow-[0_0_20px_rgba(255,87,34,0.3)] scale-105 ml-4' 
                        : 'bg-brand-card border-brand/20 hover:bg-brand-card/80 hover:border-brand'
                    }`}
                >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                        activeClass.id === cls.id ? 'bg-white text-brand' : 'bg-white/10 text-gray-400 group-hover:bg-brand group-hover:text-white'
                    }`}>
                        <cls.icon size={20} />
                    </div>
                    <span className={`font-display font-bold uppercase tracking-wider ${
                         activeClass.id === cls.id ? 'text-white' : 'text-gray-400 group-hover:text-white'
                    }`}>
                        {cls.name}
                    </span>
                </button>
             ))}
             <a href="#schedule" className="mt-6 text-sm text-gray-400 hover:text-brand transition-colors text-right px-4 flex items-center justify-end gap-2 group">
                View Full Schedule 
                <span className="group-hover:translate-x-1 transition-transform">→</span>
             </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Classes;