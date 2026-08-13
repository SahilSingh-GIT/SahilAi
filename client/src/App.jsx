import React, { useState } from 'react';
import Hero from './components/Hero.jsx';
import Chat from './components/Chat.jsx';
import ProjectsSection from './components/ProjectsSection.jsx';
import { Bot } from 'lucide-react';

function App() {
  const [suggestedQuestion, setSuggestedQuestion] = useState(null);

  const handleAskProject = (question) => {
    setSuggestedQuestion(question);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background text-primary overflow-hidden font-sans selection:bg-accent/30 selection:text-white">
      <div className="w-full md:w-5/12 lg:w-[40%] md:h-screen overflow-y-auto border-r border-border p-6 lg:p-10 custom-scrollbar relative z-10 bg-background shadow-[4px_0_24px_rgba(0,0,0,0.5)]">
        <Hero />
        <div className="my-10 h-px bg-gradient-to-r from-border/10 via-border to-border/10 w-full"></div>
        
        <ProjectsSection onAskProject={handleAskProject} />
        
        <div className="mt-16 text-xs text-secondary/60 text-center pb-8">
          Designed and built by Sahil Singh.
        </div>
      </div>

      <div className="w-full md:w-7/12 lg:w-[60%] h-[80vh] md:h-screen flex flex-col relative bg-[#0d0d0d]">
        <div className="border-b border-border/50 p-5 px-8 flex items-center gap-4 bg-[#0d0d0d]/80 backdrop-blur-md sticky top-0 z-20">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-500/5 flex items-center justify-center text-blue-400 shadow-inner border border-blue-500/20">
            <Bot size={20} className="drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
          </div>
          <div>
            <h2 className="font-medium text-base tracking-wide text-white">Ask about Sahil</h2>
            <p className="text-xs text-secondary mt-0.5">Explore projects, experience, skills, and problem-solving.</p>
          </div>
        </div>
        <Chat suggestedQuestion={suggestedQuestion} clearSuggested={() => setSuggestedQuestion(null)} />
      </div>
    </div>
  );
}

export default App;
