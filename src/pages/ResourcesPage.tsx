import React, { useEffect, useRef, useState } from 'react';
import { Download, BookOpen, Headphones, ArrowRight, Calendar, Clock, Mail, Play, FileText, Video } from 'lucide-react';

const ResourcesPage: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const blogPosts = [
    {
      title: "5 Signs It's Time to Make a Career Change",
      excerpt: "Feeling unfulfilled at work? Here are the key indicators that it might be time to pivot your career and how to do it strategically.",
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400",
      date: "March 15, 2024",
      readTime: "5 min read",
      category: "Career Strategy"
    },
    {
      title: "The Art of Networking Without Feeling Sleazy",
      excerpt: "Transform your approach to professional networking with these authentic relationship-building strategies that actually work.",
      image: "https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&cs=tinysrgb&w=400",
      date: "March 8, 2024",
      readTime: "7 min read",
      category: "Networking"
    },
    {
      title: "How to Negotiate Your Salary Like a Pro",
      excerpt: "Master the art of salary negotiation with proven strategies that help you get paid what you're worth without burning bridges.",
      image: "https://images.pexels.com/photos/3184431/pexels-photo-3184431.jpeg?auto=compress&cs=tinysrgb&w=400",
      date: "March 1, 2024",
      readTime: "6 min read",
      category: "Salary Negotiation"
    },
    {
      title: "Building Executive Presence in Virtual Meetings",
      excerpt: "Stand out and command respect in virtual meetings with these proven techniques for building executive presence online.",
      image: "https://images.pexels.com/photos/4226140/pexels-photo-4226140.jpeg?auto=compress&cs=tinysrgb&w=400",
      date: "February 22, 2024",
      readTime: "8 min read",
      category: "Leadership"
    },
    {
      title: "The Hidden Job Market: How to Access Unadvertised Opportunities",
      excerpt: "Discover how to tap into the 80% of jobs that are never publicly advertised and gain access to exclusive opportunities.",
      image: "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400",
      date: "February 15, 2024",
      readTime: "6 min read",
      category: "Job Search"
    },
    {
      title: "Overcoming Imposter Syndrome in Leadership Roles",
      excerpt: "Break free from self-doubt and step confidently into leadership with these proven strategies for overcoming imposter syndrome.",
      image: "https://images.pexels.com/photos/3184160/pexels-photo-3184160.jpeg?auto=compress&cs=tinysrgb&w=400",
      date: "February 8, 2024",
      readTime: "9 min read",
      category: "Leadership"
    }
  ];

  const podcastEpisodes = [
    {
      title: "Breaking Through the Glass Ceiling",
      description: "Strategies for women to advance into executive roles",
      duration: "32 min",
      date: "March 10, 2024"
    },
    {
      title: "The Future of Remote Leadership",
      description: "How to lead effectively in a hybrid work environment",
      duration: "28 min",
      date: "March 3, 2024"
    },
    {
      title: "Career Pivoting at Any Age",
      description: "It's never too late to change your career direction",
      duration: "35 min",
      date: "February 24, 2024"
    }
  ];

  const downloadables = [
    {
      title: "Career Transformation Blueprint",
      description: "5-step guide to breaking through career barriers and designing your dream job",
      type: "PDF Guide",
      icon: <FileText className="w-8 h-8 text-blue-600" />,
      downloads: "2,847"
    },
    {
      title: "Salary Negotiation Scripts",
      description: "Word-for-word scripts for asking for raises and negotiating job offers",
      type: "Template Pack",
      icon: <FileText className="w-8 h-8 text-blue-600" />,
      downloads: "1,923"
    },
    {
      title: "Executive Presence Checklist",
      description: "Complete checklist to develop commanding executive presence",
      type: "Checklist",
      icon: <FileText className="w-8 h-8 text-blue-600" />,
      downloads: "1,456"
    },
    {
      title: "Career Assessment Workbook",
      description: "Comprehensive workbook to assess your career satisfaction and goals",
      type: "Workbook",
      icon: <BookOpen className="w-8 h-8 text-blue-600" />,
      downloads: "987"
    }
  ];

  const categories = ['all', 'Career Strategy', 'Leadership', 'Networking', 'Salary Negotiation', 'Job Search'];

  const filteredPosts = selectedCategory === 'all' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter signup
    setEmail('');
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section ref={heroRef} className="relative py-16 lg:py-24 min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/70 via-blue-900/60 to-slate-800/80 z-10"></div>
          <img
            src="https://images.pexels.com/photos/3184431/pexels-photo-3184431.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Career resources and tools"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center">
            <div className={`transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Empower Your Career with
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600"> the Right Tools</span>
              </h1>
              
              <p className="text-xl text-white/90 leading-relaxed mb-8 max-w-3xl mx-auto">
                Access proven strategies, actionable insights, and practical tools to accelerate 
                your career growth and achieve your professional goals.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 hover:scale-105 hover:shadow-xl text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center space-x-2 active:scale-95">
                  <Download size={20} />
                  <span>Download Free Guide</span>
                </button>
                
                <button className="border-2 border-white/30 hover:border-white hover:bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105 active:scale-95 flex items-center space-x-2">
                  <BookOpen size={20} />
                  <span>Browse Articles</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Free Downloads Section */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
              Free Career Resources
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Download these proven tools and templates to accelerate your career growth.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {downloadables.map((resource, index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 group cursor-pointer"
              >
                <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                  {resource.icon}
                </div>
                
                <div className="text-sm text-blue-600 font-medium mb-2">{resource.type}</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                  {resource.title}
                </h3>
                <p className="text-slate-600 leading-relaxed mb-4">
                  {resource.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500">{resource.downloads} downloads</span>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2">
                    <Download size={16} />
                    <span>Download</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
              Latest Career Insights
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Actionable advice and strategies to help you navigate your career journey with confidence.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-blue-600'
                }`}
              >
                {category === 'all' ? 'All Articles' : category}
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <article 
                key={index} 
                className="bg-white rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 overflow-hidden group cursor-pointer"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium group-hover:bg-blue-700 transition-colors duration-300">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center space-x-4 text-sm text-slate-500 mb-3">
                    <div className="flex items-center space-x-1">
                      <Calendar size={14} />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock size={14} />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                    {post.title}
                  </h3>
                  
                  <p className="text-slate-600 leading-relaxed mb-4">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center space-x-2 text-blue-600 group-hover:text-blue-700 font-medium transition-colors duration-300">
                    <span>Read More</span>
                    <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform duration-300" />
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white hover:scale-105 hover:shadow-lg px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 active:scale-95">
              View All Articles
            </button>
          </div>
        </div>
      </section>

      {/* Podcast Section */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-6">
              <Headphones className="w-8 h-8 text-orange-600" />
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
              Career Ownership Podcast
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Weekly conversations with successful professionals sharing their career transformation stories and insights.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center">
                    <Play className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">Latest Episode</h3>
                    <p className="text-slate-600">Breaking Through the Glass Ceiling</p>
                  </div>
                </div>
                
                <div className="bg-slate-100 p-4 rounded-lg mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-slate-600">00:00</span>
                    <span className="text-sm text-slate-600">32:15</span>
                  </div>
                  <div className="w-full bg-slate-300 rounded-full h-2">
                    <div className="bg-orange-500 h-2 rounded-full w-1/3"></div>
                  </div>
                </div>
                
                <div className="flex items-center justify-center space-x-4">
                  <button className="p-3 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors duration-200">
                    <ArrowRight className="w-5 h-5 text-slate-600 rotate-180" />
                  </button>
                  <button className="p-4 bg-orange-500 hover:bg-orange-600 rounded-full transition-colors duration-200">
                    <Play className="w-6 h-6 text-white" />
                  </button>
                  <button className="p-3 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors duration-200">
                    <ArrowRight className="w-5 h-5 text-slate-600" />
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {podcastEpisodes.map((episode, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer group">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center group-hover:bg-orange-200 transition-colors duration-300">
                      <Play className="w-6 h-6 text-orange-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-slate-900 group-hover:text-orange-600 transition-colors duration-300">
                        {episode.title}
                      </h4>
                      <p className="text-slate-600 text-sm">{episode.description}</p>
                      <div className="flex items-center space-x-4 text-xs text-slate-500 mt-2">
                        <span>{episode.date}</span>
                        <span>{episode.duration}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-12">
            <button className="bg-orange-500 hover:bg-orange-600 hover:scale-105 hover:shadow-lg text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 active:scale-95 flex items-center justify-center space-x-2 mx-auto">
              <Headphones size={20} />
              <span>Listen on Your Favorite Platform</span>
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-blue-600 to-blue-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6">
            <Mail className="w-8 h-8 text-white" />
          </div>
          
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Stay Inspired – Join My Weekly Career Tips Newsletter
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Get actionable career advice, success stories, and exclusive resources delivered 
            to your inbox every Tuesday. Join 5,000+ ambitious professionals.
          </p>
          
          <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-6 py-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-slate-900"
                required
              />
              <button
                type="submit"
                className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 hover:scale-105 hover:shadow-xl text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 active:scale-95"
              >
                Subscribe
              </button>
            </div>
            <p className="text-blue-200 text-sm mt-4">
              No spam, ever. Unsubscribe with one click.
            </p>
          </form>
        </div>
      </section>
    </div>
  );
};

export default ResourcesPage;