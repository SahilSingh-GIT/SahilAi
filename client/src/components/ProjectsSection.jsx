import React from 'react';
import { MessageSquareCode, ExternalLink } from 'lucide-react';

const projects = [
  {
    id: 'campushop',
    name: 'CampusHop',
    description: 'A campus-focused ride coordination platform with deterministic spatial matching and real-time chat.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'Socket.IO'],
    image: '/project-screenshots/CampusHop.png',
    askPrompt: "Give me an overview of Sahil's CampusHop project and the main engineering work behind it.",
    link: 'https://campus-hop.vercel.app/'
  },
  {
    id: 'paisapilot',
    name: 'PaisaPilot',
    description: 'An AI-assisted personal finance application combining deterministic financial tracking with natural language input.',
    tech: ['React', 'Express', 'Prisma', 'Local LLM'],
    image: '/project-screenshots/PaisaPilot.png',
    askPrompt: "Explain Sahil's PaisaPilot project and how he handled domain integrity and AI integration.",
    link: 'https://paisa-pilot-zeta.vercel.app/'
  },
  {
    id: 'snackr',
    name: 'Snackr',
    description: 'A full-stack food ordering platform with role-based dashboard, Stripe payments, and Gemini AI features.',
    tech: ['React', 'Redux', 'MongoDB', 'Gemini AI'],
    image: '/project-screenshots/Snackr.png',
    askPrompt: "What is the Snackr project and what engineering challenges did Sahil solve while building it?",
    link: 'https://snackr-hazel.vercel.app/'
  },
  {
    id: 'pdfstudio',
    name: 'PDF StudioAI',
    description: 'A browser-based document workspace built around a custom Workflow Engine with integrated OCR and PDF processing.',
    tech: ['React', 'Node.js', 'pdf-lib', 'Python'],
    image: '/project-screenshots/PDF-StudioAi.png',
    askPrompt: "Tell me about the PDF StudioAI project and the architecture of its Workflow Engine.",
    link: 'https://ai-pdf-studio-nine.vercel.app/'
  }
];

const ProjectsSection = ({ onAskProject }) => {
  return (
    <div className="flex flex-col gap-6 animate-in slide-in-from-bottom-8 duration-700 fade-in delay-150 fill-mode-both">
      <h3 className="text-xs font-semibold tracking-widest text-secondary uppercase flex items-center gap-3">
        <span className="w-8 h-[1px] bg-border"></span>
        Projects Built
      </h3>
      <div className="flex flex-col gap-10">
        {projects.map((project) => (
          <div key={project.id} className="group relative flex flex-col gap-4">
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="overflow-hidden rounded-xl border border-border/50 bg-surface/30 aspect-video relative shadow-sm block">
              <img src={project.image} alt={project.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]" onError={(e) => { e.target.src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHZpZXdCb3g9IjAgMCA4MDAgNDUwIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMTcxNzE3Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJzYW5zLXNlcmlmIiBmb250LXNpemU9IjI0IiBmaWxsPSIjNTI1MjUyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+U2NyZWVuc2hvdCBVbmF2YWlsYWJsZTwvdGV4dD48L3N2Zz4='}} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-300"></div>
            </a>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <h4 className="text-lg font-medium text-white">{project.name}</h4>
              </div>
              <p className="text-sm text-secondary mb-4 leading-relaxed">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map(t => (
                  <span key={t} className="text-[11px] font-medium text-secondary/80 bg-surface/50 px-2 py-0.5 rounded border border-border/50 uppercase tracking-wider">{t}</span>
                ))}
              </div>
              <button 
                onClick={() => onAskProject(project.askPrompt)}
                className="flex items-center gap-2 text-sm font-medium text-accent hover:text-accent/80 transition-colors"
              >
                <MessageSquareCode size={16} /> Ask AI about this project
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectsSection;
