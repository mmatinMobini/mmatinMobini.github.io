import snapshotJson from '../data/github-snapshot.json';
import { CURATED_PROJECTS } from '../data/projects';
import { FALLBACK_TINTS, GITHUB_USERNAME, assetUrl } from '../data/site';
import type {
  CuratedProject,
  GitHubProfile,
  GitHubRepo,
  GitHubSnapshot,
  LanguageCount,
  PortfolioData,
  PortfolioStats,
  Project,
  ProjectGalleryItem,
  ProjectPreview,
} from '../types';
import { formatMonthYear, getYear, humanizeSlug, slugify, titleFromRepo } from './format';

/** Last-known public data, bundled as an offline fallback. Refreshed with `npm run snapshot`. */
export const GITHUB_SNAPSHOT = snapshotJson as unknown as GitHubSnapshot;

export const FALLBACK_PORTFOLIO: PortfolioData = {
  profile: GITHUB_SNAPSHOT.profile,
  repos: GITHUB_SNAPSHOT.repos,
  fetchedAt: null,
  source: 'snapshot',
};

export const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#3178C6',
  JavaScript: '#C99A06',
  PowerShell: '#4B7BB5',
  HTML: '#D9532A',
  CSS: '#2965F1',
  Python: '#3572A5',
  Vue: '#41B883',
  'C#': '#68217A',
  Go: '#00ADD8',
  Rust: '#B7410E',
};

export function getLanguageColor(language: string | null | undefined): string {
  if (!language) return '#6B7086';
  return LANGUAGE_COLORS[language] ?? '#6B7086';
}

export function normalizeHomepage(homepage: string | null | undefined): string | null {
  if (!homepage) return null;
  const trimmed = homepage.trim();
  if (!trimmed || trimmed === '#' || trimmed === '-') return null;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/^[\w.-]+\.[a-z]{2,}(\/.*)?$/i.test(trimmed)) return `https://${trimmed}`;
  return null;
}

export function normalizeProfile(raw: Partial<GitHubProfile>): GitHubProfile {
  return {
    login: raw.login || GITHUB_USERNAME,
    name: raw.name ?? null,
    avatar_url: raw.avatar_url || '',
    bio: raw.bio ?? null,
    html_url: raw.html_url || `https://github.com/${GITHUB_USERNAME}`,
    public_repos: typeof raw.public_repos === 'number' ? raw.public_repos : 0,
    followers: typeof raw.followers === 'number' ? raw.followers : 0,
    following: typeof raw.following === 'number' ? raw.following : 0,
    created_at: raw.created_at || new Date().toISOString(),
  };
}

export function normalizeRepo(raw: Partial<GitHubRepo>): GitHubRepo {
  return {
    id: typeof raw.id === 'number' ? raw.id : 0,
    name: raw.name || 'untitled',
    full_name: raw.full_name || `${GITHUB_USERNAME}/${raw.name || 'untitled'}`,
    description: raw.description ?? null,
    html_url: raw.html_url || `https://github.com/${GITHUB_USERNAME}`,
    homepage: raw.homepage ?? null,
    language: raw.language ?? null,
    stargazers_count: typeof raw.stargazers_count === 'number' ? raw.stargazers_count : 0,
    forks_count: typeof raw.forks_count === 'number' ? raw.forks_count : 0,
    topics: Array.isArray(raw.topics) ? raw.topics.filter((topic): topic is string => typeof topic === 'string') : [],
    fork: Boolean(raw.fork),
    archived: Boolean(raw.archived),
    pushed_at: raw.pushed_at || raw.updated_at || new Date().toISOString(),
    updated_at: raw.updated_at || raw.pushed_at || new Date().toISOString(),
    created_at: raw.created_at || new Date().toISOString(),
    default_branch: raw.default_branch || 'main',
    has_pages: Boolean(raw.has_pages),
  };
}

function buildUncuratedCopy(repo: GitHubRepo): Pick<
  CuratedProject,
  'displayName' | 'category' | 'year' | 'tagline' | 'summary' | 'features' | 'stack' | 'role' | 'tint' | 'accent' | 'frameUrl' | 'gallery' | 'screensNote'
> {
  const cleanDescription = repo.description?.trim() ?? '';
  const stack = Array.from(
    new Set([repo.language, ...repo.topics.map(humanizeSlug)].filter((item): item is string => Boolean(item))),
  ).slice(0, 6);

  return {
    displayName: titleFromRepo(repo.name),
    category: repo.language ? `${repo.language} project` : 'Open-source project',
    year: getYear(repo.created_at),
    tagline: cleanDescription || 'A public build from my GitHub.',
    summary:
      cleanDescription ||
      'A public repository by Matin Mobini. Open it on GitHub to read the README, browse the code and follow along.',
    features: [],
    stack: stack.length > 0 ? stack : ['Source on GitHub'],
    role: 'Built by Matin Mobini',
    tint: FALLBACK_TINTS[repo.id % FALLBACK_TINTS.length],
    accent: '#1c33ee',
    frameUrl: `github.com/${repo.full_name}`,
    gallery: [],
    screensNote: '',
  };
}

function toProject(
  repo: GitHubRepo,
  curated: CuratedProject | undefined,
  index: number,
  usedSlugs: Set<string>,
): Project {
  const fallback = buildUncuratedCopy(repo);
  const baseSlug = curated?.slug ?? slugify(repo.name);
  const slug = usedSlugs.has(baseSlug) ? `${baseSlug}-${index}` : baseSlug;
  usedSlugs.add(slug);

  const liveUrl = curated?.liveUrl ?? normalizeHomepage(repo.homepage);

  return {
    id: repo.id,
    index,
    repoName: repo.name,
    fullName: repo.full_name,
    slug,
    displayName: curated?.displayName ?? fallback.displayName,
    category: curated?.category ?? fallback.category,
    year: curated?.year ?? fallback.year,
    tagline: curated?.tagline ?? fallback.tagline,
    summary: curated?.summary ?? fallback.summary,
    features: curated?.features ?? fallback.features,
    stack: curated?.stack ?? fallback.stack,
    role: curated?.role ?? fallback.role,
    tint: curated?.tint ?? fallback.tint,
    accent: curated?.accent ?? fallback.accent,
    frameUrl: curated?.frameUrl ?? fallback.frameUrl,
    preview: curated?.preview ?? null,
    gallery: curated?.gallery ?? [],
    screensNote: curated ? curated.screensNote : null,
    isLive: Boolean(liveUrl),
    liveUrl,
    repoUrl: repo.html_url,
    language: repo.language ?? 'Other',
    languageColor: getLanguageColor(repo.language),
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    topics: repo.topics,
    pushedAt: repo.pushed_at,
    updatedAt: repo.updated_at,
    createdAt: repo.created_at,
    description: repo.description?.trim() ?? '',
    hasCuratedMedia: Boolean(curated?.preview),
  };
}

/**
 * Merge live GitHub repositories with the curated editorial layer.
 * Curated repositories keep their chosen order; any new public repo is
 * appended automatically, newest push first, so the index never goes stale.
 */
export function buildProjects(repos: GitHubRepo[]): Project[] {
  const curatedIndex = new Map(CURATED_PROJECTS.map((item, order) => [item.repoName.toLowerCase(), { item, order }]));
  const matched: Array<{ repo: GitHubRepo; curated: CuratedProject; order: number }> = [];
  const extras: GitHubRepo[] = [];

  for (const repo of repos) {
    const match = curatedIndex.get(repo.name.toLowerCase());
    if (match) matched.push({ repo, curated: match.item, order: match.order });
    else extras.push(repo);
  }

  matched.sort((a, b) => a.order - b.order);
  extras.sort((a, b) => Date.parse(b.pushed_at) - Date.parse(a.pushed_at));

  const usedSlugs = new Set<string>();
  const projects: Project[] = [];

  for (const { repo, curated } of matched) {
    projects.push(toProject(repo, curated, projects.length + 1, usedSlugs));
  }
  for (const repo of extras) {
    projects.push(toProject(repo, undefined, projects.length + 1, usedSlugs));
  }

  return projects;
}

export function buildStats(profile: GitHubProfile, repos: GitHubRepo[], projects: Project[]): PortfolioStats {
  let totalStars = 0;
  let totalForks = 0;
  const languageCounts = new Map<string, number>();

  for (const repo of repos) {
    totalStars += repo.stargazers_count;
    totalForks += repo.forks_count;
    if (repo.language) languageCounts.set(repo.language, (languageCounts.get(repo.language) ?? 0) + 1);
  }

  const languages: LanguageCount[] = Array.from(languageCounts, ([name, count]) => ({
    name,
    count,
    color: getLanguageColor(name),
  })).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

  return {
    publicRepos: Math.max(profile.public_repos, repos.length),
    totalStars,
    totalForks,
    followers: profile.followers,
    liveDemos: projects.filter((project) => project.isLive).length,
    joinedLabel: formatMonthYear(profile.created_at),
    joinedYear: getYear(profile.created_at),
    languages,
  };
}

/** Resolve a project preview to a URL the browser can load. */
export function resolvePreview(preview: ProjectPreview): string {
  return preview.remote ? preview.src : assetUrl(preview.src);
}

export function resolveGalleryItem(item: ProjectGalleryItem): string {
  return item.remote ? item.src : assetUrl(item.src);
}

/** Line about what the visitor can expect from the primary action. */
export function getCoverLabel(project: Project): string {
  return project.isLive ? 'Live preview' : 'Preview from local build';
}

export function getProjectHost(project: Project): string {
  if (!project.liveUrl) return project.frameUrl;
  try {
    return new URL(project.liveUrl).host + new URL(project.liveUrl).pathname.replace(/\/$/, '');
  } catch {
    return project.frameUrl;
  }
}

export function isRateLimitError(error: unknown): boolean {
  return error instanceof Error && /rate limit/i.test(error.message);
}
