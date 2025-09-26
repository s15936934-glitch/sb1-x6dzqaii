import React, { useState, useEffect, useRef } from 'react';
import { Send, Phone, Mail, Calendar, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    setIsSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section ref={sectionRef} id="contact" className="py-16 lg:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
            Ready to Transform Your Career?
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Let's discuss how we can work together to unlock your potential and create 
            the career you've always wanted.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className={`bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-500 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
          }`}>
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Send Me a Message</h3>
            
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                    Full Name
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
                    Email Address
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

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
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
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                  <Send className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Message Sent!</h3>
                <p className="text-slate-600">
                  Thank you for reaching out. I'll get back to you within 24 hours.
                </p>
              </div>
            )}
          </div>

          {/* Contact Info & CTA */}
          <div className={`space-y-8 transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
          }`}>
            {/* Schedule CTA */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 text-white hover:shadow-xl hover:scale-105 transition-all duration-500 cursor-pointer group">
              <Calendar className="w-12 h-12 mb-6 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-2xl font-bold mb-4">Book Your Free Discovery Call</h3>
              <p className="mb-6 opacity-90">
                In this 30-minute call, we'll discuss your career goals, identify what's holding 
                you back, and explore how coaching can help you move forward.
              </p>
              <button className="bg-white text-blue-600 hover:bg-slate-50 hover:scale-105 px-6 py-3 rounded-lg font-semibold transition-all duration-300 w-full active:scale-95">
                Schedule Now
              </button>
            </div>

            {/* Contact Details */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-500">
              <h3 className="text-xl font-bold text-slate-900 mb-6">Get In Touch</h3>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3 hover:translate-x-2 transition-transform duration-300 cursor-pointer">
                  <Mail className="w-5 h-5 text-blue-600" />
                  <span className="text-slate-700">ddetommaso@esourcecoach.com</span>
                </div>
                
                <div className="flex items-center space-x-3 hover:translate-x-2 transition-transform duration-300 cursor-pointer">
                  <Phone className="w-5 h-5 text-blue-600" />
                  <span className="text-slate-700">(785) 760-4436</span>
                </div>
                
                <div className="flex items-center space-x-3 hover:translate-x-2 transition-transform duration-300 cursor-pointer">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  <span className="text-slate-700">Southbury, CT</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-200">
                <p className="text-sm text-slate-600">
                  <strong>Response Time:</strong> Within 24 hours<br />
                  <strong>Business:</strong> The Entrepreneur's Source
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;