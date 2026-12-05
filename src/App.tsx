import { Github } from 'lucide-react';
import { RepoCard } from './components/RepoCard';
import { DOWNLOAD_REPOS, PROFILE, WEB_REPOS } from './data/repos';

export function App() {
  const categories = [
    { id: 'web', label: 'Web', repos: WEB_REPOS },
    { id: 'download', label: 'Download', repos: DOWNLOAD_REPOS },
  ].filter((category) => category.repos.length > 0);

  return (
    <div className="min-h-screen bg-canvas text-ink-primary flex items-center justify-center px-6 py-16">
      <main className="w-full max-w-lg space-y-6">
        <header className="flex items-center justify-between gap-4">
          <h1 className="font-display text-2xl font-semibold tracking-tight text-ink-strong">
            {PROFILE.handle}
          </h1>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-ink-secondary transition-colors duration-150 hover:border-line-strong hover:bg-hover hover:text-ink-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-line-focus"
          >
            <Github className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </header>

        <div className="space-y-6">
          {categories.map((category) => (
            <section
              key={category.id}
              aria-label={category.label}
              className="rounded-xl border border-line bg-surface divide-y divide-line-subtle"
            >
              {category.repos.map((repo) => (
                <RepoCard key={repo.id} repo={repo} />
              ))}
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
