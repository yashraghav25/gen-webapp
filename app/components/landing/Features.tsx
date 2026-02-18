'use client';

import { motion } from 'motion/react';

const Features = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, amount: 0.3 }}
      className="relative z-10 flex flex-col items-center justify-center min-h-screen bg-neutral-950 text-white px-4 py-16"
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Seamless Integration
        </h2>
        <p className="text-lg md:text-xl text-neutral-400 mb-12">
          Unlock the power of synthetic data with our cutting-edge platform.
          Designed for scalability, built for performance.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
                { title: "High Fidelity", desc: "Generate realistic data that mirrors real-world distributions." },
                { title: "Scalable", desc: "Produce millions of rows in seconds with our optimized engine." },
                { title: "Secure", desc: "Privacy-first architecture ensuring your data remains yours." }
            ].map((feature, index) => (
                <div key={index} className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800">
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-neutral-400">{feature.desc}</p>
                </div>
            ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Features;
