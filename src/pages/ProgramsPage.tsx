import React, { useEffect, useRef, useState } from 'react';
import { Check, Clock, Users, Zap, Target, ArrowRight, Calendar, Star, Trophy } from 'lucide-react';

const ProgramsPage: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState(0);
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

  const programs = [
    {
      icon: <Users className="w-8 h-8 text-blue-600" />,
      title: "1:1 Executive Coaching",
      subtitle: "Premium Personalized Coaching",
      description: "Intensive one-on-one coaching for senior professionals ready to accelerate their career growth and leadership impact.",
      duration: "3-6 months",
      sessions: "Weekly 60-minute sessions",
      features: [
        "Personalized career strategy development",
        "Leadership presence and communication skills",
        "Executive presence and influence building",
        "Salary negotiation and promotion strategies",
        "Email and text support between sessions",
        "Career transition guidance and support",
        "Personal brand development",
        "Networking strategy and relationship building"
      ],
      price: "Starting at $2,500/month",
      popular: true,
      results: "Average 40% salary increase within 6 months"
    },
    {
      icon: <Zap className="w-8 h-8 text-blue-600" />,
      title: "Career Acceleration Program",
      subtitle: "90-Day Intensive Transformation",
      description: "Fast-track your career growth with this intensive program designed to break through barriers and achieve rapid results.",
      duration: "90 days",
      sessions: "Bi-weekly coaching + group calls",
      features: [
        "Bi-weekly 1:1 coaching sessions",
        "Weekly group mastermind calls",
        "Personal brand audit and development",
        "Interview preparation and practice",
        "Networking strategy implementation",
        "90-day action plan with milestones",
        "Resource library and templates",
        "Peer support community access"
      ],
      price: "Starting at $4,500",
      popular: false,
      results: "92% achieve their primary goal within 90 days"
    },
    {
      icon: <Target className="w-8 h-8 text-blue-600" />,
      title: "Career Clarity Intensive",
      subtitle: "Single Session Deep Dive",
      description: "Perfect for professionals who need clarity on their next career move. Get focused direction in one powerful session.",
      duration: "2 hours",
      sessions: "One intensive session",
      features: [
        "Comprehensive career assessment",
        "Values and strengths analysis",
        "Goal setting and prioritization",
        "Obstacle identification and solutions",
        "30-day action plan creation",
        "Resource recommendations",
        "Follow-up email summary",
        "Optional 30-minute check-in call"
      ],
      price: "$350 per session",
      popular: false,
      results: "100% gain clarity on their next steps"
    }
  ];

  const howItWorks = [
    {
      icon: <Target className="w-12 h-12 text-blue-600" />,
      title: "Discovery & Assessment",
      description: "We start with a comprehensive assessment of your current situation, goals, and challenges to create your personalized roadmap."
    },
    {
      icon: <ArrowRight className="w-12 h-12 text-blue-600" />,
      title: "Strategic Planning",
      description: "Together, we develop a clear strategy with actionable steps, timelines, and milestones to achieve your career objectives."
    },
    {
      icon: <Trophy className="w-12 h-12 text-blue-600" />,
      title: "Implementation & Success",
      description: "With ongoing support and accountability, you'll implement your plan and achieve the career transformation you desire."
    }
  ];

  const benefits = [
    {
      title: "Increased Confidence",
      description: "Develop unshakeable confidence in your abilities and value proposition.",
      icon: "💪"
    },
    {
      title: "Higher Compensation",
      description: "Learn to negotiate effectively and position yourself for salary increases.",
      icon: "💰"
    },
    {
      title: "Career Clarity",
      description: "Gain crystal-clear vision of your ideal career path and next steps.",
      icon: "🎯"
    },
    {
      title: "Leadership Skills",
      description: "Develop the leadership presence needed for executive-level roles.",
      icon: "👑"
    },
    {
      title: "Work-Life Balance",
      description: "Create boundaries and find fulfillment in both work and personal life.",
      icon: "⚖️"
    },
    {
      title: "Strategic Networking",
      description: "Build meaningful professional relationships that advance your career.",
      icon: "🤝"
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section ref={heroRef} className="relative py-16 lg:py-24 min-h-[70vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/70 via-blue-900/60 to-slate-800/80 z-10"></div>
          <img
            src="https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Career coaching programs"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center">
            <div className={`transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Transform Your Career with
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600"> Proven Programs</span>
              </h1>
              
              <p className="text-xl text-white/90 leading-relaxed mb-8 max-w-3xl mx-auto">
                Choose the coaching program that fits your goals and timeline. Each program is designed 
                to deliver measurable results and lasting transformation.
              </p>

              <button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 hover:scale-105 hover:shadow-xl text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center space-x-2 mx-auto active:scale-95">
                <Calendar size={20} />
                <span>Book Your Free Discovery Call</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Overview */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
              Choose Your Transformation Path
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Each program is carefully designed to meet you where you are and take you where you want to go.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <div 
                key={index} 
                className={`bg-white rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-3 transition-all duration-500 overflow-hidden group cursor-pointer ${
                  program.popular ? 'ring-2 ring-blue-600 transform scale-105' : ''
                }`}
                onClick={() => setSelectedProgram(index)}
              >
                {program.popular && (
                  <div className="bg-blue-600 text-white text-center py-2 px-4 text-sm font-medium group-hover:bg-blue-700 transition-colors duration-300">
                    Most Popular
                  </div>
                )}
                
                <div className="p-8">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="group-hover:scale-110 transition-transform duration-300">{program.icon}</div>
                    <div className="text-sm font-medium text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
                      {program.duration}
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">{program.title}</h3>
                  <p className="text-blue-600 font-semibold mb-3">{program.subtitle}</p>
                  <p className="text-slate-600 mb-6 leading-relaxed">{program.description}</p>
                  
                  <div className="bg-green-50 p-3 rounded-lg mb-6">
                    <p className="text-green-800 text-sm font-medium">{program.results}</p>
                  </div>
                  
                  <div className="space-y-3 mb-8">
                    {program.features.slice(0, 4).map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-3">
                        <Check className="w-5 h-5 text-green-500 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                        <span className="text-slate-700">{feature}</span>
                      </div>
                    ))}
                    {program.features.length > 4 && (
                      <div className="text-sm text-blue-600 font-medium">
                        +{program.features.length - 4} more features
                      </div>
                    )}
                  </div>
                  
                  <div className="border-t border-slate-200 pt-6">
                    <div className="text-2xl font-bold text-slate-900 mb-4">{program.price}</div>
                    <button className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
                      program.popular 
                        ? 'bg-blue-600 hover:bg-blue-700 hover:shadow-lg text-white'
                        : 'border border-slate-300 hover:border-blue-600 hover:bg-blue-50 text-slate-700 hover:text-blue-600'
                    }`}>
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
              How My Coaching Process Works
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              A proven 3-step methodology that's helped 500+ professionals achieve their career goals.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {howItWorks.map((step, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-8">
                  <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mx-auto group-hover:bg-blue-100 transition-colors duration-300">
                    <div className="group-hover:scale-110 transition-transform duration-300">
                      {step.icon}
                    </div>
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                  {step.title}
                </h3>
                <p className="text-slate-600 leading-relaxed text-lg">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
              What You'll Achieve
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              The tangible benefits my clients experience through our coaching partnership.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div 
                key={index} 
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 group cursor-pointer"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                  {benefit.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Details Modal/Expanded View */}
      {selectedProgram !== null && (
        <section className="py-16 lg:py-24 bg-blue-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-xl">
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-slate-900 mb-4">
                  {programs[selectedProgram].title}
                </h3>
                <p className="text-xl text-slate-600">
                  {programs[selectedProgram].description}
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-xl font-semibold text-slate-900 mb-4">What's Included:</h4>
                  <div className="space-y-3">
                    {programs[selectedProgram].features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-slate-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-50 p-6 rounded-xl">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-slate-900 mb-2">
                      {programs[selectedProgram].price}
                    </div>
                    <div className="text-slate-600 mb-6">
                      {programs[selectedProgram].sessions}
                    </div>
                    
                    <button className="w-full bg-blue-600 hover:bg-blue-700 hover:scale-105 hover:shadow-lg text-white px-6 py-4 rounded-lg font-semibold text-lg transition-all duration-300 mb-4 active:scale-95">
                      Start This Program
                    </button>
                    
                    <p className="text-sm text-slate-500">
                      Or book a free discovery call to discuss your needs
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-blue-600 to-blue-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Let's Design Your Path Together
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Not sure which program is right for you? Let's have a conversation about your goals 
            and find the perfect fit for your career transformation.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 hover:scale-105 hover:shadow-xl text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center space-x-2 active:scale-95">
              <Calendar size={20} />
              <span>Book Your Free Discovery Call</span>
            </button>
            
            <button className="border-2 border-white/30 hover:border-white hover:bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105 active:scale-95">
              Download Program Guide
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProgramsPage;