import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, Sparkles, Zap, Smartphone, Wallet, X, Maximize2, Minimize2 } from 'lucide-react';
import { ChatMessage, User, Transaction } from '../types';
import { generateResponse } from '../services/geminiService';

interface AiAssistantProps {
  user: User;
  transactions: Transaction[];
  isFloating?: boolean;
  onClose?: () => void;
}

const AiAssistant: React.FC<AiAssistantProps> = ({ user, transactions, isFloating = false, onClose }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'model',
      text: `Hello ${user.name.split(' ')[0]}! I'm Kosi, your bill payment assistant. I can see your account details. Ask me about your balance, recent spending, or help with data plans!`,
      timestamp: new Date()
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [isExpanded, setIsExpanded] = useState(!isFloating);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isExpanded]);

  const handleSend = async (textOverride?: string) => {
    const textToSend = textOverride || input;
    if (!textToSend.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Format history for Gemini
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      // Pass context to service
      const responseText = await generateResponse(userMessage.text, history, { user, transactions });

      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error(error);
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: "Sorry, I encountered an error. Please try again.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const SUGGESTIONS = [
    { label: "My Balance", icon: Wallet, prompt: "How much is in my account?" },
    { label: "Recent Spending", icon: Zap, prompt: "What was my last transaction?" },
    { label: "Data Prices", icon: Smartphone, prompt: "Show me MTN and Glo data plans" },
    { label: "Help", icon: Sparkles, prompt: "What can you help me do?" },
  ];

  if (isFloating && !isExpanded) {
      return (
          <button 
            onClick={() => setIsExpanded(true)}
            className="fixed bottom-6 right-6 w-14 h-14 bg-indigo-600 rounded-full shadow-xl flex items-center justify-center text-white hover:bg-indigo-700 transition-transform hover:scale-110 z-50 animate-bounce-in"
          >
              <Bot size={28} />
          </button>
      )
  }

  return (
    <div className={`flex flex-col bg-white dark:bg-slate-900 shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden transition-all duration-300 ${isFloating ? 'fixed bottom-6 right-6 w-96 h-[500px] rounded-2xl z-50' : 'h-[calc(100vh-140px)] rounded-2xl'}`}>
      <div className="p-4 bg-gradient-to-r from-indigo-600 to-teal-500 text-white flex items-center justify-between cursor-pointer" onClick={() => isFloating && setIsExpanded(!isExpanded)}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
            <Bot size={24} className="text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-lg">Kosi AI Assistant</h3>
            <p className="text-xs text-indigo-100 flex items-center gap-1">
              <Sparkles size={12} />
              Powered by Gemini
            </p>
          </div>
        </div>
        {isFloating && (
            <div className="flex gap-2">
                <button onClick={(e) => { e.stopPropagation(); setIsExpanded(false); }} className="p-1 hover:bg-white/20 rounded">
                    <Minimize2 size={18} />
                </button>
                {onClose && (
                    <button onClick={(e) => { e.stopPropagation(); onClose(); }} className="p-1 hover:bg-white/20 rounded">
                        <X size={18} />
                    </button>
                )}
            </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-slate-950/50">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl p-4 ${
                msg.role === 'user'
                  ? 'bg-indigo-600 text-white rounded-tr-none shadow-md'
                  : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-tl-none shadow-sm'
              }`}
            >
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
              <span className={`text-[10px] mt-2 block ${msg.role === 'user' ? 'text-indigo-200' : 'text-slate-400'}`}>
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
             <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl rounded-tl-none p-4 shadow-sm flex items-center gap-2">
                <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestion Chips */}
      {!isLoading && (
        <div className="px-4 pb-2 bg-white dark:bg-slate-900 flex gap-2 overflow-x-auto no-scrollbar pt-2">
            {SUGGESTIONS.map((s, idx) => {
                const Icon = s.icon;
                return (
                    <button
                        key={idx}
                        onClick={() => handleSend(s.prompt)}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-200 transition-all whitespace-nowrap"
                    >
                        <Icon size={12} />
                        {s.label}
                    </button>
                )
            })}
        </div>
      )}

      <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask anything..."
            className="flex-1 px-4 py-3 bg-slate-100 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none text-slate-900 dark:text-white placeholder-slate-500"
            disabled={isLoading}
          />
          <button
            onClick={() => handleSend()}
            disabled={isLoading || !input.trim()}
            className="p-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-md shadow-indigo-200 dark:shadow-none"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AiAssistant;
