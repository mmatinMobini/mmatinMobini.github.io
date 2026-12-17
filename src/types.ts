export interface GitHubProfile {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics: string[];
  fork: boolean;
  archived: boolean;
  pushed_at: string;
  updated_at: string;
  created_at: string;
  default_branch: string;
  has_pages: boolean;
}

export interface GitHubSnapshot {
  generatedAt: string;
  profile: GitHubProfile;
  repos: GitHubRepo[];
}

export interface ProjectPreview {
  src: string;
  alt: string;
  remote?: boolean;
}

export interface ProjectGalleryItem extends ProjectPreview {
  caption: string;
}

export interface CuratedProject {
  repoName: string;
  slug: string;
  displayName: string;
  category: string;
  year: number;
  tagline: string;
  summary: string;
  features: string[];
  stack: string[];
  role: string;
  tint: string;
  accent: string;
  frameUrl: string;
  liveUrl?: string;
  preview: ProjectPreview;
  gallery: ProjectGalleryItem[];
  screensNote: string;
}

export interface Project {
  id: number;
  index: number;
  repoName: string;
  fullName: string;
  slug: string;
  displayName: string;
  category: string;
  year: number;
  tagline: string;
  summary: string;
  features: string[];
  stack: string[];
  role: string;
  tint: string;
  accent: string;
  frameUrl: string;
  preview: ProjectPreview | null;
  gallery: ProjectGalleryItem[];
  screensNote: string | null;
  isLive: boolean;
  liveUrl: string | null;
  repoUrl: string;
  language: string;
  languageColor: string;
  stars: number;
  forks: number;
  topics: string[];
  pushedAt: string;
  updatedAt: string;
  createdAt: string;
  description: string;
  hasCuratedMedia: boolean;
}

export interface LanguageCount {
  name: string;
  count: number;
  color: string;
}

export interface PortfolioStats {
  publicRepos: number;
  totalStars: number;
  totalForks: number;
  followers: number;
  liveDemos: number;
  joinedLabel: string;
  joinedYear: number;
  languages: LanguageCount[];
}

export interface PortfolioData {
  profile: GitHubProfile;
  repos: GitHubRepo[];
  fetchedAt: number | null;
  source: 'network' | 'snapshot';
}

export type GitHubSyncState = 'syncing' | 'live' | 'snapshot' | 'stale';

export interface Portfolio {
  data: PortfolioData;
  profile: GitHubProfile;
  repos: GitHubRepo[];
  projects: Project[];
  stats: PortfolioStats;
  syncState: GitHubSyncState;
  isValidating: boolean;
  error: Error | undefined;
  refresh: () => Promise<PortfolioData | undefined>;
}
