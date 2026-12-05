import reposJson from '../../repos.json';

export interface RepoEntry {
  name: string;
  repo: string;
  website?: string;
  download?: string;
  category?: 'web' | 'download';
}

export interface ExternalRepo {
  id: string;
  name: string;
  repoUrl: string;
  deployUrl?: string;
  downloadUrl?: string;
  category?: 'web' | 'download';
}

export const PROFILE = {
  handle: 'iamcil',
  githubUrl: 'https://github.com/iamcil',
} as const;

export const EXTERNAL_REPOS: ExternalRepo[] = (reposJson as RepoEntry[])
  .map((entry, index) => ({
    id: `${entry.name}-${index}`,
    name: entry.name,
    repoUrl: entry.repo,
    deployUrl: entry.website,
    downloadUrl: entry.download,
    category: entry.category,
  }))
  .sort((a, b) => a.name.localeCompare(b.name));

export const WEB_REPOS: ExternalRepo[] = EXTERNAL_REPOS.filter(
  (repo) => repo.category === 'web' || (!repo.category && Boolean(repo.deployUrl))
);

export const DOWNLOAD_REPOS: ExternalRepo[] = EXTERNAL_REPOS.filter(
  (repo) => repo.category === 'download' || (!repo.category && Boolean(repo.downloadUrl))
);
