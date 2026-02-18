"use client";

import { useEffect, useState } from "react";

type AnimatedCodeBlockProps = {
  code: string;
  delay?: number;
};

export default function AnimatedCodeBlock({
  code,
  delay = 0,
}: AnimatedCodeBlockProps) {
  const [visibleText, setVisibleText] = useState("");

  useEffect(() => {
    setVisibleText("");
    let i = 0;
    let interval: NodeJS.Timeout;

    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        i++;
        if (i <= code.length) {
          setVisibleText(code.slice(0, i));
        } else {
          clearInterval(interval);
        }
      }, 12); // typing speed (org-safe, not flashy)
    }, delay);

    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, [code, delay]);

  return (
    <div className="relative rounded-xl bg-[#0f1117] shadow-[0_20px_60px_rgba(0,0,0,0.35)] overflow-hidden font-mono text-sm">
      {/* Window bar */}
      <div className="flex items-center gap-2 bg-[#1e212b] px-4 py-3 border-b border-[#2b2f3b]">
        <div className="flex gap-2">
            <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
            <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
            <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
        </div>
        <span className="ml-auto text-xs font-medium text-neutral-400">
          quick-start.py
        </span>
      </div>

      {/* Code */}
      <div className="p-6 overflow-x-auto">
        <pre className="text-[#e6edf3] text-[13px] leading-relaxed">
            <code>{visibleText}</code>
        </pre>
      </div>
    </div>
  );
}
