"use client";

import { useState } from "react";
import Image from "next/image";
import { Building2, User, Mail, Phone, ArrowRight, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import Header from "@/app/components/layout/Header";
import Footer from "@/app/components/layout/Footer";

export default function ContactUsPage() {
  const [accountType, setAccountType] = useState<"Company" | "Personal">("Company");
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    phone: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Allow only digits, spaces, plus signs, dashes, and parentheses
    // This regex finds any character that is NOT one of those allowed
    if (!/[^0-9+\-()\s]/.test(value)) {
      setFormData({ ...formData, phone: value });
    }
  };

  const validatePhone = (phone: string) => {
    // Basic check: must have at least 10 digits
    const digits = phone.replace(/\D/g, "");
    return digits.length >= 10 && digits.length <= 15;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    
    if (!validatePhone(formData.phone)) {
        setStatus("error");
        setErrorMsg("Please enter a valid phone number (10-15 digits).");
        return;
    }

    setStatus("loading");

    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, accountType }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to submit");
      }

      setStatus("success");
    } catch (error: any) {
      console.error(error);
      setStatus("error");
      setErrorMsg(error.message || "Something went wrong. Please check your connection or try again.");
    }
  };

  if (status === "success") {
    return (
      <main className="min-h-screen bg-white">
        <Header />
        <section className="flex min-h-[calc(100vh-140px)] items-center justify-center px-6 pt-20 pb-20">
            <div className="w-full max-w-md text-center animate-in fade-in zoom-in duration-500">
            <div className="mb-6 flex justify-center">
                <div className="rounded-full bg-green-50 p-4">
                <CheckCircle2 className="h-16 w-16 text-green-500" />
                </div>
            </div>
            <h2 className="mb-2 text-3xl font-semibold text-neutral-900 font-syne">All set!</h2>
            <p className="text-lg text-neutral-500 font-manrope">
                We'll contact you with the quote shortly.
            </p>
            <button 
                onClick={() => window.location.reload()}
                className="mt-8 text-sm text-indigo-600 hover:text-indigo-700 font-manrope font-medium hover:underline"
            >
                Submit another response
            </button>
            </div>
        </section>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white">
      <Header />
      <section className="flex min-h-[calc(100vh-140px)] items-center justify-center px-6 pt-32 pb-20">
        <div className="w-full max-w-md">
            {/* Logo */}
            <div className="mb-8 flex justify-center">
            <Image
                src="/genuity-logo.png"
                alt="Genuity"
                width={150}
                height={150}
                className=""
                priority
            />
            </div>

            {/* Heading */}
            <div className="mb-10 text-center">
            <h1 className="text-4xl font-semibold text-neutral-900 font-syne">
                Start your journey
            </h1>
            {/* <p className="mt-2 text-lg font-manrope text-neutral-500">No credit card needed</p> */}
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
            {/* Account Type */}
            <div>
                <label className="mb-2 block text-sm font-medium text-neutral-700 font-manrope">
                Account type
                </label>

                <div className="grid grid-cols-2 gap-4">
                <button
                    type="button"
                    onClick={() => setAccountType("Company")}
                    className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-all duration-200 font-manrope outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 hover:cursor-pointer ${
                    accountType === "Company"
                        ? "border-indigo-600 bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600"
                        : "border-neutral-200 bg-white text-neutral-600 hover:border-neutral-300 hover:bg-neutral-50"
                    }`}
                >
                    <Building2 size={18} />
                    Company
                </button>

                <button
                    type="button"
                    onClick={() => setAccountType("Personal")}
                    className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-all duration-200 font-manrope outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 hover:cursor-pointer ${
                    accountType === "Personal"
                        ? "border-indigo-600 bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600"
                        : "border-neutral-200 bg-white text-neutral-600 hover:border-neutral-300 hover:bg-neutral-50"
                    }`}
                >
                    <User size={18} />
                    Personal
                </button>
                </div>
            </div>

            {/* Email */}
            <div>
                <label className="mb-2 block text-sm font-medium text-neutral-700 font-manrope">
                Email ID
                </label>
                <div className="relative group">
                <Mail
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none transition-colors group-focus-within:text-indigo-600"
                />
                <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-neutral-200 bg-neutral-50/50 py-3 pl-10 pr-4 text-sm text-neutral-900 placeholder-neutral-400 outline-none transition-all focus:border-indigo-600 focus:bg-white focus:ring-4 focus:ring-indigo-100 font-manrope"
                />
                </div>
            </div>

            {/* Name + Phone */}
            <div className="grid grid-cols-2 gap-4">
                <div>
                <label className="mb-2 block text-sm font-medium text-neutral-700 font-manrope">
                    Name
                </label>
                <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 text-sm text-neutral-900 placeholder-neutral-400 outline-none transition-all focus:border-indigo-600 focus:bg-white focus:ring-4 focus:ring-indigo-100 font-manrope"
                />
                </div>

                <div>
                <label className="mb-2 block text-sm font-medium text-neutral-700 font-manrope">
                    Phone no
                </label>
                <div className="relative group">
                    <Phone
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none transition-colors group-focus-within:text-indigo-600"
                    />
                    <input
                    required
                    type="tel"
                    value={formData.phone}
                    onChange={handlePhoneChange}
                    placeholder="+91..."
                    className="w-full rounded-xl border border-neutral-200 bg-neutral-50/50 py-3 pl-10 pr-4 text-sm text-neutral-900 placeholder-neutral-400 outline-none transition-all focus:border-indigo-600 focus:bg-white focus:ring-4 focus:ring-indigo-100 font-manrope"
                    />
                </div>
                </div>
            </div>

            {/* Submit */}
            <button
                disabled={status === "loading"}
                type="submit"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition-all hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-xl hover:shadow-indigo-200 focus:ring-4 focus:ring-indigo-100 disabled:opacity-70 disabled:hover:translate-y-0 font-manrope cursor-pointer disabled:cursor-not-allowed"
            >
                {status === "loading" ? (
                    <>
                    <Loader2 className="animate-spin" size={18} />
                    Processing...
                    </>
                ) : (
                    <>
                    Schedule a Call
                    <ArrowRight size={18} />
                    </>
                )}
            </button>
                {status === 'error' && (
                    <div className="mt-3 flex items-center justify-center gap-2 text-sm text-red-600 font-manrope animate-in slide-in-from-top-1">
                        <AlertCircle size={16} />
                        <p>{errorMsg || "Something went wrong. Please check your connection or try again."}</p>
                    </div>
                )}
            </form>
        </div>
      </section>
      <Footer />
    </main>
  );
}
