import React from 'react';
import { Award, BookOpen, Users, Heart } from 'lucide-react';

const About: React.FC = () => {
  const credentials = [
    { icon: <Award className="w-6 h-6" />, text: "Certified Executive Coach (ICF)" },
    { icon: <BookOpen className="w-6 h-6" />, text: "MBA, Organizational Psychology" },
    { icon: <Users className="w-6 h-6" />, text: "500+ Professionals Coached" },
    { icon: <Heart className="w-6 h-6" />, text: "15+ Years Corporate Experience" }
  ];

  return (
    <section id="about" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
              Hi, I'm Denise DeTommaso
            </h2>
            
            <p className="text-xl text-slate-600 leading-relaxed mb-6">
              I empower people in career transition to discover business ownership opportunities 
              that align with their lifestyle goals and achieve financial freedom.
            </p>

            <div className="prose prose-lg text-slate-700 mb-8">
              <p>
                I have repeatedly observed that people can achieve personal greatness if given the right 
                support and encouragement. My true passion has always been to help people achieve goals 
                they may not have thought possible.
              </p>
              
              <p>
                As a Career Ownership Coach, I empower people who are considering alternate lifestyles 
                or who may be in career transition to look at career options, including ownership, that 
                are the right fit for their lifestyle goals.
              </p>
              
              <p>
                I work with them to discover how to use their current skills, education, and experience 
                to impact their lives and gain them the financial freedom they may be seeking. This is 
                all done in a safe, judgment-free environment where trust is achieved.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {credentials.map((credential, index) => (
                <div key={index} className="flex items-center space-x-3 text-slate-700">
                  <div className="text-blue-600">{credential.icon}</div>
                  <span className="text-sm font-medium">{credential.text}</span>
                </div>
              ))}
            </div>

            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200">
              Learn More About My Approach
            </button>
          </div>

          {/* Right Content - Image */}
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Denise DeTommaso, Career Ownership Coach"
              className="w-full h-[500px] object-cover rounded-2xl shadow-lg"
            />
            
            {/* Quote Overlay */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-6 rounded-xl">
              <p className="text-slate-800 font-medium italic">
                "People can achieve personal greatness if given the right support and encouragement."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;