'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

const HowItWorks = () => {
  return (
    <section className="relative z-20 py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-50 border border-neutral-200 text-sm font-medium text-neutral-600 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
            Model Showcase
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-neutral-900 tracking-tight">
            How Genuity Works
          </h2>
        </motion.div>

        {/* Diagram */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative w-full md:aspect-2/1 min-h-0 md:min-h-[400px] flex items-center justify-center mt-8 md:mt-0"
        >
             {/* Using standard img for SVG to avoid Next.js Image dimension enforcement issues if aspect ratio isn't perfectly known, 
                but Image is better for performance. I'll use Image with generic fill for responsiveness. */}
            {/* Desktop Diagram */}
            <Image 
                src="/landing-flowchart.svg" 
                alt="How Genuity Works Diagram" 
                width={1200}
                height={600}
                className="hidden md:block w-full h-auto object-contain"
                priority={false}
            />

            {/* Mobile Diagram */}
            <Image 
                src="/landing-flowchart-mobile.png" 
                alt="How Genuity Works Diagram Mobile" 
                width={600}
                height={800}
                className="block md:hidden w-full h-auto object-contain"
                priority={false}
            />
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
