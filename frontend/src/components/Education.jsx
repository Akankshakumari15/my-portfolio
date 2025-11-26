import React from 'react';
import { GraduationCap, Award, Briefcase } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { portfolioData } from '../mock';

const Education = () => {
  const { education, experience, certifications, achievements } = portfolioData;

  return (
    <section id="education" className="py-20 bg-slate-50 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Education & Experience
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <Tabs defaultValue="education" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-4 mb-12">
            <TabsTrigger value="education">Education</TabsTrigger>
            <TabsTrigger value="experience">Experience</TabsTrigger>
            <TabsTrigger value="certifications">Certifications</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
          </TabsList>

          {/* Education Tab */}
          <TabsContent value="education" className="space-y-6">
            {education.map((edu, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                      <GraduationCap className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">{edu.degree}</CardTitle>
                      <p className="text-slate-600 dark:text-slate-400">{edu.institution}</p>
                      <div className="flex flex-wrap gap-2 mt-3">
                        <Badge variant="secondary">{edu.years}</Badge>
                        {edu.percentage && <Badge variant="outline">{edu.percentage}</Badge>}
                        {edu.board && <Badge variant="outline">{edu.board}</Badge>}
                        {edu.status && <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">{edu.status}</Badge>}
                      </div>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </TabsContent>

          {/* Experience Tab */}
          <TabsContent value="experience" className="space-y-6">
            {experience.map((exp, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                      <Briefcase className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">{exp.title}</CardTitle>
                      <p className="text-slate-600 dark:text-slate-400 font-medium">{exp.company}</p>
                      <div className="flex flex-wrap gap-2 mt-3">
                        <Badge variant="secondary">{exp.duration}</Badge>
                        <Badge variant="outline">{exp.type}</Badge>
                        {exp.certified && <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">Certified</Badge>}
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-700 dark:text-slate-300">{exp.description}</p>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* Certifications Tab */}
          <TabsContent value="certifications" className="space-y-6">
            {certifications.map((cert, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                      <Award className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">{cert.title}</CardTitle>
                      <p className="text-slate-600 dark:text-slate-400">{cert.provider}</p>
                      {cert.institution && (
                        <p className="text-sm text-slate-500 dark:text-slate-500">{cert.institution}</p>
                      )}
                      <Badge variant="secondary" className="mt-3">{cert.date}</Badge>
                    </div>
                  </div>
                </CardHeader>
                {cert.description && (
                  <CardContent>
                    <p className="text-slate-700 dark:text-slate-300">{cert.description}</p>
                  </CardContent>
                )}
              </Card>
            ))}
          </TabsContent>

          {/* Achievements Tab */}
          <TabsContent value="achievements" className="grid md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
                      <Award className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-2">{achievement.title}</CardTitle>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{achievement.organization}</p>
                      <Badge variant="secondary" className="mt-2">{achievement.date}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-700 dark:text-slate-300">{achievement.description}</p>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default Education;
