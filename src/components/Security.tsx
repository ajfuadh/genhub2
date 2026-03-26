import React from 'react';
import { 
  ShieldAlert, Fingerprint, Eye, Lock, 
  Scan, FileSearch, Award, Database, 
  CreditCard, MapPin, Activity, Zap,
  Cpu, ShieldCheck
} from 'lucide-react';
import { motion } from 'motion/react';

export const Security = () => {
  const securityPillars = [
    {
      title: "AI Verification Protocol",
      icon: <Cpu className="w-6 h-6" />,
      neonColor: "#00F5FF",
      description: "Our multi-layered identity anchoring system ensures every professional is exactly who they claim to be.",
      points: [
        { icon: <Scan className="w-4 h-4" />, label: "Biometric Identity", detail: "Facial recognition anchoring for every job start." },
        { icon: <FileSearch className="w-4 h-4" />, label: "Document Intelligence", detail: "AI-powered analysis of licenses and background checks." },
        { icon: <Award className="w-4 h-4" />, label: "Skill Certification", detail: "Automated testing and verification of expertise." }
      ]
    },
    {
      title: "Military-Grade Encryption",
      icon: <ShieldCheck className="w-6 h-6" />,
      neonColor: "#8A2BE2",
      description: "We treat your data with the same level of security as a financial institution.",
      points: [
        { icon: <Lock className="w-4 h-4" />, label: "E2E Communication", detail: "All chats and data transfers are end-to-end encrypted." },
        { icon: <Database className="w-4 h-4" />, label: "Secure Data Vault", detail: "Information stored in isolated, encrypted modules." },
        { icon: <CreditCard className="w-4 h-4" />, label: "Payment Tokenization", detail: "Financial data is tokenized at the source." }
      ]
    },
    {
      title: "Real-Time Monitoring",
      icon: <Activity className="w-6 h-6" />,
      neonColor: "#FF00FF",
      description: "Continuous oversight during every service window to ensure safety and precision.",
      points: [
        { icon: <MapPin className="w-4 h-4" />, label: "Live GPS Tracking", detail: "Real-time location monitoring during active service." },
        { icon: <Zap className="w-4 h-4" />, label: "Anomaly Detection", detail: "AI detects deviations from standard service patterns." },
        { icon: <ShieldAlert className="w-4 h-4" />, label: "SOS Integration", detail: "Direct connection to emergency responders." }
      ]
    }
  ];

  return (
    <section id="security" className="py-24 relative overflow-hidden">
      {/* Neon Background Effects */}
      <motion.div 
        animate={{ opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-0 right-0 w-1/2 h-full bg-[#00F5FF]/10 blur-[150px] -z-10"
      />
      <motion.div 
        animate={{ opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 8, repeat: Infinity, delay: 2 }}
        className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-[#8A2BE2]/10 blur-[120px] -z-10"
      />
      
      <div className="branded-container relative z-10 space-y-24">
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <div className="relative">
              <motion.div 
                animate={{ opacity: [0.2, 0.4, 0.2] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -inset-4 bg-gradient-to-r from-[#00F5FF]/20 to-[#8A2BE2]/20 rounded-[3rem] blur-3xl"
              />
              <div className="relative backdrop-blur-3xl p-8 rounded-[2.5rem] space-y-8 shadow-2xl" style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(0, 245, 255, 0.1)' }}>
                {[
                  { icon: Fingerprint, title: "Biometric Anchoring", desc: "Professionals verify identity via facial recognition before every job start.", color: "#00F5FF" },
                  { icon: Eye, title: "Real-time Monitoring", desc: "AI-driven anomaly detection monitors service duration and location accuracy.", color: "#8A2BE2" },
                  { icon: Lock, title: "Encrypted Vault", desc: "Your data and payment information are secured with military-grade encryption.", color: "#FF00FF" }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ x: 5, scale: 1.02 }}
                    className="flex items-start gap-5 p-5 rounded-3xl transition-all duration-500 group cursor-pointer"
                    style={{ 
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: `1px solid ${item.color}15`
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.border = `1px solid ${item.color}40`;
                      e.currentTarget.style.boxShadow = `0 0 30px ${item.color}15, inset 0 0 20px ${item.color}05`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.border = `1px solid ${item.color}15`;
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <motion.div 
                      whileHover={{ rotate: 5 }}
                      className="p-3.5 rounded-2xl transition-all duration-500"
                      style={{ 
                        background: `${item.color}10`,
                        border: `1px solid ${item.color}30`,
                        boxShadow: `0 0 15px ${item.color}15`
                      }}
                    >
                      <item.icon className="w-6 h-6" style={{ color: item.color }} />
                    </motion.div>
                    <div>
                      <h4 className="font-black text-white tracking-tight mb-1.5 text-base">{item.title}</h4>
                      <p className="text-[11px] text-on-surface-variant font-medium leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2 space-y-10"
          >
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] font-black tracking-[0.2em] uppercase"
              style={{ 
                background: 'rgba(138, 43, 226, 0.1)',
                border: '1px solid rgba(138, 43, 226, 0.2)',
                color: '#8A2BE2',
                boxShadow: '0 0 20px rgba(138, 43, 226, 0.15)'
              }}
            >
              <ShieldAlert className="w-4 h-4" />
              Zero Trust Architecture
            </motion.div>
            <h2 className="text-3xl lg:text-5xl font-black font-headline leading-[0.9] text-white">
              SECURITY ISN&apos;T A FEATURE, <br />
              <span className="gradient-text">IT&apos;S OUR FOUNDATION.</span>
            </h2>
            <p className="text-base text-on-surface-variant leading-relaxed font-medium">
              We&apos;ve built the world&apos;s first service ecosystem that treats every interaction as a mission-critical operation. No more guessing, no more risks.
            </p>
            <ul className="space-y-4">
              {[
                { text: 'Background checks refreshed every 30 days', color: '#00F5FF' },
                { text: 'AI-verified skill certifications', color: '#8A2BE2' },
                { text: 'Secure escrow payment system', color: '#FF00FF' },
                { text: 'Instant emergency response linkage', color: '#00F5FF' }
              ].map((item, i) => (
                <motion.li 
                  key={i} 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-white group cursor-default"
                >
                  <motion.div 
                    animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                    className="w-2 h-2 rounded-full"
                    style={{ background: item.color, boxShadow: `0 0 10px ${item.color}` }}
                  />
                  <span className="group-hover:text-white transition-opacity">{item.text}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Detailed Pillars Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {securityPillars.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="p-8 rounded-[2rem] transition-all duration-500 group relative overflow-hidden"
              style={{
                background: 'rgba(255, 255, 255, 0.02)',
                border: `1px solid ${pillar.neonColor}15`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.border = `1px solid ${pillar.neonColor}40`;
                e.currentTarget.style.boxShadow = `0 0 40px ${pillar.neonColor}15, inset 0 0 30px ${pillar.neonColor}05`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.border = `1px solid ${pillar.neonColor}15`;
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* Background Glow */}
              <motion.div 
                className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl -mr-16 -mt-16 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `${pillar.neonColor}20` }}
              />

              <motion.div 
                whileHover={{ rotate: 5, scale: 1.1 }}
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 relative z-10"
                style={{
                  background: `${pillar.neonColor}10`,
                  border: `1px solid ${pillar.neonColor}30`,
                  boxShadow: `0 0 20px ${pillar.neonColor}15`,
                }}
              >
                <div style={{ color: pillar.neonColor }}>{pillar.icon}</div>
              </motion.div>
              <h3 className="text-xl font-black text-white mb-4 tracking-tight relative z-10">{pillar.title}</h3>
              <p className="text-xs text-on-surface-variant font-medium leading-relaxed mb-8 relative z-10">
                {pillar.description}
              </p>
              <div className="space-y-6 relative z-10">
                {pillar.points.map((point, pIdx) => (
                  <motion.div 
                    key={pIdx} 
                    className="flex items-start gap-4"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: pIdx * 0.1 + idx * 0.15 }}
                  >
                    <div 
                      className="mt-1 p-1.5 rounded-lg transition-all duration-300"
                      style={{ 
                        background: `${pillar.neonColor}10`,
                        color: `${pillar.neonColor}80`
                      }}
                    >
                      {point.icon}
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-white uppercase tracking-widest mb-1">{point.label}</p>
                      <p className="text-[9px] text-on-surface-variant font-medium leading-normal">{point.detail}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Bottom Glow Line */}
              <div 
                className="absolute bottom-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ 
                  background: `linear-gradient(90deg, transparent, ${pillar.neonColor}, transparent)`,
                  boxShadow: `0 0 20px ${pillar.neonColor}`
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
