import React from 'react';
import { motion } from 'framer-motion';
import { Stethoscope, Sparkles, Clock, Shield, Users, Award } from 'lucide-react';
const services = [{
  title: 'General Dentistry',
  description: 'Comprehensive exams, cleanings, and preventative care to keep your smile healthy for life.',
  icon: Stethoscope
}, {
  title: 'Cosmetic Procedures',
  description: 'Transform your smile with whitening, veneers, and bonding tailored to your aesthetic goals.',
  icon: Sparkles
}, {
  title: 'Emergency Care',
  description: 'Same-day appointments available for toothaches, accidents, and urgent dental needs.',
  icon: Clock
}, {
  title: 'Restorative Care',
  description: 'High-quality implants, crowns, and bridges to restore function and confidence.',
  icon: Shield
}, {
  title: 'Family Dentistry',
  description: 'Gentle care for patients of all ages, from toddlers to seniors, in a comfortable setting.',
  icon: Users
}, {
  title: 'Advanced Surgery',
  description: 'Expert oral surgery procedures performed with state-of-the-art technology and sedation.',
  icon: Award
}];
export function Services() {
  return <section className="py-24 bg-white" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.5
        }} className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
            Comprehensive Dental Care
          </motion.h2>
          <motion.p initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.5,
          delay: 0.1
        }} className="text-xl text-gray-600">
            We offer a full range of dental treatments under one roof, using the
            latest technology for your comfort.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => <motion.div key={service.title} initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.5,
          delay: index * 0.1
        }} whileHover={{
          y: -5
        }} className="group p-8 rounded-2xl bg-white border border-gray-100 hover:border-sky-100 hover:shadow-xl transition-all duration-300 cursor-pointer">
              <div className="w-14 h-14 bg-sky-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-sky-500 transition-colors duration-300">
                <service.icon className="w-7 h-7 text-sky-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3 group-hover:text-sky-600 transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>)}
        </div>
      </div>
    </section>;
}