import React from 'react';
import ServicesSection from '../components/sections/ServicesSection';

const ServicesPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive men's health treatments designed to enhance your vitality, 
            performance, and overall well-being. Choose the treatment that's right for you.
          </p>
        </div>
      </section>

      {/* Services Content */}
      <div className="bg-gray-50">
        <ServicesSection />
      </div>
    </div>
  );
};

export default ServicesPage;