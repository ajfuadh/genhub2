import React from 'react';
import { motion } from 'motion/react';

export const Footer = () => {
  return (
    <footer className="relative py-16 overflow-hidden" style={{ background: '#050505', borderTop: '1px solid rgba(0, 245, 255, 0.1)' }}>
      {/* Background Glow */}
      <motion.div 
        animate={{ opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-0 left-1/4 w-96 h-96 bg-[#00F5FF]/10 blur-[150px] rounded-full -z-10"
      />
      <motion.div 
        animate={{ opacity: [0.1, 0.15, 0.1] }}
        transition={{ duration: 8, repeat: Infinity, delay: 2 }}
        className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#8A2BE2]/10 blur-[120px] rounded-full -z-10"
      />

      <div className="branded-container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-16">
          <div className="space-y-6">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-black tracking-tighter font-headline neon-text cursor-pointer"
            >
              GenHub.
            </motion.div>
            <p className="text-xs text-on-surface-variant leading-relaxed font-medium">
              The world&apos;s most secure service ecosystem. AI-driven trust for the modern world.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4">
              {['Twitter', 'LinkedIn', 'Instagram'].map((social, i) => (
                <motion.a 
                  key={social}
                  href="#"
                  whileHover={{ y: -3, scale: 1.1 }}
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-[10px] font-bold transition-all duration-300"
                  style={{
                    background: 'rgba(0, 245, 255, 0.05)',
                    border: '1px solid rgba(0, 245, 255, 0.15)',
                    color: '#00F5FF'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 245, 255, 0.3)';
                    e.currentTarget.style.border = '1px solid rgba(0, 245, 255, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.border = '1px solid rgba(0, 245, 255, 0.15)';
                  }}
                >
                  {social[0]}
                </motion.a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-[9px] font-bold mb-8 text-[#00F5FF] uppercase tracking-[0.2em]">Services</h4>
            <ul className="space-y-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
              {['Healthcare', 'Plumbing', 'Electrician', 'Legal Services'].map((item) => (
                <motion.li key={item} whileHover={{ x: 5 }}>
                  <a href="#" className="hover:text-[#00F5FF] transition-colors duration-300 inline-flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-[#00F5FF]/30" />
                    {item}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[9px] font-bold mb-8 text-[#8A2BE2] uppercase tracking-[0.2em]">Company</h4>
            <ul className="space-y-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
              {['About Us', 'Careers', 'Security Whitepaper', 'Contact'].map((item) => (
                <motion.li key={item} whileHover={{ x: 5 }}>
                  <a href="#" className="hover:text-[#8A2BE2] transition-colors duration-300 inline-flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-[#8A2BE2]/30" />
                    {item}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[9px] font-bold mb-8 text-[#FF00FF] uppercase tracking-[0.2em]">Legal</h4>
            <ul className="space-y-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
                <motion.li key={item} whileHover={{ x: 5 }}>
                  <a href="#" className="hover:text-[#FF00FF] transition-colors duration-300 inline-flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-[#FF00FF]/30" />
                    {item}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div 
          className="pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-[9px] text-on-surface-variant font-bold uppercase tracking-widest"
          style={{ borderTop: '1px solid rgba(0, 245, 255, 0.1)' }}
        >
          <p className="flex items-center gap-2">
            <motion.span 
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-emerald-400"
              style={{ boxShadow: '0 0 10px #10b981' }}
            />
            © 2026 GenHub Technologies Inc. All rights reserved.
          </p>
          <div className="flex gap-8">
            {['Twitter', 'LinkedIn', 'Instagram'].map((item, i) => (
              <motion.a 
                key={item}
                href="#" 
                whileHover={{ y: -2 }}
                className="transition-colors duration-300"
                style={{ color: i === 0 ? '#00F5FF' : i === 1 ? '#8A2BE2' : '#FF00FF' }}
              >
                {item}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
