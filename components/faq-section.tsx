"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

const faqs = [
  {
    question: "What is an AI-powered QR code?",
    answer: "An AI-powered QR code uses machine learning algorithms to optimize design for scanability and aesthetic appeal. Our AI assistant helps you choose the right colors, content structure, and placement to ensure maximum engagement and conversion rates."
  },
  {
    question: "Are these QR codes permanent?",
    answer: "Yes, static QR codes generated on our platform are permanent and will never expire. Dynamic QR codes (available on Gold and VIP plans) allow you to change the destination URL even after the code is printed."
  },
  {
    question: "Can I track how many people scan my QR code?",
    answer: "Absolutely! Our professional dashboard provides real-time analytics, including total scans, device types (iOS vs. Android), and geographic location data for all your generated codes."
  },
  {
    question: "Do I need a special app to scan these codes?",
    answer: "No, our QR codes are fully compliant with international standards and can be scanned by any modern smartphone camera or standard QR scanning application."
  },
  {
    question: "What file formats can I download?",
    answer: "Free users can download high-resolution PNG files. Premium users (Silver and above) have access to vector formats like SVG and PDF, which are perfect for large-scale printing on billboards or merchandise."
  },
  {
    question: "Is my data secure?",
    answer: "Security is our top priority. We use end-to-end encryption for all data transmissions, and our cloud infrastructure is hosted on secure, USA-based servers with regular backups and AI-driven fraud detection."
  }
];

export function FAQSection() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filteredFaqs = faqs.filter(faq => 
    faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="py-20 max-w-4xl mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
        <p className="text-zinc-500">Everything you need to know about QR Studio AI and professional QR marketing.</p>
      </div>

      <div className="relative mb-10">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
        <Input 
          placeholder="Search for answers..." 
          className="pl-12 h-14 rounded-2xl bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 shadow-sm"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="space-y-4">
        {filteredFaqs.map((faq, i) => (
          <div 
            key={i} 
            className="glass rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 transition-all hover:border-indigo-500/30"
          >
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full p-6 text-left flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center shrink-0">
                  <HelpCircle className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                </div>
                <span className="font-bold text-zinc-900 dark:text-zinc-100">{faq.question}</span>
              </div>
              <ChevronDown className={`w-5 h-5 text-zinc-400 transition-transform duration-300 ${openIndex === i ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="px-6 pb-6 pt-0 text-zinc-600 dark:text-zinc-400 leading-relaxed pl-20">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      <div className="mt-16 p-8 rounded-3xl bg-zinc-100 dark:bg-zinc-900 text-center">
        <h3 className="text-xl font-bold mb-2">Still have questions?</h3>
        <p className="text-zinc-500 mb-6">We're here to help you 24/7 with our AI-powered support team.</p>
        <button className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors">
          Contact Support
        </button>
      </div>
    </div>
  );
}
