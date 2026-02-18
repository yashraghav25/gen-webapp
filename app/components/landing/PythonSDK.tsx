'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react'; // Icons for the bottom cards
import AnimatedCodeBlock from './AnimatedCodeBlock';

const PythonSDK = () => {
    const codeSnippet = `pip install genuity==1.0.0

import genuity

genuity.activate_license("YOUR_LICENSE_KEY")`;

  return (
    <section className="relative z-20 py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Main Section Header */}
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
        >
             <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 tracking-tight mb-6">
                The Genuity Python SDK
            </h2>
        </motion.div>


        {/* Top Row: Install Info & Code */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center mb-24">
            {/* Left: Text Content */}
            <motion.div
                 initial={{ opacity: 0, x: -20 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.6 }}
            >
                <h3 className="text-2xl font-bold text-neutral-900 mb-4">
                    Install & Activate
                </h3>
                <p className="text-lg text-neutral-600 mb-8 leading-relaxed">
                    Install Genuity and activate your license to get started. 
                    Run Genuity directly inside your environment to prepare, protect, and generate high-utility datasets.
                </p>
                <Link 
                    href="/docs" 
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-blue-200 text-blue-600 font-medium hover:bg-blue-50 transition-colors"
                >
                    View Docs
                    <ArrowUpRight size={18} />
                </Link>
            </motion.div>

            {/* Right: Code Block */}
            <motion.div
                 initial={{ opacity: 0, x: 20 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.6, delay: 0.2 }}
                 className="w-full"
            >
                <AnimatedCodeBlock code={codeSnippet} delay={500} />
            </motion.div>
        </div>


        {/* Bottom Row: Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Card 1 */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="group relative p-8 rounded-3xl border border-neutral-200 bg-white hover:shadow-xl transition-all duration-300"
            >
                <div className="mb-8 w-full h-48 relative flex items-center justify-center">
                    <Image 
                        src="/python-sdk-1.svg"
                        alt="Runs where your data lives illustration"
                        width={400} 
                        height={200}
                        className="w-full h-full object-contain object-left" 
                    />
                </div>
                
                <h3 className="text-xl font-bold text-neutral-900 mb-3">
                    Runs where your data lives
                </h3>
                <p className="text-neutral-500 leading-relaxed">
                    Run Genuity locally or on-prem with full control over training, generation, and exports. 
                    No raw data leaves your infrastructure, and every step remains auditable.
                </p>
            </motion.div>

            {/* Card 2 */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="group relative p-8 rounded-3xl border border-neutral-200 bg-white hover:shadow-xl transition-all duration-300"
            >
                 <div className="mb-8 w-full h-48 relative flex items-center justify-center">
                    <Image 
                        src="/python-sdk-2.svg" 
                        alt="One SDK workflow illustration"
                        width={400} 
                        height={200}
                        className="w-full h-full object-contain object-left"
                    />
                </div>

                <h3 className="text-xl font-bold text-neutral-900 mb-3">
                    One SDK, end-to-end workflows
                </h3>
                <p className="text-neutral-500 leading-relaxed">
                    Use a single Python SDK across preprocessing, privacy checks, generation, and evaluation.
                    Export datasets, reports, and artifacts directly into downstream systems.
                </p>
            </motion.div>
        </div>

      </div>
    </section>
  );
};

export default PythonSDK;
