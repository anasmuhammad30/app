import React from 'react';
import { Button } from '../ui/button';
import { trustIndicators } from '../../data/mockData';
import { Check } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="bg-gradient-to-br from-blue-50 via-white to-blue-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trust Indicators */}
        <div className="text-center mb-12">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 text-sm text-gray-600">
            {trustIndicators.map((indicator, index) => (
              <div key={index} className="flex items-center justify-center gap-1">
                <Check size={14} className="text-green-500 flex-shrink-0" />
                <span className="text-xs">{indicator}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Main Hero Content */}
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Your Journey to{' '}
            <span className="text-blue-600">Health & Wellness</span>{' '}
            Begins Now
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Personalized medical treatments for men's health, designed to enhance 
            vitality, performance, and well-being. Start your transformation today.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-3">
              Get Started - $299 Consultation
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-3">
              Take Free Assessment
            </Button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="mt-16">
          <img
            src="https://images.unsplash.com/photo-1519494080410-f9aa76cb4283?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwyfHxtZWRpY2FsJTIwaGVhbHRofGVufDB8fHx8MTc1NjIyMjIzMHww&ixlib=rb-4.1.0&q=85"
            alt="Professional medical consultation"
            className="w-full max-w-4xl mx-auto rounded-2xl shadow-2xl"
          />
        </div>

        {/* Quick Categories */}
        <div className="mt-16">
          <h2 className="text-center text-2xl font-semibold text-gray-900 mb-8">
            What Are You Looking For?
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              'Anti-Aging',
              'Weight Loss', 
              'Healing & Recovery',
              'Increased Libido',
              'Hormone Replacement',
              'Regrow Hair'
            ].map((category, index) => (
              <Button
                key={index}
                variant="outline"
                className="p-6 h-auto flex-col text-center hover:bg-blue-50 hover:border-blue-300 transition-all duration-200"
              >
                <div className="font-medium">{category}</div>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;