import { useCallback, useMemo } from 'react';
import useSWR from 'swr';
import { GITHUB_USERNAME } from '../data/site';
import type {
  GitHubProfile,
  GitHubRepo,
  GitHubSyncState,
  Portfolio,
  PortfolioData,
} from '../types';
import {
  FALLBACK_PORTFOLIO,
  buildProjects,
  buildStats,
  normalizeProfile,
  normalizeRepo,
} from './portfolio';

const PROFILE_URL = `https://api.github.com/users/${GITHUB_USERNAME}`;
const REPOS_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=pushed`;
const SWR_KEY = `github:${GITHUB_USERNAME}`;
const REQUEST_HEADERS = { Accept: 'application/vnd.github+json' };

async function fetchGitHubJson(url: string, label: string): Promise<unknown> {
  let response: Response;
  try {
    response = await fetch(url, { headers: REQUEST_HEADERS });
  } catch {
    throw new Error(`Could not reach GitHub to load the ${label}.`);
  }
  if (response.status === 403 || response.status === 429) {
    throw new Error(`GitHub API rate limit reached while loading the ${label}.`);
  }
  if (!response.ok) {
    throw new Error(`GitHub returned ${response.status} while loading the ${label}.`);
  }
  return response.json();
}

/**
 * Fetch the public profile and repositories in parallel.
 * Any failure throws, so SWR keeps the last-known snapshot on screen.
 */
async function fetchPortfolio(): Promise<PortfolioData> {
  const [rawProfile, rawRepos] = await Promise.all([
    fetchGitHubJson(PROFILE_URL, 'profile'),
    fetchGitHubJson(REPOS_URL, 'repositories'),
  ]);

  if (!rawProfile || typeof rawProfile !== 'object') {
    throw new Error('GitHub returned an unexpected profile response.');
  }
  if (!Array.isArray(rawRepos)) {
    throw new Error('GitHub returned an unexpected repository list.');
  }

  const profile = normalizeProfile(rawProfile as Partial<GitHubProfile>);
  const repos = (rawRepos as Array<Partial<GitHubRepo>>)
    .filter((repo) => repo && typeof repo === 'object' && !repo.fork && !repo.archived)
    .map(normalizeRepo);

  if (repos.length === 0) {
    throw new Error('GitHub returned no public repositories.');
  }

  return { profile, repos, fetchedAt: Date.now(), source: 'network' };
}

export function useGitHubPortfolio(): Portfolio {
  const { data, error, isValidating, mutate } = useSWR<PortfolioData, Error>(SWR_KEY, fetchPortfolio, {
    fallbackData: FALLBACK_PORTFOLIO,
    revalidateOnMount: true,
    revalidateOnFocus: false,
    revalidateOnReconnect: false,
    shouldRetryOnError: false,
    dedupingInterval: 60_000,
  });

  const active = data ?? FALLBACK_PORTFOLIO;

  const refresh = useCallback(async () => {
    try {
      return await mutate();
    } catch {
      return undefined;
    }
  }, [mutate]);

  const projects = useMemo(() => buildProjects(active.repos), [active.repos]);
  const stats = useMemo(
    () => buildStats(active.profile, active.repos, projects),
    [active.profile, active.repos, projects],
  );

  let syncState: GitHubSyncState;
  if (error) syncState = 'stale';
  else if (active.source === 'network') syncState = 'live';
  else if (isValidating) syncState = 'syncing';
  else syncState = 'snapshot';

  return useMemo<Portfolio>(
    () => ({
      data: active,
      profile: active.profile,
      repos: active.repos,
      projects,
      stats,
      syncState,
      isValidating,
      error,
      refresh,
    }),
    [active, projects, stats, syncState, isValidating, error, refresh],
  );
}
