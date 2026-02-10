import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 bg-hero-pattern bg-cover bg-center bg-no-repeat bg-fixed">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <div className="inline-block px-4 py-1 bg-brand/20 border-l-4 border-brand mb-6">
            <span className="text-brand font-bold uppercase tracking-widest text-sm">Greetings from RK Fitness</span>
          </div>
          
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-display font-bold text-white uppercase leading-[0.9] mb-8">
            Fit to <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-red-600 outline-text">Keep</span> <br />
            Your <span className="text-white">Skin</span>
          </h1>

          <p className="text-gray-400 text-lg mb-10 max-w-lg leading-relaxed">
            Workouts at RK Fitness are planned physical activities carried out in our state-of-the-art facility in Rangpur to target particular fitness objectives.
          </p>

          <div className="flex flex-wrap gap-6 items-center">
            <Button>View Schedule</Button>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-brand/10 border border-brand/30 flex items-center justify-center text-brand font-bold text-xl">
                2K+
              </div>
              <span className="text-white font-medium">Satisfied <br/> Customers</span>
            </div>
          </div>
        </motion.div>

        {/* Decorative elements visible on larger screens */}
        <div className="hidden md:block relative h-full">
            {/* Could put a 3D element or floating cards here */}
            <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="absolute right-0 top-1/2 -translate-y-1/2 w-80 h-80 border-4 border-brand/20 rounded-full animate-pulse"
            ></motion.div>
        </div>
      </div>

      {/* Slider controls (visual only for this demo) */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 hidden lg:block">
        <button className="w-12 h-12 bg-white/10 hover:bg-brand text-white flex items-center justify-center backdrop-blur-sm transition-colors skew-bg">
            <ChevronLeft className="unskew-content" />
        </button>
      </div>
      <div className="absolute right-4 top-1/2 -translate-y-1/2 hidden lg:block">
        <button className="w-12 h-12 bg-white/10 hover:bg-brand text-white flex items-center justify-center backdrop-blur-sm transition-colors skew-bg">
            <ChevronRight className="unskew-content" />
        </button>
      </div>
    </section>
  );
};

export default Hero;