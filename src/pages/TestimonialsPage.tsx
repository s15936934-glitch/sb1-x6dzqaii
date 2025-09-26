import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, TrendingUp, Users, Award, Calendar } from 'lucide-react';

const TestimonialsPage: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const heroRef = useRef<HTMLElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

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

  const testimonials = [
    {
      name: "Sarah Chen",
      title: "Senior Marketing Manager → VP of Marketing",
      company: "Tech Startup",
      image: "https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=400",
      quote: "Denise helped me break through the glass ceiling I didn't even know existed. Within 6 months, I was promoted to VP with a 40% salary increase. Her strategic approach changed everything about how I viewed my career.",
      result: "40% salary increase + VP promotion",
      rating: 5,
      beforeAfter: {
        before: "Felt stuck in middle management despite strong performance",
        after: "Promoted to VP with expanded team and strategic responsibilities"
      }
    },
    {
      name: "Michael Rodriguez",
      title: "Operations Director",
      company: "Fortune 500",
      image: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400",
      quote: "I was burned out and considering leaving corporate altogether. Denise helped me rediscover my passion and negotiate a role that aligned with my values. I love what I do again and have better work-life balance.",
      result: "Complete career pivot + 25% salary increase",
      rating: 5,
      beforeAfter: {
        before: "Experiencing severe burnout and considering career exit",
        after: "Transitioned to dream role with better balance and higher pay"
      }
    },
    {
      name: "Jennifer Wu",
      title: "Product Manager → Director of Product",
      company: "SaaS Company",
      image: "https://images.pexels.com/photos/3184160/pexels-photo-3184160.jpeg?auto=compress&cs=tinysrgb&w=400",
      quote: "The confidence I gained through working with Denise was life-changing. I finally spoke up in meetings, led initiatives, and got the recognition I deserved. Within 4 months, I was promoted to Director.",
      result: "Promoted to Director in 4 months",
      rating: 5,
      beforeAfter: {
        before: "Struggled with imposter syndrome and speaking up",
        after: "Leading high-impact initiatives and managing larger team"
      }
    },
    {
      name: "David Park",
      title: "Software Engineer → Engineering Manager",
      company: "Fintech",
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400",
      quote: "I thought I was stuck in individual contributor roles forever. Denise helped me develop leadership skills and transition into management. Now I'm leading a team of 12 engineers and loving the challenge.",
      result: "Successful transition to leadership",
      rating: 5,
      beforeAfter: {
        before: "Senior IC with no clear path to leadership",
        after: "Engineering Manager leading team of 12 developers"
      }
    },
    {
      name: "Lisa Thompson",
      title: "HR Specialist → Chief People Officer",
      company: "Scale-up",
      image: "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400",
      quote: "Working with Denise was transformational. She helped me see my potential and gave me the tools to communicate my value. I went from feeling invisible to becoming a C-suite executive in 18 months.",
      result: "C-suite promotion in 18 months",
      rating: 5,
      beforeAfter: {
        before: "Mid-level HR role with limited visibility",
        after: "Chief People Officer driving company culture strategy"
      }
    },
    {
      name: "Robert Kim",
      title: "Sales Manager → VP of Sales",
      company: "B2B Software",
      image: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400",
      quote: "Denise taught me how to think strategically about my career instead of just working hard and hoping for the best. Her guidance helped me position myself for the VP role and negotiate a package I never thought possible.",
      result: "VP promotion + $50K salary increase",
      rating: 5,
      beforeAfter: {
        before: "High-performing manager without strategic career plan",
        after: "VP of Sales with equity package and expanded territory"
      }
    }
  ];

  const caseStudies = [
    {
      client: "Marketing Executive",
      industry: "Technology",
      challenge: "Passed over for promotion despite strong performance",
      solution: "Developed executive presence and strategic communication skills",
      result: "Promoted to CMO within 8 months",
      metrics: ["45% salary increase", "Team of 25 reports", "Board presentation skills"]
    },
    {
      client: "Finance Director",
      industry: "Healthcare",
      challenge: "Wanted to transition from finance to operations",
      solution: "Created transition strategy and built relevant experience",
      result: "Successfully pivoted to COO role",
      metrics: ["Cross-functional leadership", "30% salary increase", "Expanded skill set"]
    },
    {
      client: "Software Engineer",
      industry: "Fintech",
      challenge: "Stuck in technical role, wanted to move into product",
      solution: "Developed product skills and built internal network",
      result: "Transitioned to Senior Product Manager",
      metrics: ["Career pivot success", "25% salary increase", "Leadership opportunities"]
    }
  ];

  const stats = [
    { number: 500, label: "Professionals Coached", suffix: "+" },
    { number: 92, label: "Success Rate", suffix: "%" },
    { number: 40, label: "Average Salary Increase", suffix: "%" },
    { number: 15, label: "Years Experience", suffix: "+" }
  ];

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  }, [testimonials.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, [testimonials.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  // Auto-play functionality
  useEffect(() => {
    if (isAutoPlaying) {
      intervalRef.current = setInterval(nextSlide, 6000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isAutoPlaying, nextSlide]);

  const handleMouseEnter = () => setIsAutoPlaying(false);
  const handleMouseLeave = () => setIsAutoPlaying(true);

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
    <div className="pt-20">
      {/* Hero Section */}
      <section ref={heroRef} className="relative py-16 lg:py-24 min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/70 via-blue-900/60 to-slate-800/80 z-10"></div>
          <img
            src="https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Success stories and testimonials"
            className="w-full h-full object-cover"
          />
          {/* Parallax effect */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-400 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-400 rounded-full blur-3xl animate-pulse delay-1000"></div>
          </div>
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center">
            <div className={`transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Success Stories That
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600"> Inspire</span>
              </h1>
              
              <p className="text-xl text-white/90 leading-relaxed mb-8 max-w-3xl mx-auto">
                Real transformations from real professionals who took control of their careers 
                and designed their futures. Your success story could be next.
              </p>

              <button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 hover:scale-105 hover:shadow-xl text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center space-x-2 mx-auto active:scale-95">
                <Calendar size={20} />
                <span>Start Your Success Story</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Animated Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="text-4xl lg:text-5xl font-bold text-blue-600 mb-2 group-hover:scale-110 transition-transform duration-300">
                  <AnimatedCounter target={stat.number} suffix={stat.suffix} />
                </div>
                <div className="text-slate-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Testimonial Carousel */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
              Hear From My Clients
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              These professionals took action, invested in themselves, and transformed their careers. 
              Here are their stories.
            </p>
          </div>

          {/* Carousel Container */}
          <div 
            className="relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            {/* Main Carousel */}
            <div className="overflow-hidden rounded-2xl">
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="w-full flex-shrink-0">
                    <div className="bg-white p-8 lg:p-12 mx-4 rounded-2xl shadow-lg">
                      <div className="max-w-6xl mx-auto">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                          {/* Quote Side */}
                          <div>
                            <div className="flex items-center space-x-1 mb-6">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star key={star} size={24} className="text-yellow-400 fill-current hover:scale-110 transition-transform duration-200" />
                              ))}
                            </div>

                            <Quote className="w-12 h-12 text-blue-600 opacity-30 mb-6" />
                            
                            <blockquote className="text-xl lg:text-2xl text-slate-700 leading-relaxed italic mb-8">
                              "{testimonial.quote}"
                            </blockquote>

                            <div className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium inline-block mb-6">
                              {testimonial.result}
                            </div>

                            {/* Before/After */}
                            <div className="grid md:grid-cols-2 gap-4">
                              <div className="bg-red-50 p-4 rounded-lg">
                                <h4 className="font-semibold text-red-800 mb-2">Before:</h4>
                                <p className="text-red-700 text-sm">{testimonial.beforeAfter.before}</p>
                              </div>
                              <div className="bg-green-50 p-4 rounded-lg">
                                <h4 className="font-semibold text-green-800 mb-2">After:</h4>
                                <p className="text-green-700 text-sm">{testimonial.beforeAfter.after}</p>
                              </div>
                            </div>
                          </div>

                          {/* Profile Side */}
                          <div className="text-center lg:text-left">
                            <img
                              src={testimonial.image}
                              alt={testimonial.name}
                              className="w-40 h-40 lg:w-48 lg:h-48 rounded-full object-cover mx-auto lg:mx-0 mb-6 shadow-xl hover:scale-105 transition-transform duration-300"
                            />
                            
                            <h4 className="text-2xl font-bold text-slate-900 mb-2">{testimonial.name}</h4>
                            <p className="text-lg text-blue-600 font-semibold mb-1">{testimonial.title}</p>
                            <p className="text-slate-600 mb-4">{testimonial.company}</p>
                            
                            <div className="bg-blue-50 p-4 rounded-lg">
                              <p className="text-blue-800 text-sm">
                                <strong>Transformation Timeline:</strong> Results achieved within 6 months of coaching
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-slate-600 hover:text-blue-600 p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 z-10"
            >
              <ChevronLeft size={24} />
            </button>
            
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-slate-600 hover:text-blue-600 p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 z-10"
            >
              <ChevronRight size={24} />
            </button>

            {/* Dots Indicator */}
            <div className="flex justify-center space-x-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 hover:scale-125 ${
                    currentSlide === index 
                      ? 'bg-blue-600 w-8' 
                      : 'bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
              Detailed Case Studies
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Deep dive into specific transformations and the strategies that made them possible.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <div key={index} className="bg-slate-50 p-8 rounded-2xl hover:shadow-xl hover:-translate-y-2 transition-all duration-500 group">
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                    {study.client}
                  </h3>
                  <p className="text-blue-600 font-medium">{study.industry}</p>
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-2">Challenge:</h4>
                    <p className="text-slate-600 text-sm">{study.challenge}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-2">Solution:</h4>
                    <p className="text-slate-600 text-sm">{study.solution}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-2">Result:</h4>
                    <p className="text-green-700 font-medium text-sm">{study.result}</p>
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-4">
                  <h4 className="font-semibold text-slate-900 mb-3">Key Metrics:</h4>
                  <div className="space-y-2">
                    {study.metrics.map((metric, metricIndex) => (
                      <div key={metricIndex} className="flex items-center space-x-2">
                        <TrendingUp className="w-4 h-4 text-green-500" />
                        <span className="text-sm text-slate-600">{metric}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-blue-600 to-blue-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6">
            <Award className="w-8 h-8 text-white" />
          </div>
          
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Your Success Story Starts Here
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            These professionals took the first step by booking a discovery call. They invested in themselves 
            and transformed their careers. You can too. Let's discuss your goals and create your success story.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 hover:scale-105 hover:shadow-xl text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center space-x-2 active:scale-95">
              <Calendar size={20} />
              <span>Book Your Free Discovery Call</span>
            </button>
            
            <button className="border-2 border-white/30 hover:border-white hover:bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105 active:scale-95">
              Download Success Guide
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TestimonialsPage;