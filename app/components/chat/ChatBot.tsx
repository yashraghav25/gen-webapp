"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { MessageCircle, X, ArrowUp, Sparkles, Clock } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Image from "next/image";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const SUGGESTED_QUESTIONS = [
  "What is Genuity?",
  "How does synthetic data work?",
  "Tell me about Vulpix",
  "Python SDK features",
];

const RATE_LIMIT = 10;
const RATE_WINDOW_MS = 60 * 60 * 1000; // 1 hour
const STORAGE_KEY = "genuity-chat-timestamps";

function getTimestamps(): number[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as number[];
  } catch {
    return [];
  }
}

function addTimestamp(): void {
  const now = Date.now();
  const timestamps = getTimestamps().filter((t) => now - t < RATE_WINDOW_MS);
  timestamps.push(now);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(timestamps));
}

function getRecentCount(): number {
  const now = Date.now();
  return getTimestamps().filter((t) => now - t < RATE_WINDOW_MS).length;
}

function getEarliestTimestamp(): number | null {
  const now = Date.now();
  const recent = getTimestamps().filter((t) => now - t < RATE_WINDOW_MS);
  return recent.length > 0 ? Math.min(...recent) : null;
}

function formatTimeRemaining(ms: number): string {
  const totalSeconds = Math.ceil(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  if (minutes > 0) return `${minutes}m ${seconds}s`;
  return `${seconds}s`;
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isBlocked, setIsBlocked] = useState(false);
  const [remainingTime, setRemainingTime] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Check rate limit status
  const checkRateLimit = useCallback(() => {
    const count = getRecentCount();
    if (count >= RATE_LIMIT) {
      setIsBlocked(true);
      const earliest = getEarliestTimestamp();
      if (earliest) {
        const resetAt = earliest + RATE_WINDOW_MS;
        const msLeft = resetAt - Date.now();
        if (msLeft > 0) {
          setRemainingTime(formatTimeRemaining(msLeft));
        } else {
          setIsBlocked(false);
          setRemainingTime("");
        }
      }
    } else {
      setIsBlocked(false);
      setRemainingTime("");
    }
  }, []);

  // Run rate limit check on mount and start countdown interval
  useEffect(() => {
    checkRateLimit();
    const interval = setInterval(checkRateLimit, 1000);
    return () => clearInterval(interval);
  }, [checkRateLimit]);

  // Scroll to bottom on new messages
  useEffect(() => {
    if (isOpen && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen, isLoading]);

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  const handleSendMessage = async (msgText: string) => {
    if (!msgText.trim() || isLoading || isBlocked) return;

    // Record timestamp and re-check limit
    addTimestamp();
    checkRateLimit();

    const userMsg: Message = { role: "user", content: msgText };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setIsLoading(true);
    setHasInteracted(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      const data = await res.json();

      if (data.reply) {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: data.reply },
        ]);
      } else {
        throw new Error(data.error || "Invalid response");
      }
    } catch (error) {
      console.error(error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Sorry, something went wrong. Please try again or reach out to us at contact@genuitydata.com.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading || isBlocked) return;
    handleSendMessage(input);
    setInput("");
  };

  const handleSuggestedQuestion = (q: string) => {
    handleSendMessage(q);
  };

  return (
    <>
      {/* ── Floating Trigger Button ── */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-full bg-[#1A1A1A] px-5 py-3.5 text-white shadow-2xl transition-all hover:bg-black hover:shadow-[0_8px_30px_rgba(0,0,0,0.3)] active:scale-95 group"
            aria-label="Open support chat"
          >
            <div className="relative">
              <MessageCircle className="h-5 w-5" />
              {/* Notification dot */}
              {!hasInteracted && (
                <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-blue-500 ring-2 ring-[#1A1A1A] animate-pulse" />
              )}
            </div>
            <span className="hidden sm:inline text-sm font-medium">
              Need Help?
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* ── Chat Modal ── */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop — mobile only */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm sm:hidden"
              onClick={() => setIsOpen(false)}
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="fixed bottom-0 right-0 z-50 flex h-full w-full flex-col overflow-hidden bg-white shadow-2xl
                         sm:bottom-6 sm:right-6 sm:h-[min(600px,80vh)] sm:w-[400px] sm:rounded-2xl sm:border sm:border-gray-200 sm:ring-1 sm:ring-black/5"
            >
              {/* ─ Header ─ */}
              <div className="flex items-center justify-between border-b border-gray-100 bg-white px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gray-50">
                    <Image
                      src="/genuity-favicon.png"
                      alt="Genuity"
                      width={20}
                      height={20}
                      className="object-contain"
                    />
                    <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-green-500 ring-2 ring-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900 font-[family-name:var(--font-syne)]">
                      Genuity Support
                    </p>
                    <p className="text-[11px] text-gray-400">
                      Typically replies instantly
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
                  aria-label="Close chat"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              {/* ─ Messages Area ─ */}
              <div className="flex-1 overflow-y-auto px-4 py-5">
                <div className="flex flex-col gap-4">
                  {/* Welcome message (always shown) */}
                  {!hasInteracted && messages.length === 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex flex-col gap-4"
                    >
                      {/* Welcome card */}
                      <div className="rounded-2xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 p-5">
                        <div className="flex items-center gap-2 mb-2">
                          {/* <Sparkles className="h-4 w-4 text-blue-500" /> */}
                          <p className="text-sm font-semibold text-gray-900">
                            Hi there! 
                          </p>
                        </div>
                        <p className="text-[13px] text-gray-600 leading-relaxed">
                          I&apos;m the Genuity assistant. I can help you learn
                          about our synthetic data products, answer technical
                          questions, or guide you through getting started.
                        </p>
                      </div>

                      {/* Suggested questions */}
                      <div className="flex flex-col gap-2">
                        <p className="text-[11px] font-medium uppercase tracking-wider text-gray-400 px-1">
                          Suggested questions
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {SUGGESTED_QUESTIONS.map((q) => (
                            <button
                              key={q}
                              onClick={() => handleSuggestedQuestion(q)}
                              className="rounded-full border border-gray-200 bg-white px-3.5 py-1.5 text-[13px] text-gray-700 transition-all hover:border-gray-300 hover:bg-gray-50 hover:shadow-sm active:scale-[0.97]"
                            >
                              {q}
                            </button>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Chat messages */}
                  {messages.map((msg, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className={`flex max-w-[85%] flex-col gap-1 ${
                        msg.role === "user"
                          ? "self-end items-end"
                          : "self-start items-start"
                      }`}
                    >
                      <div
                        className={`rounded-2xl px-4 py-2.5 text-[13.5px] leading-relaxed shadow-sm ${
                          msg.role === "user"
                            ? "bg-[#1A1A1A] text-white"
                            : "bg-white text-gray-800 border border-gray-100"
                        }`}
                      >
                        {msg.role === "assistant" ? (
                          <ReactMarkdown
                            remarkPlugins={[remarkGfm]}
                            components={{
                              p: ({ children }) => (
                                <p className="mb-1.5 last:mb-0">{children}</p>
                              ),
                              ul: ({ children }) => (
                                <ul className="list-disc pl-4 mb-1.5 last:mb-0 space-y-0.5">
                                  {children}
                                </ul>
                              ),
                              ol: ({ children }) => (
                                <ol className="list-decimal pl-4 mb-1.5 last:mb-0 space-y-0.5">
                                  {children}
                                </ol>
                              ),
                              li: ({ children }) => <li>{children}</li>,
                              a: ({ href, children }) => (
                                <a
                                  href={href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="underline decoration-blue-400 underline-offset-2 text-blue-600 hover:text-blue-700"
                                >
                                  {children}
                                </a>
                              ),
                              strong: ({ children }) => (
                                <span className="font-semibold">{children}</span>
                              ),
                              code: ({ children }) => (
                                <code className="bg-gray-100 text-gray-800 px-1 py-0.5 rounded text-[12px] font-mono ring-1 ring-gray-200">
                                  {children}
                                </code>
                              ),
                            }}
                          >
                            {msg.content}
                          </ReactMarkdown>
                        ) : (
                          msg.content
                        )}
                      </div>
                    </motion.div>
                  ))}

                  {/* Loading dots */}
                  {isLoading && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="self-start max-w-[85%]"
                    >
                      <div className="flex items-center gap-1.5 bg-white px-4 py-3 rounded-2xl border border-gray-100 shadow-sm">
                        <div className="h-1.5 w-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                        <div className="h-1.5 w-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                        <div className="h-1.5 w-1.5 bg-gray-400 rounded-full animate-bounce" />
                      </div>
                    </motion.div>
                  )}

                  {/* Rate limit reached */}
                  {isBlocked && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex flex-col items-center gap-3 py-4"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-50">
                        <Clock className="h-5 w-5 text-amber-500" />
                      </div>
                      <div className="text-center">
                        <p className="text-sm font-medium text-gray-700">
                          Message limit reached
                        </p>
                        <p className="mt-1 text-[13px] text-gray-500">
                          You can send more messages in{" "}
                          <span className="font-semibold text-amber-600">
                            {remainingTime}
                          </span>
                        </p>
                      </div>
                      <a
                        href="mailto:contact@genuitydata.com"
                        className="mt-1 rounded-full bg-[#1A1A1A] px-4 py-2 text-[13px] font-medium text-white transition hover:bg-black hover:shadow-lg"
                      >
                        Email us instead
                      </a>
                    </motion.div>
                  )}

                  <div ref={messagesEndRef} />
                </div>
              </div>

              {/* ─ Input Area ─ */}
              <div className="border-t border-gray-100 bg-white p-3">
                <form
                  onSubmit={handleSubmit}
                  className={`relative flex items-center gap-2 rounded-xl bg-gray-50 px-2 py-1.5 transition-all ${
                    isBlocked
                      ? "opacity-50 cursor-not-allowed"
                      : "focus-within:ring-2 focus-within:ring-gray-200"
                  }`}
                >
                  <input
                    ref={inputRef}
                    className="flex-1 bg-transparent px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none disabled:cursor-not-allowed"
                    placeholder={
                      isBlocked
                        ? `Limit reached • ${remainingTime} remaining`
                        : "Ask us anything..."
                    }
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    disabled={isLoading || isBlocked}
                  />
                  <button
                    type="submit"
                    disabled={!input.trim() || isLoading || isBlocked}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1A1A1A] text-white shadow-sm transition-all hover:bg-black disabled:opacity-30 disabled:cursor-not-allowed active:scale-95"
                    aria-label="Send message"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                </form>
                {/* <p className="mt-2 text-center text-[10px] text-gray-300">
                  Powered by Genuity IO
                </p> */}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
