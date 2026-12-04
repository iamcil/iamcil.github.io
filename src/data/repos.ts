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

export const EXTERNAL_REPOS: ExternalRepo[] = [
  {
    id: 'tuno',
    name: 'tuno',
    repoUrl: 'https://github.com/iamcil/tuno',
    deployUrl: 'https://iamcil.github.io/tuno/',
  },
  {
    id: 'aeon',
    name: 'aeon',
    repoUrl: 'https://github.com/iamcil/aeon',
    downloadUrl: 'https://github.com/iamcil/aeon/releases',
  },
];
