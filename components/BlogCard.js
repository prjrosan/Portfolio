import Link from 'next/link';
import { FiClock, FiArrowUpRight } from 'react-icons/fi';

export default function BlogCard({ post }) {
  const { slug, title, excerpt, date, readTime, category, tags } = post;

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <Link href={`/blog/${slug}`} className="group">
      <article className="project-card overflow-hidden h-full flex flex-col">
        {/* Header */}
        <div className="p-6 flex-1 space-y-4">
          {/* Category Badge */}
          <div className="flex items-center justify-between">
            <span className="bg-highlight/10 text-highlight px-3 py-1 rounded-full text-xs font-medium">
              {category}
            </span>
            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="bg-accent1 p-2 rounded-full">
                <FiArrowUpRight size={16} className="text-accent2" />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-3">
            <h3 className="font-heading font-semibold text-lg text-accent2 group-hover:text-highlight transition-colors line-clamp-2">
              {title}
            </h3>
            <p className="text-accent2/70 text-sm line-clamp-3 leading-relaxed">
              {excerpt}
            </p>
          </div>

          {/* Tags */}
          {tags && tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {tags.slice(0, 2).map((tag, index) => (
                <span
                  key={index}
                  className="bg-accent1 text-accent2 px-2 py-1 rounded text-xs font-medium"
                >
                  {tag}
                </span>
              ))}
              {tags.length > 2 && (
                <span className="text-accent2/50 text-xs font-medium py-1">
                  +{tags.length - 2}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 pb-6 border-t border-accent1 pt-4">
          <div className="flex items-center justify-between text-xs text-accent2/60">
            <span>{formatDate(date)}</span>
            <div className="flex items-center space-x-1">
              <FiClock size={12} />
              <span>{readTime}</span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
