
import React from 'react';
import { CAMPUS_LIFE_ITEMS } from '../constants';

const CampusLife: React.FC = () => {
  return (
    <section id="campus-life" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-brand-blue">Life at Aryan Institute</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            An enriching experience beyond the classroom.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {CAMPUS_LIFE_ITEMS.map((item) => (
            <div key={item.name} className="flex flex-col items-center">
              <div className="bg-brand-gold/20 rounded-full p-6 mb-6">
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold text-brand-blue mb-3">{item.name}</h3>
              <p className="text-gray-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CampusLife;
