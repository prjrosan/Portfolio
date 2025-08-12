import SidebarLayout from '../components/SidebarLayout';
import Link from 'next/link';
import { FiArrowRight, FiDownload } from 'react-icons/fi';
import { FaFacebookF, FaInstagram, FaTiktok, FaYoutube } from 'react-icons/fa';

export default function Home() {
  return (
    <SidebarLayout>
            {/* Hero Section - Similar to Bhuwan's layout */}
      <section id="home" className="min-h-screen flex items-center p-8">
        <div className="max-w-4xl mx-auto w-full">
          <div className="text-center space-y-8 animate-fade-in">
            {/* Stunning Profile Image */}
            <div className="w-32 h-32 md:w-48 md:h-48 mx-auto rounded-full overflow-hidden shadow-2xl ring-8 ring-highlight/20 hover:ring-highlight/40 transition-all duration-500 transform hover:scale-105">
              <img 
                src="/images/profile-photo.jpg" 
                alt="PRAJA ROSAN" 
                className="w-full h-full object-cover filter brightness-110 contrast-110"
              />
            </div>

            <div className="space-y-8">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-black text-balance">
                <span className="bg-gradient-to-r from-highlight via-warm-ochre to-accent2 bg-clip-text text-transparent tracking-wider name-glow hover:scale-105 transition-all duration-500 cursor-pointer drop-shadow-lg inline-block">
                  PRAJA ROSAN
                </span>
              </h1>
              <h2 className="text-xl md:text-2xl lg:text-3xl font-heading font-semibold bg-gradient-to-r from-accent2 via-highlight to-warm-ochre bg-clip-text text-transparent tracking-wide animate-fade-in">
                AI Student | Full-Stack Developer
              </h2>
              <p className="text-lg md:text-xl text-accent2/80 max-w-3xl mx-auto leading-relaxed font-medium">
                From <span className="font-bold text-highlight">Nepal 🇳🇵</span> to <span className="font-bold text-warm-ochre">Japan 🇯🇵</span> | Creating <span className="font-semibold bg-gradient-to-r from-highlight to-warm-ochre bg-clip-text text-transparent">intelligent web applications</span> with Python, JavaScript, React, and AI technologies.
              </p>
            </div>

            {/* Navigation Buttons */}
            <div className="flex flex-wrap justify-center gap-4 pt-8">
              <Link href="#resume" className="btn-primary">Resume</Link>
              <Link href="#about" className="btn-secondary">About</Link>
              <Link href="#works" className="btn-secondary">Works</Link>
              <Link href="#contact" className="btn-secondary">Contact</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Resume Section */}
      <section id="resume" className="min-h-screen p-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-12 bg-gradient-to-r from-highlight via-accent2 to-warm-ochre bg-clip-text text-transparent tracking-wide drop-shadow-md">
            Resume
          </h2>
          
          {/* Best Projects - Amazing Design */}
          <div className="mb-12">
            <h3 className="text-2xl md:text-3xl font-heading font-bold text-center mb-8 bg-gradient-to-r from-highlight to-warm-ochre bg-clip-text text-transparent tracking-wide">
              Best Projects
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="group bg-gradient-to-br from-highlight/10 to-warm-ochre/10 p-6 rounded-xl border border-highlight/20 hover:border-highlight/40 hover:shadow-xl hover:shadow-highlight/20 transform hover:-translate-y-2 transition-all duration-300 cursor-pointer">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-lg font-heading font-bold text-accent2 group-hover:text-highlight transition-colors">
                      💬 Nisha
                    </h4>
                    <p className="text-sm text-accent2/70 font-medium">Real-time Chat App</p>
                    <p className="text-xs text-accent2/50 mt-1">Socket.io • React • Node.js</p>
                  </div>
                  <span className="bg-highlight/20 text-highlight text-xs font-bold px-2 py-1 rounded-full">2024</span>
                </div>
                <div className="w-8 h-1 bg-gradient-to-r from-highlight to-warm-ochre rounded-full group-hover:w-full transition-all duration-500"></div>
              </div>
              
              <div className="group bg-gradient-to-br from-warm-ochre/10 to-highlight/10 p-6 rounded-xl border border-warm-ochre/20 hover:border-warm-ochre/40 hover:shadow-xl hover:shadow-warm-ochre/20 transform hover:-translate-y-2 transition-all duration-300 cursor-pointer">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-lg font-heading font-bold text-accent2 group-hover:text-warm-ochre transition-colors">
                      🛒 XX-Commerce
                    </h4>
                    <p className="text-sm text-accent2/70 font-medium">E-commerce Platform</p>
                    <p className="text-xs text-accent2/50 mt-1">React • MongoDB • Express</p>
                  </div>
                  <span className="bg-warm-ochre/20 text-warm-ochre text-xs font-bold px-2 py-1 rounded-full">2024</span>
                </div>
                <div className="w-8 h-1 bg-gradient-to-r from-warm-ochre to-highlight rounded-full group-hover:w-full transition-all duration-500"></div>
              </div>
              
              <div className="group bg-gradient-to-br from-accent2/5 to-highlight/5 p-6 rounded-xl border border-accent2/20 hover:border-accent2/40 hover:shadow-xl hover:shadow-accent2/10 transform hover:-translate-y-2 transition-all duration-300 cursor-pointer">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-lg font-heading font-bold text-accent2 group-hover:text-accent2 transition-colors">
                      🌐 Language Barrier
                    </h4>
                    <p className="text-sm text-accent2/70 font-medium">Translation Mobile App</p>
                    <p className="text-xs text-accent2/50 mt-1">React Native • AI APIs</p>
                  </div>
                  <span className="bg-accent2/20 text-accent2 text-xs font-bold px-2 py-1 rounded-full">2023</span>
                </div>
                <div className="w-8 h-1 bg-gradient-to-r from-accent2 to-highlight rounded-full group-hover:w-full transition-all duration-500"></div>
              </div>
              
              <div className="group bg-gradient-to-br from-highlight/5 to-accent2/5 p-6 rounded-xl border border-highlight/20 hover:border-highlight/40 hover:shadow-xl hover:shadow-highlight/10 transform hover:-translate-y-2 transition-all duration-300 cursor-pointer">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-lg font-heading font-bold text-accent2 group-hover:text-highlight transition-colors">
                      🧩 Puzzle Game
                    </h4>
                    <p className="text-sm text-accent2/70 font-medium">Interactive Game</p>
                    <p className="text-xs text-accent2/50 mt-1">JavaScript • Canvas • CSS</p>
                  </div>
                  <span className="bg-highlight/20 text-highlight text-xs font-bold px-2 py-1 rounded-full">2023</span>
                </div>
                <div className="w-8 h-1 bg-gradient-to-r from-highlight to-accent2 rounded-full group-hover:w-full transition-all duration-500"></div>
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
                             <h3 className="text-2xl md:text-3xl font-heading font-bold text-center mb-6 bg-gradient-to-r from-accent2 to-highlight bg-clip-text text-transparent tracking-wide">
                 Skills
               </h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-accent2">React</span>
                    <span className="text-sm text-accent2/70">85%</span>
                  </div>
                  <div className="w-full bg-accent1 rounded-full h-2">
                    <div className="bg-highlight h-2 rounded-full" style={{width: '85%'}}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-accent2">JavaScript</span>
                    <span className="text-sm text-accent2/70">80%</span>
                  </div>
                  <div className="w-full bg-accent1 rounded-full h-2">
                    <div className="bg-highlight h-2 rounded-full" style={{width: '80%'}}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-accent2">Python</span>
                    <span className="text-sm text-accent2/70">75%</span>
                  </div>
                  <div className="w-full bg-accent1 rounded-full h-2">
                    <div className="bg-highlight h-2 rounded-full" style={{width: '75%'}}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-accent2">Node.js</span>
                    <span className="text-sm text-accent2/70">70%</span>
                  </div>
                  <div className="w-full bg-accent1 rounded-full h-2">
                    <div className="bg-highlight h-2 rounded-full" style={{width: '70%'}}></div>
                  </div>
                </div>
              </div>
            </div>

            <div>
                             <h3 className="text-2xl md:text-3xl font-heading font-bold text-center mb-6 bg-gradient-to-r from-warm-ochre to-accent2 bg-clip-text text-transparent tracking-wide">
                 Tools
               </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-accent1/20 rounded-lg hover:bg-highlight/10 hover:scale-105 transition-all duration-300 cursor-pointer">
                  <div className="text-2xl mb-2">💻</div>
                  <span className="text-sm text-accent2 font-medium">VS Code</span>
                </div>
                <div className="text-center p-4 bg-accent1/20 rounded-lg hover:bg-highlight/10 hover:scale-105 transition-all duration-300 cursor-pointer">
                  <div className="text-2xl mb-2">🔧</div>
                  <span className="text-sm text-accent2 font-medium">Git</span>
                </div>
                <div className="text-center p-4 bg-accent1/20 rounded-lg hover:bg-highlight/10 hover:scale-105 transition-all duration-300 cursor-pointer">
                  <div className="text-2xl mb-2">🤖</div>
                  <span className="text-sm text-accent2 font-medium">ChatGPT</span>
                </div>
                <div className="text-center p-4 bg-accent1/20 rounded-lg hover:bg-highlight/10 hover:scale-105 transition-all duration-300 cursor-pointer">
                  <div className="text-2xl mb-2">🐙</div>
                  <span className="text-sm text-accent2 font-medium">GitHub</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

             {/* About Section */}
       <section id="about" className="py-16 p-8">
         <div className="max-w-4xl mx-auto">
           <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-12 bg-gradient-to-r from-warm-ochre via-highlight to-accent2 bg-clip-text text-transparent tracking-wide drop-shadow-md">
             About
           </h2>
           <div className="text-center space-y-6">
             <p className="text-lg text-accent2/80 leading-relaxed max-w-3xl mx-auto">
               👋 Hey there! I'm <span className="font-semibold tracking-wide">PRAJA ROSAN</span>, currently studying AI in Japan as a Nepali student with over 2 years of experience diving into diverse projects ranging from real-time chat applications to e-commerce platforms.
             </p>
             <p className="text-lg text-accent2/80 leading-relaxed max-w-3xl mx-auto">
               🤖 I'm captivated by the fascinating intersection of artificial intelligence and web development. I'm on a journey to deepen my understanding of AI technologies while leveraging them to create innovative web solutions.
             </p>
             <p className="text-lg text-accent2/80 leading-relaxed max-w-3xl mx-auto">
               🛠️ Here are some tools and technologies I frequently work with: JavaScript, Python | React, Node.js | MongoDB, HTML, CSS | Tailwind CSS, Socket.io
             </p>
           </div>
         </div>
       </section>

       {/* Follow Me Section */}
       <section className="py-16 bg-gradient-to-br from-highlight/5 via-warm-ochre/5 to-accent2/5">
         <div className="max-w-4xl mx-auto text-center px-8">
           <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4 bg-gradient-to-r from-highlight to-warm-ochre bg-clip-text text-transparent">
             Follow Me
           </h2>
           <p className="text-lg text-accent2/70 mb-8 max-w-2xl mx-auto">
             Connect with me on social media for updates on my projects, AI journey, and life in Japan! 🌟
           </p>
           
           {/* Social Media Icons */}
           <div className="flex justify-center items-center space-x-6">
             <a 
               href="https://www.facebook.com/profile.php?id=100007452168719" 
               target="_blank" 
               rel="noopener noreferrer"
               className="group flex items-center justify-center w-16 h-16 bg-white rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 border-2 border-transparent hover:border-[#1877f2]/20"
             >
               <FaFacebookF className="text-2xl text-[#1877f2] group-hover:scale-125 transition-transform duration-300" />
             </a>
             
             <a 
               href="https://www.instagram.com/prj_rosan" 
               target="_blank" 
               rel="noopener noreferrer"
               className="group flex items-center justify-center w-16 h-16 bg-white rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 border-2 border-transparent hover:border-pink-500/20"
             >
               <FaInstagram className="text-2xl text-pink-500 group-hover:scale-125 transition-transform duration-300" />
             </a>
             
             <a 
               href="https://tiktok.com/@prj_rosan" 
               target="_blank" 
               rel="noopener noreferrer"
               className="group flex items-center justify-center w-16 h-16 bg-white rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 border-2 border-transparent hover:border-black/20"
             >
               <FaTiktok className="text-2xl text-black group-hover:scale-125 transition-transform duration-300" />
             </a>
             
             <a 
               href="https://youtube.com/@Prj_Rosan" 
               target="_blank" 
               rel="noopener noreferrer"
               className="group flex items-center justify-center w-16 h-16 bg-white rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 border-2 border-transparent hover:border-[#ff0000]/20"
             >
               <FaYoutube className="text-2xl text-[#ff0000] group-hover:scale-125 transition-transform duration-300" />
             </a>
           </div>

           {/* Social Media Labels */}
           <div className="flex justify-center items-center space-x-6 mt-4">
             <span className="text-sm font-medium text-[#1877f2]">Facebook</span>
             <span className="text-sm font-medium text-pink-500">Instagram</span>
             <span className="text-sm font-medium text-black">TikTok</span>
             <span className="text-sm font-medium text-[#ff0000]">YouTube</span>
           </div>
         </div>
       </section>
     </SidebarLayout>
  );
} 