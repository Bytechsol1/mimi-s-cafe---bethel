import React from 'react';

const Hero: React.FC = () => {
  return (
    <div id="home" className="relative h-[600px] flex items-center justify-center text-center">
      <div className="absolute inset-0 overflow-hidden">
        <img 
          src="https://picsum.photos/1920/1080?grayscale&blur=2" 
          alt="Restaurant Ambiance" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      </div>
      
      <div className="relative z-10 px-4 max-w-4xl mx-auto text-white space-y-6">
        <h1 className="text-5xl md:text-7xl font-bold font-serif leading-tight">
          A Taste of France<br />in Bethel
        </h1>
        <p className="text-xl md:text-2xl font-light opacity-90">
          Casual dining with a French twist. Serving breakfast, lunch, and dinner for over 30 years.
        </p>
        <div className="pt-8 space-x-4">
          <a href="#menu" className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-amber-900/50">
            View Menu
          </a>
          <a href="#contact" className="bg-transparent border-2 border-white hover:bg-white hover:text-stone-900 text-white px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300">
            Find Us
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;