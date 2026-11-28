import React, { useMemo } from 'react';
import { ExternalLink, Trophy, Flame, CalendarDays } from 'lucide-react';
import { LeetCodeIcon } from './Icons';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useLiveStats } from '../context/StatsContext';
import { Reveal } from './Motion';

const DAY = 86400;
const WEEKS = 53;
const LEVELS = [
  'bg-slate-100 dark:bg-slate-800',
  'bg-accent-200 dark:bg-accent-900',
  'bg-accent-300 dark:bg-accent-700',
  'bg-accent-500 dark:bg-accent-500',
  'bg-accent-700 dark:bg-accent-300',
];

function level(count) {
  if (!count) return 0;
  if (count < 3) return 1;
  if (count < 6) return 2;
  if (count < 10) return 3;
  return 4;
}

// Turns LeetCode's { unixSeconds: count } calendar into week columns for the last year.
function buildHeatmap(calendar) {
  const counts = new Map();
  for (const [ts, c] of Object.entries(calendar)) {
    const day = Math.floor(Number(ts) / DAY);
    counts.set(day, (counts.get(day) || 0) + Number(c));
  }

  const today = Math.floor(Date.now() / 1000 / DAY);
  const todayWeekday = new Date(today * DAY * 1000).getUTCDay();
  const start = today - todayWeekday - (WEEKS - 1) * 7; // a Sunday, 53 weeks back

  const weeks = [];
  let total = 0;
  let activeDays = 0;
  let streak = 0;
  let maxStreak = 0;

  for (let w = 0; w < WEEKS; w++) {
    const days = [];
    for (let d = 0; d < 7; d++) {
      const day = start + w * 7 + d;
      if (day > today) {
        days.push(null);
        continue;
      }
      const count = counts.get(day) || 0;
      total += count;
      if (count) {
        activeDays += 1;
        streak += 1;
        maxStreak = Math.max(maxStreak, streak);
      } else {
        streak = 0;
      }
      days.push({ day, count });
    }
    weeks.push(days);
  }
  return { weeks, total, activeDays, maxStreak };
}

const fmtDate = (day) =>
  new Date(day * DAY * 1000).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export default function BeyondCode({ darkMode }) {
  const { profile, achievements } = PORTFOLIO_DATA;
  const { stats } = useLiveStats();
  const calendar = stats.leetcode.calendar;
  const heatmap = useMemo(() => (calendar ? buildHeatmap(calendar) : null), [calendar]);
  const chess = achievements.find((a) => a.title.toLowerCase().includes('chess'));

  return (
    <section id="beyond" className="py-20 border-b border-slate-200 dark:border-slate-800/80 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-2">
          <h2 className="font-mono text-xs font-semibold tracking-widest text-accent-600 dark:text-accent-400 uppercase">
            Beyond Code
          </h2>
          <p className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Algorithms by day, chess by night.
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl">
            Live LeetCode activity, and today's Lichess puzzle if you fancy a challenge.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* LeetCode activity */}
          <Reveal className="lg:col-span-3 flex">
            <div className="w-full p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs space-y-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 font-semibold text-sm text-slate-900 dark:text-white">
                  <LeetCodeIcon className="w-4 h-4 text-accent-600 dark:text-accent-400" />
                  <span>LeetCode activity</span>
                </div>
                <a
                  href={profile.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-accent-600 dark:text-accent-400 hover:underline"
                >
                  Profile <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {[
                  { icon: Trophy, value: stats.leetcode.rating, label: `${stats.leetcode.badge || 'Knight'} rating` },
                  { icon: CalendarDays, value: heatmap ? heatmap.activeDays : '—', label: 'Active days (1 yr)' },
                  { icon: Flame, value: heatmap ? heatmap.maxStreak : '—', label: 'Longest streak' },
                ].map(({ icon: Icon, value, label }) => (
                  <div key={label} className="space-y-0.5">
                    <div className="flex items-center gap-1.5 font-display text-2xl font-bold text-slate-900 dark:text-white">
                      <Icon className="w-4 h-4 text-accent-600 dark:text-accent-400" />
                      {value}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">{label}</div>
                  </div>
                ))}
              </div>

              {heatmap ? (
                <div className="space-y-2">
                  <div className="overflow-x-auto pb-1">
                    <div className="flex gap-[3px] w-max" role="img" aria-label={`${heatmap.total} LeetCode submissions in the past year`}>
                      {heatmap.weeks.map((week, w) => (
                        <div key={w} className="flex flex-col gap-[3px]">
                          {week.map((cell, d) =>
                            cell ? (
                              <div
                                key={d}
                                title={`${cell.count} submission${cell.count === 1 ? '' : 's'} on ${fmtDate(cell.day)}`}
                                className={`w-[11px] h-[11px] rounded-[2px] ${LEVELS[level(cell.count)]}`}
                              />
                            ) : (
                              <div key={d} className="w-[11px] h-[11px]" />
                            )
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                    <span>{heatmap.total.toLocaleString()} submissions in the past year</span>
                    <span className="flex items-center gap-1">
                      Less
                      {LEVELS.map((cls, i) => (
                        <span key={i} className={`w-[10px] h-[10px] rounded-[2px] ${cls}`} />
                      ))}
                      More
                    </span>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-slate-500 dark:text-slate-400">Loading activity from LeetCode…</p>
              )}
            </div>
          </Reveal>

          {/* Chess */}
          <Reveal delay={100} className="lg:col-span-2 flex">
            <div className="w-full p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="font-semibold text-sm text-slate-900 dark:text-white">♞ Puzzle of the day</div>
                <a
                  href={profile.fide}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-accent-600 dark:text-accent-400 hover:underline"
                >
                  FIDE profile <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              {chess && (
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  FIDE-rated player and IIIT Una chess captain. We placed 2nd in the 2025 online Inter-IIIT tournament.
                </p>
              )}
              <div className="mx-auto w-full max-w-[400px] aspect-[400/444] overflow-hidden rounded-lg">
                <iframe
                  key={darkMode ? 'dark' : 'light'}
                  src={`https://lichess.org/training/frame?theme=brown&bg=${darkMode ? 'dark' : 'light'}`}
                  title="Lichess puzzle of the day"
                  loading="lazy"
                  className="w-full h-full border-0"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
