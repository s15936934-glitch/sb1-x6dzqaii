import React, { useState, useEffect, useRef } from 'react';
import { Send, Phone, Mail, Calendar, MapPin, Clock, MessageCircle, Linkedin, Instagram, Youtube } from 'lucide-react';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    setIsSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    
    // Reset after 5 seconds
    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);
  };

  const contactMethods = [
    {
      icon: <Calendar className="w-6 h-6 text-blue-600" />,
      title: "Book a Discovery Call",
      description: "Schedule a free 30-minute consultation to discuss your career goals",
      action: "Schedule Now",
      highlight: true
    },
    {
      icon: <Mail className="w-6 h-6 text-blue-600" />,
      title: "Email Me",
      description: "denise@careerownershiphcoach.com",
      action: "Send Email",
      highlight: false
    },
    {
      icon: <Phone className="w-6 h-6 text-blue-600" />,
      title: "Call Me",
      description: "+1 (555) 123-4567",
      action: "Call Now",
      highlight: false
    },
    {
      icon: <MessageCircle className="w-6 h-6 text-blue-600" />,
      title: "LinkedIn Message",
      description: "Connect with me on LinkedIn for quick questions",
      action: "Connect",
      highlight: false
    }
  ];

  const faqs = [
    {
      question: "How quickly can we get started?",
      answer: "After our discovery call, we can typically begin coaching within 1-2 weeks. I'll send you intake materials and we'll schedule our first session."
    },
    {
      question: "Do you offer payment plans?",
      answer: "Yes, I offer flexible payment options for all my programs. We can discuss what works best for your situation during our call."
    },
    {
      question: "What if I'm not sure which program is right for me?",
      answer: "That's exactly what our free discovery call is for! We'll assess your goals and recommend the best approach for your situation."
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section ref={heroRef} className="relative py-16 lg:py-24 min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/60 via-blue-900/50 to-slate-800/70 z-10"></div>
          <img
            src="https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Contact and consultation"
            className="w-full h-full object-cover"
          />
          {/* Subtle animation */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-1/3 left-1/3 w-32 h-32 bg-blue-400 rounded-full blur-2xl animate-pulse"></div>
            <div className="absolute bottom-1/3 right-1/3 w-48 h-48 bg-orange-400 rounded-full blur-2xl animate-pulse delay-1000"></div>
          </div>
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center">
            <div className={`transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Ready to Explore
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600"> Business Ownership?</span>
              </h1>
              
              <p className="text-xl text-white/90 leading-relaxed mb-8 max-w-3xl mx-auto">
                Considering a career transition or exploring business ownership opportunities? 
                I'm here to help you discover the path that aligns with your lifestyle goals.
              </p>

              <button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 hover:scale-105 hover:shadow-xl text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center space-x-2 mx-auto active:scale-95">
                <Calendar size={20} />
                <span>Book Your Free Discovery Call</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
              How Would You Like to Connect?
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Choose the method that works best for you. I'm committed to responding 
              within 24 hours.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactMethods.map((method, index) => (
              <div 
                key={index} 
                className={`p-8 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 group cursor-pointer ${
                  method.highlight 
                    ? 'bg-gradient-to-br from-blue-600 to-blue-700 text-white ring-2 ring-blue-600' 
                    : 'bg-white'
                }`}
              >
                <div className={`mb-6 group-hover:scale-110 transition-transform duration-300 ${
                  method.highlight ? 'text-white' : ''
                }`}>
                  {method.icon}
                </div>
                
                <h3 className={`text-xl font-semibold mb-3 group-hover:${method.highlight ? 'text-blue-100' : 'text-blue-600'} transition-colors duration-300 ${
                  method.highlight ? 'text-white' : 'text-slate-900'
                }`}>
                  {method.title}
                </h3>
                
                <p className={`mb-6 leading-relaxed ${
                  method.highlight ? 'text-blue-100' : 'text-slate-600'
                }`}>
                  {method.description}
                </p>
                
                <button className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
                  method.highlight 
                    ? 'bg-white text-blue-600 hover:bg-blue-50' 
                    : 'border border-slate-300 hover:border-blue-600 hover:bg-blue-50 text-slate-700 hover:text-blue-600'
                }`}>
                  {method.action}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Calendly */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-slate-50 rounded-2xl p-8 lg:p-12">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Send Me a Message</h3>
              
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent hover:border-blue-400 transition-all duration-300"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent hover:border-blue-400 transition-all duration-300"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-2">
                      Subject *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent hover:border-blue-400 transition-all duration-300"
                      required
                    >
                      <option value="">Select a subject</option>
                      <option value="discovery-call">Book a Discovery Call</option>
                      <option value="coaching-programs">Coaching Programs Inquiry</option>
                      <option value="speaking">Speaking Engagement</option>
                      <option value="media">Media/Press Inquiry</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell me about your current career situation and what you'd like to achieve..."
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent hover:border-blue-400 transition-all duration-300 resize-none"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 hover:scale-105 hover:shadow-lg text-white px-6 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center space-x-2 active:scale-95"
                  >
                    <Send size={20} />
                    <span>Send Message</span>
                  </button>
                </form>
              ) : (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
                    <Send className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">Message Sent!</h3>
                  <p className="text-slate-600 mb-6">
                    Thank you for reaching out. I'll get back to you within 24 hours.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Send Another Message
                  </button>
                </div>
              )}
            </div>

            {/* Calendly Embed Placeholder */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">Schedule Your Free Discovery Call</h3>
                <p className="text-blue-100">
                  Book a 30-minute consultation to discuss your career goals and explore how we can work together.
                </p>
              </div>
              
              {/* Calendly Embed Placeholder */}
              <div className="p-8 bg-slate-50 min-h-[400px] flex items-center justify-center">
                <div className="text-center">
                  <Calendar className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                  <h4 className="text-xl font-semibold text-slate-900 mb-2">Calendly Integration</h4>
                  <p className="text-slate-600 mb-6">
                    This is where the Calendly booking widget would be embedded for direct scheduling.
                  </p>
                  <button className="bg-blue-600 hover:bg-blue-700 hover:scale-105 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300">
                    Open Scheduling Calendar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info & Social */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Details */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300">
              <h3 className="text-xl font-bold text-slate-900 mb-6">Get In Touch</h3>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3 hover:translate-x-2 transition-transform duration-300 cursor-pointer group">
                  <Mail className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform duration-200" />
                  <span className="text-slate-700">ddetommaso@esourcecoach.com</span>
                </div>
                
                <div className="flex items-center space-x-3 hover:translate-x-2 transition-transform duration-300 cursor-pointer group">
                  <Phone className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform duration-200" />
                  <span className="text-slate-700">(785) 760-4436</span>
                </div>
                
                <div className="flex items-center space-x-3 hover:translate-x-2 transition-transform duration-300 cursor-pointer group">
                  <MapPin className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform duration-200" />
                  <span className="text-slate-700">464 Heritage Road Floor 3, Southbury, CT 06488</span>
                </div>
                
                <div className="flex items-center space-x-3 hover:translate-x-2 transition-transform duration-300 cursor-pointer group">
                  <Clock className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform duration-200" />
                  <span className="text-slate-700">The Entrepreneur's Source</span>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300">
              <h3 className="text-xl font-bold text-slate-900 mb-6">Follow My Journey</h3>
              
              <div className="space-y-4">
                <a href="https://www.linkedin.com/in/denisedetommaso/" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 hover:translate-x-2 transition-transform duration-300 group">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center group-hover:bg-blue-200 transition-colors duration-300">
                    <Linkedin className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-medium text-slate-900 group-hover:text-blue-600 transition-colors duration-300">LinkedIn</div>
                    <div className="text-sm text-slate-600">Business ownership insights</div>
                  </div>
                </a>
                
                <a href="https://www.instagram.com/ddetommaso1/" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 hover:translate-x-2 transition-transform duration-300 group">
                  <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center group-hover:bg-orange-200 transition-colors duration-300">
                    <Instagram className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <div className="font-medium text-slate-900 group-hover:text-orange-600 transition-colors duration-300">Instagram</div>
                    <div className="text-sm text-slate-600">Entrepreneur stories & motivation</div>
                  </div>
                </a>
                
                <a href="https://www.youtube.com/channel/UCmBbTafCHWamOZscMQt78Nw" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 hover:translate-x-2 transition-transform duration-300 group">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center group-hover:bg-red-200 transition-colors duration-300">
                    <Youtube className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <div className="font-medium text-slate-900 group-hover:text-red-600 transition-colors duration-300">YouTube</div>
                    <div className="text-sm text-slate-600">Business ownership guidance</div>
                  </div>
                </a>
              </div>
            </div>

            {/* Quick FAQs */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300">
              <h3 className="text-xl font-bold text-slate-900 mb-6">Quick Questions</h3>
              
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div key={index} className="border-b border-slate-200 pb-4 last:border-b-0">
                    <h4 className="font-medium text-slate-900 mb-2">{faq.question}</h4>
                    <p className="text-sm text-slate-600">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-blue-600 to-blue-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Explore Your Options?
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Your journey to business ownership starts with a single conversation. I'm here to listen, 
            understand your goals, and help you discover opportunities that align with your lifestyle dreams.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 hover:scale-105 hover:shadow-xl text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center space-x-2 active:scale-95">
              <Calendar size={20} />
              <span>Book Your Free Discovery Call</span>
            </button>
            
            <button className="border-2 border-white/30 hover:border-white hover:bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105 active:scale-95 flex items-center space-x-2">
              <Mail size={20} />
              <span>Send a Message</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;