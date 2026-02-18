'use client';

import { motion } from 'motion/react';
import Header from '@/app/components/layout/Header';
import Footer from '@/app/components/layout/Footer';
import { SOLUTIONS_DATA } from '@/app/data/solutions';

const SolutionsPage = () => {
  const { hero, enterprises, developers, researchers } = SOLUTIONS_DATA;

  // Animation variants for stagger
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-50 border border-neutral-200 text-sm font-medium text-neutral-600">
               <span className="w-2 h-2 rounded-full bg-blue-600"></span>
               {hero.badge}
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 tracking-tight mb-6 leading-tight">
              {hero.title}
            </h1>
            <p className="text-xl text-neutral-600 leading-relaxed max-w-2xl">
              {hero.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Enterprises Section */}
      <section className="py-16 px-4 bg-neutral-50/50">
        <div className="max-w-7xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-neutral-900 mb-8"
          >
            {enterprises.title}
          </motion.h2>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {enterprises.items.map((item) => (
              <motion.div key={item.id} variants={itemVariants} className="bg-white p-8 rounded-2xl border border-neutral-100 hover:shadow-lg transition-shadow duration-300">
                <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 mb-6">
                  <item.icon size={20} />
                </div>
                <h3 className="text-lg font-bold text-neutral-900 mb-3">{item.title}</h3>
                <p className="text-neutral-500 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Developers Section */}
      <section className="py-16 px-4 bg-blue-50/30">
         <div className="max-w-7xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-neutral-900 mb-8"
          >
            {developers.title}
          </motion.h2>

          <motion.div 
             variants={containerVariants}
             initial="hidden"
             whileInView="visible"
             viewport={{ once: true, margin: "-50px" }}
             className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6"
          >
            {developers.items.map((item) => (
               <motion.div key={item.id} variants={itemVariants} className="bg-white p-8 rounded-2xl border border-neutral-100 hover:shadow-lg transition-shadow duration-300">
                <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 mb-6">
                  <item.icon size={20} />
                </div>
                <h3 className="text-lg font-bold text-neutral-900 mb-3">{item.title}</h3>
                <p className="text-neutral-500 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
          
          {/* Full Width Card */}
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }}
             className="bg-white p-8 rounded-2xl border border-neutral-100 hover:shadow-lg transition-shadow duration-300"
          >
             <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 mb-6">
                  <developers.fullWidthItem.icon size={20} />
            </div>
            <h3 className="text-lg font-bold text-neutral-900 mb-3">{developers.fullWidthItem.title}</h3>
            <p className="text-neutral-500 text-sm leading-relaxed max-w-3xl">{developers.fullWidthItem.description}</p>
          </motion.div>

        </div>
      </section>

      {/* Researchers Section */}
      <section className="py-16 px-4 bg-white mb-24">
        <div className="max-w-7xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-neutral-900 mb-8"
          >
            {researchers.title}
          </motion.h2>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {researchers.items.map((item) => (
              <motion.div key={item.id} variants={itemVariants} className="bg-white p-8 rounded-2xl border border-neutral-200 hover:shadow-lg transition-shadow duration-300">
                <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 mb-6">
                  <item.icon size={20} />
                </div>
                <h3 className="text-lg font-bold text-neutral-900 mb-3">{item.title}</h3>
                <p className="text-neutral-500 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default SolutionsPage;
