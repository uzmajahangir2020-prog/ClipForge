import React, { useState } from 'react';
import { 
  Scissors, Sparkles, Youtube, Upload, Play, CheckCircle2, 
  ChevronRight, ArrowRight, Zap, Download, Layers, ShieldCheck, 
  HelpCircle, ChevronDown, Check
} from 'lucide-react';
import { DEMO_PRESETS } from '../data/presets';
import { DemoPreset } from '../types';

interface LandingPageProps {
  onStartProject: (sourceType: 'youtube' | 'upload', sourceUrl: string, sampleTitle?: string) => void;
  onSelectPreset: (preset: DemoPreset) => void;
  onOpenUpgrade: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onStartProject,
  onSelectPreset,
  onOpenUpgrade
}) => {
  const [urlInput, setUrlInput] = useState('');
  const [inputError, setInputError] = useState('');
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(0);
  const [selectedDemoIndex, setSelectedDemoIndex] = useState(0);

  const handleSubmitUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) {
      setInputError('Please enter a valid YouTube URL or video topic.');
      return;
    }
    setInputError('');
    onStartProject('youtube', urlInput.trim());
  };

  const faqs = [
    {
      q: 'Which video platforms are supported in v1?',
      a: 'You can paste any YouTube URL (podcasts, webinars, interviews, keynotes, gaming streams) or directly drag and drop MP4 video files.'
    },
    {
      q: 'How does AI identify the best moments?',
      a: 'ClipForge AI transcribes the audio using OpenAI Whisper algorithms and analyzes word flow, topic shifts, emotional hooks, and pacing using Gemini 3.6 Flash to pick high-retention vertical clips.'
    },
    {
      q: 'Does it automatically reframe landscape videos to vertical 9:16?',
      a: 'Yes! Every clip is center-cropped and smartly aligned for TikTok, YouTube Shorts, and Instagram Reels format.'
    },
    {
      q: 'Can I edit subtitle text and trim timestamps?',
      a: 'Absolutely. ClipForge provides a streamlined 9:16 player where you can tweak in/out trim markers, modify transcript words, and toggle subtitle styles.'
    },
    {
      q: 'Can I download all generated clips in bulk?',
      a: 'Yes! You can download individual MP4 clips or export all clips together in a single ZIP package.'
    },
    {
      q: 'Is there a free trial?',
      a: 'Yes, every free account gets 3 video processing trial credits with no credit card required.'
    }
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-indigo-500 selection:text-white">
      
      {/* Background Glow Accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-indigo-950/40 via-violet-950/20 to-transparent blur-3xl pointer-events-none -z-10" />

      {/* Hero Section */}
      <section className="relative pt-12 sm:pt-20 pb-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-medium mb-6 animate-pulse">
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          <span>Powered by Gemini 3.6 Flash & Whisper AI</span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.15] mb-6">
          Turn Any Video Into <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-indigo-400 via-violet-300 to-amber-300 bg-clip-text text-transparent">
            Viral Short Clips
          </span> Using AI
        </h1>

        {/* Subhead */}
        <p className="text-base sm:text-xl text-zinc-400 max-w-2xl mx-auto font-normal leading-relaxed mb-10">
          Paste a YouTube link or upload a video. AI finds the strongest moments, reframes to vertical 9:16, and burns in animated subtitles in minutes.
        </p>

        {/* Input Box directly inside the Hero */}
        <div className="max-w-2xl mx-auto bg-zinc-900/90 border border-zinc-800 p-3 sm:p-4 rounded-2xl shadow-2xl shadow-indigo-950/50 backdrop-blur-xl mb-6">
          <form onSubmit={handleSubmitUrl} className="flex flex-col sm:flex-row items-center gap-2">
            
            <div className="relative w-full flex-1">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
                <Youtube className="w-5 h-5 text-red-500" />
              </div>
              <input
                type="text"
                value={urlInput}
                onChange={(e) => {
                  setUrlInput(e.target.value);
                  setInputError('');
                }}
                placeholder="Paste YouTube URL or topic (e.g. youtube.com/watch?v=...)"
                id="hero-youtube-input"
                className="w-full pl-11 pr-4 py-3.5 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
              />
            </div>

            <button
              type="submit"
              id="hero-btn-get-clips"
              className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white text-sm font-semibold rounded-xl shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap"
            >
              <Scissors className="w-4 h-4" />
              <span>Get Free Clips</span>
            </button>
          </form>

          {inputError && (
            <p className="text-xs text-rose-400 mt-2 text-left px-2">{inputError}</p>
          )}

          {/* Direct File Drop alternative */}
          <div className="mt-3 pt-3 border-t border-zinc-800/80 flex items-center justify-between px-2 text-xs text-zinc-400">
            <span className="flex items-center gap-1.5">
              <Upload className="w-3.5 h-3.5 text-indigo-400" />
              Or drag & drop MP4 file
            </span>
            <button
              type="button"
              onClick={() => onStartProject('upload', '')}
              className="text-indigo-400 hover:text-indigo-300 font-medium hover:underline flex items-center gap-1"
            >
              Upload video file <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Quick Demo Preset Triggers */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-zinc-400 max-w-3xl mx-auto">
          <span className="font-semibold text-zinc-500">Or try a sample video:</span>
          {DEMO_PRESETS.map((preset) => (
            <button
              key={preset.id}
              onClick={() => onSelectPreset(preset)}
              className="px-3 py-1.5 rounded-lg bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white transition-all flex items-center gap-1.5"
            >
              <Play className="w-3 h-3 text-indigo-400 fill-indigo-400" />
              <span>{preset.category}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Labeled Demo Showcase (Opus Clip style live vertical clip previews) */}
      <section className="py-16 bg-zinc-900/40 border-y border-zinc-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-indigo-400 tracking-wider uppercase">Sample Results</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              See what ClipForge generates automatically
            </h2>
            <p className="text-zinc-400 text-sm mt-2">
              Auto-captioned, center-cropped 9:16 vertical shorts ready to download or post.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {DEMO_PRESETS.map((demo, idx) => (
              <div 
                key={demo.id}
                className="group relative bg-zinc-900 rounded-2xl border border-zinc-800 overflow-hidden hover:border-indigo-500/50 transition-all duration-300 shadow-xl"
              >
                {/* 9:16 Video Frame Container */}
                <div className="relative aspect-[9/16] bg-zinc-950 overflow-hidden flex items-center justify-center">
                  <img 
                    src={demo.thumbnailUrl} 
                    alt={demo.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
                  />
                  
                  {/* Dark gradient overlay for captions */}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-black/40" />

                  {/* Category Tag */}
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-zinc-950/80 backdrop-blur-md border border-zinc-800 text-[11px] font-semibold text-indigo-300">
                    {demo.category}
                  </div>

                  {/* Duration Tag */}
                  <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-black/80 text-[10px] font-mono text-zinc-300">
                    00:35
                  </div>

                  {/* Burned-in Subtitle Preview Simulation */}
                  <div className="absolute bottom-16 left-3 right-3 text-center pointer-events-none">
                    <span className="inline-block px-3 py-1.5 rounded-lg bg-black/80 backdrop-blur-sm text-yellow-300 font-extrabold text-sm tracking-wide uppercase shadow-lg border border-yellow-500/30">
                      "THIS IS THE GAME CHANGER"
                    </span>
                  </div>

                  {/* Hover Play Action */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-zinc-950/40 backdrop-blur-[2px]">
                    <button
                      onClick={() => onSelectPreset(demo)}
                      className="w-12 h-12 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform"
                    >
                      <Play className="w-5 h-5 fill-white ml-0.5" />
                    </button>
                  </div>
                </div>

                {/* Card Information */}
                <div className="p-4">
                  <h3 className="font-semibold text-sm text-white line-clamp-2 mb-2 group-hover:text-indigo-300 transition-colors">
                    {demo.title}
                  </h3>
                  <p className="text-xs text-zinc-400 line-clamp-2 mb-3">
                    {demo.description}
                  </p>
                  <button
                    onClick={() => onSelectPreset(demo)}
                    className="w-full py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>Inspect Clips</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-indigo-400 tracking-wider uppercase">How It Works</span>
          <h2 className="text-3xl font-bold text-white mt-1">
            4-Step Automated Clipping Pipeline
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="bg-zinc-900/60 border border-zinc-800 p-6 rounded-2xl relative">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold text-sm mb-4 border border-indigo-500/20">
              01
            </div>
            <h3 className="text-base font-semibold text-white mb-2">Ingest Video</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Paste a YouTube link or drag and drop your raw MP4 file directly into the editor.
            </p>
          </div>

          <div className="bg-zinc-900/60 border border-zinc-800 p-6 rounded-2xl relative">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold text-sm mb-4 border border-indigo-500/20">
              02
            </div>
            <h3 className="text-base font-semibold text-white mb-2">Whisper & AI Highlights</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Whisper transcribes speech while Gemini 3.6 Flash identifies high-retention viral segments.
            </p>
          </div>

          <div className="bg-zinc-900/60 border border-zinc-800 p-6 rounded-2xl relative">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold text-sm mb-4 border border-indigo-500/20">
              03
            </div>
            <h3 className="text-base font-semibold text-white mb-2">Auto 9:16 Reframing</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Video is center-cropped to vertical format optimized for TikTok, Shorts, and Reels.
            </p>
          </div>

          <div className="bg-zinc-900/60 border border-zinc-800 p-6 rounded-2xl relative">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold text-sm mb-4 border border-indigo-500/20">
              04
            </div>
            <h3 className="text-base font-semibold text-white mb-2">Burn-in Captions & ZIP Export</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Preview animated subtitles, edit trim points, and download individual MP4s or bulk ZIP archive.
            </p>
          </div>

        </div>

      </section>

      {/* Pricing Section */}
      <section className="py-16 bg-zinc-900/30 border-t border-zinc-800/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-white">Simple, Transparent Pricing</h2>
            <p className="text-zinc-400 text-sm mt-2">Start for free today with no credit card required.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            
            {/* Free Plan */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Starter</span>
                <div className="flex items-baseline gap-1 mt-2 mb-4">
                  <span className="text-4xl font-extrabold text-white">$0</span>
                  <span className="text-xs text-zinc-400">/ month</span>
                </div>
                <p className="text-xs text-zinc-400 mb-6">Perfect for trying out AI video clipping.</p>
                
                <ul className="space-y-3 text-xs text-zinc-300 mb-8">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>3 long video conversions per month</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Up to 5 clips per video</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>720p vertical export resolution</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>SRT subtitle export & bulk ZIP download</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={() => onStartProject('youtube', '')}
                className="w-full py-3 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-semibold rounded-xl transition-colors"
              >
                Use Free Tier
              </button>
            </div>

            {/* Pro Plan */}
            <div className="bg-gradient-to-b from-indigo-950/60 to-zinc-900 border-2 border-indigo-500/60 rounded-2xl p-8 flex flex-col justify-between relative shadow-2xl shadow-indigo-950/40">
              
              <div className="absolute -top-3.5 right-6 px-3 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 text-[10px] font-bold uppercase tracking-wider text-white shadow-md">
                Most Popular
              </div>

              <div>
                <span className="text-xs font-bold text-indigo-300 uppercase tracking-wider">Pro Creator</span>
                <div className="flex items-baseline gap-1 mt-2 mb-4">
                  <span className="text-4xl font-extrabold text-white">$19</span>
                  <span className="text-xs text-zinc-400">/ month</span>
                </div>
                <p className="text-xs text-indigo-200/80 mb-6">For creators, podcasts, agencies, and social editors.</p>
                
                <ul className="space-y-3 text-xs text-zinc-200 mb-8">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-indigo-400" />
                    <strong className="text-white">30 long video conversions</strong> per month
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-indigo-400" />
                    <span>Up to 10 clips per video</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-indigo-400" />
                    <strong className="text-white">1080p Full HD vertical exports</strong>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-indigo-400" />
                    <span>No watermarks & priority fast processing</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-indigo-400" />
                    <span>Custom subtitle font styling</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={onOpenUpgrade}
                className="w-full py-3 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white text-xs font-bold rounded-xl shadow-lg shadow-indigo-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Upgrade to Pro
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 max-w-3xl mx-auto px-4">
        
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-white flex items-center justify-center gap-2">
            <HelpCircle className="w-5 h-5 text-indigo-400" />
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div 
              key={idx}
              className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setActiveFaqIndex(activeFaqIndex === idx ? null : idx)}
                className="w-full px-5 py-4 text-left font-medium text-sm text-zinc-200 flex items-center justify-between hover:text-white transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-4 h-4 text-zinc-400 transition-transform ${activeFaqIndex === idx ? 'rotate-180' : ''}`} />
              </button>

              {activeFaqIndex === idx && (
                <div className="px-5 pb-4 text-xs text-zinc-400 leading-relaxed border-t border-zinc-800/60 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-900 py-8 text-center text-xs text-zinc-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Scissors className="w-4 h-4 text-indigo-400" />
            <span className="font-semibold text-zinc-300">ClipForge AI</span>
            <span>— Short-Form Video Generator</span>
          </div>
          <p>© 2026 ClipForge AI. All rights reserved.</p>
        </div>
      </footer>

    </div>
  );
};
