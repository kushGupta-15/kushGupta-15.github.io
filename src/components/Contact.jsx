import React, { useState } from 'react';
import { Mail, MapPin, Copy, Check, Send, ExternalLink } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from './Icons';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useLiveStats } from '../context/StatsContext';

export default function Contact() {
  const { profile } = PORTFOLIO_DATA;
  const { stats, isLive } = useLiveStats();
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  // idle | sending | sent | error | mailto
  const [status, setStatus] = useState('idle');
  const canSendDirectly = Boolean(profile.contactFormKey);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const openMailClient = () => {
    const mailtoUrl = `mailto:${profile.email}?subject=Portfolio Inquiry from ${encodeURIComponent(
      formState.name
    )}&body=${encodeURIComponent(formState.message + '\n\nFrom: ' + formState.email)}`;
    window.location.href = mailtoUrl;
    setStatus('mailto');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canSendDirectly) {
      openMailClient();
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: profile.contactFormKey,
          subject: `Portfolio inquiry from ${formState.name}`,
          from_name: formState.name,
          name: formState.name,
          email: formState.email,
          message: formState.message,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || 'Request failed');
      setStatus('sent');
      setFormState({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  const socials = [
    {
      name: 'GitHub',
      href: profile.github,
      icon: GithubIcon,
      username: stats.github.isLive ? `@kushGupta-15 (${stats.github.publicRepos} repos)` : '@kushGupta-15'
    },
    { name: 'LinkedIn', href: profile.linkedin, icon: LinkedinIcon, username: 'Kush Gupta' },
    {
      name: 'LeetCode',
      href: profile.leetcode,
      icon: LeetCodeIcon,
      username: `${stats.leetcode.badge || 'Knight'} (${stats.leetcode.rating})`,
      isLive: isLive,
    },
    { name: 'FIDE Chess', href: profile.fide, icon: ExternalLink, username: 'ID: 25129937' },
  ];

  return (
    <section id="contact" className="py-20 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        {/* Section Header */}
        <div className="space-y-2">
          <h2 className="font-mono text-xs font-semibold tracking-widest text-accent-600 dark:text-accent-400 uppercase">
            Contact
          </h2>
          <p className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Let's Start a Conversation
          </p>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-xl">
            Currently open to full-time Software Engineer positions, distributed backend engineering, and frontend systems roles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">

          {/* Left Column: Direct Info & Social Cards */}
          <div className="space-y-6">

            {/* Primary Email Card */}
            <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Direct Email</span>
                <button
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-600 dark:text-accent-400 hover:text-accent-700 dark:hover:text-accent-300 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span className="text-emerald-600 dark:text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={`mailto:${profile.email}`}
                className="block text-lg font-bold text-slate-900 dark:text-white hover:text-accent-600 dark:hover:text-accent-400 transition-colors"
              >
                {profile.email}
              </a>

              <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>{profile.location}</span>
              </div>
            </div>

            {/* Social Channels Grid */}
            <div className="grid grid-cols-2 gap-3">
              {socials.map((s, idx) => {
                const Icon = s.icon;
                return (
                  <a
                    key={idx}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs hover:border-slate-300 dark:hover:border-slate-700 transition-colors group space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <Icon className="w-4 h-4 text-slate-500 group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors" />
                      <div className="flex items-center gap-1.5">
                        {s.isLive && (
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                            <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
                            Live
                          </span>
                        )}
                        <ExternalLink className="w-3 h-3 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </div>
                    <div className="text-xs font-semibold text-slate-900 dark:text-white">
                      {s.name}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {s.username}
                    </div>
                  </a>
                );
              })}
            </div>

          </div>

          {/* Right Column: Clean Inquiry Form */}
          <div className="p-6 sm:p-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs space-y-5">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white tracking-tight">
              Send a Direct Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-semibold text-slate-700 dark:text-slate-300">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Morgan"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-accent-600 dark:focus:border-accent-400 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-slate-700 dark:text-slate-300">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="alex@company.com"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-accent-600 dark:focus:border-accent-400 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-slate-700 dark:text-slate-300">Message</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Tell me about your team, project, or role..."
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-accent-600 dark:focus:border-accent-400 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full disabled:opacity-60 disabled:cursor-wait inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold bg-slate-900 text-white dark:bg-white dark:text-slate-900 hover:bg-accent-600 dark:hover:bg-accent-500 dark:hover:text-white transition-colors cursor-pointer shadow-xs"
              >
                <Send className="w-3.5 h-3.5" />
                <span>
                  {status === 'sending' ? 'Sending...' : canSendDirectly ? 'Send Message' : 'Send via Mail Client'}
                </span>
              </button>

              <div aria-live="polite">
                {status === 'sent' && (
                  <p className="text-[11px] text-emerald-600 dark:text-emerald-400 text-center font-medium">
                    Thanks! Your message has been sent. I'll get back to you soon.
                  </p>
                )}
                {status === 'mailto' && (
                  <p className="text-[11px] text-emerald-600 dark:text-emerald-400 text-center font-medium">
                    Opening mail client with your prefilled message...
                  </p>
                )}
                {status === 'error' && (
                  <p className="text-[11px] text-rose-600 dark:text-rose-400 text-center font-medium">
                    Couldn't send right now.{' '}
                    <button type="button" onClick={openMailClient} className="underline cursor-pointer">
                      Use your mail app instead
                    </button>
                    .
                  </p>
                )}
              </div>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
