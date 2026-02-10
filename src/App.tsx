import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Classes from './components/Classes';
import Schedule from './components/Schedule';
import Pricing from './components/Pricing';
import Trainers from './components/Trainers';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import { motion, useScroll, useSpring } from 'framer-motion';

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-brand selection:text-white">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-brand origin-left z-[100]"
        style={{ scaleX }}
      />

      <Navbar />
      
      <main>
        <Hero />
        
        {/* Features / Procedure Section (Small) */}
        <section className="bg-brand relative z-20 -mt-10 mx-4 md:mx-auto container rounded-sm shadow-xl p-8 md:p-12">
            <div className="grid md:grid-cols-3 gap-8">
                {[
                    { title: "Exercise Movement", desc: "Customized exercise regimens created by personal trainers." },
                    { title: "Fitness Methods", desc: "Flexible enough to accommodate people of all fitness levels." },
                    { title: "Success Stories", desc: "Structured exercises in an inspiring environment." },
                ].map((item, i) => (
                    <div key={i} className="text-white border-b md:border-b-0 md:border-r border-white/20 last:border-0 pb-6 md:pb-0 px-4">
                        <h3 className="text-xl font-display font-bold uppercase mb-2">{item.title}</h3>
                        <p className="text-white/80 text-sm mb-4">{item.desc}</p>
                        <button className="text-black bg-white px-4 py-1 text-xs font-bold uppercase hover:bg-black hover:text-white transition-colors">Read More</button>
                    </div>
                ))}
            </div>
        </section>

        <About />
        <Classes />
        <Schedule />
        <Pricing />
        
        {/* Banner Section */}
        <section className="py-24 bg-[url('https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=2069&auto=format&fit=crop')] bg-fixed bg-cover bg-center relative">
            <div className="absolute inset-0 bg-brand/90 mix-blend-multiply"></div>
            <div className="container mx-auto px-4 relative z-10 text-center">
                <h2 className="text-4xl md:text-6xl font-display font-bold uppercase text-white mb-6">
                    Energizing <span className="text-black">Exercise</span> Program <br/>
                    For Both <span className="text-black">Body</span> and Mind
                </h2>
                <button className="bg-white text-brand px-10 py-4 font-display font-bold uppercase text-lg hover:bg-black hover:text-white transition-colors skew-bg">
                    <span className="unskew-content block">Start Your Journey</span>
                </button>
            </div>
        </section>

        <Trainers />
        <Testimonials />
      </main>

      <Footer />
    </div>
  );
}

export default App;