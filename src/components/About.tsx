import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import SectionHeader from './SectionHeader';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-brand-dark relative overflow-hidden">
      {/* Background Texture */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-card/30 -skew-x-12 translate-x-1/3"></div>

      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* Image Grid */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative h-[600px] w-full"
        >
            {/* Main Image */}
            <div className="absolute top-0 left-0 w-4/5 h-4/5 overflow-hidden border-b-4 border-r-4 border-brand z-10">
                <img 
                    src="https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=2069&auto=format&fit=crop" 
                    alt="Bodybuilder" 
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
            </div>
            
            {/* Overlap Image */}
            <div className="absolute bottom-0 right-0 w-3/5 h-3/5 overflow-hidden border-t-4 border-l-4 border-white z-20 shadow-2xl">
                <img 
                    src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop" 
                    alt="Training" 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
            </div>

            {/* Floating Badge */}
            <motion.div 
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="absolute bottom-10 left-10 z-30 w-24 h-24 bg-brand rounded-full flex items-center justify-center shadow-lg shadow-brand/40"
            >
                <div className="text-white text-center leading-none">
                    <span className="block font-bold text-2xl">10+</span>
                    <span className="text-xs uppercase">Years Exp</span>
                </div>
            </motion.div>
        </motion.div>

        {/* Content */}
        <motion.div
           initial={{ opacity: 0, x: 50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
        >
            <div className="text-left mb-8">
                <span className="text-brand font-bold tracking-widest uppercase mb-2 block">About Us</span>
                <h2 className="text-4xl lg:text-5xl font-display font-bold text-white uppercase leading-tight mb-6">
                    We Have a <span className="text-brand">Great Deal</span> of <br/> Experience With <span className="text-brand">Fitness</span>
                </h2>
                <p className="text-gray-400 leading-relaxed mb-8">
                    Located in the heart of Rangpur, RK Fitness brings you the ultimate gym experience. 
                    A lot of people gain from customized exercise regimens created by personal trainers or fitness experts 
                    to target particular fitness objectives, such as weight loss, muscle building, or enhanced sports performance.
                </p>
            </div>

            <div className="space-y-4">
                {['More than fifteen years of experience', 'Authorized Instructors', 'Outstanding caliber of work'].map((item, index) => (
                    <motion.div 
                        key={index}
                        whileHover={{ x: 10 }}
                        className="bg-brand-card p-4 border-l-4 border-brand flex items-center justify-between group cursor-pointer"
                    >
                        <span className="text-white font-medium uppercase font-display tracking-wider">0{index + 1}. {item}</span>
                        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-brand transition-colors">
                            <Check size={16} className="text-white" />
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;