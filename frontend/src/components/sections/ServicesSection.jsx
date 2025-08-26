import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { services } from '../../data/mockData';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ServicesSection = () => {
  const [hoveredService, setHoveredService] = useState(null);
  const navigate = useNavigate();

  const handleServiceClick = (serviceId) => {
    navigate(`/service/${serviceId}`);
  };

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Treatments We Offer
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Customized care starts here. Choose the treatment that's right for you 
            and get personalized recommendations from licensed healthcare providers.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card 
              key={service.id}
              className="group cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border-2 hover:border-blue-200"
              onMouseEnter={() => setHoveredService(service.id)}
              onMouseLeave={() => setHoveredService(null)}
              onClick={() => handleServiceClick(service.id)}
            >
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-4 right-4">
                  <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
                    {service.category}
                  </span>
                </div>
              </div>
              
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-2">
                  {service.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-500">
                    Starting at {service.price}
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className={`group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-colors ${
                      hoveredService === service.id ? 'bg-blue-600 text-white border-blue-600' : ''
                    }`}
                  >
                    Learn More
                    <ArrowRight size={14} className="ml-1" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-600 mb-6">
            Not sure which treatment is right for you?
          </p>
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
            Take Our Free Assessment
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;