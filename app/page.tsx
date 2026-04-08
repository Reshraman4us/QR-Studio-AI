"use client";

import React from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { 
  QrCode, LayoutDashboard, CreditCard, Settings, 
  LogOut, Bell, Search, Moon, Sun, Menu,
  Sparkles, Crown, TrendingUp, Zap, Calendar
} from 'lucide-react';
import { useAppContext } from '@/hooks/use-app-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { QRGenerator } from '@/components/qr-generator';
import { AnalyticsDashboard } from '@/components/analytics-dashboard';
import { PricingSection } from '@/components/pricing-section';
import { AIChatAssistant } from '@/components/ai-chat-assistant';

export default function Page() {
  const { user, isDarkMode, toggleDarkMode } = useAppContext();
  const [activeTab, setActiveTab] = React.useState('generator');
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);

  const navItems = [
    { id: 'generator', label: 'Generator', icon: QrCode },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'pricing', label: 'Premium', icon: CreditCard },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen flex bg-zinc-50 dark:bg-zinc-950">
      {/* Sidebar */}
      <aside 
        className={`fixed inset-y-0 left-0 z-40 w-72 glass border-r border-zinc-200 dark:border-zinc-800 transition-transform duration-300 lg:relative lg:translate-x-0 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full p-6">
          <div className="flex items-center gap-3 mb-12 px-2">
            <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <QrCode className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">QR Studio <span className="text-indigo-600">AI</span></h1>
          </div>

          <nav className="flex-1 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all ${
                  activeTab === item.id 
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' 
                    : 'text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            ))}
          </nav>

          {/* Upgrade Card */}
          <div className="mt-auto p-6 rounded-[2rem] bg-gradient-to-br from-indigo-600 to-purple-700 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-bl-[4rem] -mr-8 -mt-8" />
            <Crown className="w-8 h-8 mb-4 opacity-80" />
            <h3 className="text-sm font-bold mb-1">Upgrade to Gold</h3>
            <p className="text-[10px] opacity-80 mb-4 uppercase tracking-wider font-bold">Unlock Dynamic QRs</p>
            <Button size="sm" className="w-full bg-white text-indigo-600 hover:bg-indigo-50 rounded-xl font-bold text-xs">
              Upgrade Now
            </Button>
          </div>

          <div className="mt-6 pt-6 border-t border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center gap-3 px-2">
              <div className="w-10 h-10 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden relative">
                <Image 
                  src={`https://picsum.photos/seed/${user.id}/100/100`} 
                  alt="Profile" 
                  fill 
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold truncate">{user.name}</p>
                <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">{user.tier} Plan</p>
              </div>
              <button className="p-2 text-zinc-400 hover:text-rose-500 transition-colors">
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-20 glass border-b border-zinc-200 dark:border-zinc-800 px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4 flex-1">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="lg:hidden p-2 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-xl"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="relative max-w-md w-full hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
              <Input 
                placeholder="Search QR codes, analytics..." 
                className="pl-10 rounded-xl bg-zinc-100/50 dark:bg-zinc-900/50 border-transparent focus:bg-white dark:focus:bg-zinc-900 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-4 mr-4">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-bold">
                <Zap className="w-3 h-3" />
                {user.credits} Credits
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-bold">
                <TrendingUp className="w-3 h-3" />
                {user.streak} Day Streak
              </div>
            </div>
            
            <button 
              onClick={toggleDarkMode}
              className="p-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-xl transition-colors"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button className="p-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-xl transition-colors relative">
              <Bell className="w-5 h-5" />
              <div className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white dark:border-zinc-950" />
            </button>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 'generator' && (
                <div className="space-y-8">
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                      <h2 className="text-3xl font-bold tracking-tight">Create QR Code</h2>
                      <p className="text-zinc-500 mt-1">Design professional, high-converting QR codes in seconds.</p>
                    </div>
                    <div className="flex gap-3">
                      <Button variant="outline" className="rounded-xl">
                        <Sparkles className="w-4 h-4 mr-2 text-indigo-500" />
                        AI Suggestions
                      </Button>
                    </div>
                  </div>
                  <QRGenerator />
                </div>
              )}

              {activeTab === 'dashboard' && (
                <div className="space-y-8">
                  <div className="flex items-end justify-between">
                    <div>
                      <h2 className="text-3xl font-bold tracking-tight">Analytics Overview</h2>
                      <p className="text-zinc-500 mt-1">Track your QR performance and user engagement.</p>
                    </div>
                    <Button className="rounded-xl bg-indigo-600 hover:bg-indigo-700">
                      <Calendar className="w-4 h-4 mr-2" />
                      Export Report
                    </Button>
                  </div>
                  <AnalyticsDashboard />
                </div>
              )}

              {activeTab === 'pricing' && <PricingSection />}

              {activeTab === 'settings' && (
                <div className="glass rounded-[2rem] p-12 text-center">
                  <Settings className="w-12 h-12 text-zinc-300 mx-auto mb-4" />
                  <h2 className="text-2xl font-bold mb-2">Settings</h2>
                  <p className="text-zinc-500">Account settings and preferences will be available here soon.</p>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </main>

      {/* AI Assistant */}
      <AIChatAssistant />
    </div>
  );
}
