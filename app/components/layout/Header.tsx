'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

const Header = () => {
  const router = useRouter();
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="flex items-center gap-2">
        {/* Logo Placeholder - replaced with actual logo when available */}
        <div className="flex items-center gap-2 font-bold text-xl tracking-tight text-gray-900 hover:cursor-pointer">
          <Image src="/genuity-logo.png" alt="Logo" width={120} height={40} onClick={() => router.push('/')} />
        </div>
      </div>

      <nav className="hidden md:flex items-center gap-8">
        <Link href="/solutions" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
          Solutions
        </Link>
        <Link href="/docs" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
          Docs
        </Link>
        <Link href="/about-us" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
          About Us
        </Link>
        
        <Link href="https://vulpix.genuitydata.com" className="ml-4">
          <button className="px-5 py-2 rounded-full bg-[#5D5FEF] hover:bg-[#4B4DDF] text-white text-sm font-medium transition-colors flex items-center gap-1">
            Try Vulpix
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-4 w-4" 
              viewBox="0 0 20 20" 
              fill="currentColor"
            >
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </Link>
      </nav>

      {/* Mobile Menu Button - can be implemented later */}
      <button className="md:hidden p-2 text-gray-600">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    </header>
  );
};

export default Header;
