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
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {blogs.map((blog, index) => (
        <div
          key={blog.slug}
          className={`reveal reveal-delay-${Math.min(index + 1, 5)}`}
        >
          <a
            href={`/${locale}/blog/${blog.slug}`}
            className="group block h-full"
          >
            <article className="h-full bg-white border border-gray-200 shadow-sm rounded-2xl overflow-hidden hover:border-neon-purple/30 transition-all duration-300 hover-lift dark:bg-dark-card/50 dark:border-white/5 dark:shadow-none">
              {blog.thumbnail ? (
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={blog.thumbnail}
                    alt={blog.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              ) : (
                <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-neon-purple/10 to-neon-cyan/10 flex items-center justify-center dark:from-neon-purple/20 dark:to-neon-cyan/20">
                  <span className="text-5xl font-extrabold text-neon-purple/30 dark:text-neon-cyan/30">
                    {blog.title.charAt(0)}
                  </span>
                </div>
              )}

              <div className="p-6 space-y-3">
                <time className="text-xs text-gray-500 dark:text-gray-600">
                  {dayjs(blog.date).format('MMMM D, YYYY')}
                </time>

                <h2 className="text-lg font-bold text-gray-900 group-hover:text-neon-purple transition-colors duration-300 line-clamp-2 dark:text-white">
                  {blog.title}
                </h2>

                {blog.description && (
                  <p className="text-gray-600 text-sm line-clamp-3 leading-relaxed dark:text-gray-400">
                    {blog.description}
                  </p>
                )}

                {blog.tags && blog.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {blog.tags.slice(0, 3).map((tag: string) => (
                      <span
                        key={tag}
                        className="px-2 py-1 text-xs font-medium rounded-md bg-gray-100 text-gray-600 border border-gray-200 dark:bg-white/5 dark:text-gray-400 dark:border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          </a>
        </div>
      ))}
    </div>
  );
}
