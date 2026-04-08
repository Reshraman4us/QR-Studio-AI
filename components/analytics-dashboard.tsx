"use client";

import React from 'react';
import { 
  LineChart, Line, AreaChart, Area, XAxis, YAxis, 
  CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar 
} from 'recharts';
import { 
  TrendingUp, Users, QrCode, DollarSign, 
  ArrowUpRight, ArrowDownRight, Calendar
} from 'lucide-react';

const data = [
  { name: 'Mon', scans: 400, revenue: 240 },
  { name: 'Tue', scans: 300, revenue: 139 },
  { name: 'Wed', scans: 200, revenue: 980 },
  { name: 'Thu', scans: 278, revenue: 390 },
  { name: 'Fri', scans: 189, revenue: 480 },
  { name: 'Sat', scans: 239, revenue: 380 },
  { name: 'Sun', scans: 349, revenue: 430 },
];

export function AnalyticsDashboard() {
  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Scans', value: '12,402', change: '+12.5%', icon: QrCode, color: 'text-blue-500', bg: 'bg-blue-500/10' },
          { label: 'Active Users', value: '1,240', change: '+5.2%', icon: Users, color: 'text-purple-500', bg: 'bg-purple-500/10' },
          { label: 'Revenue', value: '$4,290', change: '+18.4%', icon: DollarSign, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
          { label: 'Conversion', value: '3.2%', change: '-0.4%', icon: TrendingUp, color: 'text-amber-500', bg: 'bg-amber-500/10' },
        ].map((stat, i) => (
          <div key={i} className="glass rounded-3xl p-6 relative overflow-hidden group">
            <div className={`absolute top-0 right-0 w-24 h-24 ${stat.bg} rounded-bl-[4rem] -mr-8 -mt-8 transition-transform group-hover:scale-110`} />
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 rounded-xl ${stat.bg}`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div className={`flex items-center text-xs font-bold ${stat.change.startsWith('+') ? 'text-emerald-500' : 'text-rose-500'}`}>
                  {stat.change.startsWith('+') ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
                  {stat.change}
                </div>
              </div>
              <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">{stat.label}</p>
              <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 glass rounded-[2rem] p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold">Scan Activity</h3>
              <p className="text-sm text-zinc-500">Weekly performance overview</p>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-xs font-bold">7 Days</button>
              <button className="px-4 py-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-bold transition-colors">30 Days</button>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorScans" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="scans" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorScans)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-4 glass rounded-[2rem] p-8">
          <h3 className="text-lg font-bold mb-6">Device Distribution</h3>
          <div className="space-y-6">
            {[
              { label: 'iOS Devices', value: 65, color: 'bg-indigo-500' },
              { label: 'Android', value: 28, color: 'bg-emerald-500' },
              { label: 'Desktop/Other', value: 7, color: 'bg-amber-500' },
            ].map((device, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-zinc-600 dark:text-zinc-400">{device.label}</span>
                  <span className="font-bold">{device.value}%</span>
                </div>
                <div className="h-2 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                  <div className={`h-full ${device.color} rounded-full`} style={{ width: `${device.value}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 p-4 rounded-2xl bg-indigo-500/5 border border-indigo-500/10">
            <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">
              <TrendingUp className="w-3 h-3 inline mr-1" />
              Mobile scans are up 12% this week.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
