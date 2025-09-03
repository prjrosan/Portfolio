import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

export default function ProjectCard({ project }) {
  const { slug, title, description, image, tags, category, liveUrl } = project;

  const href = liveUrl || `/projects/${slug}`;
  const isExternal = !!liveUrl;

  const CardContent = () => (
    <article className="project-card overflow-hidden">
      <div className="relative aspect-video overflow-hidden bg-accent1">
        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-highlight to-warm-ochre flex items-center justify-center">
            <span className="text-white font-heading text-2xl">{title.charAt(0)}</span>
          </div>
        )}
        
        {category && (
          <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-accent2">
            {category}
          </span>
        )}
        
        {liveUrl && (
          <span className="absolute top-4 right-4 bg-green-500/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-white">
            Live Demo
          </span>
        )}
        
        <div className="absolute inset-0 bg-accent2/0 group-hover:bg-accent2/10 transition-colors duration-300" />
        
        <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="bg-white/90 backdrop-blur-sm p-2 rounded-full">
            <FiArrowUpRight size={16} className="text-accent2" />
          </div>
        </div>
      </div>

      <div className="p-6 space-y-4">
        <div>
          <h3 className="font-heading font-semibold text-lg text-accent2 group-hover:text-highlight transition-colors line-clamp-2">
            {title}
          </h3>
          <p className="text-accent2/70 text-sm mt-2 line-clamp-3">
            {description}
          </p>
        </div>

        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="bg-accent1 text-accent2 px-2 py-1 rounded text-xs font-medium"
              >
                {tag}
              </span>
            ))}
            {tags.length > 3 && (
              <span className="text-accent2/50 text-xs font-medium py-1">
                +{tags.length - 3} more
              </span>
            )}
          </div>
        )}
      </div>
    </article>
  );

  if (isExternal) {
    return (
      <a 
        href={href} 
        target="_blank" 
        rel="noopener noreferrer" 
        className="group block"
      >
        <CardContent />
      </a>
    );
  }

  return (
    <Link href={href} className="group">
      <CardContent />
    </Link>
  );
}