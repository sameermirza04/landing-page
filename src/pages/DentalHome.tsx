import React from 'react';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { Services } from '../components/Services';
import { Footer } from '../components/Footer';
export function DentalHome() {
  return <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-sky-100 selection:text-sky-900">
      <Header />
      <main>
        <Hero />
        <Services />

        {/* Simple CTA Section */}
        <section className="py-24 bg-sky-50">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Ready to brighten your smile?
            </h2>
            <p className="text-xl text-gray-600 mb-10">
              Book your appointment today and experience the difference of
              compassionate, modern dental care.
            </p>
            <button className="bg-sky-500 hover:bg-sky-600 text-white px-8 py-4 rounded-lg text-lg font-semibold shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
              Book Appointment Now
            </button>
          </div>
        </section>
      </main>
      <Footer />
    </div>;
}