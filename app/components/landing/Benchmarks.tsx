'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

const BENCHMARKS = [
  { id: 1, image: '/works-1.svg', alt: 'Benchmark 1' },
  { id: 2, image: '/works-2.svg', alt: 'Benchmark 2' },
  { id: 3, image: '/works-3.svg', alt: 'Benchmark 3' },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8 }
  },
};

const Benchmarks = () => {
  return (
    <section className="relative z-20 py-24 bg-neutral-50 overflow-hidden">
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
          <div className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-neutral-200 text-sm font-medium text-neutral-600 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
            Benchmarks
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-neutral-900 tracking-tight">
            Industry Benchmarks 
          </h2>
        </motion.div>

        {/* Content - Stacked Images */}
        <div className="flex flex-col gap-12">
          {BENCHMARKS.map((item) => (
            <motion.div
              key={item.id}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              whileHover={{ y: -5, transition: { duration: 0.3 } }}
              className="relative w-full rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 bg-white"
            >
               {/* 
                  Using a generic aspect ratio or just letting the image dictate height. 
                  Since they are "whole images" from Figma, they likely have their own aspect ratios.
                  I'll use w-full and h-auto to respect the SVG's intrinsic size.
               */}
              {/* Desktop Image */}
              <Image
                src={item.image}
                alt={item.alt}
                width={1200}
                height={600}
                className="hidden md:block w-full h-auto object-cover"
              />
              {/* Mobile Image */}
              <Image
                src={item.image.replace('.svg', '-mobile.svg')}
                alt={item.alt}
                width={600}
                height={800}
                className="block md:hidden w-full h-auto object-cover"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benchmarks;
