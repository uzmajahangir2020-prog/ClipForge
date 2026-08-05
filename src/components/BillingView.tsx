import React, { useState } from 'react';
import { Check, Zap, CreditCard, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';
import { UserAccount } from '../types';

interface BillingViewProps {
  userAccount: UserAccount;
  onUpgradeToPro: () => void;
}

export const BillingView: React.FC<BillingViewProps> = ({
  userAccount,
  onUpgradeToPro,
}) => {
  const [isSuccess, setIsSuccess] = useState(false);

  const handleUpgrade = () => {
    onUpgradeToPro();
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Billing & Subscriptions</h1>
        <p className="text-xs text-zinc-400 mt-1">
          Manage your ClipForge AI subscription plan, usage limits, and export quality settings.
        </p>
      </div>

      {/* Current Plan Card */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-xl">
        <div className="space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
            Current Active Plan
          </span>
          <h2 className="text-xl font-extrabold text-white capitalize">
            {userAccount.tier} Plan
          </h2>
          <p className="text-xs text-zinc-400">
            Used <strong className="text-white">{userAccount.videosUsed}</strong> of {userAccount.videosLimit} videos this monthly billing cycle.
          </p>
        </div>

        <div>
          {userAccount.tier === 'free' ? (
            <button
              onClick={handleUpgrade}
              className="px-5 py-3 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white text-xs font-bold rounded-xl shadow-lg shadow-indigo-500/25 flex items-center gap-2 transition-all hover:scale-[1.02]"
            >
              <Zap className="w-4 h-4 text-amber-300" />
              <span>Upgrade to Pro ($19/mo)</span>
            </button>
          ) : (
            <span className="px-4 py-2 bg-emerald-500/20 text-emerald-300 font-bold text-xs rounded-xl border border-emerald-500/30 flex items-center gap-1.5">
              <Check className="w-4 h-4" /> Pro Plan Active
            </span>
          )}
        </div>
      </div>

      {isSuccess && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-xs text-emerald-300 font-semibold flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          Successfully upgraded to Pro Plan! You now have 30 video conversions & 1080p export quality.
        </div>
      )}

      {/* Plans Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Starter Plan */}
        <div className={`p-6 rounded-2xl border transition-all ${
          userAccount.tier === 'free'
            ? 'bg-zinc-900 border-indigo-500/50 shadow-xl'
            : 'bg-zinc-950/60 border-zinc-800'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-white">Free Starter</h3>
            <span className="text-xs text-zinc-400 font-semibold">$0 / mo</span>
          </div>

          <ul className="space-y-2.5 text-xs text-zinc-400 mb-6">
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-400" />
              <span>3 long videos processed per month</span>
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-400" />
              <span>Cut 3 to 5 short clips per video</span>
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-400" />
              <span>720p HD export resolution</span>
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-400" />
              <span>SRT Subtitle & ZIP file exports</span>
            </li>
          </ul>
        </div>

        {/* Pro Plan */}
        <div className={`p-6 rounded-2xl border transition-all ${
          userAccount.tier === 'pro'
            ? 'bg-gradient-to-b from-indigo-950/60 to-zinc-900 border-indigo-500 shadow-2xl'
            : 'bg-zinc-900 border-zinc-800'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-1.5">
                Pro Creator
                <Sparkles className="w-4 h-4 text-amber-400" />
              </h3>
              <span className="text-[10px] text-indigo-300 font-semibold">Recommended for creators</span>
            </div>
            <span className="text-sm font-extrabold text-white">$19 / mo</span>
          </div>

          <ul className="space-y-2.5 text-xs text-zinc-300 mb-6">
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-indigo-400" />
              <strong className="text-white">30 long videos processed per month</strong>
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-indigo-400" />
              <span>Cut up to 10 clips per video</span>
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-indigo-400" />
              <strong className="text-white">1080p Full HD video exports</strong>
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-indigo-400" />
              <span>No watermark & priority fast processing</span>
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-indigo-400" />
              <span>Custom subtitle font styling</span>
            </li>
          </ul>

          {userAccount.tier !== 'pro' && (
            <button
              onClick={handleUpgrade}
              className="w-full py-2.5 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white text-xs font-bold rounded-xl shadow transition-all"
            >
              Upgrade Now
            </button>
          )}
        </div>

      </div>

    </div>
  );
};
