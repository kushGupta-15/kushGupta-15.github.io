// Dynamic Live Statistics Service (LeetCode & GitHub)
// Automatically fetches live ratings, problem counts, and rankings with localStorage caching.

const CACHE_KEY = 'kg_portfolio_live_stats_v3';
const CACHE_TTL_MS = 1000 * 60 * 15; // 15 minutes cache validity

export const DEFAULT_STATS = {
  leetcode: {
    username: 'kushGupta17',
    rating: 1971,
    exactRating: 1970.7,
    badge: 'Knight',
    topPercentage: '3.1%',
    totalSolved: 794,
    easySolved: 192,
    mediumSolved: 468,
    hardSolved: 134,
    globalRanking: 27000,
    profileRanking: 72600,
    contestsAttended: 21,
    isLive: false,
  },
  github: {
    username: 'kushGupta-15',
    publicRepos: 22,
    followers: 19,
    isLive: false,
  },
  lastUpdated: null,
};

// Helper for fetch with timeout
async function fetchWithTimeout(url, options = {}, timeoutMs = 10000) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    clearTimeout(timeoutId);
    return res;
  } catch (err) {
    clearTimeout(timeoutId);
    throw err;
  }
}

// 1. Fetch LeetCode Contest Stats (Rating, Badge, Top %, Global Ranking)
async function fetchLeetCodeContest(username) {
  const endpoints = [
    `https://alfa-leetcode-api.onrender.com/${username}/contest`,
    `https://alfa-leetcode-api.onrender.com/userContestRankingInfo/${username}`,
  ];

  for (const url of endpoints) {
    try {
      const res = await fetchWithTimeout(url, {}, 12000);
      if (!res.ok) continue;
      const raw = await res.json();
      const data = raw?.data?.userContestRanking ? raw.data.userContestRanking : raw;
      const rating = data?.contestRating ?? data?.rating;
      if (typeof rating === 'number' && rating > 0) {
        const topPct = data.contestTopPercentage ?? data.topPercentage;
        return {
          rating: Math.round(rating),
          exactRating: Number(rating.toFixed(1)),
          badge: data.contestBadges?.name || data.badge?.name || DEFAULT_STATS.leetcode.badge,
          topPercentage: typeof topPct === 'number' ? `${topPct.toFixed(1)}%` : DEFAULT_STATS.leetcode.topPercentage,
          globalRanking: data.contestGlobalRanking ?? data.globalRanking ?? DEFAULT_STATS.leetcode.globalRanking,
          contestsAttended: data.contestAttend ?? data.attendedContestsCount ?? DEFAULT_STATS.leetcode.contestsAttended,
          isLive: true,
        };
      }
    } catch (err) {
      console.warn(`[StatsService] LeetCode contest fetch fallback (${url}):`, err.message);
    }
  }
  return null;
}

// 2. Fetch LeetCode Problem Solved Stats (Total, Easy, Medium, Hard, Profile Ranking)
async function fetchLeetCodeSolved(username) {
  // Try Faisal Shohag Vercel API first (fast edge server)
  try {
    const res = await fetchWithTimeout(`https://leetcode-api-faisalshohag.vercel.app/${username}`, {}, 8000);
    if (res.ok) {
      const data = await res.json();
      if (data && typeof data.totalSolved === 'number' && data.totalSolved > 0) {
        return {
          totalSolved: data.totalSolved,
          easySolved: data.easySolved || 0,
          mediumSolved: data.mediumSolved || 0,
          hardSolved: data.hardSolved || 0,
          profileRanking: data.ranking || 0,
          // { "<unix seconds at UTC midnight>": submissionCount } for the activity heatmap
          calendar: data.submissionCalendar && typeof data.submissionCalendar === 'object' ? data.submissionCalendar : null,
          isLive: true,
        };
      }
    }
  } catch {
    // Continue to Alfa fallback
  }

  // Fallback to Alfa userProfile endpoint
  try {
    const res = await fetchWithTimeout(`https://alfa-leetcode-api.onrender.com/userProfile/${username}`, {}, 12000);
    if (res.ok) {
      const data = await res.json();
      if (data && typeof data.totalSolved === 'number' && data.totalSolved > 0) {
        return {
          totalSolved: data.totalSolved,
          easySolved: data.easySolved || 0,
          mediumSolved: data.mediumSolved || 0,
          hardSolved: data.hardSolved || 0,
          profileRanking: data.ranking || 0,
          isLive: true,
        };
      }
    }
  } catch (err) {
    console.warn('[StatsService] LeetCode solved fetch fallback:', err.message);
  }
  return null;
}

// 3. Fetch GitHub Stats
async function fetchGitHubStats(username) {
  try {
    const res = await fetchWithTimeout(`https://api.github.com/users/${username}`);
    if (res.ok) {
      const data = await res.json();
      return {
        username,
        publicRepos: data.public_repos ?? DEFAULT_STATS.github.publicRepos,
        followers: data.followers ?? DEFAULT_STATS.github.followers,
        isLive: true,
      };
    }
  } catch (err) {
    console.warn('[StatsService] GitHub stats fetch fallback:', err.message);
  }
  return null;
}

// Read cached stats from localStorage
export function getCachedStats() {
  if (typeof window === 'undefined') return DEFAULT_STATS;
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return DEFAULT_STATS;
    const parsed = JSON.parse(raw);
    return parsed?.stats || DEFAULT_STATS;
  } catch {
    return DEFAULT_STATS;
  }
}

// Save stats to localStorage
function saveCachedStats(stats) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({
        stats,
        savedAt: Date.now(),
      })
    );
  } catch (e) {
    console.warn('[StatsService] Could not save cache:', e);
  }
}

// Check if cache is still fresh within TTL
function isCacheFresh() {
  if (typeof window === 'undefined') return false;
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    return parsed?.savedAt && Date.now() - parsed.savedAt < CACHE_TTL_MS;
  } catch {
    return false;
  }
}

// Main fetch function combining LeetCode and GitHub data with caching
export async function getLiveStats(forceRefresh = false) {
  const cached = getCachedStats();

  if (!forceRefresh && isCacheFresh() && cached.leetcode?.isLive) {
    return cached;
  }

  // Fetch concurrently
  const [contestData, solvedData, githubData] = await Promise.all([
    fetchLeetCodeContest(DEFAULT_STATS.leetcode.username),
    fetchLeetCodeSolved(DEFAULT_STATS.leetcode.username),
    fetchGitHubStats(DEFAULT_STATS.github.username),
  ]);

  const updatedStats = {
    leetcode: {
      ...DEFAULT_STATS.leetcode,
      ...(cached.leetcode || {}),
      ...(contestData || {}),
      ...(solvedData || {}),
      isLive: Boolean(contestData || solvedData || cached.leetcode?.isLive),
    },
    github: {
      ...DEFAULT_STATS.github,
      ...(cached.github || {}),
      ...(githubData || {}),
      isLive: Boolean(githubData || cached.github?.isLive),
    },
    lastUpdated: new Date().toISOString(),
  };

  saveCachedStats(updatedStats);
  return updatedStats;
}
