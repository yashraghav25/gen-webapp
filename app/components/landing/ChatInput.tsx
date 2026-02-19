'use client';

import { useState, useRef, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

interface ChatInputProps {
  onSend: (message: string) => void;
  placeholder?: string;
  disabled?: boolean;
  message?: string;
  onMessageChange?: (message: string) => void;
}

export function ChatInput({
  onSend,
  placeholder = 'Generate a dataset...',
  disabled = false,
  message = '',
  onMessageChange
}: ChatInputProps) {
  
  const [internalMessage, setInternalMessage] = useState('');
  
  const isControlled = onMessageChange !== undefined;
  const displayMessage = isControlled ? message : internalMessage;

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const val = e.target.value;
      if (isControlled) {
          onMessageChange(val);
      } else {
          setInternalMessage(val);
      }
  };

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto resize textarea (max 4 lines)
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;

    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 96)}px`;
  }, [displayMessage]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!displayMessage.trim() || disabled) return;
    onSend(displayMessage.trim());
    
    if (isControlled) {
        onMessageChange('');
    } else {
        setInternalMessage('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Submit on Enter, newline on Shift+Enter
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div className="rounded-2xl border border-neutral-200 bg-white p-3 md:p-4 shadow-sm transition-shadow focus-within:shadow-md">
        {/* Top Row */}
        <div className="flex items-start gap-3">
          <textarea
            ref={textareaRef}
            value={displayMessage}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            rows={1}
            disabled={disabled}
            className="flex-1 resize-none bg-transparent text-xs md:text-base text-neutral-900 placeholder:text-neutral-400 focus:outline-none min-h-[40px] py-2 md:py-1"
          />

          {/* Send Button */}
          <button
            type="submit"
            disabled={!displayMessage.trim() || disabled}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black text-white hover:bg-neutral-800 disabled:opacity-40 disabled:hover:bg-black transition-colors"
            aria-label="Send"
          >
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </form>
  );
}
