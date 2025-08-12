import SidebarLayout from '../components/SidebarLayout';
import { FiDownload, FiMail, FiMapPin } from 'react-icons/fi';

export default function About() {
  const skills = [
    { category: "Programming Languages", items: ["Python", "JavaScript", "Java", "HTML", "CSS"] },
    { category: "Frontend Technologies", items: ["React", "Tailwind CSS", "CSS3", "HTML5", "Responsive Design"] },
    { category: "Backend & Tools", items: ["Node.js", "Socket.io", "Express", "REST APIs", "MongoDB"] },
    { category: "AI & Specialized", items: ["Artificial Intelligence", "Machine Learning", "Cross-Cultural Design", "Real-time Apps", "Game Development"] }
  ];

  return (
    <SidebarLayout 
      title="About - PRAJA ROSAN" 
      description="Learn about PRAJA ROSAN's journey, skills, and approach to design and development."
    >
      {/* Hero Section */}
      <section className="section-padding py-20 md:py-24">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Profile Image */}
            <div className="order-2 lg:order-1">
              <div className="w-80 h-80 mx-auto rounded-2xl overflow-hidden shadow-xl ring-4 ring-white">
                <img 
                  src="/images/profile-photo.jpg" 
                  alt="PRAJA ROSAN" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Content */}
            <div className="order-1 lg:order-2 space-y-6">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-heading font-bold text-accent2">
                  About Me
                </h1>
                <p className="text-xl text-accent2/70 font-light">
                  Designer & Developer with a passion for creating meaningful digital experiences.
                </p>
              </div>

              <div className="space-y-4 text-accent2/80 leading-relaxed">
                <p>
                  Hello! I'm <span className="font-semibold tracking-wide">PRAJA ROSAN</span>, a passionate AI student and full-stack developer from Nepal, currently living and studying in Japan. 
                  I specialize in creating innovative web applications that blend artificial intelligence concepts 
                  with elegant, user-friendly interfaces and cross-cultural design thinking.
                </p>
                <p>
                  My programming journey spans from foundational languages like Python and Java to modern web technologies 
                  including JavaScript, React, Node.js, HTML, CSS, and Tailwind CSS. As an AI student, I bring algorithmic 
                  thinking to web development, creating projects like Nisha (real-time chat), XX-Commerce (e-commerce platform), 
                  and Language Barrier (cross-cultural communication app) that solve real-world problems with intelligent solutions.
                </p>
                <p>
                  Living in Japan as a Nepali student has given me a unique perspective on technology and design. 
                  I'm constantly exploring how AI can enhance user experiences, while my cross-cultural background 
                  helps me create applications that bridge language and cultural barriers. When I'm not coding or studying, 
                  you'll find me experimenting with new technologies and sharing insights about the intersection of AI and web development.
                </p>
              </div>

              {/* Contact Info */}
              <div className="space-y-2 pt-4">
                <div className="flex items-center space-x-3 text-accent2/70">
                  <FiMail size={18} />
                  <span>Prajaroshan01@gmail.com</span>
                </div>
                <div className="flex items-center space-x-3 text-accent2/70">
                  <FiMapPin size={18} />
                  <span>Nepal & Japan</span>
                </div>
              </div>

              {/* CV Download */}
              <div className="pt-6 flex gap-4">
                <a 
                  href="/resume" 
                  className="btn-secondary inline-flex items-center space-x-2"
                >
                  <span>View Resume</span>
                </a>
                <a 
                  href="/resume.pdf" 
                  download
                  className="btn-primary inline-flex items-center space-x-2"
                >
                  <FiDownload size={18} />
                  <span>Download PDF</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="section-padding py-16 bg-white">
        <div className="container-max">
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl md:text-4xl font-heading font-semibold text-accent2">
                Skills & Expertise
              </h2>
              <p className="text-lg text-accent2/70">
                Technologies and tools I use to bring ideas to life
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {skills.map((skillGroup, index) => (
                <div key={index} className="space-y-4">
                  <h3 className="font-heading font-semibold text-lg text-accent2 border-b border-highlight pb-2">
                    {skillGroup.category}
                  </h3>
                  <div className="space-y-2">
                    {skillGroup.items.map((skill, skillIndex) => (
                      <div key={skillIndex} className="bg-accent1 px-3 py-2 rounded-lg text-sm text-accent2">
                        {skill}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="section-padding py-16">
        <div className="container-max">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-3xl md:text-4xl font-heading font-semibold text-accent2">
              My Approach
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-4">
                <div className="w-16 h-16 bg-highlight/10 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-highlight text-3xl">👤</span>
                </div>
                <h3 className="font-heading font-semibold text-accent2">User-Centered</h3>
                <p className="text-sm text-accent2/70">
                  Every design decision starts with understanding the user's needs, goals, and pain points.
                </p>
              </div>

              <div className="space-y-4">
                <div className="w-16 h-16 bg-highlight/10 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-highlight text-3xl">🎯</span>
                </div>
                <h3 className="font-heading font-semibold text-accent2">Purpose-Driven</h3>
                <p className="text-sm text-accent2/70">
                  Beautiful design means nothing without clear purpose and measurable business impact.
                </p>
              </div>

              <div className="space-y-4">
                <div className="w-16 h-16 bg-highlight/10 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-highlight text-3xl">🔄</span>
                </div>
                <h3 className="font-heading font-semibold text-accent2">Iterative</h3>
                <p className="text-sm text-accent2/70">
                  Great products are built through continuous testing, learning, and refinement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SidebarLayout>
  );
} 