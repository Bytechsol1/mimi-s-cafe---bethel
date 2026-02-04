import React from 'react';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-stone-900 text-stone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl font-serif font-bold text-white mb-4">Visit Us</h2>
              <div className="w-24 h-1 bg-amber-500 rounded mb-6"></div>
              <p className="text-lg text-stone-400 leading-relaxed">
                We are conveniently located in Bethel. Join us for a quick business lunch, a family gathering, or a romantic dinner.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <MapPin className="w-6 h-6 text-amber-500 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-white font-bold text-lg">Address</h4>
                  <p>{BUSINESS_INFO.address}</p>
                  <p>{BUSINESS_INFO.cityStateZip}</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Phone className="w-6 h-6 text-amber-500 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-white font-bold text-lg">Phone</h4>
                  <p>{BUSINESS_INFO.phone}</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Clock className="w-6 h-6 text-amber-500 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-white font-bold text-lg">Hours</h4>
                  {BUSINESS_INFO.hours.map((hour, idx) => (
                    <p key={idx}>{hour}</p>
                  ))}
                </div>
              </div>
            </div>
            
            <a 
              href={`https://maps.google.com/?q=${encodeURIComponent(BUSINESS_INFO.address + ' ' + BUSINESS_INFO.cityStateZip)}`}
              target="_blank"
              rel="noreferrer"
              className="inline-block mt-4 text-amber-500 hover:text-amber-400 underline font-semibold"
            >
              Get Directions &rarr;
            </a>
          </div>

          <div className="h-[400px] bg-stone-800 rounded-xl overflow-hidden relative">
            {/* Placeholder for Map - In a real app, embed Google Maps iframe or use Leaflet */}
            <img 
              src="https://picsum.photos/800/600?grayscale" 
              alt="Map Location" 
              className="w-full h-full object-cover opacity-50"
            />
            <div className="absolute inset-0 flex items-center justify-center">
               <div className="bg-stone-900 bg-opacity-80 p-6 rounded-lg text-center">
                  <MapPin className="w-12 h-12 text-amber-500 mx-auto mb-2" />
                  <p className="text-white font-bold">120 Chief Eddy Hoffman Hwy</p>
                  <p className="text-sm text-stone-400">Bethel, AK</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;