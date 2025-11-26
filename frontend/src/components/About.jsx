import React from 'react';
import { Code, Laptop, Lightbulb, Award } from 'lucide-react';
import { portfolioData } from '../mock';

const About = () => {
  const { personal } = portfolioData;

  const highlights = [
    {
      icon: Code,
      title: 'Clean Code',
      description: 'Writing maintainable and efficient code'
    },
    {
      icon: Laptop,
      title: 'Web Development',
      description: 'Building responsive and modern websites'
    },
    {
      icon: Lightbulb,
      title: 'Problem Solving',
      description: 'Creative solutions to complex problems'
    },
    {
      icon: Award,
      title: 'Quick Learner',
      description: 'Adapting to new technologies rapidly'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* About Text */}
          <div className="space-y-6">
            <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
              {personal.about}
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <p className="text-slate-700 dark:text-slate-300">
                  <span className="font-semibold">Location:</span> {personal.location}
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <p className="text-slate-700 dark:text-slate-300">
                  <span className="font-semibold">Email:</span> {personal.email}
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <p className="text-slate-700 dark:text-slate-300">
                  <span className="font-semibold">Status:</span> Available for opportunities
                </p>
              </div>
            </div>
          </div>

          {/* Highlights Grid */}
          <div className="grid grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
