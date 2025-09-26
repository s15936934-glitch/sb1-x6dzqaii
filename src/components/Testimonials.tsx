import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);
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

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const testimonials = [
    {
      name: "Sarah Chen",
      title: "Senior Marketing Manager → VP of Marketing",
      company: "Tech Startup",
      image: "https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=400",
      quote: "Denise helped me break through the glass ceiling I didn't even know existed. Within 6 months, I was promoted to VP with a 40% salary increase. Her strategic approach changed everything.",
      result: "40% salary increase + promotion",
      rating: 5
    },
    {
      name: "Michael Rodriguez",
      title: "Operations Director",
      company: "Fortune 500",
      image: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400",
      quote: "I was burned out and considering leaving corporate altogether. Denise helped me rediscover my passion and negotiate a role that aligned with my values. I love what I do again.",
      result: "Complete career pivot",
      rating: 5
    },
    {
      name: "Jennifer Wu",
      title: "Product Manager → Director",
      company: "SaaS Company",
      image: "https://images.pexels.com/photos/3184160/pexels-photo-3184160.jpeg?auto=compress&cs=tinysrgb&w=400",
      quote: "The confidence I gained through working with Denise was life-changing. I finally spoke up in meetings, led initiatives, and got the recognition I deserved. Best investment I ever made.",
      result: "Promoted within 4 months",
      rating: 5
    },
    {
      name: "David Park",
      title: "Software Engineer → Engineering Manager",
      company: "Fintech",
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400",
      quote: "I thought I was stuck in individual contributor roles forever. Denise helped me develop leadership skills and transition into management. Now I'm leading a team of 12 engineers.",
      result: "Leadership transition",
      rating: 5
    },
    {
      name: "Lisa Thompson",
      title: "HR Specialist → Chief People Officer",
      company: "Scale-up",
      image: "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400",
      quote: "Working with Denise was transformational. She helped me see my potential and gave me the tools to communicate my value. I went from feeling invisible to becoming a C-suite executive.",
      result: "C-suite promotion",
      rating: 5
    }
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
      intervalRef.current = setInterval(nextSlide, 5000);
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

  return (
    <section ref={sectionRef} id="testimonials" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
            Success Stories That Inspire
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Real transformations from real professionals who took control of their careers 
            and designed their futures.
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
                  <div className="bg-gradient-to-br from-slate-50 to-blue-50 p-8 lg:p-12 mx-4">
                    <div className="max-w-4xl mx-auto">
                      <div className="grid lg:grid-cols-2 gap-8 items-center">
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

                          <div className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium inline-block">
                            {testimonial.result}
                          </div>
                        </div>

                        {/* Profile Side */}
                        <div className="text-center lg:text-left">
                          <img
                            src={testimonial.image}
                            alt={testimonial.name}
                            className="w-32 h-32 lg:w-40 lg:h-40 rounded-full object-cover mx-auto lg:mx-0 mb-6 shadow-xl hover:scale-105 transition-transform duration-300"
                          />
                          
                          <h4 className="text-2xl font-bold text-slate-900 mb-2">{testimonial.name}</h4>
                          <p className="text-lg text-blue-600 font-semibold mb-1">{testimonial.title}</p>
                          <p className="text-slate-600">{testimonial.company}</p>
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

          {/* Thumbnail Navigation */}
          <div className="hidden lg:flex justify-center space-x-4 mt-8">
            {testimonials.map((testimonial, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-300 hover:scale-105 ${
                  currentSlide === index 
                    ? 'bg-blue-100 ring-2 ring-blue-600' 
                    : 'bg-white hover:bg-slate-50'
                }`}
              >
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="text-left">
                  <div className="font-medium text-slate-900 text-sm">{testimonial.name}</div>
                  <div className="text-xs text-slate-600">{testimonial.company}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className={`text-center mt-12 transition-all duration-1000 delay-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}>
          <p className="text-lg text-slate-700 mb-6">
            Ready to write your own success story?
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 hover:scale-105 hover:shadow-xl text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 active:scale-95">
            Start Your Transformation
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;