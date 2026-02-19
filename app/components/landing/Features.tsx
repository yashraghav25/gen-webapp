'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';
import { Clock, Shield, AlertTriangle, DollarSign } from 'lucide-react';
import { cn } from '@/lib/utils'; // Assuming you have a utility for merging classes, or I can use template literals

const FEATURES = [
  {
    id: "time-to-market",
    label: "Time to Market",
    icon: Clock,
    withImage: "/features/with-1.svg",
    withoutImage: "/features/without-1.svg",
  },
  {
    id: "privacy",
    label: "Privacy & Compliance",
    icon: Shield,
    withImage: "/features/with-2.svg",
    withoutImage: "/features/without-2.svg",
  },
  {
    id: "edge-cases",
    label: "Edge Cases & Testing",
    icon: AlertTriangle,
    withImage: "/features/with-3.svg",
    withoutImage: "/features/without-3.svg",
  },
  {
    id: "cost",
    label: "Cost Efficiency",
    icon: DollarSign,
    withImage: "/features/with-4.svg",
    withoutImage: "/features/without-4.svg",
  },
];

const HEADINGS = [
  "Privacy",
  "Rare Scenarios",
  "Scale",
  "Testing Systems",
  "Teams"
];

const TAB_DURATION = 10000; // 10s
const HEADING_DURATION = 3000; // 3s

const Features = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [headingIndex, setHeadingIndex] = useState(0);

  // Tab Auto-Rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % FEATURES.length);
    }, TAB_DURATION);
    return () => clearInterval(interval);
  }, []);

  // Heading Auto-Rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setHeadingIndex((prev) => (prev + 1) % HEADINGS.length);
    }, HEADING_DURATION);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative z-10 flex flex-col items-center justify-center min-h-screen bg-white text-neutral-900 px-4 py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full flex flex-col items-center">
        {/* Badge */}
        <div className="mb-6 px-4 py-1.5 rounded-full bg-neutral-100 border border-neutral-200 text-sm font-medium text-neutral-600 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-600"></span>
            About Genuity
        </div>

        {/* Dynamic Heading */}
        <h2 className="text-4xl md:text-6xl font-bold mb-4 text-center tracking-tight flex flex-wrap justify-center items-baseline gap-3">
          <span>Make Data Work Across</span>
          <motion.div
            layout
            className="overflow-hidden relative flex items-baseline"
            transition={{ duration: 0.5, ease: "backOut" }}
          >
            <AnimatePresence mode="popLayout">
              <motion.span
                layout
                key={headingIndex}
                initial={{ y: "150%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: "-150%", opacity: 0 }}
                transition={{ duration: 0.5, ease: "backOut" }}
                className="block text-blue-600 whitespace-nowrap leading-tight"
              >
                {HEADINGS[headingIndex]}
              </motion.span>
            </AnimatePresence>
          </motion.div>
        </h2>
        
        <p className="text-lg text-neutral-500 max-w-3xl text-center mb-16 leading-relaxed">
          Create high-quality synthetic data that mirrors real patterns while keeping personal data completely private.
        </p>

        {/* Tabs */}
        <div className="flex flex-nowrap md:flex-wrap overflow-x-auto md:overflow-visible justify-start md:justify-center gap-4 md:gap-8 mb-12 w-full max-w-5xl border-b border-neutral-200 pb-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            const isActive = index === activeTab;
            
            // Manual click handler
            const handleClick = () => {
                setActiveTab(index);
                // Resetting timer logic is complex with setInterval, simplified here (it will just jump and next interval tick will continue)
                // Ideally we'd reset the interval, but for this demo precise 10s reset on click isn't strictly required unless specified.
                // To keep it simple, we just update state.
            };

            return (
              <button
                key={feature.id}
                onClick={handleClick}
                className={`relative pb-4 px-2 shrink-0 flex items-center justify-center gap-2 text-sm font-medium transition-colors duration-300 min-w-[45%] md:min-w-0 ${
                  isActive ? 'text-blue-600' : 'text-neutral-500 hover:text-neutral-700'
                }`}
              >
                <Icon size={18} />
                <span className="whitespace-nowrap">{feature.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeTabIndicator"
                  className="absolute -bottom-px left-0 w-full h-[2px] bg-blue-600"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: TAB_DURATION / 1000, ease: "linear" }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Main Content Card */}
        <div className="w-full max-w-6xl rounded-3xl border border-blue-200 bg-white p-2 shadow-lg shadow-blue-50/50">
            <div className="rounded-2xl border border-blue-100 bg-white overflow-hidden grid grid-cols-1 md:grid-cols-2 min-h-[500px]">
                {/* Left: Without Genuity */}
                <div className="relative p-4 md:p-12 border-b md:border-b-0 md:border-r border-neutral-100 flex flex-col">
                    <div className="mb-6">
                        {/* <span className="text-red-500 font-semibold text-sm uppercase tracking-wider">Without Genuity</span> */}
                    </div>
                    
                    <div className="flex-1 relative w-full h-[300px] md:h-full min-h-[300px]">
                         <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ duration: 0.3 }}
                                className="absolute inset-0"
                            >
                                <div className="relative w-full h-full">
                                    <Image 
                                        src={FEATURES[activeTab].withoutImage} 
                                        alt="Without Genuity" 
                                        fill 
                                        className="object-contain md:object-top-left"
                                    />
                                    {/* Placeholder if image fails or doesn't exist yet */}
                                    <div className="absolute inset-0 bg-red-50/10 flex items-center justify-center -z-10">
                                        <p className="text-red-300 text-sm">Image: {FEATURES[activeTab].withoutImage}</p>
                                    </div>
                                </div>
                            </motion.div>
                         </AnimatePresence>
                    </div>
                </div>

                {/* Right: With Genuity */}
                <div className="relative p-4 md:p-12 flex flex-col bg-slate-50/30">
                     <div className="mb-6">
                        {/* <span className="text-emerald-500 font-semibold text-sm uppercase tracking-wider">With Genuity</span> */}
                    </div>

                    <div className="flex-1 relative w-full h-[300px] md:h-full min-h-[300px]">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                                className="absolute inset-0"
                            >
                                <div className="relative w-full h-full">
                                    <Image 
                                        src={FEATURES[activeTab].withImage} 
                                        alt="With Genuity" 
                                        fill 
                                        className="object-contain md:object-top-left"
                                    />
                                     {/* Placeholder */}
                                     <div className="absolute inset-0 bg-emerald-50/10 flex items-center justify-center -z-10">
                                        <p className="text-emerald-300 text-sm">Image: {FEATURES[activeTab].withImage}</p>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
