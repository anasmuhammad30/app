import React from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Link } from 'react-router-dom';
import { processSteps } from '../data/mockData';
import { ArrowDown, ArrowRight } from 'lucide-react';

const HowItWorksPage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            How It Works
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Get started with your personalized treatment plan in just four simple steps. 
            Our streamlined process makes it easy to access quality healthcare from the comfort of your home.
          </p>
          <Link to="/services">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              Get Started Today
            </Button>
          </Link>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            {/* Timeline connector for desktop */}
            <div className="hidden lg:block absolute top-24 left-1/2 transform -translate-x-1/2 w-1 bg-gray-200" style={{height: '800px'}} />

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
                          <p className="text-gray-600 leading-relaxed text-lg">
                            {step.description}
                          </p>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Step Visual */}
                    <div className="flex-1">
                      <div className="w-full h-64 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-6xl font-bold text-blue-200 mb-4">
                            {step.number}
                          </div>
                          <div className="text-blue-600 font-medium">
                            {step.title}
                          </div>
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
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              What to Expect
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our comprehensive approach ensures you receive the best possible care throughout your treatment journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-2 hover:border-blue-200 transition-colors">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Thorough Medical Review
                </h3>
                <p className="text-gray-600 mb-4">
                  Our licensed healthcare providers will carefully review your medical history, symptoms, and health goals.
                </p>
                <div className="flex items-center text-blue-600">
                  <ArrowRight size={16} className="mr-2" />
                  <span className="text-sm font-medium">Professional assessment</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-blue-200 transition-colors">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Personalized Treatment Plan
                </h3>
                <p className="text-gray-600 mb-4">
                  Receive a customized treatment plan designed specifically for your unique health needs and objectives.
                </p>
                <div className="flex items-center text-blue-600">
                  <ArrowRight size={16} className="mr-2" />
                  <span className="text-sm font-medium">Tailored approach</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-blue-200 transition-colors">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Ongoing Support & Monitoring
                </h3>
                <p className="text-gray-600 mb-4">
                  Benefit from continuous support and regular check-ins to ensure your treatment is working effectively.
                </p>
                <div className="flex items-center text-blue-600">
                  <ArrowRight size={16} className="mr-2" />
                  <span className="text-sm font-medium">Continuous care</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Treatment Timeline
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Here's what you can expect in terms of timeline and results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Week 1
              </h3>
              <p className="text-gray-600">
                Complete consultation, receive treatment plan, and begin your personalized program.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-blue-600">4</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Week 4
              </h3>
              <p className="text-gray-600">
                Many patients begin to notice initial improvements in energy, vitality, and overall well-being.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-blue-600">12</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Week 12
              </h3>
              <p className="text-gray-600">
                Experience significant improvements and optimization of your treatment for best results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Take the first step towards better health today. Our process is simple, discreet, and effective.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/services">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-3">
                Start My Treatment - $299 Consultation
              </Button>
            </Link>
            <Link to="/faq">
              <Button 
                variant="outline" 
                size="lg" 
                className="border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-3"
              >
                Have Questions? View FAQ
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HowItWorksPage;