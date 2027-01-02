import dayjs from 'dayjs';

interface Blog {
  slug: string;
  title: string;
  description?: string;
  thumbnail?: string;
  date: string;
  tags?: string[];
  categories?: string[];
}

export function BlogGrid({blogs, locale}: {blogs: Blog[]; locale: string}) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {blogs.map((blog, index) => (
        <div
          key={blog.slug}
          className={`reveal reveal-delay-${Math.min(index + 1, 5)}`}
        >
          <a
            href={`/${locale}/blog/${blog.slug}`}
            className="group block h-full"
          >
            <article className="hover-lift flex h-full flex-col overflow-hidden rounded-lg border border-line bg-surface">
              <div className="relative aspect-video overflow-hidden border-b border-line bg-inset">
                {blog.thumbnail ? (
                  <img
                    src={blog.thumbnail}
                    alt={blog.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-mono text-4xl font-semibold text-accent/40">
                    {blog.title.charAt(0)}
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-2 font-mono text-xs text-subtle">
                  <time dateTime={blog.date}>
                    {dayjs(blog.date).format('YYYY-MM-DD')}
                  </time>
                  <span aria-hidden="true">·</span>
                  <span className="text-accent">{blog.categories?.[0] ?? 'notes'}</span>
                </div>

                <h2 className="mt-3 font-mono text-base font-semibold leading-snug transition-colors group-hover:text-accent">
                  {blog.title}
                </h2>

                {blog.description && (
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
                    {blog.description}
                  </p>
                )}

                {blog.tags && blog.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-x-2 gap-y-1 font-mono text-xs text-subtle">
                    {blog.tags.slice(0, 3).map((tag) => (
                      <span key={tag}>#{tag}</span>
                    ))}
                  </div>
                )}

                <span className="mt-auto border-t border-line pt-4 font-mono text-xs text-accent">
                  read →
                </span>
              </div>
            </article>
          </a>
        </div>
      ))}
    </div>
  );
}
