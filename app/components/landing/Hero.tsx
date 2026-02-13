'use client';

import React from 'react';
import { Button } from '@/app/components/ui/Button';
import SyntheticDataAnimation from './SyntheticDataAnimation';

const Hero = () => {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-screen px-4 pt-32 pb-16 overflow-hidden bg-white">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-100 rounded-full blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-green-100 rounded-full blur-3xl opacity-30 animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center max-w-6xl mx-auto text-center w-full">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900 mb-8 leading-tight">
          Experience the <span className="bg-clip-text bg-gradient-to-r text-black">synthetic data</span>
        </h1>

        {/* Animation Component */}
        <div className="w-full max-w-5xl mx-auto">
          <SyntheticDataAnimation />
        </div>
      </div>
    </section>
  );
};

export default Hero;
