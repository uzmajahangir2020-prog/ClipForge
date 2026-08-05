import React, { useState, useRef, useEffect } from 'react';
import { 
  X, Play, Pause, Download, Volume2, VolumeX, Scissors, 
  Sparkles, Check, FileText, Type, Sliders, Edit3, Save, RefreshCw 
} from 'lucide-react';
import { Clip, CaptionStyle, WordCaption } from '../types';
import { downloadTextFile, generateSrtContent } from '../utils/srt';

interface ClipPlayerModalProps {
  clip: Clip;
  projectTitle: string;
  onClose: () => void;
  onUpdateClip: (updatedClip: Clip) => void;
}

export const ClipPlayerModal: React.FC<ClipPlayerModalProps> = ({
  clip,
  projectTitle,
  onClose,
  onUpdateClip,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(clip.startTime);
  
  // Trim points state
  const [startTime, setStartTime] = useState(clip.startTime);
  const [endTime, setEndTime] = useState(clip.endTime);
  
  // Captions state
  const [captionEnabled, setCaptionEnabled] = useState(clip.captionEnabled);
  const [captionStyle, setCaptionStyle] = useState<CaptionStyle>(clip.captionStyle || 'bold_yellow');
  
  // Reframing X state (0-100)
  const [reframingX, setReframingX] = useState(clip.reframingX || 50);
  
  // Transcript editing state
  const [transcriptWords, setTranscriptWords] = useState<WordCaption[]>(clip.transcriptWords || []);
  const [isEditingTranscript, setIsEditingTranscript] = useState(false);
  const [clipTitle, setClipTitle] = useState(clip.title);
  const [isSaved, setIsSaved] = useState(false);

  // Sync video time
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      setCurrentTime(video.currentTime);

      // Loop video back to trim startTime if it passes trim endTime
      if (video.currentTime >= endTime) {
        video.currentTime = startTime;
      }
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    return () => video.removeEventListener('timeupdate', handleTimeUpdate);
  }, [startTime, endTime]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        if (videoRef.current.currentTime < startTime || videoRef.current.currentTime >= endTime) {
          videoRef.current.currentTime = startTime;
        }
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleSaveTrim = () => {
    const duration = Math.max(1, Math.round(endTime - startTime));
    const updated: Clip = {
      ...clip,
      title: clipTitle,
      startTime,
      endTime,
      duration,
      captionEnabled,
      captionStyle,
      reframingX,
      transcriptWords,
    };
    onUpdateClip(updated);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleDownloadSrt = () => {
    const srtText = generateSrtContent(transcriptWords);
    const safeTitle = clipTitle.replace(/[^a-z0-9]/gi, '_').toLowerCase();
    downloadTextFile(`${safeTitle}_captions.srt`, srtText);
  };

  const handleDownloadMp4 = () => {
    // In browser client, trigger direct video download
    const a = document.createElement('a');
    a.href = clip.videoUrl;
    a.download = `${clipTitle.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_9x16.mp4`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  // Find active word for live caption overlay
  const activeWord = transcriptWords.find(
    (w) => currentTime >= w.start && currentTime <= w.end
  );

  // Get active word block (group of ~3-4 words around current time)
  const activeWordBlock = transcriptWords.filter((w) => {
    const minStart = (activeWord ? activeWord.start : currentTime) - 1.5;
    const maxEnd = (activeWord ? activeWord.end : currentTime) + 1.5;
    return w.start >= minStart && w.end <= maxEnd;
  });

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      
      <div className="bg-zinc-950 border border-zinc-800 w-full max-w-5xl rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row max-h-[92vh]">
        
        {/* Left Column: 9:16 Vertical Player Preview */}
        <div className="lg:w-96 bg-black flex flex-col items-center justify-center p-4 relative border-b lg:border-b-0 lg:border-r border-zinc-800">
          
          <div className="relative w-full max-w-[280px] aspect-[9/16] bg-zinc-900 rounded-2xl overflow-hidden shadow-2xl border border-zinc-800/80 group">
            
            {/* Dynamic Reframed Canvas Video Player */}
            <video
              ref={videoRef}
              src={clip.videoUrl}
              className="w-full h-full object-cover"
              style={{
                objectPosition: `${reframingX}% center`,
              }}
              playsInline
              onEnded={() => setIsPlaying(false)}
            />

            {/* Burned-in Subtitle Overlay */}
            {captionEnabled && (
              <div className="absolute bottom-16 inset-x-3 text-center pointer-events-none transition-all">
                {activeWordBlock.length > 0 ? (
                  <div
                    className={`inline-block px-3 py-1.5 rounded-xl backdrop-blur-sm transition-all shadow-xl ${
                      captionStyle === 'bold_yellow'
                        ? 'bg-black/90 text-yellow-300 font-black text-sm tracking-wide uppercase border border-yellow-500/40'
                        : captionStyle === 'tiktok'
                        ? 'bg-white text-black font-extrabold text-xs tracking-wider uppercase'
                        : captionStyle === 'gradient'
                        ? 'bg-gradient-to-r from-indigo-600 via-purple-600 to-amber-500 text-white font-extrabold text-xs tracking-wider uppercase'
                        : 'bg-zinc-900/90 text-zinc-100 font-semibold text-xs border border-zinc-700'
                    }`}
                  >
                    {activeWordBlock.map((w, idx) => {
                      const isActive = activeWord && activeWord.word === w.word;
                      return (
                        <span
                          key={idx}
                          className={`mr-1 inline-block transition-transform ${
                            isActive
                              ? 'scale-110 text-amber-300 font-black underline underline-offset-4 decoration-amber-400'
                              : ''
                          }`}
                        >
                          {w.word}
                        </span>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-[10px] text-zinc-400 bg-black/60 px-2 py-1 rounded inline-block">
                    [Captions active]
                  </div>
                )}
              </div>
            )}

            {/* Video Controls Overlay */}
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
              <button
                onClick={togglePlay}
                className="w-12 h-12 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-white ml-0.5" />}
              </button>
              
              <button
                onClick={toggleMute}
                className="w-9 h-9 rounded-full bg-zinc-900/90 text-white flex items-center justify-center shadow"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>

            {/* 9:16 Aspect ratio badge */}
            <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-black/70 backdrop-blur-md text-[10px] font-mono text-zinc-300 border border-zinc-800">
              9:16 Shorts
            </div>

          </div>

          <div className="mt-3 text-[11px] text-zinc-400 flex items-center gap-2">
            <span>Trim length: <strong className="text-white">{Math.round(endTime - startTime)}s</strong></span>
            <span>•</span>
            <span>Start: <strong className="text-white">{Math.round(startTime)}s</strong></span>
          </div>

        </div>

        {/* Right Column: Clip Editor Controls */}
        <div className="flex-1 p-6 flex flex-col justify-between overflow-y-auto max-h-[92vh]">
          
          <div>
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 mb-6">
              <div className="flex-1">
                <input
                  type="text"
                  value={clipTitle}
                  onChange={(e) => setClipTitle(e.target.value)}
                  className="text-lg font-bold text-white bg-transparent border-b border-transparent hover:border-zinc-700 focus:border-indigo-500 focus:outline-none w-full pb-1"
                />
                <p className="text-xs text-zinc-400 mt-1 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                  Hook Reason: {clip.hookReason}
                </p>
              </div>

              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors border border-zinc-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Controls Tabs / Sections */}
            <div className="space-y-6">
              
              {/* 1. Trim In / Out Points */}
              <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <label className="text-xs font-bold text-zinc-300 flex items-center gap-1.5">
                    <Scissors className="w-4 h-4 text-indigo-400" />
                    Trim In / Out Points (Seconds)
                  </label>
                  <span className="text-xs font-mono text-indigo-300">
                    {Math.round(startTime)}s - {Math.round(endTime)}s
                  </span>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-[11px] text-zinc-400 mb-1">
                      <span>Start Cut Time</span>
                      <span>{Math.round(startTime)}s</span>
                    </div>
                    <input
                      type="range"
                      min={Math.max(0, clip.startTime - 20)}
                      max={endTime - 5}
                      step={1}
                      value={startTime}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setStartTime(val);
                        if (videoRef.current) videoRef.current.currentTime = val;
                      }}
                      className="w-full accent-indigo-500 bg-zinc-950 h-2 rounded-lg cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] text-zinc-400 mb-1">
                      <span>End Cut Time</span>
                      <span>{Math.round(endTime)}s</span>
                    </div>
                    <input
                      type="range"
                      min={startTime + 5}
                      max={clip.endTime + 20}
                      step={1}
                      value={endTime}
                      onChange={(e) => setEndTime(Number(e.target.value))}
                      className="w-full accent-indigo-500 bg-zinc-950 h-2 rounded-lg cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              {/* 2. Caption Styling */}
              <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <label className="text-xs font-bold text-zinc-300 flex items-center gap-1.5">
                    <Type className="w-4 h-4 text-indigo-400" />
                    Burn-in Captions
                  </label>

                  <button
                    onClick={() => setCaptionEnabled(!captionEnabled)}
                    className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-colors ${
                      captionEnabled
                        ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40'
                        : 'bg-zinc-800 text-zinc-500'
                    }`}
                  >
                    {captionEnabled ? 'Captions ON' : 'Captions OFF'}
                  </button>
                </div>

                {captionEnabled && (
                  <div>
                    <label className="block text-[11px] text-zinc-400 mb-2">Preset Caption Style</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {[
                        { id: 'bold_yellow', name: 'Bold Yellow' },
                        { id: 'tiktok', name: 'TikTok White' },
                        { id: 'gradient', name: 'Neon Glow' },
                        { id: 'minimal', name: 'Minimal' }
                      ].map((style) => (
                        <button
                          key={style.id}
                          onClick={() => setCaptionStyle(style.id as CaptionStyle)}
                          className={`py-2 px-3 rounded-xl border text-center text-xs font-semibold transition-all ${
                            captionStyle === style.id
                              ? 'bg-indigo-600 border-indigo-500 text-white shadow'
                              : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-white'
                          }`}
                        >
                          {style.name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* 3. Reframing Offset */}
              <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-zinc-300 flex items-center gap-1.5">
                    <Sliders className="w-4 h-4 text-indigo-400" />
                    Horizontal Reframing Focus
                  </label>
                  <span className="text-xs font-mono text-zinc-400">{reframingX}% Center</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={reframingX}
                  onChange={(e) => setReframingX(Number(e.target.value))}
                  className="w-full accent-indigo-500 bg-zinc-950 h-2 rounded-lg cursor-pointer"
                />
              </div>

              {/* 4. Edit Transcript Words */}
              <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <label className="text-xs font-bold text-zinc-300 flex items-center gap-1.5">
                    <Edit3 className="w-4 h-4 text-indigo-400" />
                    Transcript Words
                  </label>
                  <button
                    onClick={() => setIsEditingTranscript(!isEditingTranscript)}
                    className="text-[11px] font-semibold text-indigo-400 hover:underline"
                  >
                    {isEditingTranscript ? 'Done Editing' : 'Edit Words'}
                  </button>
                </div>

                <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto p-2 bg-zinc-950 rounded-xl border border-zinc-800/80">
                  {transcriptWords.map((w, idx) => (
                    <div key={idx} className="inline-flex items-center">
                      {isEditingTranscript ? (
                        <input
                          type="text"
                          value={w.word}
                          onChange={(e) => {
                            const newWords = [...transcriptWords];
                            newWords[idx].word = e.target.value;
                            setTranscriptWords(newWords);
                          }}
                          className="w-20 px-1.5 py-0.5 bg-zinc-900 border border-zinc-700 rounded text-xs text-yellow-300 font-mono"
                        />
                      ) : (
                        <span className="px-2 py-1 rounded bg-zinc-900 text-xs text-zinc-300 border border-zinc-800">
                          {w.word}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>

          {/* Modal Footer Actions */}
          <div className="mt-6 pt-4 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-3">
            
            <div className="flex items-center gap-2">
              <button
                onClick={handleDownloadMp4}
                className="px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <Download className="w-4 h-4 text-indigo-400" />
                <span>Download MP4</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              {isSaved && (
                <span className="text-xs text-emerald-400 flex items-center gap-1 font-semibold animate-fade-in">
                  <Check className="w-4 h-4" /> Saved!
                </span>
              )}

              <button
                onClick={handleSaveTrim}
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-indigo-500/20 flex items-center gap-1.5 transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>Save Changes</span>
              </button>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
