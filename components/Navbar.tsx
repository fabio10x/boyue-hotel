import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, Hotel, Calendar, Users } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showBooking, setShowBooking] = useState(false);
  const navigate = useNavigate();

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (showBooking) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [showBooking]);

  const toggleMenu = () => setIsOpen(!isOpen);

  const openBooking = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowBooking(true);
    setIsOpen(false);
  };

  const handleSearch = () => {
    setShowBooking(false);
    navigate('/rooms');
  };

  const navLinks = [
    { path: '/', label: 'Overview' },
    { path: '/rooms', label: 'Rooms & Booking' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/location', label: 'Location' },
  ];

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center">
              <NavLink to="/" className="flex-shrink-0 flex items-center gap-2 group">
                <div className="bg-brand-gold p-2 rounded-full text-white group-hover:bg-brand-dark transition-colors duration-300">
                  <Hotel size={24} />
                </div>
                <span className="font-serif text-xl font-bold text-gray-900 tracking-tight">Boyue International</span>
              </NavLink>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex md:items-center md:space-x-8">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `text-sm font-medium transition-colors duration-200 ${
                      isActive ? 'text-brand-gold' : 'text-gray-600 hover:text-brand-dark'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <button
                onClick={openBooking}
                className="bg-brand-gold text-white px-6 py-2.5 rounded-sm text-sm font-bold hover:bg-brand-dark transition-colors duration-300 shadow-md transform hover:-translate-y-0.5 tracking-wide"
              >
                BOOK NOW
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center md:hidden">
              <button
                onClick={toggleMenu}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-gray-900 focus:outline-none"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 h-screen overflow-y-auto">
            <div className="px-4 pt-4 pb-20 space-y-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `block px-3 py-3 rounded-md text-base font-medium ${
                      isActive
                        ? 'bg-brand-light text-brand-gold'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="pt-4 pb-8">
                <button
                  onClick={openBooking}
                  className="w-full bg-brand-gold text-white px-5 py-4 rounded-sm text-base font-bold hover:bg-brand-dark transition-colors duration-300 text-center shadow-md"
                >
                  BOOK NOW
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Booking Modal Overlay */}
      {showBooking && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center sm:p-4">
           {/* Backdrop */}
           <div 
             className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
             onClick={() => setShowBooking(false)}
           ></div>

           {/* Modal Content */}
           <div className="relative bg-white w-full max-w-lg sm:rounded-lg shadow-2xl overflow-hidden animate-in slide-in-from-bottom-10 fade-in duration-300 flex flex-col max-h-[90vh]">
              <button 
                onClick={() => setShowBooking(false)}
                className="absolute top-4 right-4 z-10 text-white/80 hover:text-white transition-colors bg-black/20 hover:bg-black/40 rounded-full p-1"
              >
                <X size={20} />
              </button>
              
              {/* Header */}
              <div className="bg-brand-gold text-white p-6 relative overflow-hidden flex-shrink-0">
                <div className="relative z-10">
                    <h2 className="text-2xl font-serif font-bold">Book Your Stay</h2>
                    <p className="text-white/90 text-sm mt-1">Best Rates Guaranteed</p>
                </div>
                <div className="absolute top-0 right-0 -mt-4 -mr-4 text-white/10">
                    <Hotel size={120} />
                </div>
              </div>
              
              {/* Form */}
              <div className="p-6 sm:p-8 space-y-5 overflow-y-auto">
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Check-in</label>
                        <div className="relative group">
                            <input 
                              type="date" 
                              className="w-full p-3 pl-10 border border-gray-200 rounded-sm focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold bg-gray-50 transition-all text-sm"
                            />
                            <Calendar className="absolute left-3 top-3 text-gray-400 group-focus-within:text-brand-gold transition-colors" size={16} />
                        </div>
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Check-out</label>
                         <div className="relative group">
                            <input 
                              type="date" 
                              className="w-full p-3 pl-10 border border-gray-200 rounded-sm focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold bg-gray-50 transition-all text-sm"
                            />
                            <Calendar className="absolute left-3 top-3 text-gray-400 group-focus-within:text-brand-gold transition-colors" size={16} />
                        </div>
                    </div>
                 </div>
                 
                 <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Guests</label>
                    <div className="relative group">
                        <select className="w-full p-3 pl-10 border border-gray-200 rounded-sm focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold bg-gray-50 appearance-none text-sm">
                            <option>1 Adult</option>
                            <option>2 Adults</option>
                            <option>2 Adults, 1 Child</option>
                            <option>Family (2 Rooms)</option>
                        </select>
                        <Users className="absolute left-3 top-3 text-gray-400 group-focus-within:text-brand-gold transition-colors" size={16} />
                    </div>
                 </div>
                 
                 <button 
                    onClick={handleSearch}
                    className="w-full bg-brand-dark text-white font-bold py-4 rounded-sm hover:bg-brand-gold transition-colors shadow-lg mt-2 flex justify-center items-center gap-2"
                 >
                    CHECK AVAILABILITY
                 </button>

                 <div className="text-center pt-2">
                    <p className="text-xs text-gray-400">
                        Need help? Call <a href="tel:0965766666" className="text-brand-gold hover:underline">096 576 6666</a>
                    </p>
                 </div>
              </div>
           </div>
        </div>
      )}
    </>
  );
};

export default Navbar;