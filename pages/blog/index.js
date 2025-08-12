import SidebarLayout from '../../components/SidebarLayout';
import BlogCard from '../../components/BlogCard';
import { useState } from 'react';

export default function Blog() {
    // Blog posts about real projects and experiences
  const posts = [
    {
      slug: 'nepali-ai-student-japan-journey',
      title: 'From Nepal to Japan: My Journey as an AI Student and Full-Stack Developer',
      excerpt: 'The fascinating story of a Nepali student pursuing AI in Japan while mastering web development technologies like Python, React, and Node.js. A unique perspective on cross-cultural learning.',
      date: '2024-02-01',
      readTime: '12 min read',
      category: 'Personal Journey',
      tags: ['AI Student', 'Nepal', 'Japan', 'Cross-Cultural', 'Education']
    },
    {
      slug: 'mastering-fullstack-development-ai-student',
      title: 'Mastering Full-Stack Development as an AI Student: Python to React',
      excerpt: 'How I built my programming foundation from Python and Java to modern web technologies like React, Node.js, and Tailwind CSS while studying AI in Japan.',
      date: '2024-01-28',
      readTime: '10 min read',
      category: 'Development',
      tags: ['Python', 'JavaScript', 'React', 'Node.js', 'Tailwind CSS', 'Full-Stack']
    },
    {
      slug: 'building-nisha-real-time-chat',
      title: 'Building Nisha: A Real-Time Chat Application with Socket.io',
      excerpt: 'Deep dive into creating a modern real-time chat application with instant messaging, file sharing, and user presence indicators using Socket.io and React.',
      date: '2024-01-15',
      readTime: '8 min read',
      category: 'Development',
      tags: ['Socket.io', 'React', 'Real-time', 'Node.js']
    },
    {
      slug: 'xx-commerce-amazon-clone',
      title: 'XX-Commerce: Building an Amazon-Style E-Commerce Platform',
      excerpt: 'How I built a comprehensive e-commerce platform with product catalogs, shopping cart functionality, payment integration, and order management using modern web technologies.',
      date: '2024-01-08',
      readTime: '10 min read',
      category: 'Development',
      tags: ['E-commerce', 'React', 'JavaScript', 'HTML', 'CSS']
    },
    {
      slug: 'ai-meets-web-development',
      title: 'When AI Meets Web Development: A Student\'s Perspective',
      excerpt: 'Exploring how my AI studies in Japan influence my approach to web development, from algorithm thinking to creating intelligent user interfaces.',
      date: '2024-01-05',
      readTime: '7 min read',
      category: 'AI & Tech',
      tags: ['Artificial Intelligence', 'Web Development', 'Machine Learning', 'Innovation']
    },
    {
      slug: 'language-barrier-cross-cultural-coding',
      title: 'Breaking Language Barriers: Coding Across Cultures in Japan',
      excerpt: 'How being a Nepali student in Japan inspired me to create the Language Barrier app, and what I learned about cross-cultural communication through code.',
      date: '2023-12-25',
      readTime: '9 min read',
      category: 'Experience',
      tags: ['Cross-Cultural', 'Language', 'Japan Experience', 'Innovation']
    }
  ];

  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', ...new Set(posts.map(post => post.category))];

  const filteredPosts = selectedCategory === 'All' 
    ? posts 
    : posts.filter(post => post.category === selectedCategory);

  return (
    <SidebarLayout 
      title="Blog - PRAJA ROSAN" 
      description="Thoughts and insights on design, development, and digital experiences by PRAJA ROSAN."
    >
      {/* Header Section */}
      <section className="section-padding py-20 md:py-24">
        <div className="container-max">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-accent2">
              Thoughts & Insights
            </h1>
            <p className="text-xl text-accent2/70 font-light">
              Sharing my journey in design and development, along with lessons learned and insights gained.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="section-padding pb-12">
        <div className="container-max">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-200 ${
                  selectedCategory === category
                    ? 'bg-highlight text-white shadow-md'
                    : 'bg-white border border-accent1 text-accent2 hover:border-highlight hover:text-highlight'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="section-padding pb-20">
        <div className="container-max">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <div key={post.slug} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <BlogCard post={post} />
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredPosts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-lg text-accent2/60">
                No posts found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="section-padding py-16 bg-white">
        <div className="container-max">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-heading font-semibold text-accent2">
              Stay Updated
            </h2>
            <p className="text-lg text-accent2/70">
              Get notified when I publish new articles and insights.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-4 py-3 border border-accent1 rounded-lg focus:outline-none focus:ring-2 focus:ring-highlight focus:border-transparent"
              />
              <button className="btn-primary whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </SidebarLayout>
  );
}
