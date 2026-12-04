import { Download, GitBranch, Globe } from 'lucide-react';
import type { ExternalRepo } from '../data/repos';

interface RepoCardProps {
  repo: ExternalRepo;
}

export function RepoCard({ repo }: RepoCardProps) {
  return (
    <div className="flex items-center justify-between gap-4 px-5 py-4">
      <span className="font-display text-base font-semibold tracking-tight text-ink-strong">
        {repo.name}
      </span>

      <div className="flex items-center gap-2 shrink-0">
        {repo.deployUrl && (
          <a
            href={repo.deployUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${repo.name} live site`}
            title="Live"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-fg transition-colors duration-150 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-line-focus"
          >
            <Globe className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </a>
        )}

        {repo.downloadUrl && (
          <a
            href={repo.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${repo.name} releases`}
            title="Download"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-fg transition-colors duration-150 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-line-focus"
          >
            <Download className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </a>
        )}

        <a
          href={repo.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${repo.name} repository`}
          title="Repo"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-ink-primary transition-colors duration-150 hover:border-line-strong hover:bg-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-line-focus"
        >
          <GitBranch className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
