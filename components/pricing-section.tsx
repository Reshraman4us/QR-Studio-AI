"use client";

import React from 'react';
import { motion } from 'motion/react';
import { Check, Star, Zap, Shield, Crown, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';

const tiers = [
  {
    name: 'Free',
    price: '$0',
    description: 'Perfect for personal use',
    features: ['10 QR Codes / month', 'Standard Resolution', 'Basic Analytics', 'Community Support'],
    buttonText: 'Current Plan',
    popular: false,
    color: 'zinc'
  },
  {
    name: 'Silver',
    price: '$12',
    description: 'For growing creators',
    features: ['Unlimited QR Codes', 'High Resolution PNG/SVG', 'Advanced Analytics', 'No Watermark', 'AI Assistant Lite'],
    buttonText: 'Upgrade to Silver',
    popular: false,
    color: 'indigo'
  },
  {
    name: 'Gold',
    price: '$29',
    description: 'Professional marketing suite',
    features: ['Everything in Silver', 'Dynamic QR Codes', 'Custom Branding', 'Bulk Generation', 'Priority AI Support', 'API Access'],
    buttonText: 'Go Gold',
    popular: true,
    color: 'purple'
  },
  {
    name: 'VIP Lifetime',
    price: '$199',
    description: 'One-time payment, forever',
    features: ['Everything in Gold', 'White-labeling', 'Dedicated Manager', 'Early Beta Access', 'Custom Domain Support', 'Lifetime Updates'],
    buttonText: 'Get VIP Access',
    popular: false,
    color: 'amber'
  }
];

export function PricingSection() {
  return (
    <div className="py-12">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4">Choose Your Power</h2>
        <p className="text-zinc-500 max-w-2xl mx-auto">
          Unlock premium features, advanced analytics, and AI-powered optimization to take your QR marketing to the next level.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-8">
        {tiers.map((tier, i) => (
          <motion.div
            key={tier.name}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.1 }}
            className={`glass rounded-[2.5rem] p-8 flex flex-col relative overflow-hidden border-2 ${
              tier.popular ? 'border-indigo-500 shadow-2xl shadow-indigo-500/10 scale-105 z-10' : 'border-transparent'
            }`}
          >
            {tier.popular && (
              <div className="absolute top-0 right-0 bg-indigo-500 text-white px-6 py-1 rounded-bl-2xl text-[10px] font-bold uppercase tracking-widest">
                Most Popular
              </div>
            )}

            <div className="mb-8">
              <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold">{tier.price}</span>
                {tier.name !== 'VIP Lifetime' && <span className="text-zinc-500 text-sm">/mo</span>}
              </div>
              <p className="text-sm text-zinc-500 mt-2">{tier.description}</p>
            </div>

            <div className="space-y-4 mb-8 flex-1">
              {tier.features.map((feature, j) => (
                <div key={j} className="flex items-start gap-3 text-sm">
                  <div className={`mt-1 p-0.5 rounded-full ${
                    tier.color === 'indigo' ? 'bg-indigo-500/20 text-indigo-500' :
                    tier.color === 'purple' ? 'bg-purple-500/20 text-purple-500' :
                    tier.color === 'amber' ? 'bg-amber-500/20 text-amber-500' :
                    'bg-zinc-500/20 text-zinc-500'
                  }`}>
                    <Check className="w-3 h-3" />
                  </div>
                  <span className="text-zinc-600 dark:text-zinc-400">{feature}</span>
                </div>
              ))}
            </div>

            <Button 
              className={`w-full rounded-2xl h-12 font-bold transition-all ${
                tier.popular 
                  ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/20' 
                  : 'bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-900 dark:text-zinc-100'
              }`}
            >
              {tier.buttonText}
            </Button>
          </motion.div>
        ))}
      </div>

      <div className="mt-20 glass rounded-[3rem] p-12 bg-gradient-to-br from-indigo-600 to-purple-700 text-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Enterprise Solutions</h2>
            <p className="text-indigo-100 mb-8 leading-relaxed">
              Need custom integration, high-volume generation, or on-premise solutions? Our enterprise team is ready to help you scale.
            </p>
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-3">
                <Shield className="w-6 h-6 text-indigo-300" />
                <span className="font-medium">SSO & Security</span>
              </div>
              <div className="flex items-center gap-3">
                <Users className="w-6 h-6 text-indigo-300" />
                <span className="font-medium">Team Management</span>
              </div>
              <div className="flex items-center gap-3">
                <Zap className="w-6 h-6 text-indigo-300" />
                <span className="font-medium">99.9% Uptime SLA</span>
              </div>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <Button size="lg" className="bg-white text-indigo-600 hover:bg-indigo-50 rounded-2xl px-12 h-16 text-lg font-bold shadow-2xl">
              Contact Sales
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
