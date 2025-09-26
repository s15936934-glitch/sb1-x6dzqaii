import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Calendar, Clock } from 'lucide-react';

const BlogPreview: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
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
    }
  ];

  return (
    <section ref={sectionRef} id="resources" className="py-16 lg:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
            Latest Career Insights
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Actionable advice and strategies to help you navigate your career journey 
            with confidence and clarity.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <article 
              key={index} 
              className={`bg-white rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 overflow-hidden group cursor-pointer ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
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
                <div className="absolute inset-0 bg-blue-600 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </div>

              <div className="p-6">
                <div className="flex items-center space-x-4 text-sm text-slate-500 mb-3">
                  <div className="flex items-center space-x-1">
                    <Calendar size={14} className="group-hover:text-blue-600 transition-colors duration-300" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock size={14} className="group-hover:text-blue-600 transition-colors duration-300" />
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

        <div className={`text-center mt-12 transition-all duration-1000 delay-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}>
          <button className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white hover:scale-105 hover:shadow-lg px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 active:scale-95">
            View All Articles
          </button>
        </div>
      </div>
    </section>
  );
};

export default BlogPreview;