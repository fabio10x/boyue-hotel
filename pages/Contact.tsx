import React from 'react';
import { MapPin, Phone, Clock, Navigation } from 'lucide-react';
import { HOTEL_DETAILS } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen pb-20">
       {/* Map Placeholder */}
       <div className="w-full h-[50vh] bg-gray-200 relative">
            <img 
                src="https://ak-d.tripcdn.com/images/1mc6412000m6s39z56BC6_R_600_400_R5.webp" 
                alt="Map View Placeholder" 
                className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <a 
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(HOTEL_DETAILS.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white text-brand-dark px-6 py-3 rounded-full font-bold shadow-lg hover:bg-brand-gold hover:text-white transition-all flex items-center gap-2"
                >
                    <Navigation size={20} />
                    Open in Google Maps
                </a>
            </div>
       </div>

       <div className="max-w-4xl mx-auto px-4 -mt-20 relative z-10">
            <div className="bg-white p-8 rounded-sm shadow-xl">
                <div className="grid md:grid-cols-2 gap-12">
                    <div>
                        <span className="text-brand-gold font-bold tracking-widest uppercase text-xs mb-2 block">Location</span>
                        <h1 className="text-3xl font-serif font-bold mb-6 text-brand-dark">Visit Us</h1>
                        <p className="text-gray-600 mb-8 leading-relaxed">
                            {HOTEL_DETAILS.description}
                        </p>
                        
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="bg-brand-light p-3 rounded-full text-brand-gold">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">Address</h4>
                                    <p className="text-gray-600">{HOTEL_DETAILS.address}</p>
                                    <p className="text-sm text-gray-500 mt-1">Neighborhood: {HOTEL_DETAILS.neighborhood}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-brand-light p-3 rounded-full text-brand-gold">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">Phone</h4>
                                    <p className="text-gray-600">{HOTEL_DETAILS.phone}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-brand-light p-3 rounded-full text-brand-gold">
                                    <Clock size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">Check-in / Check-out</h4>
                                    <p className="text-gray-600">Check-in: 2:00 PM</p>
                                    <p className="text-gray-600">Check-out: 12:00 PM</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-brand-dark text-white p-8 rounded-sm">
                         <h3 className="font-serif text-2xl mb-6">Neighborhood Highlights</h3>
                         <ul className="space-y-4">
                            <li className="flex items-center gap-3 border-b border-gray-700 pb-3">
                                <span className="w-2 h-2 bg-brand-gold rounded-full"></span>
                                <span>Bole International Airport (5 min)</span>
                            </li>
                            <li className="flex items-center gap-3 border-b border-gray-700 pb-3">
                                <span className="w-2 h-2 bg-brand-gold rounded-full"></span>
                                <span>Medhane Alem Cathedral</span>
                            </li>
                            <li className="flex items-center gap-3 border-b border-gray-700 pb-3">
                                <span className="w-2 h-2 bg-brand-gold rounded-full"></span>
                                <span>Edna Mall</span>
                            </li>
                            <li className="flex items-center gap-3 border-b border-gray-700 pb-3">
                                <span className="w-2 h-2 bg-brand-gold rounded-full"></span>
                                <span>Friendship Business Center</span>
                            </li>
                         </ul>
                         <div className="mt-8">
                            <p className="text-sm text-gray-400 italic">"Great for visitors. Bustling, well-to-do area with stylish malls."</p>
                         </div>
                    </div>
                </div>
            </div>
       </div>
    </div>
  );
};

export default Contact;