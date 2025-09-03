import SidebarLayout from '../components/SidebarLayout';
import ProjectCard from '../components/ProjectCard';
import { useState } from 'react';

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Real projects by Praja Rosan
  const projects = [
    {
      slug: 'nisha-chat-app',
      title: 'Nisha - Real-Time Chat Application',
      description: 'A modern real-time chat application with instant messaging, file sharing, and user presence indicators. Built with Socket.io for seamless real-time communication.',
      image: null,
      category: 'Web Development',
      tags: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'Express'],
      liveUrl: 'https://nisha-chat-app.onrender.com'
    },
    {
      slug: 'xx-commerce',
      title: 'XX-Commerce - Amazon-Style E-Commerce Platform',
      description: 'A comprehensive e-commerce platform similar to Amazon with product catalogs, shopping cart, payment integration, and order management system.',
      image: null,
      category: 'Web Development',
      tags: ['React', 'Next.js', 'Stripe', 'MongoDB', 'Tailwind CSS']
    },
    {
      slug: 'portfolio-website',
      title: 'Personal Portfolio Website',
      description: 'A calm, attractive, and minimalist portfolio website showcasing work, process, and personality with modern design principles.',
      image: null,
      category: 'Web Development',
      tags: ['Next.js', 'React', 'Tailwind CSS', 'Responsive Design']
    },
    {
      slug: 'language-barrier-app',
      title: 'Language Barrier - Communication Bridge App',
      description: 'An innovative application designed to break down language barriers with real-time translation, cultural context, and stunning visual design. Features amazing custom logos and intuitive UI.',
      image: null,
      category: 'Mobile App',
      tags: ['React Native', 'Translation API', 'UI/UX', 'Logo Design', 'Cross-Cultural']
    },
    {
      slug: 'puzzle-game',
      title: 'PRAJA_ROSAN\'s PUZZLE DROP',
      description: 'A Tetris-style puzzle game with multiplayer features, daily challenges, and statistics tracking. Features smooth gameplay, power-ups, achievements, and real-time scoring system.',
      image: null,
      category: 'Game Development',
      tags: ['JavaScript', 'Canvas API', 'Game Logic', 'Animation', 'Logo Design'],
      liveUrl: 'https://prajaroshan01.vercel.app'
    },

  ];

  const categories = ['All', ...new Set(projects.map(project => project.category))];

  const filteredProjects = selectedCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  return (
    <SidebarLayout 
      title="Projects - PRAJA ROSAN" 
      description="Explore PRAJA ROSAN's portfolio of web development, mobile apps, and design projects."
    >
      {/* Header Section */}
      <section className="section-padding py-20 md:py-24">
        <div className="container-max">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-accent2">
              My Work
            </h1>
            <p className="text-xl text-accent2/70 font-light">
              A collection of projects showcasing my skills in design, development, and problem-solving.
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

      {/* Projects Grid */}
      <section className="section-padding pb-20">
        <div className="container-max">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div key={project.slug} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <ProjectCard project={project} />
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-16">
              <p className="text-lg text-accent2/60">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding py-16 bg-white">
        <div className="container-max">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-heading font-semibold text-accent2">
              Interested in Working Together?
            </h2>
            <p className="text-lg text-accent2/70">
              I'm always excited to take on new challenges and collaborate on interesting projects.
            </p>
            <a href="/contact" className="btn-primary inline-block">
              Let's Start a Project
            </a>
          </div>
        </div>
      </section>
    </SidebarLayout>
  );
}
