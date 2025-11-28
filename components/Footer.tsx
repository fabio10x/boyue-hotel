import React from 'react';
import { Phone, MapPin, Globe } from 'lucide-react';
import { HOTEL_DETAILS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          <div>
            <h3 className="font-serif text-2xl font-bold mb-4">Boyue International</h3>
            <p className="text-gray-400 leading-relaxed">
              Experience the pinnacle of wellness and luxury in the heart of Addis Ababa. 
              Your sanctuary in the city.
            </p>
          </div>

          <div>
            <h4 className="font-sans text-lg font-semibold mb-4 text-brand-gold">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-gray-300">
                <MapPin className="mt-1 flex-shrink-0 text-brand-gold" size={18} />
                <span>{HOTEL_DETAILS.address}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Phone className="flex-shrink-0 text-brand-gold" size={18} />
                <span>{HOTEL_DETAILS.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Globe className="flex-shrink-0 text-brand-gold" size={18} />
                <span>www.boyuehotel.et</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-sans text-lg font-semibold mb-4 text-brand-gold">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#/" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#/rooms" className="hover:text-white transition-colors">Rooms & Suites</a></li>
              <li><a href="#/location" className="hover:text-white transition-colors">Directions</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Boyue International Hotel. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;