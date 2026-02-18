'use client';

import { ChatInput } from './ChatInput';

const Hero = () => {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-screen px-4 pt-32 pb-16 overflow-hidden bg-white">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-100 rounded-full blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-green-100 rounded-full blur-3xl opacity-30 animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center max-w-6xl mx-auto text-center w-full">
        <h1 className="text-5xl md:text-5xl  tracking-tight text-gray-900 mb-8 leading-tight">
          Generate Scalable, Production-Grade Datasets from Simple Prompts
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
