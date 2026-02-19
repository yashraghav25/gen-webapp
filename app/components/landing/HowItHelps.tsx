'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';
import { Shield, Wrench } from 'lucide-react';

const TABS = [
  {
    id: 'privacy',
    label: 'Privacy & Compliance Side',
    icon: Shield,
    image: '/help-1.svg',
  },
  {
    id: 'utility',
    label: 'Utility side',
    icon: Wrench,
    image: '/help-2.svg',
  },
];

const TAB_DURATION = 8000; // 8s

const HowItHelps = () => {
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % TABS.length);
    }, TAB_DURATION);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative z-20 py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col items-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-neutral-900 tracking-tight mb-8">
            How It Helps
          </h2>

          {/* Tabs */}
          <div className="flex flex-nowrap md:flex-wrap overflow-x-auto md:overflow-visible justify-start md:justify-center gap-4 md:gap-8 border-b border-neutral-200 w-full max-w-2xl px-4 md:px-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {TABS.map((tab, index) => {
              const Icon = tab.icon;
              const isActive = index === activeTab;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(index)}
                  className={`relative pb-4 px-4 shrink-0 flex items-center justify-center gap-2 text-sm font-medium transition-colors duration-300 min-w-[60%] md:min-w-0 ${
                    isActive ? 'text-blue-600' : 'text-neutral-500 hover:text-neutral-700'
                  }`}
                >
                  <Icon size={18} />
                  <span className="whitespace-nowrap">{tab.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeHelpTab"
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
        </motion.div>

        {/* Content Content */}
        <div className="w-full max-w-5xl relative min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 flex items-center justify-center p-4"
            >
               {/* Desktop Image */}
               <Image
                  src={TABS[activeTab].image}
                  alt={TABS[activeTab].label}
                  width={1000}
                  height={500}
                  className="hidden md:block w-full h-full object-contain"
                  priority
               />
               {/* Mobile Image */}
               <Image
                  src={TABS[activeTab].image.replace('.svg', '-mobile.svg')}
                  alt={TABS[activeTab].label}
                  width={600}
                  height={800}
                  className="block md:hidden w-full h-full object-contain"
                  priority
               />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default HowItHelps;
