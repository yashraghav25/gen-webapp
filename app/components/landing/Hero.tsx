'use client';

import { ChatInput } from './ChatInput';
import ColorBends from '@/components/ColorBends';
const Hero = () => {
  return (
    <section className="sticky top-0 h-screen flex flex-col items-center justify-center px-4 pt-32 pb-16 overflow-hidden bg-white">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute inset-0 w-full h-full opacity-50">
            <ColorBends
                rotation={45}
                speed={0.2}
                colors={["#5227FF","#8000ff","#0000ff"]}
                transparent
                autoRotate={0}
                scale={1}
                frequency={1}
                warpStrength={1}
                mouseInfluence={1}
                parallax={0.5}
                noise={0.1}
            />
        </div>
      </div>

      <div className="relative z-10 flex flex-col items-center max-w-6xl mx-auto text-center w-full">
        <h1 className="text-3xl md:text-6xl  tracking-tight text-gray-900 mb-8 leading-tight max-w-4xl mx-auto">
          Generate Production-Grade Datasets from Simple Prompts
        </h1>

        <div className="w-full max-w-3xl px-4">
          <ChatInput onSend={(message) => {
            const encodedMessage = encodeURIComponent(message);
            window.location.href = `https://vulpix.genuitydata.com?q=${encodedMessage}`;
          }} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
