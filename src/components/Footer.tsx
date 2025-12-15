import React from 'react';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';
export function Footer() {
  return <footer className="bg-gray-50 border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <span className="text-2xl font-bold text-gray-900 tracking-tight block mb-6">
              DentalCare
            </span>
            <p className="text-gray-600 mb-6">
              Providing exceptional dental care with a gentle touch. Your smile
              is our passion.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-sky-500 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-sky-500 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-sky-500 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About Us', 'Services', 'Patient Info', 'Contact'].map(item => <li key={item}>
                    <a href="#" className="text-gray-600 hover:text-sky-500 transition-colors">
                      {item}
                    </a>
                  </li>)}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-6">Services</h4>
            <ul className="space-y-4">
              {['General Dentistry', 'Cosmetic', 'Orthodontics', 'Pediatric', 'Surgery'].map(item => <li key={item}>
                  <a href="#" className="text-gray-600 hover:text-sky-500 transition-colors">
                    {item}
                  </a>
                </li>)}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-600">
                <MapPin className="w-5 h-5 text-sky-500 flex-shrink-0 mt-0.5" />
                <span>
                  123 Medical Center Dr,
                  <br />
                  Suite 200, City, ST 12345
                </span>
              </li>
              <li className="flex items-center gap-3 text-gray-600">
                <Phone className="w-5 h-5 text-sky-500 flex-shrink-0" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-gray-600">
                <Mail className="w-5 h-5 text-sky-500 flex-shrink-0" />
                <span>hello@dentalcare.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} DentalCare Clinic. All rights
            reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-gray-900">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-gray-900">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>;
}