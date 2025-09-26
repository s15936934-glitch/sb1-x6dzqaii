import React, { useEffect, useRef, useState } from 'react';
import { Award, BookOpen, Users, Heart, Target, Lightbulb, Shield, Star, Calendar } from 'lucide-react';

const AboutPage: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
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

  const values = [
    {
      icon: <Target className="w-8 h-8 text-blue-600" />,
      title: "Clarity First",
      description: "Before we can go anywhere, we need to know where we're headed. I help you gain crystal-clear vision of your ideal career."
    },
    {
      icon: <Lightbulb className="w-8 h-8 text-blue-600" />,
      title: "Strategic Thinking",
      description: "Every career move should be intentional. We'll develop strategies that align with your goals and accelerate your growth."
    },
    {
      icon: <Shield className="w-8 h-8 text-blue-600" />,
      title: "Authentic Leadership",
      description: "True success comes from leading authentically. I help you discover and leverage your unique strengths and leadership style."
    },
    {
      icon: <Heart className="w-8 h-8 text-blue-600" />,
      title: "Holistic Approach",
      description: "Your career is part of your life, not separate from it. We'll ensure your professional growth enhances your overall well-being."
    }
  ];

  const credentials = [
    { 
      icon: <Award className="w-12 h-12 text-blue-600" />, 
      title: "ICF Certified Coach", 
      subtitle: "International Coach Federation",
      description: "Professional Certified Coach (PCC) with 500+ coaching hours"
    },
    { 
      icon: <BookOpen className="w-12 h-12 text-blue-600" />, 
      title: "MBA, Psychology", 
      subtitle: "Organizational Behavior",
      description: "Advanced degree focusing on human behavior in workplace settings"
    },
    { 
      icon: <Users className="w-12 h-12 text-blue-600" />, 
      title: "15+ Years Experience", 
      subtitle: "Corporate Leadership",
      description: "Senior roles at Fortune 500 companies across multiple industries"
    }
  ];

  const mediaLogos = [
    { name: "Forbes", feature: "Career Strategy Expert" },
    { name: "Harvard Business Review", feature: "Leadership Insights" },
    { name: "LinkedIn Learning", feature: "Course Instructor" },
    { name: "Fast Company", feature: "Career Transformation" },
    { name: "Inc. Magazine", feature: "Executive Coaching" },
    { name: "Entrepreneur", feature: "Professional Development" }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section ref={heroRef} className="relative py-16 lg:py-24 min-h-[70vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/60 via-blue-900/50 to-slate-800/70 z-10"></div>
          <img
            src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Denise DeTommaso, Career Coach"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className={`transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              <h1 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
                Hi, I'm 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600"> Denise DeTommaso</span>
              </h1>
              
              <p className="text-xl text-white/90 leading-relaxed mb-8">
                I empower people in career transition to discover business ownership opportunities 
                that align with their lifestyle goals. With 30 years of international business 
                development experience, I help others achieve goals they may not have thought possible.
              </p>

              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl mb-8">
                <p className="text-white/95 italic text-lg">
                  "People can achieve personal greatness if given the right support and encouragement. 
                  My passion is helping others achieve goals they may not have thought possible."
                </p>
              </div>

              <button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 hover:scale-105 hover:shadow-xl text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center space-x-2 active:scale-95">
                <Calendar size={20} />
                <span>Book Your Free Discovery Call</span>
              </button>
            </div>

            <div className={`transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}>
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Denise DeTommaso"
                  className="w-full h-[500px] object-cover rounded-2xl shadow-2xl"
                />
                
                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-2xl">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-green-500 rounded-full flex items-center justify-center">
                      <Star size={20} className="text-white fill-current" />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900">500+ Lives Changed</div>
                      <div className="text-sm text-slate-600">92% Success Rate</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-12 text-center">
              My Journey to Career Ownership
            </h2>

            <div className="space-y-8 text-lg text-slate-700 leading-relaxed">
              <div className="bg-slate-50 p-8 rounded-2xl">
                <h3 className="text-2xl font-semibold text-slate-900 mb-4">30 Years of Business Experience</h3>
                <p>
                  I am a 30-year internationally seasoned Business Development and Marketing Executive with 
                  a proven record of starting and managing incubator businesses through technical, strategic, 
                  and commercial avenues working locally and internationally.
                </p>
              </div>

              <div className="bg-blue-50 p-8 rounded-2xl">
                <h3 className="text-2xl font-semibent text-slate-900 mb-4">Learning from Experience</h3>
                <p>
                  Throughout my career, I learned about the challenges of a small business, starting a business, 
                  and then starting my own. In one of my current roles, I meet and engage with local entrepreneurs 
                  every day and marvel at their energy and passion.
                </p>
              </div>

              <div className="bg-orange-50 p-8 rounded-2xl">
                <h3 className="text-2xl font-semibold text-slate-900 mb-4">Finding My True Passion</h3>
                <p>
                  I realized my true passion is helping others define their best path forward to achieve success 
                  others thought impossible or could not imagine. This passion for helping others and supporting 
                  prior team members who decided to start up their businesses led me to join The Entrepreneur's Source.
                </p>
              </div>

              <div className="bg-green-50 p-8 rounded-2xl">
                <h3 className="text-2xl font-semibold text-slate-900 mb-4">The Right Platform</h3>
                <p>
                  My decision to join The Entrepreneur's Source was not a hasty one. I was searching for a way 
                  to give back and support others in their pursuit of lifestyle dreams. After careful consideration, 
                  I found that The Entrepreneur's Source offered the ideal platform with comprehensive coaching, 
                  tools, and robust support system.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values & Philosophy */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
              My Coaching Philosophy
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              These core values guide every coaching relationship and ensure you get 
              the results you deserve.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div 
                key={index} 
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 group cursor-pointer"
              >
                <div className="mb-6 group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                  {value.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
              Credentials & Experience
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              My qualifications and experience ensure you receive world-class coaching 
              backed by proven methodologies.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {credentials.map((credential, index) => (
              <div 
                key={index} 
                className="text-center p-8 bg-slate-50 rounded-2xl hover:bg-blue-50 hover:scale-105 transition-all duration-500 group"
              >
                <div className="mb-6 flex justify-center group-hover:scale-110 transition-transform duration-300">
                  {credential.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                  {credential.title}
                </h3>
                <p className="text-lg text-blue-600 font-semibold mb-3">
                  {credential.subtitle}
                </p>
                <p className="text-slate-600">
                  {credential.description}
                </p>
              </div>
            ))}
          </div>

          {/* Media Mentions */}
          <div className="text-center">
            <h3 className="text-2xl font-bold text-slate-900 mb-8">Featured In</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
              {mediaLogos.map((media, index) => (
                <div key={index} className="group cursor-pointer">
                  <div className="text-slate-400 hover:text-slate-600 transition-colors duration-300 text-center">
                    <div className="font-semibold text-lg mb-1 group-hover:scale-105 transition-transform duration-300">
                      {media.name}
                    </div>
                    <div className="text-xs opacity-75">{media.feature}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-blue-600 to-blue-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Take the Next Step?
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Let's have a conversation about your career goals and how I can help you achieve them. 
            In our free discovery call, we'll explore your current situation and create a roadmap 
            for your success.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 hover:scale-105 hover:shadow-xl text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center space-x-2 active:scale-95">
              <Calendar size={20} />
              <span>Book Your Free Discovery Call</span>
            </button>
            
            <button className="border-2 border-white/30 hover:border-white hover:bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105 active:scale-95">
              Download Free Career Guide
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;