import React from 'react';
import { Award, BookOpen, Users, Star, Trophy, Target } from 'lucide-react';

const TrustBadges: React.FC = () => {
  const certifications = [
    {
      icon: <Award className="w-8 h-8 text-blue-600" />,
      title: "30+ Years Experience",
      description: "Business Development & Marketing"
    },
    {
      icon: <BookOpen className="w-8 h-8 text-blue-600" />,
      title: "The Entrepreneur's Source",
      description: "Career Ownership Coach"
    },
    {
      icon: <Trophy className="w-8 h-8 text-blue-600" />,
      title: "International Experience",
      description: "Local & Global Business"
    }
  ];

  const mediaLogos = [
    { name: "The Entrepreneur's Source", featured: "Franchise Coaching" },
    { name: "Business Development", featured: "30 Years Experience" },
    { name: "Career Transition", featured: "Ownership Opportunities" },
    { name: "Lifestyle Goals", featured: "Financial Freedom" }
  ];

  return (
    <section className="py-12 bg-white border-t border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Certifications */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {certifications.map((cert, index) => (
            <div key={index} className="flex items-center space-x-4 p-4 bg-slate-50 rounded-lg hover:bg-blue-50 hover:scale-105 transition-all duration-300 cursor-pointer group">
              <div className="group-hover:scale-110 transition-transform duration-300">
                {cert.icon}
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors duration-300">
                  {cert.title}
                </h3>
                <p className="text-sm text-slate-600">{cert.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Media Mentions */}
        <div className="text-center">
          <p className="text-sm text-slate-500 mb-6 font-medium">AS FEATURED IN</p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
            {mediaLogos.map((media, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="text-slate-400 hover:text-slate-600 transition-colors duration-300 text-center">
                  <div className="font-semibold text-lg mb-1 group-hover:scale-105 transition-transform duration-300">
                    {media.name}
                  </div>
                  <div className="text-xs opacity-75">{media.featured}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Social Proof Stats */}
        <div className="mt-12 pt-8 border-t border-slate-200">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="group cursor-pointer">
              <div className="text-3xl font-bold text-blue-600 mb-2 group-hover:scale-110 transition-transform duration-300">
                30+
              </div>
              <div className="text-sm text-slate-600">Years Experience</div>
            </div>
            
            <div className="group cursor-pointer">
              <div className="text-3xl font-bold text-blue-600 mb-2 group-hover:scale-110 transition-transform duration-300">
                100%
              </div>
              <div className="text-sm text-slate-600">Dedicated Support</div>
            </div>
            
            <div className="group cursor-pointer">
              <div className="text-3xl font-bold text-blue-600 mb-2 group-hover:scale-110 transition-transform duration-300">
                ∞
              </div>
              <div className="text-sm text-slate-600">Growth Potential</div>
            </div>
            
            <div className="group cursor-pointer">
              <div className="flex items-center justify-center space-x-1 mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={20} className="text-yellow-400 fill-current hover:scale-110 transition-transform duration-200" />
                ))}
              </div>
              <div className="text-sm text-slate-600">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;