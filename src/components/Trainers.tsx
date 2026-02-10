import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Twitter, Instagram } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { TRAINERS } from '../constants';

const Trainers: React.FC = () => {
  return (
    <section id="trainers" className="py-24 bg-brand-dark">
      <div className="container mx-auto px-4">
        <SectionHeader subtitle="Our Trainers" title="Meet Our" highlight="Proficient Trainers" />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {TRAINERS.map((trainer, index) => (
            <motion.div
              key={trainer.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group text-center"
            >
              <div className="relative w-48 h-48 mx-auto mb-6">
                 {/* Circular border with gap */}
                 <div className="absolute inset-0 rounded-full border-2 border-dashed border-gray-600 group-hover:border-brand group-hover:rotate-180 transition-all duration-700"></div>
                 
                 <div className="absolute inset-2 rounded-full overflow-hidden bg-brand-card">
                    <img src={trainer.image} alt={trainer.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-brand/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                        <a href="#" className="bg-white p-2 rounded-full text-brand hover:bg-black hover:text-white transition-colors"><Facebook size={16} /></a>
                        <a href="#" className="bg-white p-2 rounded-full text-brand hover:bg-black hover:text-white transition-colors"><Twitter size={16} /></a>
                        <a href="#" className="bg-white p-2 rounded-full text-brand hover:bg-black hover:text-white transition-colors"><Instagram size={16} /></a>
                    </div>
                 </div>
              </div>

              <h4 className="text-xl font-display font-bold uppercase text-white mb-1 group-hover:text-brand transition-colors">
                {trainer.name}
              </h4>
              <p className="text-sm text-gray-500 uppercase tracking-widest">{trainer.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trainers;