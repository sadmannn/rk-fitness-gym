import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import SectionHeader from './SectionHeader';
import Button from './Button';
import { PRICING_PLANS } from '../constants';

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-black relative">
       {/* Background accent */}
       <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[500px] bg-brand/5 -skew-y-3 pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <SectionHeader subtitle="Pricing Model" title="Find Your" highlight="Perfect Plan" />

        <div className="grid md:grid-cols-3 gap-8 mt-16 max-w-6xl mx-auto items-center">
          {PRICING_PLANS.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative p-8 group transition-all duration-300
                ${plan.recommended 
                    ? 'bg-brand text-white scale-110 shadow-2xl shadow-brand/20 z-10' 
                    : 'bg-brand-card text-gray-300 hover:bg-brand-card/80'}
              `}
              style={{
                clipPath: 'polygon(0 0, 100% 0, 100% 85%, 85% 100%, 0 100%)'
              }}
            >
               {plan.recommended && (
                   <div className="absolute top-0 right-0 bg-white text-brand text-xs font-bold px-3 py-1 font-display uppercase">
                       Recommended
                   </div>
               )}

              <h3 className={`text-xl font-display font-bold uppercase mb-2 ${plan.recommended ? 'text-white' : 'text-white'}`}>
                {plan.name}
              </h3>
              
              <div className="flex items-end gap-1 mb-8">
                <span className="text-5xl font-bold font-display">${plan.price}</span>
                <span className={`text-sm mb-2 ${plan.recommended ? 'text-white/80' : 'text-gray-500'}`}>/ Month</span>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm font-medium">
                    <Check size={16} className={plan.recommended ? 'text-white' : 'text-brand'} />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button 
                variant={plan.recommended ? 'dark' : 'primary'} 
                className="w-full"
              >
                Add to Cart
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;