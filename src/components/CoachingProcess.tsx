import React from 'react';
import { Target, Map, Rocket, Trophy, Users } from 'lucide-react';

const CoachingProcess: React.FC = () => {
  const steps = [
    {
      icon: <Target className="w-8 h-8 text-blue-600" />,
      title: "Clarify Your Vision",
      description: "We start by getting crystal clear on what career success looks like for YOU - not what others expect."
    },
    {
      icon: <Map className="w-8 h-8 text-blue-600" />,
      title: "Create Your Roadmap",
      description: "Together, we build a strategic plan with clear milestones to bridge the gap between where you are and where you want to be."
    },
    {
      icon: <Rocket className="w-8 h-8 text-blue-600" />,
      title: "Take Strategic Action",
      description: "With accountability and support, you'll implement proven strategies that accelerate your career growth."
    },
    {
      icon: <Trophy className="w-8 h-8 text-blue-600" />,
      title: "Achieve Your Goals",
      description: "Experience the confidence and fulfillment that comes with owning your career and designing your future."
    },
    {
      icon: <Users className="w-8 h-8 text-blue-600" />,
      title: "Sustain Your Success",
      description: "Develop the mindset and skills to continue growing and thriving throughout your career journey."
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
            How I Help You Transform Your Career
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            My proven 5-step process has helped hundreds of professionals break through barriers 
            and create careers they love.
          </p>
        </div>

        <div className="space-y-8 lg:space-y-12">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col lg:flex-row items-start lg:items-center gap-6 lg:gap-12">
              <div className={`flex items-center lg:items-start lg:flex-col gap-6 lg:gap-4 ${
                index % 2 === 1 ? 'lg:flex-row-reverse lg:text-right' : ''
              } lg:w-1/2`}>
                <div className="flex-shrink-0 w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-blue-600">{index + 1}</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-slate-900 mb-3">{step.title}</h3>
                  <p className="text-slate-600 leading-relaxed text-lg">{step.description}</p>
                </div>
              </div>
              
              <div className={`lg:w-1/2 ${index % 2 === 1 ? 'lg:order-first' : ''}`}>
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl">
                  <div className="flex justify-center mb-4">
                    {step.icon}
                  </div>
                  <div className="w-full h-40 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl flex items-center justify-center">
                    <div className="text-blue-600 opacity-50">Step {index + 1} Visualization</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-lg text-slate-700 mb-6">
            Ready to start your transformation?
          </p>
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200">
            Schedule Your Free Discovery Call
          </button>
        </div>
      </div>
    </section>
  );
};

export default CoachingProcess;