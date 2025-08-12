import { useState } from 'react';
import Link from 'next/link';
import { FiHome, FiUser, FiBriefcase, FiFileText, FiEdit3, FiMail, FiMenu, FiX, FiDownload } from 'react-icons/fi';

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);

  const menuItems = [
    { name: 'Home', icon: FiHome, href: '/', id: 'home' },
    { name: 'About', icon: FiUser, href: '/about', id: 'about' },
    { name: 'Resume', icon: FiFileText, href: '/resume', id: 'resume' },
    { name: 'Works', icon: FiBriefcase, href: '/projects', id: 'works' },
    { name: 'Blog', icon: FiEdit3, href: '/blog', id: 'blog' },
    { name: 'Contact', icon: FiMail, href: '/contact', id: 'contact' },
  ];

  const SidebarContent = () => (
    <div className="h-full flex flex-col bg-white shadow-xl">
      {/* Profile Section */}
      <div className="p-8 text-center border-b border-accent1">
        <div className="w-24 h-24 mx-auto rounded-full overflow-hidden mb-4 ring-4 ring-highlight/20">
          <img 
            src="/images/profile-photo.jpg" 
            alt="PRAJA ROSAN" 
            className="w-full h-full object-cover"
          />
        </div>
        <h2 className="text-xl font-heading font-bold text-accent2 tracking-wider mb-1">PRAJA ROSAN</h2>
        <p className="text-sm text-accent2/70 mb-2">AI Student | Full-Stack Developer</p>
        <p className="text-xs text-accent2/60">Nepal 🇳🇵 → Japan 🇯🇵</p>
        
        {/* Contact Info */}
        <div className="mt-4 space-y-1 text-xs text-accent2/60">
          <p>📧 Prajaroshan01@gmail.com</p>
          <p>📱 +977 9860618383</p>
          <p>📱 +81 (080)6059-3720</p>
        </div>

        {/* Download CV Button */}
        <Link 
          href="/resume.pdf" 
          download
          className="inline-flex items-center space-x-2 mt-4 bg-highlight text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-highlight/90 transition-colors"
        >
          <FiDownload size={14} />
          <span>Download CV</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6">
        <ul className="space-y-2 px-6">
          {menuItems.map((item) => (
            <li key={item.id}>
              <Link
                href={item.href}
                className="flex items-center space-x-3 px-4 py-3 text-accent2 hover:bg-highlight/10 hover:text-highlight rounded-lg transition-all duration-200 group"
                onClick={() => setIsOpen(false)}
              >
                <item.icon size={18} className="group-hover:scale-110 transition-transform" />
                <span className="font-medium">{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-6 border-t border-accent1 text-center">
        <p className="text-xs text-accent2/50">
          © 2024 <span className="font-semibold">PRAJA ROSAN</span>
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={toggleSidebar}
        className="lg:hidden fixed top-4 left-4 z-50 p-3 bg-white shadow-lg rounded-lg text-accent2 hover:text-highlight transition-colors"
      >
        {isOpen ? <FiX size={20} /> : <FiMenu size={20} />}
      </button>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-80 z-50 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:static lg:z-auto`}
      >
        <SidebarContent />
      </aside>
    </>
  );
} 