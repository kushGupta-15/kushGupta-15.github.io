import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getLiveStats, getCachedStats, DEFAULT_STATS } from '../services/statsService';

const StatsContext = createContext({
  stats: DEFAULT_STATS,
  loading: false,
  isLive: false,
  refresh: async () => {},
});

export function StatsProvider({ children }) {
  // Initialize synchronously with cached stats to avoid any render flash
  const [stats, setStats] = useState(() => getCachedStats());
  const [loading, setLoading] = useState(false);

  const fetchStats = useCallback(async (force = false) => {
    setLoading(true);
    try {
      const fresh = await getLiveStats(force);
      setStats(fresh);
    } catch (err) {
      console.warn('[StatsContext] Live fetch failed, using fallback/cached stats:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats(false);
  }, [fetchStats]);

  const value = {
    stats,
    loading,
    isLive: Boolean(stats.leetcode?.isLive),
    refresh: () => fetchStats(true),
  };

  return (
    <StatsContext.Provider value={value}>
      {children}
    </StatsContext.Provider>
  );
}

export function useLiveStats() {
  const context = useContext(StatsContext);
  if (!context) {
    return {
      stats: DEFAULT_STATS,
      loading: false,
      isLive: false,
      refresh: async () => {},
    };
  }
  return context;
}
