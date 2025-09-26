import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How is career coaching different from therapy or counseling?",
      answer: "Career coaching is action-oriented and future-focused. While therapy often explores past experiences and emotional healing, coaching concentrates on identifying goals, creating strategies, and taking concrete steps toward your desired career outcomes. We work together to unlock your potential and remove barriers to success."
    },
    {
      question: "What can I expect from our coaching sessions?",
      answer: "Each session is tailored to your specific needs and goals. Typically, we'll assess your current situation, identify obstacles, develop strategic action plans, and work on mindset shifts. You'll receive practical tools, accountability, and support to accelerate your career growth. Sessions are conducted via video call and last 60 minutes."
    },
    {
      question: "How long does the coaching process take?",
      answer: "The timeline varies based on your goals and starting point. Most clients see significant progress within 3-6 months. Some achieve breakthrough results in as little as 90 days, while others prefer longer-term support for sustained growth. We'll discuss the best approach during your free discovery call."
    },
    {
      question: "Do you work with people in all industries?",
      answer: "Yes! My coaching methods are applicable across industries. I've successfully worked with professionals in tech, finance, healthcare, marketing, consulting, non-profit, and many other fields. The principles of career ownership and strategic positioning work regardless of your industry."
    },
    {
      question: "What if I'm not sure what I want to do next in my career?",
      answer: "That's exactly what we'll figure out together! Many of my clients start with career confusion or feeling stuck. Through assessments, exploration exercises, and strategic questioning, we'll uncover your values, strengths, and ideal career direction. Clarity is often the first breakthrough."
    },
    {
      question: "Is coaching worth the investment?",
      answer: "My clients typically see ROI within months through salary increases, promotions, or career transitions to more fulfilling roles. Beyond financial returns, the confidence, clarity, and career satisfaction you'll gain are invaluable. Plus, the skills and mindset shifts last throughout your entire career."
    },
    {
      question: "What happens in the free discovery call?",
      answer: "This 30-minute call is designed to understand your current situation, career goals, and biggest challenges. We'll explore whether coaching is right for you and discuss how we might work together. There's no pressure or sales pitch – just an honest conversation about your career aspirations."
    },
    {
      question: "Do you offer any guarantees?",
      answer: "While I can't guarantee specific outcomes (as success depends on your commitment and action), I guarantee you'll gain valuable insights, tools, and strategies. If you're not satisfied after our first paid session, I offer a full refund. My 92% success rate speaks to the effectiveness of my approach."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 lg:py-24 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
            <HelpCircle className="w-8 h-8 text-blue-600" />
          </div>
          
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
            Frequently Asked Questions
          </h2>
          
          <p className="text-xl text-slate-600">
            Get answers to common questions about career coaching and working together.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-6 text-left flex items-center justify-between hover:bg-slate-50 transition-colors duration-200 group"
              >
                <h3 className="text-lg font-semibold text-slate-900 pr-4 group-hover:text-blue-600 transition-colors duration-200">
                  {faq.question}
                </h3>
                
                <div className="flex-shrink-0">
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform duration-200" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 group-hover:text-blue-600 group-hover:scale-110 transition-all duration-200" />
                  )}
                </div>
              </button>
              
              <div className={`transition-all duration-300 ease-in-out ${
                openIndex === index 
                  ? 'max-h-96 opacity-100' 
                  : 'max-h-0 opacity-0'
              } overflow-hidden`}>
                <div className="px-6 pb-6">
                  <p className="text-slate-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-slate-600 mb-6">
            Still have questions? I'd love to answer them personally.
          </p>
          
          <button className="bg-blue-600 hover:bg-blue-700 hover:scale-105 hover:shadow-xl text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 active:scale-95">
            Schedule Your Free Discovery Call
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;