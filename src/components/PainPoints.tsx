import React, { useEffect, useRef, useState, useCallback } from 'react';
import { AlertCircle, Clock, TrendingDown, Users, ArrowRight, CheckCircle } from 'lucide-react';

const PainPoints: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedPain, setSelectedPain] = useState(0);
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

  const painPoints = [
    {
      icon: <AlertCircle className="w-8 h-8 text-orange-500" />,
      title: "Seeking More Control",
      description: "You want more control over your career path and financial future, but feel limited by traditional employment.",
      solution: "Explore business ownership opportunities that give you the autonomy and control you're seeking.",
      stats: "73% want more control over their career"
    },
    {
      icon: <Clock className="w-8 h-8 text-orange-500" />,
      title: "Lifestyle Misalignment",
      description: "Your current career doesn't align with your lifestyle goals or provide the flexibility you need.",
      solution: "Discover business models that offer the lifestyle flexibility and work-life integration you desire.",
      stats: "68% seek better work-life balance"
    },
    {
      icon: <TrendingDown className="w-8 h-8 text-orange-500" />,
      title: "Financial Limitations",
      description: "You're concerned about financial security and want to build wealth, but feel limited by salary constraints.",
      solution: "Explore ownership opportunities that can provide multiple income streams and wealth-building potential.",
      stats: "Only 32% feel financially secure"
    },
    {
      icon: <Users className="w-8 h-8 text-orange-500" />,
      title: "Transition Uncertainty",
      description: "You're considering a career change but feel overwhelmed by the options and unsure of the right path forward.",
      solution: "Get personalized guidance to evaluate opportunities that match your skills, interests, and goals.",
      stats: "64% considering career change"
    }
  ];

  const handlePainSelect = useCallback((index: number) => {
    setSelectedPain(index);
  }, []);

  // Auto-rotate through pain points
  useEffect(() => {
    if (!isVisible) return;
    
    const interval = setInterval(() => {
      setSelectedPain(prev => (prev + 1) % painPoints.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isVisible, painPoints.length]);

  return (
    <section ref={sectionRef} className="py-16 lg:py-24 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
            Are You Experiencing Any of These?
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            You're not alone. These are common situations that lead people to explore business ownership 
            and career transition opportunities.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Pain Points Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {painPoints.map((point, index) => (
              <div 
                key={index} 
                onClick={() => handlePainSelect(index)}
                className={`bg-white p-6 rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300 cursor-pointer group ${
                  selectedPain === index ? 'ring-2 ring-orange-500 bg-orange-50' : ''
                } ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="mb-4 group-hover:scale-110 transition-transform duration-300">{point.icon}</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">{point.title}</h3>
                <p className="text-slate-600 leading-relaxed mb-4">{point.description}</p>
                
                <div className="text-sm text-orange-600 font-medium">
                  {point.stats}
                </div>
                
                {selectedPain === index && (
                  <div className="mt-4 pt-4 border-t border-orange-200 animate-fadeIn">
                    <ArrowRight className="w-5 h-5 text-orange-500 mb-2" />
                    <p className="text-sm text-slate-700 font-medium">
                      Click to see the solution →
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Solution Panel */}
          <div className={`bg-white rounded-2xl p-8 shadow-xl transition-all duration-500 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
          }`}>
            <div className="flex items-center space-x-3 mb-6">
              <CheckCircle className="w-8 h-8 text-green-500" />
              <h3 className="text-2xl font-bold text-slate-900">The Solution</h3>
            </div>
            
            <div className="mb-6">
              <h4 className="text-xl font-semibold text-slate-900 mb-3">
                {painPoints[selectedPain].title}
              </h4>
              <p className="text-slate-700 leading-relaxed">
                {painPoints[selectedPain].solution}
              </p>
            </div>
            
            <div className="bg-green-50 p-4 rounded-lg mb-6">
              <p className="text-green-800 text-sm">
                <strong>Success Rate:</strong> 92% of my clients overcome this challenge within 90 days
              </p>
            </div>
            
            <button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 hover:scale-105 hover:shadow-xl text-white px-6 py-4 rounded-lg font-semibold transition-all duration-300 active:scale-95">
              Get Your Personalized Solution
            </button>
          </div>
        </div>

        {/* Interactive Pain Points for Mobile */}
        <div className="lg:hidden space-y-6">
          {painPoints.map((point, index) => (
            <div 
              key={index} 
              className={`bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="mb-4">{point.icon}</div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">{point.title}</h3>
              <p className="text-slate-600 leading-relaxed">{point.description}</p>
              
              <div className="mt-4 pt-4 border-t border-slate-200">
                <p className="text-sm text-slate-700 mb-3">
                  <strong>Solution:</strong> {point.solution}
                </p>
                <div className="text-sm text-orange-600 font-medium">
                  {point.stats}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={`text-center mt-12 transition-all duration-1000 delay-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}>
          <p className="text-lg text-slate-700 mb-6">
            <strong>The good news?</strong> These situations can lead to exciting new opportunities with the right guidance and support.
          </p>
          <button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 hover:scale-105 hover:shadow-xl text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 active:scale-95">
            Explore Your Options
          </button>
        </div>
      </div>
    </section>
  );
};

export default PainPoints;