interface Project {
  slug: string;
  title: string;
  description: string;
  thumbnail?: string;
  date: string;
  status?: string;
  tags?: string[];
  github?: string;
  link?: string;
}

function Thumb({src, title}: {src?: string; title: string}) {
  return (
    <div className="relative aspect-video overflow-hidden border-b border-line bg-inset">
      {src ? (
        <img
          src={src}
          alt={title}
          className="h-full w-full object-cover object-top"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-1 font-mono">
          <span className="text-4xl font-medium text-accent/40">
            {title.charAt(0)}
          </span>
          <span className="text-xs text-subtle">no preview</span>
        </div>
      )}
    </div>
  );
}

export function FeaturedProjects({
  locale,
  projects,
}: {
  locale: string;
  projects: Project[];
}) {
  const isId = locale === 'id';

  return (
    <section
      id="featured"
      className="mx-auto w-full max-w-6xl border-t border-line px-4 py-24 md:px-8"
    >
      <div className="mb-12">
        <p className="font-mono text-xs text-accent">
          <span className="text-subtle">$</span> ls ./projects --featured
        </p>
        <h2 className="mt-2 text-3xl font-medium sm:text-4xl">
          {isId ? 'Proyek unggulan' : 'Featured projects'}
        </h2>
        <p className="mt-3 max-w-2xl text-muted">
          {isId
            ? 'Karya pilihan: produk web dan mobile untuk komunitas Indonesia, beserta infrastruktur di belakangnya.'
            : 'Selected work: web and mobile products built for Indonesian communities, plus the infrastructure behind them.'}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.slug}
            className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-line-strong"
          >
            <Thumb src={project.thumbnail} title={project.title} />

            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-mono text-base font-medium leading-snug transition-colors group-hover:text-accent">
                  {project.title}
                </h3>
                <div className="flex shrink-0 flex-col items-end gap-1 font-mono text-xs text-subtle">
                  <span>{new Date(project.date).getFullYear()}</span>
                  {project.status === 'unreleased' && (
                    <span className="text-amber">
                      [{isId ? 'belum rilis' : 'unreleased'}]
                    </span>
                  )}
                </div>
              </div>

              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                {project.description}
              </p>

              {project.tags && project.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-x-2 gap-y-1 font-mono text-xs text-subtle">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span key={tag}>#{tag}</span>
                  ))}
                </div>
              )}

              <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4 font-mono text-xs">
                <span className="text-accent">
                  {isId ? 'baca →' : 'read →'}
                </span>
                <div className="flex gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} — GitHub`}
                      className="relative z-10 text-muted transition-colors hover:text-accent"
                    >
                      [code]
                    </a>
                  )}
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} — live site`}
                      className="relative z-10 text-muted transition-colors hover:text-accent"
                    >
                      [live]
                    </a>
                  )}
                </div>
              </div>
            </div>

            <a
              href={`/${locale}/projects/${project.slug}`}
              className="absolute inset-0 z-[1]"
            >
              <span className="sr-only">{project.title}</span>
            </a>
          </article>
        ))}
      </div>

      <div className="mt-12">
        <a
          href={`/${locale}/projects`}
          className="inline-flex min-h-11 items-center gap-2 font-mono text-sm text-muted transition-colors hover:text-accent"
        >
          <span className="text-subtle">$</span> ls ./projects
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
