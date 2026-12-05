import reposJson from '../../repos.json';

export interface RepoEntry {
  name: string;
  repo: string;
  website?: string;
  download?: string;
}

export interface ExternalRepo {
  id: string;
  name: string;
  repoUrl: string;
  deployUrl?: string;
  downloadUrl?: string;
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
  }))
  .sort((a, b) => a.name.localeCompare(b.name));
