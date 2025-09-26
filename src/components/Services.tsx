import React, { useEffect, useRef, useState } from 'react';
import { Check, Clock, Users, Zap } from 'lucide-react';

const Services: React.FC = () => {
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

  const services = [
    {
      icon: <Users className="w-8 h-8 text-blue-600" />,
      title: "1:1 Executive Coaching",
      description: "Personalized coaching for senior professionals ready to take their career to the next level.",
      duration: "3-6 months",
      features: [
        "Weekly 60-minute sessions",
        "Personalized career strategy",
        "Leadership development",
        "Email support between sessions",
        "Career transition guidance"
      ],
      price: "Starting at $2,500/month",
      popular: true
    },
    {
      icon: <Zap className="w-8 h-8 text-blue-600" />,
      title: "Career Acceleration Program",
      description: "Intensive 90-day program to fast-track your career growth and break through barriers.",
      duration: "90 days",
      features: [
        "Bi-weekly coaching sessions",
        "Personal brand development",
        "Interview preparation",
        "Networking strategy",
        "90-day action plan"
      ],
      price: "Starting at $4,500",
      popular: false
    },
    {
      icon: <Clock className="w-8 h-8 text-blue-600" />,
      title: "Career Clarity Session",
      description: "Single intensive session to gain clarity on your career direction and next steps.",
      duration: "2 hours",
      features: [
        "Career assessment",
        "Values & strengths analysis",
        "Goal setting workshop",
        "Action plan creation",
        "Resource recommendations"
      ],
      price: "$350 per session",
      popular: false
    }
  ];

  return (
    <section ref={sectionRef} id="services" className="py-16 lg:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
            Coaching Programs & Services
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Choose the level of support that's right for you. Each program is designed to deliver 
            measurable results and lasting transformation.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className={`bg-white rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-3 transition-all duration-500 overflow-hidden group cursor-pointer ${
                service.popular ? 'ring-2 ring-blue-600 transform scale-105' : ''
              } ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              {service.popular && (
                <div className="bg-blue-600 text-white text-center py-2 px-4 text-sm font-medium group-hover:bg-blue-700 transition-colors duration-300">
                  Most Popular
                </div>
              )}
              
              <div className="p-8">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="group-hover:scale-110 transition-transform duration-300">{service.icon}</div>
                  <span className="text-sm font-medium text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
                    {service.duration}
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 mb-6 leading-relaxed">{service.description}</p>
                
                <div className="space-y-3 mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                      <span className="text-slate-700">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <div className="border-t border-slate-200 pt-6">
                  <div className="text-2xl font-bold text-slate-900 mb-4">{service.price}</div>
                  <button className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors duration-200 ${
                    service.popular 
                      ? 'bg-blue-600 hover:bg-blue-700 hover:shadow-lg text-white'
                      : 'border border-slate-300 hover:border-blue-600 hover:bg-blue-50 text-slate-700 hover:text-blue-600'
                  }`}>
                    Get Started
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={`text-center mt-12 transition-all duration-1000 delay-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}>
          <p className="text-slate-600 mb-4">
            Not sure which program is right for you?
          </p>
          <button className="bg-orange-500 hover:bg-orange-600 hover:scale-105 hover:shadow-xl text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 active:scale-95">
            Book a Free Discovery Call
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;