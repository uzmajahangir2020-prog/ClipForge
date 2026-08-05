import React, { useState } from 'react';
import { Youtube, Upload, Sparkles, Scissors, ArrowLeft, Video, CheckCircle, Sliders } from 'lucide-react';
import { Project } from '../types';

interface NewProjectViewProps {
  initialUrl?: string;
  initialType?: 'youtube' | 'upload';
  onSubmitProject: (projectData: {
    sourceType: 'youtube' | 'upload';
    sourceUrl: string;
    originalFileName?: string;
    clipCount: 3 | 5 | 10;
    tone: string;
    title: string;
  }) => void;
  onCancel: () => void;
}

export const NewProjectView: React.FC<NewProjectViewProps> = ({
  initialUrl = '',
  initialType = 'youtube',
  onSubmitProject,
  onCancel,
}) => {
  const [sourceType, setSourceType] = useState<'youtube' | 'upload'>(initialType);
  const [youtubeUrl, setYoutubeUrl] = useState(initialUrl);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [customTitle, setCustomTitle] = useState('');
  const [clipCount, setClipCount] = useState<3 | 5 | 10>(5);
  const [tone, setTone] = useState<string>('Viral Hooks');
  const [errorMsg, setErrorMsg] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadedFile(file);
      if (!customTitle) {
        setCustomTitle(file.name.replace(/\.[^/.]+$/, ''));
      }
      setErrorMsg('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (sourceType === 'youtube') {
      if (!youtubeUrl.trim()) {
        setErrorMsg('Please enter a valid YouTube URL or video topic.');
        return;
      }
      const title = customTitle.trim() || youtubeUrl.trim();
      onSubmitProject({
        sourceType: 'youtube',
        sourceUrl: youtubeUrl.trim(),
        clipCount,
        tone,
        title,
      });
    } else {
      if (!uploadedFile) {
        setErrorMsg('Please select or drag an MP4 video file to upload.');
        return;
      }
      onSubmitProject({
        sourceType: 'upload',
        sourceUrl: URL.createObjectURL(uploadedFile),
        originalFileName: uploadedFile.name,
        clipCount,
        tone,
        title: customTitle.trim() || uploadedFile.name,
      });
    }
  };

  const tones = [
    { name: 'Viral Hooks', desc: 'High controversy, retention spikes, dramatic statements' },
    { name: 'Educational', desc: 'Actionable advice, key insights, step-by-step breakdowns' },
    { name: 'Storytelling', desc: 'Emotional narrative arcs, personal anecdotes' },
    { name: 'High Energy', desc: 'Fast-paced gaming clutches, laughter, loud reactions' },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <button
          onClick={onCancel}
          className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors border border-zinc-800"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Create New Video Project</h1>
          <p className="text-xs text-zinc-400 mt-0.5">
            Select your video source and AI clip parameters.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Step 1: Source Selection */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
          <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-4">
            1. Select Video Source
          </label>

          {/* Source Tabs */}
          <div className="grid grid-cols-2 gap-3 mb-5">
            <button
              type="button"
              onClick={() => {
                setSourceType('youtube');
                setErrorMsg('');
              }}
              className={`p-4 rounded-xl border text-left flex items-center gap-3 transition-all ${
                sourceType === 'youtube'
                  ? 'bg-indigo-500/10 border-indigo-500/60 text-white'
                  : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700'
              }`}
            >
              <div className="p-2.5 rounded-lg bg-red-500/10 text-red-400">
                <Youtube className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-semibold">YouTube Video URL</div>
                <div className="text-[11px] text-zinc-400">Podcasts, webinars, speeches</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                setSourceType('upload');
                setErrorMsg('');
              }}
              className={`p-4 rounded-xl border text-left flex items-center gap-3 transition-all ${
                sourceType === 'upload'
                  ? 'bg-indigo-500/10 border-indigo-500/60 text-white'
                  : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700'
              }`}
            >
              <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-400">
                <Upload className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-semibold">Upload Local File</div>
                <div className="text-[11px] text-zinc-400">MP4, MOV up to 500MB</div>
              </div>
            </button>
          </div>

          {/* Input based on type */}
          {sourceType === 'youtube' ? (
            <div className="space-y-3">
              <label className="block text-xs font-medium text-zinc-400">YouTube URL or Video Topic</label>
              <div className="relative">
                <input
                  type="text"
                  value={youtubeUrl}
                  onChange={(e) => setYoutubeUrl(e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <label className="block text-xs font-medium text-zinc-400">Drop MP4 File</label>
              <div className="border-2 border-dashed border-zinc-800 hover:border-indigo-500/50 rounded-xl p-8 text-center bg-zinc-950/50 transition-colors">
                <input
                  type="file"
                  accept="video/mp4,video/quicktime"
                  onChange={handleFileChange}
                  className="hidden"
                  id="file-upload-input"
                />
                <label htmlFor="file-upload-input" className="cursor-pointer block">
                  <Upload className="w-8 h-8 text-indigo-400 mx-auto mb-2" />
                  <span className="text-sm font-semibold text-white block">
                    {uploadedFile ? uploadedFile.name : 'Click to select or drag video file'}
                  </span>
                  <span className="text-xs text-zinc-500 block mt-1">MP4 or MOV supported</span>
                </label>
              </div>
            </div>
          )}

          {/* Optional Custom Title */}
          <div className="mt-4 pt-4 border-t border-zinc-800/80">
            <label className="block text-xs font-medium text-zinc-400 mb-1">Project Name (Optional)</label>
            <input
              type="text"
              value={customTitle}
              onChange={(e) => setCustomTitle(e.target.value)}
              placeholder="e.g. Lex Fridman AI Podcast Highlights"
              className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-lg text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500"
            />
          </div>

        </div>

        {/* Step 2: AI Clip Parameters */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-6">
          <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider">
            2. AI Highlight Settings
          </label>

          {/* Clip Count Choice */}
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-2">
              Number of Short Clips to Cut
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[3, 5, 10].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setClipCount(num as 3 | 5 | 10)}
                  className={`py-3 px-4 rounded-xl border text-center font-bold text-sm transition-all ${
                    clipCount === num
                      ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-500/20'
                      : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {num} Clips
                </button>
              ))}
            </div>
          </div>

          {/* Tone Preference */}
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-2">
              AI Highlight Tone & Focus
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {tones.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setTone(item.name)}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    tone === item.name
                      ? 'bg-indigo-500/10 border-indigo-500/60 text-white'
                      : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                  }`}
                >
                  <div className="text-xs font-bold text-white mb-0.5">{item.name}</div>
                  <div className="text-[11px] text-zinc-400">{item.desc}</div>
                </button>
              ))}
            </div>
          </div>

        </div>

        {errorMsg && (
          <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-xl text-xs text-rose-300">
            {errorMsg}
          </div>
        )}

        {/* Action Button */}
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-semibold transition-colors border border-zinc-800"
          >
            Cancel
          </button>

          <button
            type="submit"
            id="btn-generate-clips-submit"
            className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white text-xs font-bold rounded-xl shadow-lg shadow-indigo-500/25 flex items-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Scissors className="w-4 h-4" />
            <span>Generate {clipCount} Short Clips</span>
          </button>
        </div>

      </form>

    </div>
  );
};
