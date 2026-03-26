import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, X, Bot, User, Loader2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
}

export const AIChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { id: 'initial-msg', role: 'model', text: 'Hello! I am GenHub AI. How can I help you today with our verified services?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    const userMsgId = `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    setMessages(prev => [...prev, { id: userMsgId, role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const chat = ai.chats.create({
        model: "gemini-3-flash-preview",
        config: {
          systemInstruction: "You are GenHub AI, a helpful assistant for GenHub, a platform for secure, verified services. You help users understand how GenHub works, our verification process (12-point AI verification, background checks, biometric scans), and the services we offer (Cleaning, Plumbing, Electrical, Security, etc.). Be professional, trustworthy, and concise. Users can book professionals, pay securely (full or advance), and chat with them after booking. Professionals can also onboard via a strict verification protocol. If you don't know something specific about a user's order, tell them to contact support via the WhatsApp link in the navbar.",
        },
      });

      const response = await chat.sendMessage({ message: userMessage });
      const aiResponse = response.text || "I'm sorry, I couldn't process that request.";
      
      const aiMsgId = `ai-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      setMessages(prev => [...prev, { id: aiMsgId, role: 'model', text: aiResponse }]);
    } catch (error) {
      console.error("Chat Error:", error);
      const errorMsgId = `error-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      setMessages(prev => [...prev, { id: errorMsgId, role: 'model', text: "Sorry, I'm having trouble connecting right now. Please try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[300]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="mb-4 w-[350px] md:w-[400px] h-[500px] rounded-3xl flex flex-col overflow-hidden"
            style={{
              background: 'rgba(10, 10, 10, 0.95)',
              border: '1px solid rgba(0, 245, 255, 0.2)',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 50px rgba(0, 245, 255, 0.1)',
              backdropFilter: 'blur(20px)',
            }}
          >
            {/* Header */}
            <div 
              className="p-4 flex items-center justify-between"
              style={{ 
                background: 'rgba(0, 245, 255, 0.05)',
                borderBottom: '1px solid rgba(0, 245, 255, 0.1)'
              }}
            >
              <div className="flex items-center gap-3">
                <motion.div 
                  animate={{ rotate: [0, 5, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{
                    background: 'linear-gradient(135deg, #00F5FF 0%, #8A2BE2 100%)',
                    boxShadow: '0 0 20px rgba(0, 245, 255, 0.4)',
                  }}
                >
                  <Bot className="w-6 h-6 text-[#0A0A0A]" />
                </motion.div>
                <div>
                  <h3 className="font-bold text-sm text-white">GenHub AI</h3>
                  <div className="flex items-center gap-1.5">
                    <motion.div 
                      animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-2 h-2 rounded-full bg-emerald-400"
                      style={{ boxShadow: '0 0 8px #10b981' }}
                    />
                    <span className="text-[10px] uppercase tracking-widest font-bold text-[#00F5FF]/60">Online</span>
                  </div>
                </div>
              </div>
              <motion.button 
                whileHover={{ scale: 1.1, rotate: 90 }}
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-full transition-colors"
                style={{ 
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)'
                }}
              >
                <X className="w-5 h-5 text-white" />
              </motion.button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
              {messages.map((msg) => (
                <motion.div
                  initial={{ opacity: 0, x: msg.role === 'user' ? 10 : -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                      msg.role === 'user' 
                        ? 'rounded-tr-none' 
                        : 'rounded-tl-none'
                    }`}
                    style={{
                      background: msg.role === 'user' 
                        ? 'linear-gradient(135deg, #00F5FF 0%, #8A2BE2 100%)'
                        : 'rgba(255, 255, 255, 0.05)',
                      border: msg.role === 'user' 
                        ? 'none'
                        : '1px solid rgba(0, 245, 255, 0.1)',
                      color: msg.role === 'user' ? '#0A0A0A' : '#ffffff',
                      boxShadow: msg.role === 'user' 
                        ? '0 0 20px rgba(0, 245, 255, 0.3)'
                        : 'none',
                    }}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div 
                    className="p-3 rounded-2xl rounded-tl-none"
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(0, 245, 255, 0.1)',
                    }}
                  >
                    <Loader2 className="w-4 h-4 animate-spin text-[#00F5FF]" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form 
              onSubmit={handleSend} 
              className="p-4"
              style={{ 
                background: 'rgba(0, 0, 0, 0.3)',
                borderTop: '1px solid rgba(0, 245, 255, 0.1)'
              }}
            >
              <div className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask a question..."
                  className="w-full neon-input rounded-2xl px-4 py-3 pr-12 text-sm outline-none text-white placeholder:text-white/30"
                />
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-xl flex items-center justify-center disabled:opacity-50 transition-all"
                  style={{
                    background: 'linear-gradient(135deg, #00F5FF 0%, #8A2BE2 100%)',
                    boxShadow: '0 0 15px rgba(0, 245, 255, 0.3)',
                  }}
                >
                  <Send className="w-4 h-4 text-[#0A0A0A]" />
                </motion.button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all"
        style={{
          background: 'linear-gradient(135deg, #00F5FF 0%, #8A2BE2 100%)',
          boxShadow: '0 0 30px rgba(0, 245, 255, 0.4), 0 0 60px rgba(0, 245, 255, 0.2)',
        }}
      >
        {isOpen ? <X className="w-6 h-6 text-[#0A0A0A]" /> : <MessageSquare className="w-6 h-6 text-[#0A0A0A]" />}
      </motion.button>
    </div>
  );
};
