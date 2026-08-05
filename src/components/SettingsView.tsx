import React, { useState } from 'react';
import { Sliders, Check, Type, Video, Shield, Save } from 'lucide-react';
import { CaptionStyle, UserAccount } from '../types';

interface SettingsViewProps {
  userAccount: UserAccount;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ userAccount }) => {
  const [defaultCaptionStyle, setDefaultCaptionStyle] = useState<CaptionStyle>('bold_yellow');
  const [defaultClipCount, setDefaultClipCount] = useState<3 | 5 | 10>(5);
  const [enableWatermark, setEnableWatermark] = useState(userAccount.tier === 'free');
  const [savedMsg, setSavedMsg] = useState(false);

  const handleSave = () => {
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 2000);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">App Preferences</h1>
        <p className="text-xs text-zinc-400 mt-0.5">
          Configure default AI clipping defaults and subtitle styling.
        </p>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-6 shadow-xl">
        
        {/* Caption Style */}
        <div>
          <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-3">
            Default Burned-in Caption Style
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { id: 'bold_yellow', name: 'Bold Yellow' },
              { id: 'tiktok', name: 'TikTok White' },
              { id: 'gradient', name: 'Neon Glow' },
              { id: 'minimal', name: 'Minimal' },
            ].map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setDefaultCaptionStyle(st.id as CaptionStyle)}
                className={`py-3 px-3 rounded-xl border text-center text-xs font-semibold transition-all ${
                  defaultCaptionStyle === st.id
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow'
                    : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-white'
                }`}
              >
                {st.name}
              </button>
            ))}
          </div>
        </div>

        {/* Default Clip Count */}
        <div>
          <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-3">
            Default Clip Count Per Ingestion
          </label>
          <div className="grid grid-cols-3 gap-3">
            {[3, 5, 10].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setDefaultClipCount(num as 3 | 5 | 10)}
                className={`py-3 px-3 rounded-xl border text-center text-xs font-bold transition-all ${
                  defaultClipCount === num
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow'
                    : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-white'
                }`}
              >
                {num} Clips
              </button>
            ))}
          </div>
        </div>

        {/* Watermark toggle */}
        <div className="flex items-center justify-between pt-4 border-t border-zinc-800">
          <div>
            <span className="text-xs font-bold text-zinc-200 block">Burn-in ClipForge AI Watermark</span>
            <span className="text-[11px] text-zinc-400">
              {userAccount.tier === 'free' ? 'Required on Free Starter plan.' : 'Can be disabled on Pro Plan.'}
            </span>
          </div>

          <button
            type="button"
            disabled={userAccount.tier === 'free'}
            onClick={() => setEnableWatermark(!enableWatermark)}
            className={`w-12 h-6 rounded-full p-1 transition-colors ${
              enableWatermark ? 'bg-indigo-600' : 'bg-zinc-800'
            } ${userAccount.tier === 'free' ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
          >
            <div
              className={`w-4 h-4 rounded-full bg-white transition-transform ${
                enableWatermark ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

      </div>

      {/* Save Button */}
      <div className="flex items-center justify-between">
        {savedMsg ? (
          <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
            <Check className="w-4 h-4" /> Preferences saved!
          </span>
        ) : <span />}

        <button
          onClick={handleSave}
          className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow flex items-center gap-2 transition-colors"
        >
          <Save className="w-4 h-4" />
          <span>Save Preferences</span>
        </button>
      </div>

    </div>
  );
};
