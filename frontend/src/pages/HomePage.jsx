import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { trustIndicators } from '../data/mockData';
import { Check } from 'lucide-react';

const HomePage = () => {
  return (
    <div>
      {/* Hero Section */}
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
              <Link to="/services">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-3">
                  Get Started - $299 Consultation
                </Button>
              </Link>
              <Link to="/services">
                <Button variant="outline" size="lg" className="text-lg px-8 py-3">
                  Take Free Assessment
                </Button>
              </Link>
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
                { name: 'Anti-Aging', link: '/service/alpha' },
                { name: 'Weight Loss', link: '/service/lean' }, 
                { name: 'Healing & Recovery', link: '/service/revive' },
                { name: 'Increased Libido', link: '/service/sexual-health' },
                { name: 'Hormone Replacement', link: '/service/alpha' },
                { name: 'Regrow Hair', link: '/service/hair' }
              ].map((category, index) => (
                <Link key={index} to={category.link}>
                  <Button
                    variant="outline"
                    className="p-6 h-auto flex-col text-center hover:bg-blue-50 hover:border-blue-300 transition-all duration-200 w-full"
                  >
                    <div className="font-medium">{category.name}</div>
                  </Button>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose LetsGoMedicine?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience healthcare designed around your needs with proven treatments, 
              licensed providers, and convenient delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Professional & Discreet
              </h3>
              <p className="text-gray-600">
                All consultations and treatments are handled with complete discretion and professionalism.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Licensed Healthcare Providers
              </h3>
              <p className="text-gray-600">
                Our team of licensed professionals provides expert medical guidance and support.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Personalized Treatment Plans
              </h3>
              <p className="text-gray-600">
                Every treatment plan is customized to your specific needs and health goals.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link to="/about">
              <Button variant="outline" size="lg">
                Learn More About Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to Transform Your Health?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Join thousands of men who have already started their journey to better health, 
            vitality, and performance with LetsGoMedicine.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/services">
              <Button 
                size="lg" 
                className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-3"
              >
                Get Started - $299 Consultation
              </Button>
            </Link>
            <Link to="/services">
              <Button 
                variant="outline" 
                size="lg" 
                className="border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-3"
              >
                Browse Our Services
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;