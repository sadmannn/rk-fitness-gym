import React from 'react';
import SectionHeader from './SectionHeader';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-brand-card border-y border-gray-900">
      <div className="container mx-auto px-4">
        <SectionHeader subtitle="Testimonials" title="What Our" highlight="Clients Say?" />

        <div className="max-w-4xl mx-auto mt-12 bg-brand-dark p-8 md:p-12 border border-gray-800 relative rounded-sm">
            <Quote className="absolute top-8 right-8 text-brand/20 w-16 h-16" />
            
            <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-brand">
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887&auto=format&fit=crop" alt="Client" className="w-full h-full object-cover" />
                </div>
                <div>
                    <h4 className="text-white font-display font-bold text-lg uppercase">Alexander</h4>
                    <span className="text-gray-500 text-sm">Our Client</span>
                </div>
            </div>

            <p className="text-gray-300 italic text-lg leading-relaxed mb-6">
                "Hiking has become my meditation. The fresh air and feeling of connectedness to nature is so calming and peaceful. 
                Hiking has been one of the best decisions I've made when it comes to fitness since it's also provided me with weight loss and has helped me build strength."
            </p>

            <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={16} className="text-yellow-500 fill-yellow-500" />
                ))}
            </div>

            {/* Clients Thumbs */}
            <div className="flex gap-4 mt-8 pt-8 border-t border-gray-800">
                {[
                    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887&auto=format&fit=crop',
                    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop',
                    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1887&auto=format&fit=crop'
                ].map((img, i) => (
                    <div key={i} className={`w-12 h-12 rounded-full overflow-hidden cursor-pointer border-2 transition-colors ${i===0 ? 'border-brand' : 'border-transparent hover:border-gray-500'}`}>
                        <img src={img} className="w-full h-full object-cover" />
                    </div>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;