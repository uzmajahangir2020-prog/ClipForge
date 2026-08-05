import React, { useState } from 'react';
import { 
  ArrowLeft, Download, Scissors, Play, FileText, Trash2, 
  Sparkles, CheckCircle, Clock, Youtube, ExternalLink, RefreshCw, FolderDown 
} from 'lucide-react';
import { Project, Clip } from '../types';
import { downloadAllClipsZip, downloadTextFile, generateSrtContent } from '../utils/srt';
import { ClipPlayerModal } from './ClipPlayerModal';

interface ProjectDetailViewProps {
  project: Project;
  onBack: () => void;
  onUpdateProjectClips: (projectId: string, clips: Clip[]) => void;
}

export const ProjectDetailView: React.FC<ProjectDetailViewProps> = ({
  project,
  onBack,
  onUpdateProjectClips,
}) => {
  const [selectedClip, setSelectedClip] = useState<Clip | null>(null);
  const [isZipping, setIsZipping] = useState(false);

  const handleDeleteClip = (clipId: string) => {
    const updated = project.clips.filter((c) => c.id !== clipId);
    onUpdateProjectClips(project.id, updated);
  };

  const handleUpdateSingleClip = (updatedClip: Clip) => {
    const updatedClips = project.clips.map((c) => (c.id === updatedClip.id ? updatedClip : c));
    onUpdateProjectClips(project.id, updatedClips);
    setSelectedClip(updatedClip);
  };

  const handleDownloadAllZip = async () => {
    try {
      setIsZipping(true);
      await downloadAllClipsZip(project.title, project.clips);
    } catch (err) {
      console.error('Failed to download zip:', err);
    } finally {
      setIsZipping(false);
    }
  };

  const handleDownloadSingleSrt = (clip: Clip) => {
    const srtText = generateSrtContent(clip.transcriptWords);
    const safeTitle = clip.title.replace(/[^a-z0-9]/gi, '_').toLowerCase();
    downloadTextFile(`${safeTitle}_captions.srt`, srtText);
  };

  const handleDownloadSingleMp4 = (clip: Clip) => {
    const a = document.createElement('a');
    a.href = clip.videoUrl;
    a.download = `${clip.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_9x16.mp4`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Back Button & Project Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors border border-zinc-800"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {project.title}
              </h1>
              <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[11px] font-semibold flex items-center gap-1">
                <CheckCircle className="w-3 h-3" />
                {project.clips.length} Clips Cut
              </span>
            </div>
            
            <p className="text-xs text-zinc-400 mt-1 flex items-center gap-2">
              <span>Source: <strong className="text-zinc-300 capitalize">{project.sourceType}</strong></span>
              <span>•</span>
              <span>Target Tone: <strong className="text-zinc-300">{project.tone}</strong></span>
              <span>•</span>
              <span>Created {new Date(project.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            </p>
          </div>
        </div>

        {/* Bulk Actions Header Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleDownloadAllZip}
            disabled={isZipping || project.clips.length === 0}
            id="btn-download-all-zip"
            className="px-4 py-2.5 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 disabled:opacity-50 text-white text-xs font-bold rounded-xl shadow-lg shadow-indigo-500/20 flex items-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <FolderDown className="w-4 h-4" />
            <span>{isZipping ? 'Generating ZIP Archive...' : 'Download All as ZIP'}</span>
          </button>
        </div>

      </div>

      {/* Grid of Generated 9:16 Vertical Clips */}
      {project.clips.length === 0 ? (
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-12 text-center text-zinc-400">
          <Scissors className="w-8 h-8 text-zinc-600 mx-auto mb-3" />
          <p className="text-sm font-semibold text-zinc-300">No clips in this project.</p>
          <button
            onClick={onBack}
            className="mt-4 px-4 py-2 bg-indigo-600 text-white text-xs font-semibold rounded-xl"
          >
            Back to Dashboard
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {project.clips.map((clip, idx) => (
            <div
              key={clip.id}
              className="group bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:border-indigo-500/50 transition-all duration-300 flex flex-col justify-between shadow-xl"
            >
              {/* 9:16 Vertical Video Preview Container */}
              <div className="relative aspect-[9/16] bg-zinc-950 overflow-hidden flex items-center justify-center">
                
                <img
                  src={clip.thumbnailUrl}
                  alt={clip.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-black/40" />

                {/* Duration Badge */}
                <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-black/80 backdrop-blur-md text-[10px] font-mono text-zinc-300 border border-zinc-800">
                  {clip.duration}s
                </div>

                {/* Timestamp cut badge */}
                <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-indigo-500/20 backdrop-blur-md text-[10px] font-mono text-indigo-300 border border-indigo-500/30">
                  {Math.round(clip.startTime)}s - {Math.round(clip.endTime)}s
                </div>

                {/* Subtitle Burn-in Sample Simulation */}
                {clip.captionEnabled && (
                  <div className="absolute bottom-16 inset-x-3 text-center pointer-events-none">
                    <span className="inline-block px-2.5 py-1 rounded-lg bg-black/90 backdrop-blur-sm text-yellow-300 font-extrabold text-xs tracking-wide uppercase border border-yellow-500/30 shadow-lg line-clamp-2">
                      "{clip.transcriptWords[0]?.word || 'VIRAL'} {clip.transcriptWords[1]?.word || 'HOOK'}"
                    </span>
                  </div>
                )}

                {/* Hover Play Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-zinc-950/40 backdrop-blur-[2px]">
                  <button
                    onClick={() => setSelectedClip(clip)}
                    className="w-12 h-12 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform"
                  >
                    <Play className="w-5 h-5 fill-white ml-0.5" />
                  </button>
                </div>

              </div>

              {/* Clip Card Content */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 
                    onClick={() => setSelectedClip(clip)}
                    className="font-bold text-sm text-white line-clamp-2 mb-2 group-hover:text-indigo-300 transition-colors cursor-pointer"
                  >
                    {clip.title}
                  </h3>

                  <p className="text-[11px] text-zinc-400 line-clamp-2 mb-4">
                    ⚡ {clip.hookReason}
                  </p>
                </div>

                {/* Per-Clip Actions: Preview, Download MP4, Download SRT, Delete */}
                <div className="pt-3 border-t border-zinc-800/80 flex items-center justify-between gap-1">
                  
                  <button
                    onClick={() => setSelectedClip(clip)}
                    className="flex-1 py-1.5 px-2 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 text-xs font-semibold rounded-lg text-center transition-colors border border-indigo-500/20"
                  >
                    Preview
                  </button>

                  <button
                    onClick={() => handleDownloadSingleMp4(clip)}
                    title="Download MP4 Video"
                    className="p-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white rounded-lg transition-colors"
                  >
                    <Download className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleDeleteClip(clip.id)}
                    title="Delete Clip"
                    className="p-1.5 bg-zinc-800 hover:bg-rose-500/20 text-zinc-400 hover:text-rose-400 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                </div>

              </div>

            </div>
          ))}
        </div>
      )}

      {/* Clip Player & Editor Modal */}
      {selectedClip && (
        <ClipPlayerModal
          clip={selectedClip}
          projectTitle={project.title}
          onClose={() => setSelectedClip(null)}
          onUpdateClip={handleUpdateSingleClip}
        />
      )}

    </div>
  );
};
