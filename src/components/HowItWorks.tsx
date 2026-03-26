import React from 'react';
import { UserPlus, Target, Calendar, Award } from 'lucide-react';
import { motion } from 'motion/react';

const steps = [
  {
    icon: UserPlus,
    title: "1. Instant Registration",
    description: "Secure OTP onboarding with biometric linkage.",
    neonColor: "#00F5FF"
  },
  {
    icon: Target,
    title: "2. Precision Matching",
    description: "Hyper-local algorithmic matching based on specific needs.",
    neonColor: "#8A2BE2"
  },
  {
    icon: Calendar,
    title: "3. Effortless Booking",
    description: "Transparent scheduling and encrypted payment vault.",
    neonColor: "#FF00FF"
  },
  {
    icon: Award,
    title: "4. Service Excellence",
    description: "Real-time tracking and verified review ecosystem.",
    neonColor: "#00F5FF"
  }
];

export const HowItWorks = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Neon Background Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[#050505] -z-10" />
      <motion.div 
        animate={{ opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute -top-24 left-1/4 w-64 h-64 bg-[#FF00FF]/10 blur-[100px] rounded-full"
      />
      <motion.div 
        animate={{ opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
        className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#00F5FF]/10 blur-[120px] rounded-full"
      />
      
      <div className="branded-container relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full bg-[#FF00FF]/5 border border-[#FF00FF]/20 text-[9px] font-black uppercase tracking-[0.2em] text-[#FF00FF] mb-5 shadow-[0_0_20px_rgba(255,0,255,0.15)]"
          >
            Our Process
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-2xl lg:text-5xl font-black font-headline mb-4 leading-tight text-white tracking-[-0.04em]"
          >
            PRECISION ENGINEERING <br /> OF <span className="neon-text-pink">TRUST.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm text-on-surface-variant font-medium max-w-xl mx-auto"
          >
            Four steps to seamless, secure service delivery. Every interaction is monitored and verified in real-time.
          </motion.p>
        </div>
        
        <div className="relative grid grid-cols-1 md:grid-cols-4 gap-6 lg:gap-8">
          {/* Animated Connection Line */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-[2px] -translate-y-1/2 z-0 overflow-hidden">
            <motion.div 
              className="w-full h-full bg-gradient-to-r from-transparent via-[#00F5FF]/50 to-transparent"
              animate={{ x: ['-100%', '100%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
          </div>
          
          {steps.map((step, index) => (
            <motion.div 
              key={step.title}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              viewport={{ once: true }}
              className="relative z-10 group"
            >
              <motion.div 
                whileHover={{ y: -8, scale: 1.02 }}
                className="h-72 p-8 rounded-[2rem] text-center flex flex-col items-center justify-center transition-all duration-500"
                style={{
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: `1px solid ${step.neonColor}15`,
                  boxShadow: '0 4px 30px rgba(0, 0, 0, 0.3)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.border = `1px solid ${step.neonColor}50`;
                  e.currentTarget.style.boxShadow = `0 0 40px ${step.neonColor}20, inset 0 0 30px ${step.neonColor}10`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.border = `1px solid ${step.neonColor}15`;
                  e.currentTarget.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.3)';
                }}
              >
                {/* Step Number Indicator */}
                <motion.div 
                  className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black"
                  style={{ 
                    background: step.neonColor,
                    boxShadow: `0 0 20px ${step.neonColor}`,
                    color: '#0A0A0A'
                  }}
                  animate={{ boxShadow: [`0 0 10px ${step.neonColor}`, `0 0 25px ${step.neonColor}`, `0 0 10px ${step.neonColor}`] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {index + 1}
                </motion.div>

                {/* Icon */}
                <motion.div 
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-8 transition-all duration-500"
                  style={{
                    background: `${step.neonColor}10`,
                    border: `1px solid ${step.neonColor}30`,
                    boxShadow: `0 0 20px ${step.neonColor}15`,
                  }}
                >
                  <step.icon 
                    className="w-8 h-8 transition-all duration-500 group-hover:drop-shadow-[0_0_10px_currentColor]"
                    style={{ color: step.neonColor }}
                  />
                </motion.div>

                <h3 className="text-base font-black font-headline mb-3 tracking-tight text-white">{step.title}</h3>
                <p className="text-[11px] text-on-surface-variant font-medium leading-relaxed px-2">{step.description}</p>

                {/* Bottom Glow */}
                <div 
                  className="absolute bottom-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ 
                    background: `linear-gradient(90deg, transparent, ${step.neonColor}, transparent)`,
                    boxShadow: `0 0 20px ${step.neonColor}`
                  }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
