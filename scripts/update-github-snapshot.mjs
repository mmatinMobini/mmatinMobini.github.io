/**
 * Refreshes the bundled fallback snapshot of Matin's public GitHub data.
 * The live site always requests fresh data from the GitHub API on load;
 * this snapshot is only used if GitHub is unreachable or rate-limited.
 */
import { mkdir, writeFile } from 'node:fs/promises';

const USERNAME = 'mmatinMobini';
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'matin-portfolio-snapshot' };

const [userRes, reposRes] = await Promise.all([
  fetch(`https://api.github.com/users/${USERNAME}`, { headers }),
  fetch(`https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=pushed`, { headers }),
]);

if (!userRes.ok || !reposRes.ok) {
  throw new Error(`GitHub API error: user ${userRes.status}, repos ${reposRes.status}`);
}

const user = await userRes.json();
const repos = await reposRes.json();

const pick = (source, keys) => Object.fromEntries(keys.map((key) => [key, source[key] ?? null]));

const snapshot = {
  generatedAt: new Date().toISOString(),
  profile: pick(user, ['login', 'name', 'avatar_url', 'bio', 'html_url', 'public_repos', 'followers', 'following', 'created_at']),
  repos: repos
    .filter((repo) => !repo.fork && !repo.archived)
    .map((repo) => pick(repo, [
      'id', 'name', 'full_name', 'description', 'html_url', 'homepage', 'language',
      'stargazers_count', 'forks_count', 'topics', 'fork', 'archived', 'pushed_at',
      'updated_at', 'created_at', 'default_branch', 'has_pages',
    ])),
};

await mkdir('src/data', { recursive: true });
await writeFile('src/data/github-snapshot.json', `${JSON.stringify(snapshot, null, 2)}\n`);
console.log(`Saved snapshot: @${snapshot.profile.login}, ${snapshot.repos.length} repositories (${snapshot.generatedAt})`);
