import { formatClock, formatDate } from './format';
import { GITHUB_SNAPSHOT, isRateLimitError } from './portfolio';
import type { Portfolio } from '../types';

export type SyncTone = 'live' | 'busy' | 'warn';

export interface SyncSummary {
  /** Short line for the hero pill (no closing period). */
  badge: string;
  /** Sentence for the GitHub panel, announced politely. */
  detail: string;
  tone: SyncTone;
}

type SyncInput = Pick<Portfolio, 'data' | 'syncState' | 'isValidating' | 'error'>;

export function summarizeSync(input: SyncInput, repoCount: number): SyncSummary {
  const { data, syncState, isValidating, error } = input;
  const syncedAt = formatClock(data.fetchedAt);
  const snapshotDate = formatDate(GITHUB_SNAPSHOT.generatedAt);
  const plural = repoCount === 1 ? 'repo' : 'repos';

  if (syncState === 'stale') {
    const reason = isRateLimitError(error)
      ? "GitHub's public API rate limit was reached"
      : "GitHub couldn't be reached";

    if (data.source === 'network' && syncedAt) {
      return {
        badge: `Refresh failed — showing the ${syncedAt} sync`,
        detail: `${reason}. Showing the last live sync from ${syncedAt}.`,
        tone: 'warn',
      };
    }
    return {
      badge: 'Offline snapshot shown — retry sync',
      detail: `${reason}. Showing the saved snapshot from ${snapshotDate}.`,
      tone: 'warn',
    };
  }

  if (syncState === 'syncing') {
    return {
      badge: 'Checking GitHub for the latest work…',
      detail: 'Asking GitHub for the latest profile and repositories.',
      tone: 'busy',
    };
  }

  if (syncState === 'snapshot') {
    return {
      badge: `Saved GitHub snapshot · ${repoCount} ${plural}`,
      detail: `Showing the saved GitHub snapshot from ${snapshotDate}.`,
      tone: 'warn',
    };
  }

  if (isValidating) {
    return {
      badge: 'Refreshing from GitHub…',
      detail: `Refreshing from GitHub — last sync ${syncedAt}.`,
      tone: 'busy',
    };
  }

  return {
    badge: `Synced with GitHub · ${repoCount} ${plural} · ${syncedAt}`,
    detail: `Live from the GitHub API · fetched ${syncedAt}.`,
    tone: 'live',
  };
}

/** Format a raw GitHub description into a short, clean line for cards. */
export function tidyDescription(value: string | null | undefined): string {
  if (!value) return '';
  return value.replace(/\s+/g, ' ').trim();
}
