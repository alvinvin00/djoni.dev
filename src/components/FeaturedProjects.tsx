interface Project {
  slug: string;
  title: string;
  description: string;
  thumbnail?: string;
  date: string;
  tags?: string[];
  github?: string;
  link?: string;
}

function Thumb({
  src,
  title,
}: {
  src?: string;
  title: string;
}) {
  return (
    <div className="relative aspect-video overflow-hidden border-b border-line bg-inset">
      {src ? (
        <img
          src={src}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-1 font-mono">
          <span className="text-4xl font-semibold text-accent/40">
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
      className="mx-auto w-full max-w-6xl border-t border-line px-4 py-20 md:px-8"
    >
      <div className="mb-10">
        <p className="font-mono text-xs text-accent">
          <span className="text-subtle">$</span> ls ./projects --featured
        </p>
        <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">
          {isId ? 'Proyek unggulan' : 'Featured projects'}
        </h2>
        <p className="mt-3 max-w-xl text-muted">
          {isId
            ? 'Sebagian karya terbaru saya — beberapa teknologi dan solusi yang pernah saya bangun.'
            : 'A selection of my recent work, showcasing various technologies and creative solutions.'}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {projects.map((project, index) => (
          <div
            key={project.slug}
            className={`reveal reveal-delay-${Math.min(index + 1, 5)}`}
          >
            <article className="hover-lift group relative flex h-full flex-col overflow-hidden rounded-lg border border-line bg-surface">
              <Thumb src={project.thumbnail} title={project.title} />

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-mono text-base font-semibold leading-snug transition-colors group-hover:text-accent">
                    {project.title}
                  </h3>
                  <span className="shrink-0 font-mono text-xs text-subtle">
                    {new Date(project.date).getFullYear()}
                  </span>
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
                  <span className="text-accent group-hover:underline">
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
          </div>
        ))}
      </div>

      <div className="mt-12">
        <a
          href={`/${locale}/projects`}
          className="inline-flex items-center gap-2 font-mono text-sm text-muted transition-colors hover:text-accent"
        >
          <span className="text-subtle">$</span> ls ./projects
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
