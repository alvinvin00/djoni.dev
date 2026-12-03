import {SiGithub} from '@icons-pack/react-simple-icons';
import {ExternalLink} from 'lucide-react';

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

export function FeaturedProjects({
  locale,
  projects,
}: {
  locale: string;
  projects: Project[];
}) {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 md:px-8 py-24">
      <div className="text-center mb-16">
        <p className="text-sm font-medium text-neon-purple mb-3 tracking-wider uppercase">
          Portfolio
        </p>
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          <span className="bg-gradient-neon bg-clip-text text-transparent">
            Featured Projects
          </span>
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto dark:text-gray-400">
          A selection of my recent work, showcasing various technologies and
          creative solutions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <div
            key={project.slug}
            className={`reveal reveal-delay-${Math.min(index + 1, 5)}`}
          >
            <article className="group relative h-full bg-white border border-gray-200 shadow-sm rounded-2xl overflow-hidden hover:border-neon-purple/30 transition-all duration-300 hover-lift dark:bg-dark-card/50 dark:border-white/5 dark:shadow-none">
              {project.thumbnail ? (
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              ) : (
                <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-neon-purple/10 to-neon-cyan/10 flex items-center justify-center dark:from-neon-purple/20 dark:to-neon-cyan/20">
                  <span className="text-5xl font-extrabold text-neon-purple/30 dark:text-neon-cyan/30">
                    {project.title.charAt(0)}
                  </span>
                </div>
              )}

              <div className="p-6 space-y-3">
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-neon-purple transition-colors duration-300 dark:text-white">
                  {project.title}
                </h3>

                <p className="text-gray-600 text-sm line-clamp-2 leading-relaxed dark:text-gray-400">
                  {project.description}
                </p>

                {project.tags && project.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 text-xs font-medium rounded-md bg-gray-100 text-gray-600 border border-gray-200 dark:bg-white/5 dark:text-gray-400 dark:border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-white/5">
                  <span className="text-xs text-gray-500 dark:text-gray-600">
                    {new Date(project.date).getFullYear()}
                  </span>

                  <div className="flex gap-3">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative z-10 text-gray-500 hover:text-neon-cyan transition-colors dark:text-gray-600"
                      >
                        <SiGithub className="w-4 h-4" />
                      </a>
                    )}
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative z-10 text-gray-500 hover:text-neon-purple transition-colors dark:text-gray-600"
                      >
                        <ExternalLink className="w-4 h-4" />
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

      <div className="text-center mt-12">
        <a
          href={`/${locale}/projects`}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-gray-600 hover:text-gray-900 border border-gray-300 hover:border-neon-purple/30 transition-all duration-300 focus-ring dark:text-gray-400 dark:hover:text-white dark:border-gray-800"
        >
          View All Projects
          <svg
            aria-hidden="true"
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </a>
      </div>
    </section>
  );
}
