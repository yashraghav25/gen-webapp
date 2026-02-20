'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { MarkdownModal } from '@/app/components/ui/MarkdownModal';
// Removed lucide-react imports for specialized brand icons

const Footer = () => {
  const router = useRouter();
  const [activeModal, setActiveModal] = useState<'privacy' | 'terms' | null>(null);

  return (
    <>
      <footer className="relative bg-black text-white pt-20 pb-0 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8 mb-24">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12">
            
            {/* Left Column */}
            <div className="flex flex-col gap-8 max-w-sm">
              {/* Logo */}
              <div className="flex items-center gap-2">
                   <Image 
                      src="/genuity-without-favicon.svg" 
                      alt="Genuity" 
                      width={120} 
                      height={40} 
                      className="h-8 w-auto invert brightness-0 filter" 
                   />
              </div>
              
              <p className="text-neutral-500 text-sm">
                Genuity IO Pvt. Ltd, 2025
              </p>

              <div className="flex items-center gap-4">
                <button className="px-6 py-2 bg-white text-black font-medium rounded-lg hover:bg-neutral-200 transition-colors text-sm hover:cursor-pointer"
                onClick={() => router.push('/contact-us')}>
                  Contact
                </button>
                
                <div className="flex items-center gap-3">
                  <Link href="https://www.linkedin.com/company/genuity-io" className="p-2 border border-neutral-800 rounded-lg hover:bg-neutral-900 transition-colors group" aria-label="LinkedIn">
                     <svg className="w-[18px] h-[18px] text-neutral-400 group-hover:text-white transition-colors" role="img" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><title>LinkedIn</title><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                  </Link>
                  <Link href="https://www.instagram.com/genuity.io/" className="p-2 border border-neutral-800 rounded-lg hover:bg-neutral-900 transition-colors group" aria-label="Instagram">
                     <svg className="w-[18px] h-[18px] text-neutral-400 group-hover:text-white transition-colors" role="img" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><title>Instagram</title><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                  </Link>
                  <Link href="https://x.com/GenuityIO" className="p-2 border border-neutral-800 rounded-lg hover:bg-neutral-900 transition-colors group" aria-label="X">
                     <svg className="w-[18px] h-[18px] text-neutral-400 group-hover:text-white transition-colors" role="img" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><title>X</title><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Column - COMPANY Links */}
            <div className="flex flex-col gap-4">
              <h4 className="text-sm font-semibold tracking-wider text-neutral-400 uppercase">
                Company
              </h4>
              <button 
                onClick={() => setActiveModal('privacy')} 
                className="text-neutral-400 hover:text-white transition-colors text-sm text-left"
              >
                Privacy policy
              </button>
              <button 
                onClick={() => setActiveModal('terms')} 
                className="text-neutral-400 hover:text-white transition-colors text-sm text-left"
              >
                Terms of service
              </button>
            </div>
          </div>
        </div>

        {/* Big Animated Logo at Bottom */}
        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full flex justify-center items-end"
        >
           <Image 
              src="/genuity-big-logo.svg"
              alt="Genuity"
              width={1200}
              height={400}
              className="w-full h-auto object-cover md:object-contain" 
           />
        </motion.div>
      </footer>

      <MarkdownModal 
        isOpen={activeModal === 'privacy'} 
        onClose={() => setActiveModal(null)}
        title="Privacy Policy"
        fileName="api/legal?doc=privacy"
      />
      
      <MarkdownModal 
        isOpen={activeModal === 'terms'} 
        onClose={() => setActiveModal(null)}
        title="Terms of Service"
        fileName="api/legal?doc=terms"
      />
    </>
  );
};

export default Footer;

