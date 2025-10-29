
import React from 'react';
import { DEPARTMENTS } from '../constants';
import type { Department } from '../types';

interface DepartmentCardProps {
  department: Department;
}

const DepartmentCard: React.FC<DepartmentCardProps> = ({ department }) => (
  <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 flex flex-col">
    <img src={department.imageUrl} alt={department.name} className="w-full h-48 object-cover" />
    <div className="p-6 flex flex-col flex-grow">
      <div className="flex items-center mb-4">
        {department.icon}
        <h3 className="text-xl font-bold text-brand-blue ml-4">{department.name}</h3>
      </div>
      <p className="text-gray-600 flex-grow">{department.description}</p>
      <a href="#contact" className="text-brand-gold hover:text-yellow-500 font-semibold mt-4 inline-block">Learn More &rarr;</a>
    </div>
  </div>
);

const Departments: React.FC = () => {
  return (
    <section id="departments" className="py-20 bg-brand-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-brand-blue">Our Departments</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Diverse fields of study to ignite your passion for engineering.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {DEPARTMENTS.map((dept) => (
            <DepartmentCard key={dept.name} department={dept} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Departments;
