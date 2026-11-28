import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search, Hash, FileText, Copy, Moon, Sun, ExternalLink, CornerDownLeft,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from './Icons';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const { profile, projects } = PORTFOLIO_DATA;

export const OPEN_PALETTE_EVENT = 'kg:open-palette';

export default function CommandPalette({ darkMode, setDarkMode }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState('');
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const close = () => {
    setOpen(false);
    setQuery('');
    setActive(0);
  };

  const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  const openUrl = (url) => window.open(url, '_blank', 'noopener,noreferrer');

  const commands = useMemo(
    () => [
      ...[
        ['about', 'About'],
        ['experience', 'Experience'],
        ['projects', 'Projects'],
        ['skills', 'Skills'],
        ['beyond', 'Beyond Code'],
        ['contact', 'Contact'],
      ].map(([id, label]) => ({
        group: 'Navigate',
        label: `Go to ${label}`,
        icon: Hash,
        run: () => goTo(id),
      })),
      { group: 'Actions', label: 'Open résumé (PDF)', icon: FileText, run: () => openUrl(profile.resumeUrl) },
      {
        group: 'Actions',
        label: 'Copy email address',
        hint: profile.email,
        icon: Copy,
        run: () => {
          navigator.clipboard?.writeText(profile.email);
          setToast('Email copied');
        },
      },
      {
        group: 'Actions',
        label: darkMode ? 'Switch to light mode' : 'Switch to dark mode',
        icon: darkMode ? Sun : Moon,
        run: () => setDarkMode(!darkMode),
      },
      { group: 'Profiles', label: 'GitHub', icon: GithubIcon, run: () => openUrl(profile.github) },
      { group: 'Profiles', label: 'LinkedIn', icon: LinkedinIcon, run: () => openUrl(profile.linkedin) },
      { group: 'Profiles', label: 'LeetCode', icon: LeetCodeIcon, run: () => openUrl(profile.leetcode) },
      ...projects.map((p) => ({
        group: 'Projects',
        label: p.title,
        hint: p.demo ? 'Live demo' : 'Source code',
        icon: ExternalLink,
        run: () => openUrl(p.demo || p.github),
      })),
    ],
    [darkMode, setDarkMode]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => `${c.group} ${c.label} ${c.hint || ''}`.toLowerCase().includes(q));
  }, [commands, query]);

  // Global shortcut (Ctrl/Cmd + K) and custom open event from the navbar button.
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener(OPEN_PALETTE_EVENT, onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 0);
  }, [open]);

  useEffect(() => setActive(0), [query]);

  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 1800);
    return () => clearTimeout(t);
  }, [toast]);

  const runCommand = (cmd) => {
    close();
    cmd.run();
  };

  const onInputKey = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, filtered.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === 'Enter' && filtered[active]) {
      e.preventDefault();
      runCommand(filtered[active]);
    } else if (e.key === 'Escape') {
      close();
    }
  };

  let lastGroup = null;

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-start justify-center px-4 pt-[15vh] bg-slate-950/50 backdrop-blur-xs"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 px-4 border-b border-slate-200 dark:border-slate-800">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onInputKey}
                placeholder="Type a command or search…"
                className="w-full py-3.5 bg-transparent text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
                aria-label="Search commands"
              />
              <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-slate-400">
                Esc
              </kbd>
            </div>

            <ul ref={listRef} className="max-h-80 overflow-y-auto py-2" role="listbox">
              {filtered.length === 0 && (
                <li className="px-4 py-6 text-center text-sm text-slate-500">No results</li>
              )}
              {filtered.map((cmd, i) => {
                const Icon = cmd.icon;
                const header = cmd.group !== lastGroup ? cmd.group : null;
                lastGroup = cmd.group;
                return (
                  <React.Fragment key={`${cmd.group}-${cmd.label}`}>
                    {header && (
                      <li className="px-4 pt-2 pb-1 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        {header}
                      </li>
                    )}
                    <li
                      data-index={i}
                      role="option"
                      aria-selected={i === active}
                      onMouseMove={() => setActive(i)}
                      onClick={() => runCommand(cmd)}
                      className={`mx-2 flex items-center gap-3 px-3 py-2 rounded-lg text-sm cursor-pointer ${
                        i === active
                          ? 'bg-accent-50 dark:bg-accent-950/60 text-accent-700 dark:text-accent-300'
                          : 'text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0 opacity-70" />
                      <span className="flex-1 truncate">{cmd.label}</span>
                      {cmd.hint && <span className="text-xs text-slate-400 truncate">{cmd.hint}</span>}
                      {i === active && <CornerDownLeft className="w-3.5 h-3.5 opacity-60" />}
                    </li>
                  </React.Fragment>
                );
              })}
            </ul>
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[70] px-4 py-2 rounded-lg bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-xs font-semibold shadow-lg">
          {toast}
        </div>
      )}
    </>
  );
}
