import React from 'react';
import { FileText, Code2, TerminalSquare } from 'lucide-react';

export const GithubIcon = ({ size, className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>;
export const LinkedinIcon = ({ size, className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>;

const LINKS = [
  { label: 'GitHub', url: 'https://github.com/SahilSingh-GIT', icon: GithubIcon },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/sahil-singh-3b117a2b5/', icon: LinkedinIcon },
  { label: 'LeetCode', url: 'https://leetcode.com/u/SahilSingh00001/', icon: Code2 },
  { label: 'GeeksforGeeks', url: 'https://www.geeksforgeeks.org/profile/sahil20r2av', icon: TerminalSquare },
  { label: 'Resume', url: '/Sahil_Resume.pdf', icon: FileText, highlight: true },
];

const Hero = () => {
  return (
    <div className="flex flex-col gap-6 animate-in slide-in-from-bottom-4 duration-700 fade-in">
      <div className="flex flex-col gap-2">
        <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-2 border-border/80 shadow-[0_0_15px_rgba(255,255,255,0.05)] bg-surface/30 mb-2 shrink-0">
          <img src="/Sahil%20Picture.jpg" alt="Sahil Singh" className="w-full h-full object-cover" />
        </div>
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-white drop-shadow-sm">Sahil Singh</h1>
        <h2 className="text-base md:text-lg text-secondary font-medium">Software Engineer / Full Stack / Generative AI</h2>
        <div className="flex flex-wrap gap-2 mt-3">
          <span className="px-2.5 py-1 rounded-md bg-surface border border-border/50 text-xs font-medium text-secondary">B.Tech CSE</span>
          <span className="px-2.5 py-1 rounded-md bg-surface border border-border/50 text-xs font-medium text-secondary">CGPA 9.21</span>
          <span className="px-2.5 py-1 rounded-md bg-surface border border-border/50 text-xs font-medium text-secondary">Bengaluru</span>
          <span className="px-2.5 py-1 rounded-md bg-surface border border-border/50 text-xs font-medium text-secondary">DSA 300+</span>
        </div>
      </div>
      
      <p className="text-secondary leading-relaxed text-sm">
        I am a software engineering student graduating in 2027, focused on building practical, end-to-end applications. I specialize in full-stack web development and integrating Generative AI into deterministic product workflows.
      </p>

      <div className="flex flex-wrap items-center gap-3 mt-2">
        {LINKS.map((link) => {
          const Icon = link.icon;
          return (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all shadow-sm border ${
                link.highlight 
                  ? 'bg-blue-500/10 border-blue-500/30 text-blue-400 hover:bg-blue-500/20 hover:border-blue-500/50'
                  : 'bg-surface border-border/80 text-secondary hover:text-white hover:bg-surface/80 hover:border-border'
              }`}
            >
              <Icon size={18} /> {link.label}
            </a>
          );
        })}
      </div>
    </div>
  );
};

export default Hero;
