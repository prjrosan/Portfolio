import { FiDownload, FiExternalLink } from 'react-icons/fi';

export default function Resume() {
  const projects = [
    {
      name: "Nisha - Real-Time Chat Application",
      description: "Modern chat app with instant messaging, file sharing, and user presence indicators",
      technologies: ["React", "Node.js", "Socket.io", "MongoDB", "Express"],
      highlights: ["Real-time communication", "File upload system", "User authentication"]
    },
    {
      name: "XX-Commerce - E-Commerce Platform",
      description: "Amazon-style e-commerce platform with shopping cart and payment integration",
      technologies: ["React", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
      highlights: ["Product catalog", "Shopping cart", "Payment integration", "Order management"]
    },
    {
      name: "Language Barrier - Communication App",
      description: "Cross-cultural communication app with translation and stunning UI design",
      technologies: ["React", "JavaScript", "Translation API", "CSS"],
      highlights: ["Real-time translation", "Cross-cultural design", "Custom logos"]
    },
    {
      name: "Interactive Puzzle Game",
      description: "Engaging puzzle game with custom logos and beautiful visual elements",
      technologies: ["JavaScript", "HTML", "CSS", "Canvas API"],
      highlights: ["Game logic", "Animation", "Custom design", "Interactive gameplay"]
    }
  ];

  const skills = [
    { name: "React", emoji: "⚛️", color: "#61DAFB" },
    { name: "Node.js", emoji: "🟢", color: "#339933" },
    { name: "HTML", emoji: "🔥", color: "#E34F26" },
    { name: "Python", emoji: "🐍", color: "#3776AB" },
    { name: "JavaScript", emoji: "📜", color: "#F7DF1E" },
    { name: "CSS", emoji: "🎨", color: "#1572B6" },
    { name: "Tailwind CSS", emoji: "💨", color: "#06B6D4" }
  ];

  const tools = [
    { name: "VS Code", emoji: "💻", color: "#007ACC" },
    { name: "Git", emoji: "🔧", color: "#F05032" },
    { name: "GitHub", emoji: "🐙", color: "#181717" },
    { name: "Figma", emoji: "🎭", color: "#F24E1E" },
    { name: "Vercel", emoji: "▲", color: "#000000" },
    { name: "MongoDB", emoji: "🍃", color: "#47A248" },
    { name: "Postman", emoji: "📮", color: "#FF6C37" }
  ];

  return (
    <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-highlight to-warm-ochre text-white p-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-heading font-bold tracking-wider">PRAJA ROSAN</h1>
            <p className="text-xl mt-2 opacity-90">AI Student & Full-Stack Developer</p>
            <p className="mt-2 opacity-80">Nepal 🇳🇵 → Japan 🇯🇵 | Cross-Cultural Innovation</p>
          </div>
          <div className="text-right">
            <p className="text-sm">📧 Prajaroshan01@gmail.com</p>
            <p className="text-sm">📱 +977 9860618383</p>
            <p className="text-sm">📱 +81 (080)6059-3720</p>
            <p className="text-sm">📍 Nepal & Japan</p>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="p-8 border-b border-accent1">
        <h2 className="text-2xl font-heading font-semibold text-accent2 mb-4">About</h2>
        <p className="text-accent2/80 leading-relaxed">
          Passionate AI student from Nepal currently studying in Japan, with expertise in full-stack web development. 
          I combine algorithmic thinking from AI studies with modern web technologies to create intelligent, 
          cross-cultural applications that bridge language and cultural barriers.
        </p>
      </div>

      {/* Projects Section */}
      <div className="p-8 border-b border-accent1">
        <h2 className="text-2xl font-heading font-semibold text-accent2 mb-6">Projects</h2>
        <div className="space-y-6">
          {projects.map((project, index) => (
            <div key={index} className="border border-accent1 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-lg font-heading font-semibold text-accent2">{project.name}</h3>
                <FiExternalLink className="text-highlight" size={20} />
              </div>
              <p className="text-accent2/70 mb-3">{project.description}</p>
              
              {/* Technologies */}
              <div className="mb-3">
                <h4 className="text-sm font-semibold text-accent2 mb-2">Technologies:</h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="bg-highlight/10 text-highlight px-2 py-1 rounded text-xs font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              {/* Highlights */}
              <div>
                <h4 className="text-sm font-semibold text-accent2 mb-2">Key Features:</h4>
                <ul className="text-xs text-accent2/70 space-y-1">
                  {project.highlights.map((highlight, highlightIndex) => (
                    <li key={highlightIndex}>• {highlight}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Skills & Tools Section */}
      <div className="p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Skills */}
          <div>
            <h2 className="text-2xl font-heading font-semibold text-accent2 mb-6">Skills</h2>
            <div className="grid grid-cols-2 gap-4">
              {skills.map((skill, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-accent1/30 rounded-lg hover:bg-accent1/50 transition-colors">
                  <span className="text-2xl">{skill.emoji}</span>
                  <span className="font-medium text-accent2">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tools */}
          <div>
            <h2 className="text-2xl font-heading font-semibold text-accent2 mb-6">Tools</h2>
            <div className="grid grid-cols-2 gap-4">
              {tools.map((tool, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-accent1/30 rounded-lg hover:bg-accent1/50 transition-colors">
                  <span className="text-2xl">{tool.emoji}</span>
                  <span className="font-medium text-accent2">{tool.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Education */}
      <div className="p-8 bg-accent1/20 border-t border-accent1">
        <h2 className="text-2xl font-heading font-semibold text-accent2 mb-4">Education</h2>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-accent2">Artificial Intelligence Studies</h3>
            <p className="text-accent2/70">Japan • Current</p>
            <p className="text-sm text-accent2/60 mt-1">
              Studying artificial intelligence, machine learning, and algorithmic thinking while applying these concepts to web development projects.
            </p>
          </div>
        </div>
      </div>

      {/* Download Button */}
      <div className="p-6 bg-gradient-to-r from-highlight to-warm-ochre">
        <div className="text-center">
          <a 
            href="/resume.pdf" 
            download="PRAJA_ROSAN_Resume.pdf"
            className="inline-flex items-center space-x-2 bg-white text-highlight px-6 py-3 rounded-lg font-medium hover:bg-accent1 transition-colors"
          >
            <FiDownload size={18} />
            <span>Download PDF Resume</span>
          </a>
        </div>
      </div>
    </div>
  );
} 