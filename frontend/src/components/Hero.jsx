import React from 'react';
import { Github, Linkedin, Twitter, Instagram, Download, ExternalLink } from 'lucide-react';
import { Button } from './ui/button';
import { portfolioData } from '../mock';

const Hero = () => {
  const { personal, social } = portfolioData;

  const handleDownloadResume = () => {
    // Mock download - will be implemented with backend
    alert('Resume download will be implemented with backend');
  };

  const socialLinks = [
    { icon: Github, url: social.github, label: 'GitHub' },
    { icon: Linkedin, url: social.linkedin, label: 'LinkedIn' },
    { icon: Twitter, url: social.twitter, label: 'X (Twitter)' },
    { icon: Instagram, url: social.instagram, label: 'Instagram' }
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={personal.heroImage}
          alt="Hero Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/85 to-slate-900/70 dark:from-slate-950/95 dark:via-slate-950/90 dark:to-slate-950/75"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-white space-y-6">
            <div className="space-y-2">
              <p className="text-blue-400 font-semibold text-lg">Hello, I'm</p>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                {personal.name}
              </h1>
              <p className="text-2xl md:text-3xl text-slate-300 font-medium">
                {personal.title}
              </p>
            </div>
            
            <p className="text-lg text-slate-300 max-w-xl">
              {personal.tagline}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <Button
                onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg"
              >
                View My Work
                <ExternalLink className="ml-2 h-5 w-5" />
              </Button>
              <Button
                onClick={handleDownloadResume}
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-slate-900 px-8 py-6 text-lg"
              >
                Download Resume
                <Download className="ml-2 h-5 w-5" />
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-6">
              {socialLinks.map((social, index) => (
                social.url && (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all duration-300 hover:scale-110"
                    aria-label={social.label}
                  >
                    <social.icon className="h-5 w-5 text-white" />
                  </a>
                )
              ))}
            </div>
          </div>

          {/* Profile Image Placeholder */}
          <div className="flex justify-center md:justify-end">
            <div className="relative">
              <div className="w-72 h-72 md:w-96 md:h-96 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 p-1">
                <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center overflow-hidden">
                  {personal.profileImage ? (
                    <img
                      src={personal.profileImage}
                      alt={personal.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-center p-8">
                      <p className="text-white text-lg font-medium">Your Photo Here</p>
                      <p className="text-slate-400 text-sm mt-2">Upload your professional photo</p>
                    </div>
                  )}
                </div>
              </div>
              {/* Decorative Elements */}
              <div className="absolute -z-10 top-8 -right-8 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl"></div>
              <div className="absolute -z-10 -bottom-8 -left-8 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
