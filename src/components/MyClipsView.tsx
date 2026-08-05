import React, { useState } from 'react';
import { Video, Search, Download, FileText, Play, Scissors, Sparkles, Filter } from 'lucide-react';
import { Project, Clip } from '../types';
import { ClipPlayerModal } from './ClipPlayerModal';
import { downloadTextFile, generateSrtContent } from '../utils/srt';

interface MyClipsViewProps {
  projects: Project[];
  onUpdateProjectClips: (projectId: string, clips: Clip[]) => void;
}

export const MyClipsView: React.FC<MyClipsViewProps> = ({
  projects,
  onUpdateProjectClips,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClip, setSelectedClip] = useState<{ clip: Clip; projectTitle: string; projectId: string } | null>(null);

  // Flatten all clips from all projects
  const allClipsWithProject = projects.flatMap((p) =>
    p.clips.map((clip) => ({
      clip,
      projectTitle: p.title,
      projectId: p.id,
    }))
  );

  const filteredClips = allClipsWithProject.filter(
    (item) =>
      item.clip.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.projectTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.clip.hookReason.toLowerCase().includes(searchTerm.toLowerCase())
  );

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

  const handleUpdateClipInGallery = (updatedClip: Clip) => {
    if (!selectedClip) return;
    const project = projects.find((p) => p.id === selectedClip.projectId);
    if (!project) return;

    const updatedClips = project.clips.map((c) => (c.id === updatedClip.id ? updatedClip : c));
    onUpdateProjectClips(project.id, updatedClips);
    setSelectedClip({
      clip: updatedClip,
      projectTitle: selectedClip.projectTitle,
      projectId: selectedClip.projectId,
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">My Clip Library</h1>
          <p className="text-xs text-zinc-400 mt-0.5">
            Browse, search, and export all generated 9:16 vertical video clips.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search clip titles, hooks..."
            className="w-full pl-9 pr-4 py-2 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      {/* Grid */}
      {filteredClips.length === 0 ? (
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-12 text-center text-zinc-400">
          <Scissors className="w-8 h-8 text-zinc-600 mx-auto mb-3" />
          <p className="text-sm font-semibold text-zinc-300">No clips found matching your search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredClips.map(({ clip, projectTitle, projectId }) => (
            <div
              key={clip.id}
              className="group bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:border-indigo-500/50 transition-all duration-300 flex flex-col justify-between shadow-xl"
            >
              {/* 9:16 Video Frame */}
              <div className="relative aspect-[9/16] bg-zinc-950 overflow-hidden flex items-center justify-center">
                <img
                  src={clip.thumbnailUrl}
                  alt={clip.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-black/40" />

                <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-black/80 text-[10px] font-mono text-zinc-300">
                  {clip.duration}s
                </div>

                {/* Hover Play Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-zinc-950/40 backdrop-blur-[2px]">
                  <button
                    onClick={() => setSelectedClip({ clip, projectTitle, projectId })}
                    className="w-12 h-12 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-lg"
                  >
                    <Play className="w-5 h-5 fill-white ml-0.5" />
                  </button>
                </div>
              </div>

              {/* Clip info */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[10px] text-indigo-400 font-semibold uppercase tracking-wider mb-1 truncate">
                    {projectTitle}
                  </div>
                  <h3
                    onClick={() => setSelectedClip({ clip, projectTitle, projectId })}
                    className="font-bold text-sm text-white line-clamp-2 mb-2 group-hover:text-indigo-300 transition-colors cursor-pointer"
                  >
                    {clip.title}
                  </h3>
                </div>

                <div className="pt-3 border-t border-zinc-800/80 flex items-center justify-between gap-2">
                  <button
                    onClick={() => setSelectedClip({ clip, projectTitle, projectId })}
                    className="flex-1 py-1.5 px-2 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 text-xs font-semibold rounded-lg text-center transition-colors border border-indigo-500/20"
                  >
                    Preview
                  </button>

                  <button
                    onClick={() => handleDownloadSingleMp4(clip)}
                    title="Download MP4"
                    className="p-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white rounded-lg transition-colors"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>

              </div>

            </div>
          ))}
        </div>
      )}

      {selectedClip && (
        <ClipPlayerModal
          clip={selectedClip.clip}
          projectTitle={selectedClip.projectTitle}
          onClose={() => setSelectedClip(null)}
          onUpdateClip={handleUpdateClipInGallery}
        />
      )}

    </div>
  );
};
