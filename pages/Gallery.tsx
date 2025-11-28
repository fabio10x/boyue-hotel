import React, { useState } from 'react';
import { HOTEL_IMAGES } from '../constants';

const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="pt-8 pb-20 px-4 max-w-7xl mx-auto min-h-screen">
      <div className="text-center mb-16 mt-8">
        <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">Our Gallery</h2>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Take a visual journey through the Boyue International Hotel, from our luxurious suites to our elegant dining spaces.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {HOTEL_IMAGES.map((src, index) => (
          <div 
            key={index} 
            className={`group relative overflow-hidden rounded-sm cursor-pointer ${index % 5 === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
            onClick={() => setSelectedImage(src)}
          >
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors z-10 duration-300"></div>
            <img 
              src={src} 
              alt={`Gallery image ${index + 1}`} 
              className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out aspect-[4/3]"
              loading="lazy"
            />
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-6 right-6 text-white hover:text-brand-gold transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
          <img 
            src={selectedImage} 
            alt="Full screen view" 
            className="max-w-full max-h-[90vh] object-contain shadow-2xl rounded-sm"
          />
        </div>
      )}
    </div>
  );
};

export default Gallery;