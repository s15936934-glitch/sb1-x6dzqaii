import React, { useState, useEffect, useRef } from 'react';
import { Download, CheckCircle, ArrowRight } from 'lucide-react';

const LeadMagnet: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    setIsSubmitted(true);
    setEmail('');
  };

  return (
    <section ref={sectionRef} className="py-16 lg:py-24 bg-gradient-to-br from-blue-600 to-blue-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`max-w-4xl mx-auto text-center transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="mb-8">
            <Download className="w-16 h-16 text-blue-200 mx-auto mb-6 hover:scale-110 hover:text-blue-100 transition-all duration-300" />
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              Get Your Free Career Transformation Guide
            </h2>
            <p className="text-xl text-blue-100 leading-relaxed mb-8">
              "The 5-Step Blueprint to Break Through Career Barriers and Design Your Dream Job" 
              - A comprehensive guide that's helped over 1,000 professionals take control of their careers.
            </p>
          </div>

          <div className={`bg-white rounded-2xl p-8 lg:p-12 shadow-2xl hover:shadow-3xl transition-all duration-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`} style={{ transitionDelay: '300ms' }}>
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="text-left">
                <h3 className="text-2xl font-bold text-slate-900 mb-6">
                  What you'll discover:
                </h3>
                <ul className="space-y-3">
                  {[
                    "The #1 mindset shift that changes everything",
                    "How to identify and overcome invisible barriers",
                    "The 3-step formula for strategic career planning",
                    "Scripts for difficult conversations with your boss",
                    "The networking method that actually works"
                  ].map((benefit, index) => (
                    <li key={index} className="flex items-center space-x-3 hover:translate-x-2 transition-transform duration-300">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 hover:scale-110 transition-transform duration-200" />
                      <span className="text-slate-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                {!isSubmitted ? (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <input
                        type="text"
                        placeholder="Your First Name"
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent hover:border-blue-400 transition-all duration-300"
                        required
                      />
                    </div>
                    <div>
                      <input
                        type="email"
                        placeholder="Your Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent hover:border-blue-400 transition-all duration-300"
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-orange-500 hover:bg-orange-600 hover:scale-105 hover:shadow-lg text-white px-6 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center space-x-2 active:scale-95"
                    >
                      <Download size={20} />
                      <span>Download Free Guide</span>
                    </button>
                    <p className="text-sm text-slate-500 text-center">
                      No spam. Unsubscribe anytime. Your email is safe with us.
                    </p>
                  </form>
                ) : (
                  <div className="text-center py-8">
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4 animate-bounce" />
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">
                      Check Your Email!
                    </h3>
                    <p className="text-slate-600">
                      Your free guide is on its way. Don't forget to check your spam folder.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadMagnet;