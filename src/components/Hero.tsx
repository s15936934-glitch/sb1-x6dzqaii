import React, { useEffect, useState } from 'react';
import { ArrowRight, Star, Play, Calendar } from 'lucide-react';

const Hero: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentStat, setCurrentStat] = useState(0);

  const stats = [
    { number: 500, label: "Professionals Coached", suffix: "+" },
    { number: 92, label: "Success Rate", suffix: "%" },
    { number: 15, label: "Years Experience", suffix: "+" },
    { number: 40, label: "Average Salary Increase", suffix: "%" }
  ];

  useEffect(() => {
    setIsVisible(true);
    
    // Animate stats counter
    const interval = setInterval(() => {
      setCurrentStat(prev => (prev + 1) % stats.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const AnimatedCounter = ({ target, suffix }: { target: number; suffix: string }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      const duration = 2000;
      const steps = 60;
      const increment = target / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }, [target]);

    return <span>{count}{suffix}</span>;
  };

  return (
    <section id="home" className="relative pt-20 lg:pt-24 pb-16 lg:pb-24 min-h-screen flex items-center overflow-hidden">
      {/* Background Video/Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/70 via-blue-900/60 to-slate-800/80 z-10"></div>
        <img
          src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Professional success background"
          className="w-full h-full object-cover"
        />
        {/* Animated overlay patterns */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-400 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-400 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className={`max-w-xl transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            {/* Trust Badge */}
            <div className={`flex items-center space-x-2 text-sm text-orange-400 font-medium mb-6 transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}>
              <div className="flex items-center space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={16} className="fill-current hover:scale-110 transition-transform duration-200 animate-pulse" style={{ animationDelay: `${star * 0.1}s` }} />
                ))}
              </div>
              <span className="text-white/90">Trusted by 500+ professionals worldwide</span>
            </div>

            <h1 className={`text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight mb-6 transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              Discover Your Path to
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600 animate-pulse"> Business Ownership</span>
            </h1>

            <p className={`text-xl text-white/90 leading-relaxed mb-8 transition-all duration-1000 delay-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}>
              Are you considering a career transition or exploring business ownership? I help people discover 
              opportunities that align with their lifestyle goals and provide the financial freedom they're seeking.
            </p>

            {/* CTAs */}
            <div className={`flex flex-col sm:flex-row gap-4 mb-12 transition-all duration-1000 delay-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}>
              <button className="group bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 hover:scale-105 hover:shadow-2xl text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center space-x-2 active:scale-95 transform hover:-translate-y-1">
                <Calendar size={20} className="group-hover:rotate-12 transition-transform duration-300" />
                <span>Book Your Free Discovery Call</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-200" />
              </button>
              
              <button className="group border-2 border-white/30 hover:border-white hover:bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center space-x-2">
                <Play size={20} className="group-hover:scale-110 transition-transform duration-300" />
                <span>Watch Success Stories</span>
              </button>
            </div>

            {/* Animated Stats */}
            <div className={`grid grid-cols-2 gap-6 transition-all duration-1000 delay-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}>
              {stats.map((stat, index) => (
                <div key={index} className={`text-center p-4 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-all duration-300 hover:scale-105 ${
                  currentStat === index ? 'ring-2 ring-orange-400 bg-white/20' : ''
                }`}>
                  <div className="text-2xl font-bold text-white mb-1">
                    <AnimatedCounter target={stat.number} suffix={stat.suffix} />
                  </div>
                  <div className="text-sm text-white/80">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Enhanced Image */}
          <div className={`relative transition-all duration-1000 delay-400 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
          }`}>
            <div className="relative z-10 group">
              <img
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Professional woman in business setting"
                className="w-full h-[500px] lg:h-[600px] object-cover rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 group-hover:scale-105"
              />
              
              {/* Floating Elements with Enhanced Animations */}
              <div className="absolute -top-4 -right-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-3 rounded-full text-sm font-medium shadow-xl z-20 hover:scale-110 hover:shadow-2xl transition-all duration-300 animate-bounce">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  <span>92% Success Rate</span>
                </div>
              </div>
              
              <div className="absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-sm p-6 rounded-xl shadow-2xl z-20 hover:scale-105 hover:shadow-3xl transition-all duration-300 group-hover:translate-y-2">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-green-500 rounded-full flex items-center justify-center hover:rotate-12 transition-transform duration-300">
                    <Star size={20} className="text-white fill-current animate-pulse" />
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">Career Transformation</div>
                    <div className="text-sm text-slate-600">In 90 days or less</div>
                  </div>
                </div>
              </div>

              {/* Additional floating testimonial */}
              <div className="absolute top-1/2 -left-8 bg-blue-600 text-white p-4 rounded-lg shadow-xl z-20 hover:scale-110 transition-all duration-300 max-w-xs opacity-90 hover:opacity-100">
                <div className="text-sm italic">"Best investment in my career!"</div>
                <div className="text-xs mt-1 opacity-80">- Sarah M., VP Marketing</div>
              </div>
            </div>
            
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-orange-600/20 rounded-2xl blur-3xl -z-10 group-hover:scale-110 transition-transform duration-500"></div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-all duration-1000 delay-1200 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          <div className="flex flex-col items-center space-y-2 text-white/60 hover:text-white/90 transition-colors duration-300 cursor-pointer">
            <span className="text-sm">Scroll to explore</span>
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-bounce"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;