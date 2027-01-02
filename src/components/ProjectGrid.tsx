import dayjs from 'dayjs';

interface Project {
  slug: string;
  title: string;
  description: string;
  thumbnail?: string;
  date: string;
  tags?: string[];
  status?: string;
  github?: string;
  link?: string;
}

function statusMeta(status: string | undefined, isId: boolean) {
  switch (status) {
    case 'active':
      return {
        label: isId ? 'aktif' : 'active',
        className: 'text-accent',
      };
    case 'handed-off':
      return {
        label: isId ? 'diserahkan' : 'handed off',
        className: 'text-amber',
      };
    case 'completed':
      return {
        label: isId ? 'selesai' : 'completed',
        className: 'text-accent',
      };
    case 'archived':
      return {
        label: isId ? 'arsip' : 'archived',
        className: 'text-subtle',
      };
    default:
      return {label: status ?? 'unknown', className: 'text-subtle'};
  }
}

export function ProjectGrid({
  projects,
  locale,
}: {
  projects: Project[];
  locale: string;
}) {
  const isId = locale === 'id';

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, index) => {
        const status = statusMeta(project.status, isId);
        return (
          <div
            key={project.slug}
            className={`reveal reveal-delay-${Math.min(index + 1, 5)}`}
          >
            <article className="hover-lift group relative flex h-full flex-col overflow-hidden rounded-lg border border-line bg-surface">
              <div className="relative aspect-video overflow-hidden border-b border-line bg-inset">
                {project.thumbnail ? (
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-1 font-mono">
                    <span className="text-4xl font-semibold text-accent/40">
                      {project.title.charAt(0)}
                    </span>
                    <span className="text-xs text-subtle">no preview</span>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-mono text-base font-semibold leading-snug transition-colors group-hover:text-accent">
                    {project.title}
                  </h3>
                  <span className="shrink-0 font-mono text-xs text-subtle">
                    {dayjs(project.date).year()}
                  </span>
                </div>

                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>

                {project.tags && project.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-x-2 gap-y-1 font-mono text-xs text-subtle">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span key={tag}>#{tag}</span>
                    ))}
                  </div>
                )}

                <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4 font-mono text-xs">
                  <span className={status.className}>[{status.label}]</span>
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
        );
      })}
    </div>
  );
}
