import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, Linkedin, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  const quickLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/programs', label: 'Coaching Programs' },
    { href: '/resources', label: 'Resources' },
    { href: '/testimonials', label: 'Success Stories' },
    { href: '/contact', label: 'Contact' }
  ];

  const resources = [
    { href: '#', label: 'Free Career Guide' },
    { href: '#', label: 'Blog Articles' },
    { href: '#', label: 'Podcast' },
    { href: '#', label: 'Career Assessment' },
    { href: '#', label: 'Book Recommendations' }
  ];

  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="text-2xl font-bold mb-4 hover:text-blue-400 transition-colors duration-300 cursor-pointer">
              Denise DeTommaso
              <div className="text-sm font-normal text-slate-400">The Entrepreneur's Source</div>
            </div>
            <p className="text-slate-300 mb-6">
              Empowering people in career transition to discover ownership opportunities 
              that align with their lifestyle goals and achieve financial freedom.
            </p>
            
            <div className="flex space-x-4">
              <a href="https://www.linkedin.com/in/denisedetommaso/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white hover:scale-110 transition-all duration-300">
                <Linkedin size={20} />
              </a>
              <a href="https://x.com/EsourceCoach" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white hover:scale-110 transition-all duration-300">
                <Twitter size={20} />
              </a>
              <a href="https://www.instagram.com/ddetommaso1/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white hover:scale-110 transition-all duration-300">
                <Instagram size={20} />
              </a>
              <a href="https://www.youtube.com/channel/UCmBbTafCHWamOZscMQt78Nw" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white hover:scale-110 transition-all duration-300">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-slate-300 hover:text-white hover:translate-x-1 transition-all duration-300 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              {resources.map((resource) => (
                <li key={resource.href}>
                  <a
                    href={resource.href}
                    className="text-slate-300 hover:text-white hover:translate-x-1 transition-all duration-300 inline-block"
                  >
                    {resource.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Stay Connected</h3>
            <p className="text-slate-300 mb-4">
              Get career transition insights and business ownership opportunities delivered to your inbox.
            </p>
            
            <form className="space-y-3">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent hover:border-slate-600 transition-all duration-300 text-white placeholder-slate-400"
              />
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 hover:scale-105 hover:shadow-lg text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 active:scale-95"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-slate-400 text-sm">
            © 2024 Denise DeTommaso. All rights reserved.
          </div>
          
          <div className="flex items-center space-x-6 text-sm">
            <a href="#" className="text-slate-400 hover:text-white hover:underline transition-all duration-300">
              Privacy Policy
            </a>
            <a href="#" className="text-slate-400 hover:text-white hover:underline transition-all duration-300">
              Terms of Service
            </a>
            <div className="flex items-center space-x-2 text-slate-400 hover:text-white transition-colors duration-300 cursor-pointer">
              <Mail size={16} />
              <span>ddetommaso@esourcecoach.com</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;