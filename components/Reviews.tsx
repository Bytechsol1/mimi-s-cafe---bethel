import React from 'react';
import { Star, User } from 'lucide-react';
import { REVIEWS } from '../constants';

const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-20 bg-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-stone-900 mb-4">Guest Reviews</h2>
          <div className="w-24 h-1 bg-amber-500 mx-auto rounded"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review) => (
            <div key={review.id} className="bg-white p-8 rounded-2xl shadow-sm border border-amber-100 relative">
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${i < review.rating ? 'text-amber-400 fill-current' : 'text-stone-300'}`}
                  />
                ))}
              </div>
              <p className="text-stone-600 italic mb-6">"{review.text}"</p>
              <div className="flex items-center space-x-3">
                <div className="bg-stone-100 p-2 rounded-full">
                  <User className="w-6 h-6 text-stone-500" />
                </div>
                <div>
                  <p className="font-bold text-stone-900 text-sm">{review.author}</p>
                  <p className="text-stone-400 text-xs">{review.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="bg-stone-900 text-white px-8 py-3 rounded-full hover:bg-stone-800 transition-colors font-semibold">
            Write a Review
          </button>
        </div>
      </div>
    </section>
  );
};

export default Reviews;