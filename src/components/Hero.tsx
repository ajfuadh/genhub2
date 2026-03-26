import React from 'react';
import { ShieldCheck, CheckCircle2, BrainCircuit, Headphones, ChevronDown, Sparkles, Zap } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onBecomePro: () => void;
  hasOnboarded?: boolean;
  onGoToDashboard?: () => void;
  onBookClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBecomePro, hasOnboarded, onGoToDashboard, onBookClick }) => {
  const titleWords = ["SECURE.", "VERIFIED.", "SERVICES."];

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-32 pb-20 overflow-hidden">
      {/* Animated Neon Orbs */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, -30, 0],
          rotate: [0, 10, 0]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[#00F5FF]/20 blur-[150px] rounded-full -z-10" 
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1],
          x: [0, -60, 0],
          y: [0, 40, 0],
          rotate: [0, -10, 0]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-1/4 right-1/4 w-[700px] h-[700px] bg-[#FF00FF]/15 blur-[160px] rounded-full -z-10" 
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.4, 1],
          x: [0, 30, 0],
          y: [0, -50, 0]
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        className="absolute top-1/2 right-1/3 w-[500px] h-[500px] bg-[#8A2BE2]/20 blur-[140px] rounded-full -z-10" 
      />

      {/* Animated Particles */}
      <div className="particles">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
              background: i % 3 === 0 ? '#00F5FF' : i % 3 === 1 ? '#8A2BE2' : '#FF00FF',
              boxShadow: i % 3 === 0 ? '0 0 10px #00F5FF' : i % 3 === 1 ? '0 0 10px #8A2BE2' : '0 0 10px #FF00FF',
            }}
            animate={{
              y: [0, -100, 0],
              x: [0, Math.random() * 50 - 25, 0],
              opacity: [0.3, 0.8, 0.3],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              delay: i * 0.3,
            }}
          />
        ))}
      </div>

      {/* High-Tech Overlays */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <motion.div 
          animate={{ y: ['-100%', '100%'] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          className="w-full h-1 bg-gradient-to-r from-transparent via-[#00F5FF]/30 to-transparent"
        />
      </div>
      
      <div className="branded-container relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#00F5FF]/5 border border-[#00F5FF]/20 text-[#00F5FF] text-[9px] font-black tracking-[0.3em] uppercase mb-10 backdrop-blur-2xl shadow-[0_0_30px_rgba(0,245,255,0.1)] hover:shadow-[0_0_40px_rgba(0,245,255,0.2)] transition-shadow duration-500"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          >
            <Sparkles className="w-3.5 h-3.5" />
          </motion.div>
          Next-Gen Security Ecosystem
        </motion.div>
        
        <div className="space-y-3 mb-8">
          <div className="overflow-hidden">
            {titleWords.map((word, i) => (
              <motion.h1 
                key={i}
                initial={{ opacity: 0, y: 100, skewY: 5 }}
                animate={{ opacity: 1, y: 0, skewY: 0 }}
                transition={{ 
                  duration: 1, 
                  delay: i * 0.15, 
                  ease: [0.16, 1, 0.3, 1] 
                }}
                className={`text-5xl md:text-7xl lg:text-8xl font-black font-headline leading-[0.85] tracking-[-0.05em] ${
                  i === 2 
                    ? "gradient-text" 
                    : i === 0 
                      ? "text-white drop-shadow-[0_0_30px_rgba(0,245,255,0.3)]"
                      : "text-white"
                }`}
              >
                {word}
              </motion.h1>
            ))}
          </div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="text-base md:text-lg text-on-surface-variant leading-relaxed font-medium max-w-xl mx-auto"
          >
            Connect with trusted professionals — anytime, anywhere. Our AI-driven verification layer ensures every interaction is anchored in absolute certainty.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, type: "spring" }}
          className="flex flex-col sm:flex-row items-center gap-5 mb-12"
        >
          <button 
            onClick={onBookClick}
            className="neon-button-primary group relative px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.12em] overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Book a Service
            </span>
            <motion.div 
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              animate={{ x: ['-100%', '100%'] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
            />
          </button>
          
          <button 
            onClick={hasOnboarded ? onGoToDashboard : onBecomePro}
            className="neon-button px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.12em] text-white"
          >
            {hasOnboarded ? "Go to Dashboard" : "Become a Pro"}
          </button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.2 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-10 border-t border-[#00F5FF]/10 pt-12 w-full"
        >
          {[
            { icon: CheckCircle2, label: "10k+ Experts", color: "#00F5FF" },
            { icon: BrainCircuit, label: "AI Matching", color: "#8A2BE2" },
            { icon: Headphones, label: "24/7 Support", color: "#FF00FF" }
          ].map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -8, scale: 1.05 }}
              className="flex flex-col items-center gap-3 group cursor-default"
            >
              <div 
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-1 transition-all duration-500 shadow-lg group-hover:shadow-xl"
                style={{
                  background: `rgba(${item.color === '#00F5FF' ? '0,245,255' : item.color === '#8A2BE2' ? '138,43,226' : '255,0,255'}, 0.1)`,
                  border: `1px solid ${item.color}30`,
                  boxShadow: `0 0 20px ${item.color}20`,
                }}
              >
                <item.icon className="w-6 h-6 neon-icon" style={{ color: item.color }} />
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-on-surface-variant group-hover:text-white transition-colors">{item.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Floating Interactive Elements */}
      <motion.div 
        animate={{ 
          y: [0, -30, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-[5%] hidden xl:block"
      >
        <div className="glass-card glow-pulse p-8 rounded-[2.5rem] backdrop-blur-3xl">
          <div className="flex items-center gap-4 mb-3">
            <motion.div 
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-3 h-3 rounded-full bg-emerald-500"
              style={{ boxShadow: '0 0 15px #10b981' }}
            />
            <span className="text-xs font-black uppercase tracking-widest text-emerald-400">Live Protection</span>
          </div>
          <p className="text-sm font-bold text-white opacity-80">Biometric verified 0.4s ago</p>
        </div>
      </motion.div>

      <motion.div 
        animate={{ 
          y: [0, 30, 0],
          rotate: [0, -5, 0]
        }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/4 left-[5%] hidden xl:block"
      >
        <div className="glass-card p-8 rounded-[2.5rem] backdrop-blur-3xl" style={{ boxShadow: '0 0 40px rgba(0,245,255,0.15)' }}>
          <div className="flex items-center gap-4 mb-3">
            <motion.div 
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-3 h-3 rounded-full bg-[#00F5FF]"
              style={{ boxShadow: '0 0 15px #00F5FF' }}
            />
            <span className="text-xs font-black uppercase tracking-widest neon-text">Secure Vault</span>
          </div>
          <p className="text-sm font-bold text-white opacity-80">AES-256 Encryption Active</p>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#00F5FF]/50">Scroll</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-6 h-6 text-[#00F5FF]/50" />
        </motion.div>
      </motion.div>
    </section>
  );
};
