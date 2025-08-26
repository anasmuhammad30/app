import React from 'react';
import { Card, CardContent } from '../ui/card';
import { processSteps } from '../../data/mockData';
import { Button } from '../ui/button';
import { ArrowDown } from 'lucide-react';

const ProcessSection = () => {
  return (
    <section id="how-it-works" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get started with your personalized treatment plan in just four simple steps.
          </p>
        </div>

        <div className="relative">
          {/* Timeline connector for desktop */}
          <div className="hidden lg:block absolute top-24 left-1/2 transform -translate-x-1/2 w-1 bg-gray-200 h-96" />

          <div className="space-y-12 lg:space-y-16">
            {processSteps.map((step, index) => (
              <div key={step.number} className="relative">
                <div className={`flex flex-col lg:flex-row items-center gap-8 ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}>
                  {/* Step Content */}
                  <div className="flex-1">
                    <Card className="border-2 hover:border-blue-200 transition-colors duration-300">
                      <CardContent className="p-8">
                        <div className="flex items-center mb-4">
                          <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg mr-4">
                            {step.number}
                          </div>
                          <h3 className="text-2xl font-bold text-gray-900">
                            {step.title}
                          </h3>
                        </div>
                        <p className="text-gray-600 leading-relaxed">
                          {step.description}
                        </p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Step Image/Visual */}
                  <div className="flex-1">
                    <div className="w-full h-64 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl flex items-center justify-center">
                      <div className="text-6xl font-bold text-blue-200">
                        {step.number}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Arrow connector for mobile */}
                {index < processSteps.length - 1 && (
                  <div className="lg:hidden flex justify-center mt-8">
                    <ArrowDown className="w-6 h-6 text-gray-400" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-16">
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
            Start Your Journey - $299 Consultation
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;