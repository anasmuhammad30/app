import React from 'react';
import { Card, CardContent } from '../ui/card';
import { features } from '../../data/mockData';
import { Calendar, UserCheck, Award, Shield } from 'lucide-react';

const iconMap = {
  Calendar,
  UserCheck,
  Award,
  Shield
};

const FeaturesSection = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Doctor-trusted solutions, personalized to you
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience healthcare designed around your needs with proven treatments, 
            licensed providers, and convenient delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const IconComponent = iconMap[feature.icon];
            return (
              <Card key={index} className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="pt-8 pb-6">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <IconComponent className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-16">
          <p className="text-sm text-gray-500 max-w-4xl mx-auto">
            Compounded drug products are not FDA-approved. FDA does not evaluate compounded 
            products for safety, effectiveness, or quality. Prescription products require an 
            online consultation with a healthcare provider who will determine if a prescription is appropriate.
          </p>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;