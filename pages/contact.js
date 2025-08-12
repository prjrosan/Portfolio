import SidebarLayout from '../components/SidebarLayout';
import { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';
import { FaTiktok, FaInstagram, FaYoutube, FaFacebookF } from 'react-icons/fa';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here - for now, we'll use mailto
    const mailtoLink = `mailto:Prajaroshan01@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`From: ${formData.name} (${formData.email})\n\n${formData.message}`)}`;
    window.location.href = mailtoLink;
  };

  return (
    <SidebarLayout 
      title="Contact - PRAJA ROSAN" 
      description="Get in touch with PRAJA ROSAN for your next project or collaboration."
    >
      {/* Header Section */}
      <section className="section-padding py-20 md:py-24">
        <div className="container-max">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-accent2">
              Let's Work Together
            </h1>
            <p className="text-xl text-accent2/70 font-light">
              Have a project in mind? I'd love to hear about it and discuss how we can bring your ideas to life.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-padding pb-20">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-heading font-semibold text-accent2 mb-4">
                  Send Me a Message
                </h2>
                <p className="text-accent2/70">
                  Fill out the form below and I'll get back to you as soon as possible.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-accent2 mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-accent1 rounded-lg focus:outline-none focus:ring-2 focus:ring-highlight focus:border-transparent transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-accent2 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-accent1 rounded-lg focus:outline-none focus:ring-2 focus:ring-highlight focus:border-transparent transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-accent2 mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-accent1 rounded-lg focus:outline-none focus:ring-2 focus:ring-highlight focus:border-transparent transition-all"
                    placeholder="Project Inquiry"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-accent2 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-accent1 rounded-lg focus:outline-none focus:ring-2 focus:ring-highlight focus:border-transparent transition-all resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary w-full md:w-auto inline-flex items-center justify-center space-x-2"
                >
                  <FiSend size={18} />
                  <span>Send Message</span>
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-heading font-semibold text-accent2 mb-4">
                  Get in Touch
                </h2>
                <p className="text-accent2/70">
                  Prefer to reach out directly? Here are the best ways to contact me.
                </p>
              </div>

              {/* Contact Details */}
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-highlight/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FiMail className="text-highlight" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-accent2 mb-1">Email</h3>
                    <a 
                      href="mailto:Prajaroshan01@gmail.com"
                      className="text-accent2/70 hover:text-highlight transition-colors"
                    >
                      Prajaroshan01@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-highlight/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FiPhone className="text-highlight" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-accent2 mb-1">Phone</h3>
                    <div className="space-y-1">
                      <p className="text-accent2/70">+977 9860618383</p>
                      <p className="text-accent2/70">+81 (080)6059-3720</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-highlight/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FiMapPin className="text-highlight" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-accent2 mb-1">Location</h3>
                    <p className="text-accent2/70">Nepal & Japan</p>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="space-y-4">
                <h3 className="font-heading font-semibold text-accent2">Follow Me</h3>
                <div className="flex space-x-4">
                  <a 
                    href="https://www.facebook.com/profile.php?id=100007452168719" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-accent1 hover:bg-[#1877f2] hover:text-white transition-all rounded-lg flex items-center justify-center"
                    aria-label="Facebook"
                  >
                    <FaFacebookF size={20} />
                  </a>
                  <a 
                    href="https://www.instagram.com/prj_rosan" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-accent1 hover:bg-pink-500 hover:text-white transition-all rounded-lg flex items-center justify-center"
                    aria-label="Instagram"
                  >
                    <FaInstagram size={20} />
                  </a>
                  <a 
                    href="https://tiktok.com/@prj_rosan" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-accent1 hover:bg-black hover:text-white transition-all rounded-lg flex items-center justify-center"
                    aria-label="TikTok"
                  >
                    <FaTiktok size={20} />
                  </a>
                  <a 
                    href="https://youtube.com/@Prj_Rosan" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-accent1 hover:bg-[#ff0000] hover:text-white transition-all rounded-lg flex items-center justify-center"
                    aria-label="YouTube"
                  >
                    <FaYoutube size={20} />
                  </a>
                </div>
              </div>

              {/* Availability */}
              <div className="bg-accent1/50 p-6 rounded-lg">
                <h3 className="font-heading font-semibold text-accent2 mb-2">
                  Current Availability
                </h3>
                <p className="text-sm text-accent2/70 mb-3">
                  I'm currently available for new projects and collaborations.
                </p>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-accent2 font-medium">Available for new projects</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media Panel */}
      <section className="py-16 bg-gradient-to-br from-highlight/5 via-warm-ochre/5 to-accent2/5 border-t border-accent1">
        <div className="max-w-4xl mx-auto text-center px-8">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4 bg-gradient-to-r from-highlight to-warm-ochre bg-clip-text text-transparent">
            Connect with Me on Social Media
          </h2>
          <p className="text-lg text-accent2/70 mb-8 max-w-2xl mx-auto">
            Follow my journey as an AI student in Japan, see my latest projects, and stay updated with my tech adventures! 🚀
          </p>
          
          {/* Large Social Media Icons */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            <a 
              href="https://www.facebook.com/profile.php?id=100007452168719" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex flex-col items-center space-y-4 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 border-2 border-transparent hover:border-[#1877f2]/20"
            >
              <div className="w-16 h-16 bg-[#1877f2]/10 rounded-full flex items-center justify-center group-hover:bg-[#1877f2] transition-colors duration-300">
                <FaFacebookF className="text-3xl text-[#1877f2] group-hover:text-white transition-colors duration-300" />
              </div>
              <div className="text-center">
                <h3 className="font-heading font-bold text-[#1877f2] group-hover:text-[#1877f2] transition-colors">Facebook</h3>
                <p className="text-sm text-accent2/60">@PRAJA ROSAN</p>
              </div>
            </a>
            
            <a 
              href="https://www.instagram.com/prj_rosan" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex flex-col items-center space-y-4 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 border-2 border-transparent hover:border-pink-500/20"
            >
              <div className="w-16 h-16 bg-pink-500/10 rounded-full flex items-center justify-center group-hover:bg-gradient-to-r group-hover:from-purple-500 group-hover:to-pink-500 transition-all duration-300">
                <FaInstagram className="text-3xl text-pink-500 group-hover:text-white transition-colors duration-300" />
              </div>
              <div className="text-center">
                <h3 className="font-heading font-bold text-pink-500 group-hover:text-pink-500 transition-colors">Instagram</h3>
                <p className="text-sm text-accent2/60">@prj_rosan</p>
              </div>
            </a>
            
            <a 
              href="https://tiktok.com/@prj_rosan" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex flex-col items-center space-y-4 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 border-2 border-transparent hover:border-black/20"
            >
              <div className="w-16 h-16 bg-black/10 rounded-full flex items-center justify-center group-hover:bg-black transition-colors duration-300">
                <FaTiktok className="text-3xl text-black group-hover:text-white transition-colors duration-300" />
              </div>
              <div className="text-center">
                <h3 className="font-heading font-bold text-black group-hover:text-black transition-colors">TikTok</h3>
                <p className="text-sm text-accent2/60">@prj_rosan</p>
              </div>
            </a>
            
            <a 
              href="https://youtube.com/@Prj_Rosan" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex flex-col items-center space-y-4 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 border-2 border-transparent hover:border-[#ff0000]/20"
            >
              <div className="w-16 h-16 bg-[#ff0000]/10 rounded-full flex items-center justify-center group-hover:bg-[#ff0000] transition-colors duration-300">
                <FaYoutube className="text-3xl text-[#ff0000] group-hover:text-white transition-colors duration-300" />
              </div>
              <div className="text-center">
                <h3 className="font-heading font-bold text-[#ff0000] group-hover:text-[#ff0000] transition-colors">YouTube</h3>
                <p className="text-sm text-accent2/60">@Prj_Rosan</p>
              </div>
            </a>
          </div>

          {/* Call to Action */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <p className="text-accent2/80 font-medium">
              💬 <span className="font-bold">Let's connect!</span> Follow me for daily coding tips, AI insights, and behind-the-scenes of my journey from Nepal to Japan.
            </p>
          </div>
        </div>
      </section>
    </SidebarLayout>
  );
}
