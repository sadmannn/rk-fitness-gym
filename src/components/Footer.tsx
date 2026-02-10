import React from 'react';
import { Dumbbell, MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from 'lucide-react';
import Button from './Button';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black pt-20 border-t border-brand/10">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-brand flex items-center justify-center rounded skew-bg">
                    <Dumbbell className="text-white w-5 h-5 unskew-content" />
                </div>
                <span className="font-display font-bold text-2xl text-white">
                    RK <span className="text-brand">FITNESS</span>
                </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Treadmills, stationary bikes, and elliptical machines are commonly used for cardiovascular workouts, helping to improve endurance and burn calories.
            </p>
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-brand-card flex items-center justify-center text-white hover:bg-brand transition-colors cursor-pointer">
                    <Clock size={18} />
                </div>
                <div>
                    <span className="block text-white font-bold text-sm">Opening Hours</span>
                    <span className="text-gray-500 text-xs">Mon - Fri: 8:00 AM - 11:00 PM</span>
                </div>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-display font-bold uppercase mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-3">
                {['Home', 'About Us', 'Classes', 'Schedule', 'Pricing', 'Contact Us'].map((item) => (
                    <li key={item}>
                        <a href="#" className="text-gray-400 hover:text-brand text-sm transition-colors flex items-center gap-2">
                            <span className="w-1 h-1 bg-brand rounded-full"></span>
                            {item}
                        </a>
                    </li>
                ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-display font-bold uppercase mb-6 text-lg">Contact Us</h4>
            <ul className="space-y-4">
                <li className="flex gap-3">
                    <MapPin className="text-brand shrink-0" size={20} />
                    <div>
                        <span className="block text-white font-bold text-sm">Address</span>
                        <span className="text-gray-400 text-sm">12 Street Rd Suite, Rangpur, Bangladesh</span>
                    </div>
                </li>
                <li className="flex gap-3">
                    <Mail className="text-brand shrink-0" size={20} />
                    <div>
                        <span className="block text-white font-bold text-sm">Email</span>
                        <span className="text-gray-400 text-sm">info@rkfitness.com.bd</span>
                    </div>
                </li>
                <li className="flex gap-3">
                    <Phone className="text-brand shrink-0" size={20} />
                    <div>
                        <span className="block text-white font-bold text-sm">Phone</span>
                        <span className="text-gray-400 text-sm">+880 1712 345 678</span>
                    </div>
                </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-display font-bold uppercase mb-6 text-lg">Our Circular</h4>
            <p className="text-gray-400 text-sm mb-4">Subscribe for latest updates and offers.</p>
            <div className="relative mb-6">
                <input 
                    type="email" 
                    placeholder="Email Address..." 
                    className="w-full bg-brand-card border border-gray-800 text-white px-4 py-3 rounded-none focus:outline-none focus:border-brand text-sm"
                />
                <button className="absolute right-0 top-0 h-full w-12 bg-brand flex items-center justify-center hover:bg-brand-hover transition-colors">
                    <Mail size={18} className="text-white" />
                </button>
            </div>
            <div className="flex gap-4">
                <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand text-white transition-colors"><Facebook size={14} /></a>
                <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand text-white transition-colors"><Twitter size={14} /></a>
                <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand text-white transition-colors"><Instagram size={14} /></a>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-gray-900 py-6 text-center">
            <p className="text-gray-500 text-xs">
                Copyright © 2024 <span className="text-brand">RK Fitness</span>. All Rights Reserved.
            </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;