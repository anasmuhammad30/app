import React from 'react';
import { Separator } from '../ui/separator';

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="text-2xl font-bold text-gray-900 mb-4">
              LetsGo<span className="text-blue-600">Medicine</span>
            </div>
            <p className="text-gray-600 mb-4 max-w-md">
              At Lets Go Med, we specialize in health and wellness, offering cutting-edge treatments 
              designed to enhance vitality, performance, and well-being.
            </p>
            <div className="text-sm text-gray-500">
              © 2025 LetsGoMedicine. All rights reserved.
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Services</h3>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#" className="hover:text-blue-600 transition-colors">Hair Restoration</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Sexual Health</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Weight Management</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Testosterone Enhancement</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Peptide Therapy</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Energy Revitalization</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Company</h3>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#" className="hover:text-blue-600 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">How It Works</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Contact Us</a></li>
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-sm text-gray-500 mb-4 md:mb-0">
            Professional medical guidance and personalized treatment plans.
          </div>
          <div className="text-sm text-gray-500">
            FDA-regulated pharmacies • US-sourced ingredients
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;