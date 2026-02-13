'use client';

import React from 'react';
import { Button } from '@/app/components/ui/Button';

const Hero = () => {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-screen px-4 pt-32 pb-16 overflow-hidden bg-white">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-100 rounded-full blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-100 rounded-full blur-3xl opacity-30 animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center max-w-5xl mx-auto text-center">
        {/* Main Headline */}
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900 mb-8 leading-tight">
          Experience the <span className="bg-clip-text bg-gradient-to-r text-black">synthetic data</span>
        </h1>

        <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-12">
          Unlock the full potential of your data with our intuitive and powerful platform. Visualize, analyze, and innovate like never before.
        </p>

        {/* <div className="flex flex-col sm:flex-row gap-4 mb-20">
          <Button variant="primary" className="px-8 py-3 text-lg shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30">
            Get Started
          </Button>
          <Button variant="secondary" className="px-8 py-3 text-lg border border-gray-200">
            Learn More
          </Button>
        </div> */}

        {/* Placeholder Animation Box */}
        <div className="w-full max-w-4xl h-64 md:h-20 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl border border-gray-200 shadow-xl flex items-center justify-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] dark:bg-grid-slate-700/25 dark:[mask-image:linear-gradient(0deg,rgba(255,255,255,0.1),rgba(255,255,255,0.5))]"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
