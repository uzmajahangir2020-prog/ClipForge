import React, { useEffect, useState } from 'react';
import { Sparkles, Scissors, CheckCircle2, Loader2, Video, FileText, Crop, Type } from 'lucide-react';
import { ProjectStatus } from '../types';

interface ProcessingStateProps {
  status: ProjectStatus;
  progressPercent: number;
  currentStepText: string;
  projectTitle: string;
}

export const ProcessingState: React.FC<ProcessingStateProps> = ({
  status,
  progressPercent,
  currentStepText,
  projectTitle,
}) => {
  const steps = [
    { id: 'transcribing', label: 'Audio Ingestion & Whisper Transcription', icon: FileText, desc: 'Converting speech into timestamped text' },
    { id: 'finding_highlights', label: 'Gemini 3.6 Flash Highlight Scoring', icon: Sparkles, desc: 'Identifying top retention moments & viral hooks' },
    { id: 'reframing', label: 'Smart 9:16 Vertical Reframing', icon: Crop, desc: 'Center-cropping speaker focus area for TikTok/Shorts' },
    { id: 'captioning', label: 'Subtitle Generation & Word Alignment', icon: Type, desc: 'Styling animated burned-in subtitles' },
  ];

  const getStepStatus = (stepId: string) => {
    if (progressPercent >= 100 || status === 'completed') return 'completed';

    if (stepId === 'transcribing') {
      return progressPercent < 25 ? 'active' : 'completed';
    }
    if (stepId === 'finding_highlights') {
      if (progressPercent < 25) return 'pending';
      return progressPercent < 60 ? 'active' : 'completed';
    }
    if (stepId === 'reframing') {
      if (progressPercent < 60) return 'pending';
      return progressPercent < 85 ? 'active' : 'completed';
    }
    if (stepId === 'captioning') {
      if (progressPercent < 85) return 'pending';
      return progressPercent < 100 ? 'active' : 'completed';
    }
    return 'pending';
  };

  const tips = [
    'Did you know? Shorts with animated word-by-word subtitles get 45% higher completion rates.',
    'ClipForge AI automatically formats subtitle text for mobile screens.',
    'You can edit timestamps, adjust caption styling, and download .srt files once complete.',
    'Reframing automatically centers speakers in vertical 9:16 canvas.'
  ];

  const [currentTipIndex, setCurrentTipIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTipIndex((prev) => (prev + 1) % tips.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      
      {/* Icon header */}
      <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 flex items-center justify-center mx-auto mb-6 shadow-xl shadow-indigo-500/10 relative">
        <Scissors className="w-8 h-8 animate-pulse text-indigo-400" />
        <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-indigo-500 animate-ping" />
      </div>

      <h2 className="text-2xl font-bold text-white mb-2 tracking-tight">
        Processing Video: "{projectTitle}"
      </h2>
      <p className="text-xs text-zinc-400 mb-8 max-w-md mx-auto">
        Please wait a few moments while AI extracts and reframes your vertical short clips.
      </p>

      {/* Main Progress Bar */}
      <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl mb-8 shadow-2xl">
        <div className="flex items-center justify-between text-xs font-semibold mb-2">
          <span className="text-indigo-300 flex items-center gap-1.5">
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            {currentStepText || 'Processing...'}
          </span>
          <span className="text-white font-mono">{Math.round(progressPercent)}%</span>
        </div>

        <div className="w-full h-3 bg-zinc-950 rounded-full overflow-hidden border border-zinc-800/80 p-0.5">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 via-violet-500 to-amber-400 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${Math.min(100, Math.max(5, progressPercent))}%` }}
          />
        </div>
      </div>

      {/* Step Breakdown Timeline */}
      <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 text-left space-y-4 mb-8">
        {steps.map((step) => {
          const stepStatus = getStepStatus(step.id);
          const Icon = step.icon;

          return (
            <div
              key={step.id}
              className={`flex items-start gap-4 p-3 rounded-xl transition-colors ${
                stepStatus === 'active'
                  ? 'bg-indigo-500/10 border border-indigo-500/30'
                  : 'bg-zinc-950/40 border border-transparent'
              }`}
            >
              <div
                className={`p-2 rounded-lg text-xs font-bold mt-0.5 ${
                  stepStatus === 'completed'
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : stepStatus === 'active'
                    ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
                    : 'bg-zinc-800 text-zinc-500'
                }`}
              >
                {stepStatus === 'completed' ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : stepStatus === 'active' ? (
                  <Loader2 className="w-4 h-4 animate-spin text-indigo-400" />
                ) : (
                  <Icon className="w-4 h-4 text-zinc-500" />
                )}
              </div>

              <div>
                <div
                  className={`text-xs font-semibold ${
                    stepStatus === 'completed'
                      ? 'text-zinc-200 line-through text-opacity-70'
                      : stepStatus === 'active'
                      ? 'text-white'
                      : 'text-zinc-500'
                  }`}
                >
                  {step.label}
                </div>
                <div className="text-[11px] text-zinc-400 mt-0.5">{step.desc}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Rotating Pro Tip */}
      <div className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-800/60 text-xs text-zinc-400 text-center italic">
        💡 {tips[currentTipIndex]}
      </div>

    </div>
  );
};
