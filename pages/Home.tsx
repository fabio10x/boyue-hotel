import React from 'react';
import { Star, Wifi, Coffee, Flower2, Dumbbell, Car } from 'lucide-react';
import { HOTEL_DETAILS, HOTEL_IMAGES, AMENITIES } from '../constants';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const getIcon = (amenity: string) => {
    if (amenity.includes("Wi-Fi")) return <Wifi size={20} />;
    if (amenity.includes("Breakfast")) return <Coffee size={20} />;
    if (amenity.includes("Spa")) return <Flower2 size={20} />;
    if (amenity.includes("Fitness")) return <Dumbbell size={20} />;
    if (amenity.includes("Shuttle")) return <Car size={20} />;
    return <Star size={20} />;
  };

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <div className="relative h-[80vh] w-full overflow-hidden">
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        <img 
          src={HOTEL_IMAGES[0]} 
          alt="Boyue Hotel Exterior" 
          className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-[20s]"
        />
        <div className="absolute inset-0 z-20 flex flex-col justify-center items-center text-center px-4">
          <span className="text-brand-gold tracking-[0.2em] uppercase text-sm font-semibold mb-4">Welcome to Addis Ababa</span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 drop-shadow-lg">
            {HOTEL_DETAILS.name}
          </h1>
          <div className="flex items-center gap-2 text-white/90 mb-8 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
            <span className="flex text-brand-gold">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill={i < Math.floor(HOTEL_DETAILS.rating) ? "currentColor" : "none"} />
              ))}
            </span>
            <span className="text-sm font-medium">{HOTEL_DETAILS.rating} ({HOTEL_DETAILS.reviewCount} Reviews) &middot; {HOTEL_DETAILS.type}</span>
          </div>
          <Link 
            to="/rooms" 
            className="bg-brand-gold text-white px-8 py-3 rounded-sm font-medium hover:bg-white hover:text-brand-dark transition-all duration-300 transform hover:-translate-y-1"
          >
            Check Availability
          </Link>
        </div>
      </div>

      {/* Intro Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-6">A Sanctuary in Bole</h2>
          <p className="text-gray-600 leading-loose text-lg mb-10">
            {HOTEL_DETAILS.description} Located in the vibrant Bole neighborhood, we offer an escape from the city bustle while keeping you connected to the airport, malls, and cultural landmarks.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {AMENITIES.map((item, idx) => (
              <div key={idx} className="flex flex-col items-center p-4 border border-gray-100 rounded-lg hover:border-brand-gold/30 hover:shadow-sm transition-all">
                <div className="text-brand-gold mb-3 p-3 bg-brand-light rounded-full">
                  {getIcon(item)}
                </div>
                <span className="text-sm font-medium text-gray-800">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Teaser */}
      <section className="grid grid-cols-1 md:grid-cols-2 h-[600px]">
        <div className="bg-brand-dark text-white p-12 flex flex-col justify-center">
          <h3 className="font-serif text-4xl mb-6">Wellness & Dining</h3>
          <p className="text-gray-300 leading-relaxed mb-8">
            Rejuvenate your senses in our state-of-the-art spa or indulge in exquisite culinary journeys. From local Ethiopian delicacies to international cuisine, our dining options cater to every palate.
          </p>
          <Link to="/gallery" className="text-brand-gold uppercase tracking-widest text-sm font-semibold hover:text-white transition-colors">
            View Gallery &rarr;
          </Link>
        </div>
        <div className="h-full">
          <img 
            src={HOTEL_IMAGES[2]} 
            alt="Dining" 
            className="w-full h-full object-cover"
          />
        </div>
      </section>
    </div>
  );
};

export default Home;