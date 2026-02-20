'use client';

import { motion } from 'motion/react';
import Header from '@/app/components/layout/Header';
import Footer from '@/app/components/layout/Footer';
import { ABOUT_DATA } from '@/app/data/about';
import Link from 'next/link';
import Image from 'next/image';

const AboutPage = () => {
  const { 
    hero, 
    mission,  
    product, 
    metrics, 
    help, 
  } = ABOUT_DATA;

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* HERO SECTION */}
      <section className="pt-32 pb-20 px-4 md:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <motion.h1 
            initial="hidden" 
            animate="visible" 
            variants={fadeIn}
            className="text-5xl md:text-7xl font-bold text-neutral-900 tracking-tight mb-8 leading-tight"
          >
            {hero.heading}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-xl md:text-2xl text-neutral-600 max-w-3xl mx-auto mb-8 leading-relaxed"
          >
            {hero.subheading}
          </motion.p>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-lg text-neutral-500 max-w-2xl mx-auto mb-12"
          >
            {hero.supportingParagraph}
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="https://vulpix.genuitydata.com">
              <button className="px-8 py-3 bg-blue-600 text-white font-medium rounded-full hover:bg-blue-700 transition-colors hover:cursor-pointer">
                {hero.cta.primary}
              </button>
            </Link>
            <Link href="/contact-us">
            <button className="px-8 py-3 bg-white text-neutral-900 border border-neutral-200 font-medium rounded-full hover:bg-neutral-50 transition-colors hover:cursor-pointer">
              {hero.cta.secondary}
            </button></Link>
          </motion.div>
        </div>
      </section>

      {/* MISSION SECTION (Dark Card) */}
      <section className="py-16 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-black text-white p-8 md:p-16 rounded-3xl overflow-hidden relative"
          >
            <div className="relative z-10 max-w-4xl">
              <h2 className="text-3xl font-bold mb-8 text-neutral-200">{mission.title}</h2>
              <div className="space-y-6 text-lg md:text-xl text-neutral-300 leading-relaxed font-light">
                {mission.body.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
              <p className="mt-12 text-2xl font-semibold text-white">
                {mission.closing}
              </p>
            </div>
            {/* Abstract Background Decoration */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-900/20 blur-[100px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-900/20 blur-[80px] rounded-full pointer-events-none" />
          </motion.div>
        </div>
      </section>

      {/* THE PROBLEM SECTION */}
      {/* <section className="py-20 px-4 md:px-8 bg-neutral-50">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl mb-16">
            <motion.h2 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="text-4xl font-bold text-neutral-900 mb-6"
            >
              {problem.heading}
            </motion.h2>
            <p className="text-xl text-neutral-600">{problem.description}</p>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16"
          >
            {problem.cards.map((card, index) => (
              <motion.div 
                key={index} 
                variants={fadeIn}
                className="bg-white p-8 rounded-2xl border border-neutral-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center text-red-500 mb-6">
                  <card.icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-3">{card.title}</h3>
                <p className="text-neutral-500 leading-relaxed">{card.description}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.blockquote 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-2xl md:text-3xl font-medium text-neutral-800 italic border-l-4 border-blue-600 pl-6 py-2 max-w-4xl mx-auto bg-white p-8 rounded-r-xl shadow-sm"
          >
            {problem.quote}
          </motion.blockquote>
        </div>
      </section> */}

      {/* WHY NOW SECTION */}
      {/* <section className="py-20 px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
             initial={{ opacity: 0 }} 
             whileInView={{ opacity: 1 }} 
             viewport={{ once: true }}
             className="text-3xl font-bold mb-8"
          >
            {whyNow.heading}
          </motion.h2>
          <div className="space-y-6 text-lg text-neutral-600 leading-relaxed">
            {whyNow.paragraphs.map((para, i) => (
              <motion.p 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                {para}
              </motion.p>
            ))}
          </div>
        </div>
      </section> */}

      {/* PRODUCT INTRO SECTION */}
      <section className="py-20 px-4 md:px-8 bg-blue-50/50 border-y border-blue-100/50">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <motion.div 
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
            >
              <span className="text-blue-600 font-semibold tracking-wide uppercase text-sm mb-2 block">Product</span>
              <h2 className="text-4xl font-bold text-neutral-900 mb-4">{product.heading}</h2>
              <p className="text-2xl text-blue-800 font-medium mb-8">{product.tagline}</p>
              <div className="space-y-4 text-neutral-600">
                {product.description.map((desc, i) => (
                  <p key={i}>{desc}</p>
                ))}
              </div>
            </motion.div>
          </div>
          {/* Placeholder for Product Visual */}
          <div className="flex-1 w-full flex justify-center">
             <div className="w-full relative shadow-xl rounded-2xl overflow-hidden border border-neutral-100">
                <Image 
                  src="/vulpix-ui-visual.png" 
                  alt="Vulpix Platform UI" 
                  width={800} 
                  height={600}
                  className="w-full h-auto object-cover"
                />
             </div>
          </div>
        </div>
      </section>

      {/* VULPIX FEATURES SECTION */}
      {/* <section className="py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((feature, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="space-y-6"
            >
              <h3 className="text-xl font-bold text-neutral-900 border-b border-neutral-100 pb-4">
                {feature.title}
              </h3>
              <ul className="space-y-3">
                {feature.items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-neutral-600 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section> */}

      {/* METRICS SECTION */}
      <section className="py-20 px-4 md:px-8 bg-black text-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-16">{metrics.heading}</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {metrics.items.map((metric, index) => (
              <motion.div 
                 key={index}
                 initial={{ opacity: 0, scale: 0.9 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 viewport={{ once: true }}
                 transition={{ delay: index * 0.1 }}
                 className="p-6"
              >
                <div className="text-4xl md:text-5xl font-bold text-blue-400 mb-2">{metric.value}</div>
                <div className="text-sm text-neutral-400 font-medium">{metric.label}</div>
              </motion.div>
            ))}
          </div>
          <p className="text-neutral-500 text-sm tracking-wide uppercase">{metrics.supporting}</p>
        </div>
      </section>

       {/* HOW WE HELP SECTION */}
       <section className="py-20 px-4 md:px-8 bg-neutral-50">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-16">
          <div className="flex-1">
            <h2 className="text-3xl font-bold mb-6">{help.heading}</h2>
            <p className="text-lg text-neutral-600 mb-8">{help.description}</p>
          </div>
          <div className="flex-1">
             <ul className="space-y-4">
               {help.points.map((point, i) => (
                 <motion.li 
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-4 p-4 bg-white rounded-xl border border-neutral-100 shadow-sm"
                 >
                   <span className="text-blue-500 text-xl">✓</span>
                   <span className="text-neutral-700 font-medium">{point}</span>
                 </motion.li>
               ))}
             </ul>
          </div>
        </div>
      </section>

      {/* PARTNERS SECTION */}
      {/* <section className="py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">{partners.heading}</h2>
          <p className="text-lg text-neutral-600 mb-4 max-w-2xl mx-auto">{partners.description}</p>
          <p className="text-sm text-blue-600 font-medium mb-12 bg-blue-50 inline-block px-4 py-1 rounded-full">{partners.oneLiner}</p>
           */}
          {/* <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-70 grayscale">
            {partners.logos.map((logo, index) => (
              <span key={index} className="text-2xl font-bold text-neutral-400 hover:text-neutral-600 transition-colors cursor-default">
                {logo}
              </span>
            ))}
          </div> */}
        {/* </div>
      </section> */}

      {/* VALUES SECTION */}
      {/* <section className="py-20 px-4 md:px-8 bg-neutral-900 text-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-16 text-center">{values.heading}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.items.map((value, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 border border-neutral-800 rounded-2xl hover:border-neutral-700 transition-colors bg-neutral-900/50"
              >
                <div className="w-12 h-12 bg-neutral-800 rounded-xl flex items-center justify-center text-blue-400 mb-6">
                  <value.icon size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section> */}

      {/* PRESS RELEASE SECTION */}
      <section className="py-20 px-4 md:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <span className="text-blue-600 font-semibold tracking-wide uppercase text-sm mb-2 block">Press</span>
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 tracking-tight mb-4">
              Press Release
            </h2>
            {/* <p className="text-lg text-neutral-500 max-w-2xl">
              Genuity in the news — industry recognition and coverage of our synthetic data platform.
            </p> */}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full rounded-3xl overflow-hidden border border-neutral-200 shadow-lg hover:shadow-xl transition-shadow duration-300"
          >
            <Image
              src="/press-release.jpeg"
              alt="Genuity Press Release"
              width={1200}
              height={675}
              className="w-full h-auto object-cover"
              priority={false}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mt-8 flex justify-center md:justify-center"
          >
            <Link href="https://www.iitg.ac.in/iitg_press_details?p=205/iit-guwahati-startup-engages-2-000-students-across-23-iits-at-inter-iit-tech-meet" target="_blank" rel="noopener noreferrer">
              <button className="px-8 py-3 bg-blue-600 text-white font-medium rounded-full hover:bg-blue-700 transition-colors hover:cursor-pointer flex items-center gap-2">
                View More
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default AboutPage;
