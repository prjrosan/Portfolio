import { FiMail, FiPhone } from 'react-icons/fi';
import { FaTiktok, FaInstagram, FaYoutube, FaFacebook } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-accent1 mt-auto">
      <div className="section-padding container-max py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-heading font-semibold text-lg text-accent2">Get in Touch</h3>
            <div className="space-y-2 text-sm">
              <a 
                href="mailto:Prajaroshan01@gmail.com" 
                className="flex items-center space-x-2 text-accent2 hover:text-highlight transition-colors"
              >
                <FiMail size={16} />
                <span>Prajaroshan01@gmail.com</span>
              </a>
              <div className="flex items-center space-x-2 text-accent2">
                <FiPhone size={16} />
                <span>+977 9860618383</span>
              </div>
              <div className="flex items-center space-x-2 text-accent2">
                <FiPhone size={16} />
                <span>+81 (080)6059-3720</span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h3 className="font-heading font-semibold text-lg text-accent2">Navigation</h3>
            <div className="space-y-2 text-sm">
              <a href="/" className="block text-accent2 hover:text-highlight transition-colors">Home</a>
              <a href="/about" className="block text-accent2 hover:text-highlight transition-colors">About</a>
              <a href="/projects" className="block text-accent2 hover:text-highlight transition-colors">Work</a>
              <a href="/resume" className="block text-accent2 hover:text-highlight transition-colors">Resume</a>
              <a href="/blog" className="block text-accent2 hover:text-highlight transition-colors">Blog</a>
              <a href="/contact" className="block text-accent2 hover:text-highlight transition-colors">Contact</a>
            </div>
          </div>

          {/* Social Media */}
          <div className="space-y-4">
            <h3 className="font-heading font-semibold text-lg text-accent2">Follow Me</h3>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="p-2 bg-accent1 hover:bg-highlight hover:text-white transition-all rounded-lg"
                aria-label="TikTok"
              >
                <FaTiktok size={20} />
              </a>
              <a 
                href="#" 
                className="p-2 bg-accent1 hover:bg-highlight hover:text-white transition-all rounded-lg"
                aria-label="Instagram"
              >
                <FaInstagram size={20} />
              </a>
              <a 
                href="#" 
                className="p-2 bg-accent1 hover:bg-highlight hover:text-white transition-all rounded-lg"
                aria-label="YouTube"
              >
                <FaYoutube size={20} />
              </a>
              <a 
                href="#" 
                className="p-2 bg-accent1 hover:bg-highlight hover:text-white transition-all rounded-lg"
                aria-label="Facebook"
              >
                <FaFacebook size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-accent1 pt-8 mt-8 text-center">
          <p className="text-sm text-accent2 tracking-wide">
            © {currentYear} <span className="font-semibold">PRAJA ROSAN</span>. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
