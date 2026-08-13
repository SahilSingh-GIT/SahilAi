import React, { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { Send, Loader2, StopCircle, RefreshCcw, Bot } from 'lucide-react';

const SUGGESTIONS = [
  "What are Sahil's strongest projects?",
  "Why should we consider Sahil for an SDE role?",
  "What technologies does Sahil work with?",
  "How strong is Sahil in DSA?",
  "Tell me about Sahil's GenAI experience.",
  "Explain CampusHop."
];

const Chat = ({ suggestedQuestion, clearSuggested }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const abortControllerRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, error]);

  useEffect(() => {
    if (suggestedQuestion) {
      setInput(suggestedQuestion);
      clearSuggested();
      setTimeout(() => handleSend(suggestedQuestion), 50);
    }
  }, [suggestedQuestion]);

  const handleSend = async (overrideInput = null) => {
    const question = overrideInput || input;
    if (!question.trim() || isLoading) return;

    const userMessage = { role: 'user', content: question };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    setError(null);
    
    abortControllerRef.current = new AbortController();

    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          question,
          history: messages.slice(-4)
        }),
        signal: abortControllerRef.current.signal
      });

      if (!response.ok) {
        throw new Error('Failed to connect to AI');
      }

      setMessages(prev => [...prev, { role: 'assistant', content: '' }]);
      
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        
        const chunk = decoder.decode(value, { stream: true });
        setMessages(prev => {
          const newMessages = [...prev];
          const lastIndex = newMessages.length - 1;
          newMessages[lastIndex] = {
            ...newMessages[lastIndex],
            content: newMessages[lastIndex].content + chunk
          };
          return newMessages;
        });
      }
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError('AI is temporarily unavailable. Please try again.');
        setMessages(prev => {
          if (prev.length > 0 && prev[prev.length - 1].content === '') {
            return prev.slice(0, -1);
          }
          return prev;
        });
      }
    } finally {
      setIsLoading(false);
      abortControllerRef.current = null;
    }
  };

  const handleStop = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleClear = () => {
    setMessages([]);
    setError(null);
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden">
      <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar flex flex-col gap-6 scroll-smooth">
        {messages.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center max-w-lg mx-auto w-full gap-8 animate-in fade-in zoom-in-95 duration-500">
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center text-accent mx-auto mb-5 shadow-inner border border-accent/20">
                <Bot size={32} className="drop-shadow-[0_0_12px_rgba(59,130,246,0.5)]" />
              </div>
              <h3 className="text-xl font-medium text-white mb-2 tracking-wide">How can I help you?</h3>
              <p className="text-secondary text-sm">Ask anything about Sahil's experience, projects, or skills.</p>
            </div>
            
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SUGGESTIONS.map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(suggestion)}
                  className="text-left p-4 rounded-xl border border-border/50 bg-surface/30 hover:bg-surface hover:border-accent/30 transition-all text-sm text-secondary hover:text-white shadow-sm"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto w-full flex flex-col gap-6 pb-4">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
                <div className={`max-w-[90%] md:max-w-[80%] p-4 rounded-2xl ${
                  msg.role === 'user' 
                    ? 'bg-accent text-white rounded-tr-sm shadow-md' 
                    : 'bg-surface/40 border border-border/60 text-primary rounded-tl-sm shadow-sm backdrop-blur-sm'
                }`}>
                  {msg.role === 'user' ? (
                    <p className="text-[15px] leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                  ) : (
                    <div className="prose prose-invert prose-sm max-w-none prose-p:leading-relaxed prose-headings:font-medium prose-a:text-accent hover:prose-a:text-accent/80 prose-strong:text-white prose-ul:my-2 prose-li:my-0.5">
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isLoading && messages[messages.length - 1]?.role === 'user' && (
              <div className="flex w-full justify-start animate-in fade-in duration-300">
                <div className="bg-surface/40 border border-border/60 p-4 rounded-2xl rounded-tl-sm flex items-center gap-3">
                  <Loader2 size={16} className="animate-spin text-accent" />
                  <span className="text-sm text-secondary font-medium tracking-wide">Retrieving and thinking...</span>
                </div>
              </div>
            )}
            {error && (
              <div className="flex w-full justify-center my-2 animate-in fade-in zoom-in-95">
                <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm px-4 py-3 rounded-xl flex items-center gap-3 shadow-sm">
                  <span>{error}</span>
                  <button onClick={() => handleSend(messages[messages.length-1]?.content)} className="underline font-medium hover:text-red-300 transition-colors">Retry</button>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      <div className="p-4 md:p-6 bg-[#0d0d0d]/80 backdrop-blur-md border-t border-border/50">
        <div className="max-w-4xl mx-auto relative flex items-end gap-2 bg-surface/40 border border-border rounded-2xl p-2 pl-4 focus-within:border-accent/50 focus-within:ring-1 focus-within:ring-accent/30 transition-all shadow-inner">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask a question..."
            className="w-full max-h-32 min-h-[44px] bg-transparent resize-none outline-none text-[15px] py-3 custom-scrollbar placeholder:text-secondary/50 text-white"
            rows={1}
          />
          <div className="flex flex-col gap-2 pb-1 pr-1">
            {messages.length > 0 && (
              <button
                onClick={handleClear}
                className="p-2 text-secondary hover:text-white hover:bg-surface rounded-xl transition-colors"
                title="Clear conversation"
              >
                <RefreshCcw size={18} />
              </button>
            )}
            {isLoading ? (
              <button
                onClick={handleStop}
                className="p-2.5 bg-surface text-secondary hover:text-white hover:bg-red-500/20 rounded-xl transition-colors border border-border/50"
              >
                <StopCircle size={18} />
              </button>
            ) : (
              <button
                onClick={() => handleSend()}
                disabled={!input.trim()}
                className="p-2.5 bg-accent text-white hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl transition-all shadow-md flex items-center justify-center disabled:shadow-none"
              >
                <Send size={18} className="translate-x-[1px] translate-y-[1px]" />
              </button>
            )}
          </div>
        </div>
        <div className="text-center mt-3 flex items-center justify-center gap-1.5 text-[11px] text-secondary/60">
          Press <span className="bg-surface/50 px-1.5 py-0.5 rounded border border-border/50 font-medium">Enter</span> to send, <span className="bg-surface/50 px-1.5 py-0.5 rounded border border-border/50 font-medium">Shift + Enter</span> for newline
        </div>
      </div>
    </div>
  );
};

export default Chat;
