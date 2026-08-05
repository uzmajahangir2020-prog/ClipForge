import React, { useState } from 'react';
import { 
  PlusCircle, Video, Scissors, Sparkles, CheckCircle2, Clock, 
  ChevronRight, Folder, CreditCard, Play, Trash2, ArrowRight, Link as LinkIcon,
  FileText, Zap
} from 'lucide-react';
import { Project, UserAccount } from '../types';

interface DashboardViewProps {
  projects: Project[];
  userAccount: UserAccount;
  onNewProject: () => void;
  onSelectProject: (project: Project) => void;
  onDeleteProject: (projectId: string) => void;
  onOpenUpgrade: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  projects,
  userAccount,
  onNewProject,
  onSelectProject,
  onDeleteProject,
  onOpenUpgrade,
}) => {
  const [quickUrl, setQuickUrl] = useState('');
  const totalClips = projects.reduce((acc, p) => acc + p.clips.length, 0);
  const spotlightProject = projects[0] || null;

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNewProject();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 select-none">
      
      {/* Main Bento Grid Container */}
      <div className="grid grid-cols-12 gap-5">
        
        {/* Bento 1: Primary Action & Quick Ingest Hero (Col-span 8) */}
        <section className="col-span-12 lg:col-span-8 bg-zinc-900/90 border border-zinc-800 rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6 relative overflow-hidden shadow-2xl group">
          
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none transition-opacity group-hover:opacity-20">
            <svg className="w-56 h-56 text-indigo-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23 12l-2.44-2.79.34-3.69-3.61-.82-1.89-3.2L12 2.96 8.6 1.5l-1.89 3.2-3.61.82.34 3.69L1 12l2.44 2.79-.34 3.69 3.61.82 1.89 3.2L12 21.04l3.4 1.46 1.89-3.2 3.61-.82-.34-3.69L23 12zm-12.91 4.72l-3.8-3.81 1.48-1.48 2.32 2.33 5.85-5.87 1.48 1.48-7.33 7.35z"/>
            </svg>
          </div>

          <div className="space-y-3 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-semibold border border-indigo-500/20">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Video Repurposing Engine</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Turn Any Video Into{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-amber-300">
                Viral Shorts
              </span>
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-lg">
              Whisper transcription, Gemini 3.6 Flash moment scoring, 9:16 vertical face reframing & burned-in subtitle animation.
            </p>
          </div>

          {/* Quick Input Bar */}
          <form onSubmit={handleQuickSubmit} className="relative z-10 space-y-3">
            <div className="relative">
              <LinkIcon className="w-4 h-4 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={quickUrl}
                onChange={(e) => setQuickUrl(e.target.value)}
                placeholder="Paste YouTube URL here..."
                className="w-full bg-zinc-950 border border-zinc-700/80 rounded-2xl pl-11 pr-32 py-3.5 text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-indigo-500 transition-colors shadow-inner"
              />
              <button
                type="submit"
                id="bento-btn-generate"
                className="absolute right-2 top-1.5 bottom-1.5 px-4 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl transition-all shadow-md shadow-indigo-600/30 flex items-center gap-1.5"
              >
                <span>Generate Clips</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center gap-4 text-xs">
              <span className="text-zinc-500">Or drag & drop local file</span>
              <button
                type="button"
                onClick={onNewProject}
                className="text-indigo-400 font-medium hover:text-indigo-300 transition-colors underline underline-offset-2"
              >
                Upload MP4 File
              </button>
            </div>
          </form>

        </section>

        {/* Bento 2: Processing Settings Panel (Col-span 4) */}
        <section className="col-span-12 md:col-span-6 lg:col-span-4 bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex flex-col justify-between shadow-xl">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-500 mb-4">
              Processing Settings
            </h3>

            <div className="space-y-4 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-zinc-300 font-medium">Default Clip Count</span>
                <div className="flex bg-zinc-950 p-1 rounded-xl border border-zinc-800">
                  <span className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-indigo-600 text-white">3</span>
                  <span className="px-2.5 py-1 text-[11px] font-semibold text-zinc-400">5</span>
                  <span className="px-2.5 py-1 text-[11px] font-semibold text-zinc-400">10</span>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-zinc-300 font-medium">Export Aspect Ratio</span>
                <span className="text-xs font-mono bg-zinc-950 px-2.5 py-1 border border-zinc-800 rounded-lg text-indigo-400 font-bold">
                  9:16 Vertical Shorts
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-zinc-300 font-medium">Subtitle Styling</span>
                <span className="text-xs font-semibold text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                  Bold Yellow Highlight
                </span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-800/80 space-y-2">
            <div className="flex items-center gap-2 text-xs text-zinc-400">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>AI Engine: <strong>Gemini 3.6 Flash</strong></span>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-zinc-400">
              <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" />
              <span>Whisper v3 Audio Transcription Active</span>
            </div>
          </div>
        </section>

        {/* Bento 3: Subscription & Credits Bento (Col-span 4) */}
        <section className="col-span-12 md:col-span-6 lg:col-span-4 bg-gradient-to-br from-indigo-950/40 via-zinc-900 to-zinc-900 border border-indigo-500/30 rounded-3xl p-6 flex flex-col justify-between shadow-xl">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-[10px] font-extrabold text-indigo-400 uppercase tracking-widest block mb-1">
                {userAccount.tier === 'pro' ? 'PRO CREATOR PLAN' : 'FREE STARTER PLAN'}
              </span>
              <p className="text-sm font-bold text-white">
                {userAccount.creditsRemaining} <span className="text-xs font-normal text-zinc-400">/ {userAccount.videosLimit} videos left</span>
              </p>
            </div>
            <div className="w-9 h-9 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center">
              <Zap className="w-4 h-4 text-amber-300" />
            </div>
          </div>

          <div className="my-4 space-y-2">
            <div className="flex justify-between text-[11px] text-zinc-400">
              <span>Monthly Allowance</span>
              <span>{Math.round(((userAccount.videosLimit - userAccount.creditsRemaining) / userAccount.videosLimit) * 100)}% used</span>
            </div>
            <div className="w-full bg-zinc-950 h-2 rounded-full overflow-hidden border border-zinc-800">
              <div
                className="bg-gradient-to-r from-indigo-500 to-violet-500 h-full rounded-full"
                style={{ width: `${Math.min(100, Math.max(10, ((userAccount.videosLimit - userAccount.creditsRemaining) / userAccount.videosLimit) * 100))}%` }}
              />
            </div>
          </div>

          <button
            onClick={onOpenUpgrade}
            className="w-full py-2.5 bg-white hover:bg-zinc-100 text-zinc-950 text-xs font-bold rounded-xl uppercase tracking-wider transition-colors shadow-md"
          >
            {userAccount.tier === 'pro' ? 'Manage Plan' : 'Upgrade to Pro ($19)'}
          </button>
        </section>

        {/* Bento 4: Live Pipeline Progress Simulation (Col-span 5) */}
        <section className="col-span-12 lg:col-span-5 bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex flex-col justify-between shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-500 italic">
              Live Pipeline Architecture
            </h3>
            <span className="px-2 py-0.5 bg-indigo-500/10 text-indigo-400 text-[10px] font-bold rounded border border-indigo-500/20">
              PIPELINE ONLINE
            </span>
          </div>

          <div className="space-y-4">
            {/* Step 1 */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4" />
              </div>
              <div className="flex-grow">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-zinc-200 font-medium">Whisper Transcription</span>
                  <span className="text-emerald-400 font-mono text-[11px]">Completed</span>
                </div>
                <div className="h-1 bg-emerald-500 w-full rounded-full" />
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="flex-grow">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-zinc-200 font-medium">Moment Detection (LLM)</span>
                  <span className="text-indigo-400 font-mono text-[11px]">85%</span>
                </div>
                <div className="h-1 bg-zinc-950 w-full rounded-full overflow-hidden border border-zinc-800">
                  <div className="bg-indigo-500 h-full w-[85%] rounded-full" />
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex items-center gap-3 opacity-75">
              <div className="w-8 h-8 rounded-xl bg-zinc-950 text-zinc-400 border border-zinc-800 flex items-center justify-center shrink-0">
                <Scissors className="w-4 h-4" />
              </div>
              <div className="flex-grow">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-zinc-200 font-medium">Face-Bias 9:16 Reframe</span>
                  <span className="text-zinc-400 font-mono text-[11px]">Ready</span>
                </div>
                <div className="h-1 bg-zinc-950 w-full rounded-full border border-zinc-800">
                  <div className="bg-violet-500 h-full w-[40%] rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bento 5: Spotlight Recent Project Card (Col-span 3) */}
        {spotlightProject ? (
          <section className="col-span-12 md:col-span-6 lg:col-span-3 bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden flex flex-col justify-between shadow-xl group">
            <div className="h-32 bg-zinc-950 relative overflow-hidden">
              {spotlightProject.clips[0]?.thumbnailUrl ? (
                <img
                  src={spotlightProject.clips[0].thumbnailUrl}
                  alt={spotlightProject.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-70"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-tr from-indigo-950 to-zinc-900 flex items-center justify-center">
                  <Video className="w-8 h-8 text-zinc-600" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-black/40" />
              <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/80 text-[10px] font-mono text-indigo-300 border border-indigo-500/30">
                Spotlight
              </div>
            </div>

            <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
              <div>
                <h4 className="text-xs font-bold text-zinc-100 line-clamp-1 mb-1">
                  {spotlightProject.title}
                </h4>
                <p className="text-[11px] text-zinc-400">
                  {spotlightProject.clips.length} Clips Cut • {spotlightProject.tone}
                </p>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-zinc-800">
                <div className="flex justify-between items-center text-[10px] uppercase font-bold text-zinc-400">
                  <span>Viral Potential</span>
                  <span className="text-indigo-400 font-mono">92% High</span>
                </div>
                <div className="w-full bg-zinc-950 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-indigo-500 to-purple-400 h-full w-[92%] rounded-full" />
                </div>
              </div>

              <button
                onClick={() => onSelectProject(spotlightProject)}
                className="w-full py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl transition-colors flex items-center justify-center gap-1"
              >
                <span>View Project Clips</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </section>
        ) : (
          <section className="col-span-12 md:col-span-6 lg:col-span-3 bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex flex-col items-center justify-center text-center shadow-xl">
            <Video className="w-8 h-8 text-zinc-600 mb-2" />
            <span className="text-xs font-bold text-zinc-300">No Projects Yet</span>
            <p className="text-[11px] text-zinc-400 mt-1 mb-4">Ingest your first video to start building short clips.</p>
            <button
              onClick={onNewProject}
              className="px-4 py-2 bg-indigo-600 text-white text-xs font-bold rounded-xl"
            >
              New Project
            </button>
          </section>
        )}

      </div>

      {/* Projects Grid Showcase */}
      <div className="pt-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
            <Folder className="w-4 h-4 text-indigo-400" />
            <span>All Video Projects</span>
          </h2>
          <span className="text-xs text-zinc-400">{projects.length} Total</span>
        </div>

        {projects.length === 0 ? (
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-12 text-center shadow-xl">
            <Video className="w-10 h-10 text-zinc-600 mx-auto mb-3" />
            <h3 className="text-base font-semibold text-zinc-200">No projects yet</h3>
            <p className="text-xs text-zinc-400 max-w-sm mx-auto mt-1 mb-6">
              Paste a YouTube URL or drag and drop your first MP4 video to generate short clips.
            </p>
            <button
              onClick={onNewProject}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl"
            >
              Start First Video
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map((project) => (
              <div
                key={project.id}
                className="group bg-zinc-900/90 border border-zinc-800 rounded-2xl p-5 flex flex-col justify-between hover:border-indigo-500/50 transition-all duration-300 shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-full bg-zinc-950 border border-zinc-800 text-zinc-300 text-[10px] font-semibold uppercase tracking-wider">
                      {project.sourceType}
                    </span>
                    <span className="text-[11px] font-mono text-zinc-400">
                      {new Date(project.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <h3 
                    onClick={() => onSelectProject(project)}
                    className="font-bold text-sm text-white line-clamp-2 mb-2 group-hover:text-indigo-300 transition-colors cursor-pointer"
                  >
                    {project.title}
                  </h3>

                  <p className="text-xs text-zinc-400 line-clamp-1 mb-4">
                    Tone: <strong className="text-zinc-300">{project.tone}</strong>
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{project.clips.length} Clips Cut</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onDeleteProject(project.id)}
                      title="Delete project"
                      className="p-1.5 bg-zinc-800 hover:bg-rose-500/20 text-zinc-400 hover:text-rose-400 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => onSelectProject(project)}
                      className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl flex items-center gap-1 transition-colors"
                    >
                      <span>View Clips</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};

