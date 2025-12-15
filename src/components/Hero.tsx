import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Camera, CheckCircle2 } from 'lucide-react';
export function Hero() {
  return <section className="relative overflow-hidden bg-white pt-16 pb-24 lg:pt-32 lg:pb-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Left Content */}
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6,
          ease: 'easeOut'
        }}>
            <div className="inline-flex items-center space-x-2 bg-sky-50 rounded-full px-4 py-1.5 mb-8">
              <span className="flex h-2 w-2 rounded-full bg-sky-500"></span>
              <span className="text-sm font-medium text-sky-700">
                Accepting New Patients
              </span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 tracking-tight leading-[1.1] mb-6">
              Your Smile, <br />
              <span className="text-sky-500">Our Priority</span>
            </h1>

            <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-lg">
              Experience modern dentistry with a gentle touch. We combine
              advanced technology with compassionate care for your best smile.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button className="inline-flex justify-center items-center px-8 py-4 bg-sky-500 hover:bg-sky-600 text-white font-semibold rounded-lg transition-all shadow-sm hover:shadow-md group">
                Schedule Visit
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="inline-flex justify-center items-center px-8 py-4 bg-white border border-gray-200 hover:border-gray-300 text-gray-700 font-semibold rounded-lg transition-colors">
                Learn More
              </button>
            </div>

            <div className="flex items-center gap-6 text-sm text-gray-500 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-sky-500" />
                <span>Insurance Accepted</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-sky-500" />
                <span>Emergency Care</span>
              </div>
            </div>
          </motion.div>

          {/* Right Image Placeholder */}
          <motion.div initial={{
          opacity: 0,
          scale: 0.95
        }} animate={{
          opacity: 1,
          scale: 1
        }} transition={{
          duration: 0.8,
          delay: 0.2,
          ease: 'easeOut'
        }} className="relative">
            <div className="aspect-square rounded-2xl bg-gray-100 overflow-hidden relative shadow-2xl">
              {/* Decorative elements */}
              <div className="absolute inset-0 bg-gradient-to-tr from-gray-200/50 to-transparent" />

              {/* Placeholder Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400">
                <Camera className="h-16 w-16 mb-4 opacity-50" />
                <span className="text-lg font-medium">
                  Professional Dental Photography
                </span>
                <span className="text-sm mt-2 opacity-75">1200 x 1200px</span>
              </div>

              {/* Floating Badge */}
              <motion.div initial={{
              y: 20,
              opacity: 0
            }} animate={{
              y: 0,
              opacity: 1
            }} transition={{
              delay: 1,
              duration: 0.5
            }} className="absolute bottom-8 left-8 bg-white p-4 rounded-xl shadow-lg flex items-center gap-4 max-w-xs">
                <div className="h-12 w-12 bg-sky-100 rounded-full flex items-center justify-center text-sky-600 font-bold">
                  4.9
                </div>
                <div>
                  <p className="font-bold text-gray-900">Top Rated Clinic</p>
                  <p className="text-xs text-gray-500">Based on 500+ reviews</p>
                </div>
              </motion.div>
            </div>

            {/* Background decorative blob */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-sky-50/50 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>;
}