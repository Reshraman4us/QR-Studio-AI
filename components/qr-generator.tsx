"use client";

import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Type, Link as LinkIcon, Wifi, Mail, Phone, MapPin, 
  Download, Share2, Palette, Settings2, Sparkles,
  Check, Copy, RefreshCw
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Slider } from '@/components/ui/slider';

export function QRGenerator() {
  const [type, setType] = useState('url');
  const [value, setValue] = useState('https://qrstudio.ai');
  const [fgColor, setFgColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [size, setSize] = useState(256);
  const [level, setLevel] = useState('L');
  const [includeMargin, setIncludeMargin] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownload = () => {
    const svg = document.getElementById('qr-code-svg');
    if (!svg) return;
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    img.onload = () => {
      canvas.width = size;
      canvas.height = size;
      ctx?.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL('image/png');
      const downloadLink = document.createElement('a');
      downloadLink.download = `qr-studio-${Date.now()}.png`;
      downloadLink.href = pngFile;
      downloadLink.click();
    };
    img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Controls */}
      <div className="lg:col-span-7 space-y-6">
        <div className="glass rounded-3xl p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Settings2 className="w-5 h-5 text-indigo-500" />
              Configure QR
            </h2>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="rounded-full">
                <Sparkles className="w-4 h-4 mr-2 text-amber-500" />
                AI Optimize
              </Button>
            </div>
          </div>

          <Tabs defaultValue="url" onValueChange={setType} className="w-full">
            <TabsList className="grid grid-cols-3 md:grid-cols-6 gap-2 bg-zinc-100 dark:bg-zinc-800 p-1 rounded-2xl h-auto">
              <TabsTrigger value="url" className="rounded-xl py-3 flex flex-col items-center gap-1">
                <LinkIcon className="w-4 h-4" />
                <span className="text-[9px] md:text-[10px] uppercase font-bold tracking-wider">URL</span>
              </TabsTrigger>
              <TabsTrigger value="text" className="rounded-xl py-3 flex flex-col items-center gap-1">
                <Type className="w-4 h-4" />
                <span className="text-[9px] md:text-[10px] uppercase font-bold tracking-wider">Text</span>
              </TabsTrigger>
              <TabsTrigger value="wifi" className="rounded-xl py-3 flex flex-col items-center gap-1">
                <Wifi className="w-4 h-4" />
                <span className="text-[9px] md:text-[10px] uppercase font-bold tracking-wider">WiFi</span>
              </TabsTrigger>
              <TabsTrigger value="vcard" className="rounded-xl py-3 flex flex-col items-center gap-1">
                <Phone className="w-4 h-4" />
                <span className="text-[9px] md:text-[10px] uppercase font-bold tracking-wider">vCard</span>
              </TabsTrigger>
              <TabsTrigger value="email" className="rounded-xl py-3 flex flex-col items-center gap-1">
                <Mail className="w-4 h-4" />
                <span className="text-[9px] md:text-[10px] uppercase font-bold tracking-wider">Email</span>
              </TabsTrigger>
              <TabsTrigger value="geo" className="rounded-xl py-3 flex flex-col items-center gap-1">
                <MapPin className="w-4 h-4" />
                <span className="text-[9px] md:text-[10px] uppercase font-bold tracking-wider">Geo</span>
              </TabsTrigger>
            </TabsList>

            <div className="mt-6 space-y-4">
              <div className="space-y-2">
                <Label>Content</Label>
                <Input 
                  placeholder={type === 'url' ? 'https://example.com' : 'Enter content...'}
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  className="rounded-xl bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Foreground Color</Label>
                  <div className="flex gap-2">
                    <Input 
                      type="color" 
                      value={fgColor} 
                      onChange={(e) => setFgColor(e.target.value)}
                      className="w-12 h-10 p-1 rounded-lg cursor-pointer"
                    />
                    <Input 
                      value={fgColor} 
                      onChange={(e) => setFgColor(e.target.value)}
                      className="rounded-xl font-mono text-xs"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Background Color</Label>
                  <div className="flex gap-2">
                    <Input 
                      type="color" 
                      value={bgColor} 
                      onChange={(e) => setBgColor(e.target.value)}
                      className="w-12 h-10 p-1 rounded-lg cursor-pointer"
                    />
                    <Input 
                      value={bgColor} 
                      onChange={(e) => setBgColor(e.target.value)}
                      className="rounded-xl font-mono text-xs"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-4">
                <div className="flex justify-between">
                  <Label>Size ({size}px)</Label>
                </div>
                <Slider 
                  value={[size]} 
                  onValueChange={(v) => setSize(v[0])} 
                  min={128} 
                  max={1024} 
                  step={8} 
                />
              </div>
            </div>
          </Tabs>
        </div>

        <div className="glass rounded-3xl p-6">
          <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Palette className="w-4 h-4 text-pink-500" />
            Quick Presets
          </h3>
          <div className="flex flex-wrap gap-3">
            {[
              { name: 'Classic', fg: '#000000', bg: '#ffffff' },
              { name: 'Midnight', fg: '#ffffff', bg: '#09090b' },
              { name: 'Ocean', fg: '#ffffff', bg: '#0ea5e9' },
              { name: 'Forest', fg: '#ffffff', bg: '#10b981' },
              { name: 'Sunset', fg: '#ffffff', bg: '#f43f5e' },
            ].map((preset) => (
              <button
                key={preset.name}
                onClick={() => { setFgColor(preset.fg); setBgColor(preset.bg); }}
                className="px-4 py-2 rounded-full text-xs font-medium border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors flex items-center gap-2"
              >
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: preset.bg, border: '1px solid #e5e7eb' }}>
                  <div className="w-1.5 h-1.5 rounded-full m-auto mt-0.5" style={{ backgroundColor: preset.fg }} />
                </div>
                {preset.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Preview */}
      <div className="lg:col-span-5">
        <div className="sticky top-8 space-y-6">
          <div className="glass rounded-[2rem] p-8 flex flex-col items-center justify-center min-h-[400px] relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
            
            <motion.div 
              layout
              className="bg-white p-6 rounded-3xl shadow-2xl relative z-10"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', damping: 20 }}
            >
              <QRCodeSVG
                id="qr-code-svg"
                value={value}
                size={Math.min(size, 300)}
                fgColor={fgColor}
                bgColor={bgColor}
                level={level as any}
                includeMargin={includeMargin}
              />
            </motion.div>

            <div className="mt-8 w-full space-y-3">
              <Button onClick={handleDownload} className="w-full rounded-2xl h-12 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-lg shadow-indigo-500/20">
                <Download className="w-5 h-5 mr-2" />
                Download PNG
              </Button>
              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" className="rounded-2xl h-12 border-zinc-200 dark:border-zinc-800">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
                <Button variant="outline" className="rounded-2xl h-12 border-zinc-200 dark:border-zinc-800">
                  <Copy className="w-4 h-4 mr-2" />
                  Copy Link
                </Button>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-4 text-xs text-zinc-500 font-medium">
              <div className="flex items-center gap-1">
                <Check className="w-3 h-3 text-emerald-500" />
                High Resolution
              </div>
              <div className="flex items-center gap-1">
                <Check className="w-3 h-3 text-emerald-500" />
                Vector Ready
              </div>
            </div>
          </div>

          <div className="glass rounded-3xl p-6 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 border-indigo-500/10">
            <h4 className="text-sm font-bold text-indigo-600 dark:text-indigo-400 mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Pro Tip
            </h4>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Use high contrast colors for better scan reliability. AI suggests using a dark foreground on a light background for outdoor signage.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
