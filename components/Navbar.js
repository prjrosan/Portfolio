import Link from 'next/link';
import { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <nav className="sticky top-0 z-50 bg-base/95 backdrop-blur-sm border-b border-accent1">
      <div className="section-padding container-max">
        <div className="flex justify-between items-center py-6">
          {/* Logo */}
          <Link href="/" className="text-2xl font-heading font-bold text-accent2 hover:text-highlight transition-colors tracking-wider">
            PRAJA ROSAN
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="nav-link">Home</Link>
            <Link href="/about" className="nav-link">About</Link>
            <Link href="/projects" className="nav-link">Work</Link>
            <Link href="/resume" className="nav-link">Resume</Link>
            <Link href="/blog" className="nav-link">Blog</Link>
            <Link href="/contact" className="btn-primary">Get in Touch</Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={toggleMenu}
            className="md:hidden p-2 text-accent2 hover:text-highlight transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-accent1 py-4 space-y-4">
            <Link href="/" className="block nav-link" onClick={toggleMenu}>Home</Link>
            <Link href="/about" className="block nav-link" onClick={toggleMenu}>About</Link>
            <Link href="/projects" className="block nav-link" onClick={toggleMenu}>Work</Link>
            <Link href="/resume" className="block nav-link" onClick={toggleMenu}>Resume</Link>
            <Link href="/blog" className="block nav-link" onClick={toggleMenu}>Blog</Link>
            <Link href="/contact" className="block btn-primary inline-block mt-4" onClick={toggleMenu}>
              Get in Touch
            </Link>
          </div>
        )}
      </div>

      <style jsx>{`
        .nav-link {
          @apply text-accent2 hover:text-highlight transition-colors font-medium relative;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: -4px;
          left: 0;
          background-color: theme('colors.highlight');
          transition: width 0.2s ease-in-out;
        }
        .nav-link:hover::after {
          width: 100%;
        }
      `}</style>
    </nav>
  );
}
