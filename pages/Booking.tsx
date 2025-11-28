import React from 'react';
import { ROOM_TYPES, HOTEL_DETAILS } from '../constants';
import { Check, Calendar } from 'lucide-react';

const Booking: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-brand-dark text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-serif font-bold mb-4">Rooms & Suites</h1>
          <p className="text-gray-400">Best price guaranteed when booking directly.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-8">
        {/* Booking Widget */}
        <div className="bg-white p-6 rounded-sm shadow-xl flex flex-col md:flex-row gap-4 items-end border-b-4 border-brand-gold mb-12">
            <div className="flex-1 w-full">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Check-In</label>
                <div className="relative">
                    <input type="date" className="w-full p-3 border border-gray-200 rounded-sm focus:outline-none focus:border-brand-gold" defaultValue="2024-11-28" />
                    <Calendar className="absolute right-3 top-3 text-gray-400" size={18} />
                </div>
            </div>
            <div className="flex-1 w-full">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Check-Out</label>
                <div className="relative">
                    <input type="date" className="w-full p-3 border border-gray-200 rounded-sm focus:outline-none focus:border-brand-gold" defaultValue="2024-11-29" />
                    <Calendar className="absolute right-3 top-3 text-gray-400" size={18} />
                </div>
            </div>
            <div className="flex-1 w-full">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Guests</label>
                <select className="w-full p-3 border border-gray-200 bg-white rounded-sm focus:outline-none focus:border-brand-gold">
                    <option>2 Adults</option>
                    <option>1 Adult</option>
                    <option>2 Adults, 1 Child</option>
                </select>
            </div>
            <button className="w-full md:w-auto bg-brand-gold hover:bg-brand-dark text-white font-bold py-3 px-8 rounded-sm transition-colors uppercase tracking-wide">
                Search
            </button>
        </div>

        {/* Room List */}
        <div className="grid gap-8">
            {ROOM_TYPES.map((room, idx) => (
                <div key={idx} className="bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row">
                    <div className="md:w-1/3 relative h-64 md:h-auto">
                        <img 
                            src={room.image}
                            alt={room.name}
                            className="w-full h-full object-cover absolute inset-0"
                        />
                    </div>
                    <div className="p-8 md:w-2/3 flex flex-col justify-between">
                        <div>
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-2xl font-serif font-bold text-gray-900">{room.name}</h3>
                                <div className="text-right">
                                    <span className="block text-sm text-gray-500">From</span>
                                    <span className="text-xl font-bold text-brand-gold">ETB {room.price.toLocaleString()}</span>
                                    <span className="block text-xs text-gray-400">/ night</span>
                                </div>
                            </div>
                            <p className="text-gray-600 mb-6">{room.description}</p>
                            <div className="flex flex-wrap gap-4 mb-6">
                                <span className="text-sm bg-gray-100 px-3 py-1 rounded-full text-gray-600">Size: {room.size}</span>
                                <span className="text-sm bg-gray-100 px-3 py-1 rounded-full text-gray-600">Capacity: {room.capacity}</span>
                            </div>
                            <ul className="grid grid-cols-2 gap-2 mb-6">
                                <li className="flex items-center gap-2 text-sm text-gray-600"><Check size={14} className="text-green-500" /> Free Wi-Fi</li>
                                <li className="flex items-center gap-2 text-sm text-gray-600"><Check size={14} className="text-green-500" /> Breakfast included</li>
                                <li className="flex items-center gap-2 text-sm text-gray-600"><Check size={14} className="text-green-500" /> Free Cancellation</li>
                                <li className="flex items-center gap-2 text-sm text-gray-600"><Check size={14} className="text-green-500" /> City View</li>
                            </ul>
                        </div>
                        <div className="flex justify-end">
                             <button className="bg-brand-dark text-white px-6 py-2 rounded-sm hover:bg-brand-gold transition-colors">
                                Select Room
                             </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
        
        <div className="mt-12 text-center bg-brand-light p-8 rounded-lg border border-brand-gold/20">
            <h3 className="text-xl font-serif font-bold mb-2">Need a Custom Package?</h3>
            <p className="text-gray-600 mb-4">Contact our reservations team directly for assistance.</p>
            <p className="font-bold text-brand-dark">{HOTEL_DETAILS.phone}</p>
        </div>
      </div>
    </div>
  );
};

export default Booking;