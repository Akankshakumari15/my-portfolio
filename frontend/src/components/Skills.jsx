import React from 'react';
import { portfolioData } from '../mock';

const Skills = () => {
  const { skills } = portfolioData;

  const categories = [...new Set(skills.technical.map(skill => skill.category))];

  return (
    <section id="skills" className="py-20 bg-slate-50 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Skills & Expertise
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </div>

        {/* Technical Skills */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 text-center">
            Technical Skills
          </h3>
          
          {categories.map((category) => (
            <div key={category} className="mb-8">
              <h4 className="text-lg font-semibold text-blue-600 dark:text-blue-400 mb-4">
                {category}
              </h4>
              <div className="grid md:grid-cols-2 gap-6">
                {skills.technical
                  .filter(skill => skill.category === category)
                  .map((skill, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-slate-700 dark:text-slate-300">
                          {skill.name}
                        </span>
                        <span className="text-sm text-slate-600 dark:text-slate-400">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-1000 ease-out"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>

        {/* Soft Skills */}
        <div>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 text-center">
            Soft Skills
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {skills.soft.map((skill, index) => (
              <div
                key={index}
                className="px-6 py-3 bg-white dark:bg-slate-900 rounded-full shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <span className="text-slate-700 dark:text-slate-300 font-medium">
                  {skill}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
