import React from 'react';
import { auth } from '../firebase';
import { LogOut, Sparkles, MessageCircle } from 'lucide-react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { motion } from 'motion/react';

interface NavbarProps {
  onBecomePro: () => void;
  isProfessional?: boolean;
  onSwitchView?: () => void;
  hasOnboarded?: boolean;
  onSwitchToPro?: () => void;
  approvalStatus?: 'pending' | 'approved' | 'rejected';
}

export const Navbar: React.FC<NavbarProps> = ({ 
  onBecomePro, 
  isProfessional, 
  onSwitchView, 
  hasOnboarded, 
  onSwitchToPro,
  approvalStatus 
}) => {
  const [user] = useAuthState(auth);
  const handleLogout = () => {
    auth.signOut();
  };

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 w-full z-50 backdrop-blur-2xl border-b border-[#00F5FF]/10"
      style={{
        background: 'rgba(10, 10, 10, 0.85)',
        boxShadow: '0 4px 30px rgba(0, 0, 0, 0.3), inset 0 -1px 0 rgba(0, 245, 255, 0.1)',
      }}
    >
      <div className="branded-container flex justify-between items-center py-3">
        {/* Logo */}
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="text-xl font-black tracking-tighter font-headline neon-text cursor-pointer"
        >
          GenHub.
        </motion.div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-8 text-[9px] font-bold uppercase tracking-[0.15em]">
          {!isProfessional ? (
            <>
              <motion.a 
                whileHover={{ y: -2 }}
                className="text-on-surface-variant hover:text-[#00F5FF] transition-colors duration-300 relative group" 
                href="#expert-network"
              >
                Services
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#00F5FF] group-hover:w-full transition-all duration-300 shadow-[0_0_10px_#00F5FF]" />
              </motion.a>
              <motion.a 
                whileHover={{ y: -2 }}
                className="text-on-surface-variant hover:text-[#8A2BE2] transition-colors duration-300 relative group" 
                href="#security"
              >
                Security
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#8A2BE2] group-hover:w-full transition-all duration-300 shadow-[0_0_10px_#8A2BE2]" />
              </motion.a>
              {hasOnboarded ? (
                <motion.button 
                  whileHover={{ y: -2, scale: 1.05 }}
                  onClick={onSwitchToPro}
                  className="text-[#00F5FF] hover:text-[#00F5FF]/80 transition-colors flex items-center gap-2"
                >
                  <Sparkles className="w-3 h-3" />
                  Dashboard
                  {approvalStatus === 'pending' && (
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 text-[7px] font-black uppercase tracking-widest border border-amber-500/20 shadow-[0_0_10px_rgba(245,158,11,0.2)]">
                      Pending
                    </span>
                  )}
                </motion.button>
              ) : (
                <motion.button 
                  whileHover={{ y: -2, scale: 1.05 }}
                  onClick={onBecomePro}
                  className="text-[#FF00FF] hover:text-[#FF00FF]/80 transition-colors flex items-center gap-2"
                >
                  <Sparkles className="w-3 h-3" />
                  Become a Pro
                </motion.button>
              )}
            </>
          ) : (
            <>
              <span className="text-on-surface-variant flex items-center gap-2">
                <motion.div 
                  animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className={`w-2 h-2 rounded-full ${approvalStatus === 'approved' ? 'bg-emerald-400' : 'bg-amber-400'}`}
                  style={{ boxShadow: approvalStatus === 'approved' ? '0 0 10px #10b981' : '0 0 10px #f59e0b' }}
                /> 
                {approvalStatus === 'approved' ? 'Pro Mode' : 'Pending Review'}
              </span>
              <motion.button 
                whileHover={{ y: -2 }}
                onClick={onSwitchView}
                className="text-[#00F5FF] hover:text-[#00F5FF]/80 transition-colors"
              >
                Switch to Customer
              </motion.button>
            </>
          )}
          <motion.a 
            whileHover={{ y: -2 }}
            className="text-on-surface-variant hover:text-white transition-colors duration-300 relative group" 
            href="#"
          >
            About
            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-white group-hover:w-full transition-all duration-300" />
          </motion.a>
          
          {user && (
            <div className="flex items-center gap-3 pl-4 border-l border-[#00F5FF]/10">
              <div className="flex flex-col items-end">
                <span className="text-on-surface font-bold normal-case tracking-tight text-[11px]">{user.displayName || user.phoneNumber || 'User'}</span>
                <span className="text-[7px] text-[#00F5FF]/60 font-medium lowercase tracking-widest">{user.email || 'Verified Partner'}</span>
              </div>
              <motion.button 
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleLogout}
                className="p-2 text-[#ff4757] hover:bg-[#ff4757]/10 rounded-lg transition-all border border-[#ff4757]/20"
                title="Logout"
              >
                <LogOut className="w-3.5 h-3.5" />
              </motion.button>
            </div>
          )}
        </div>

        {/* WhatsApp Button */}
        <motion.a 
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          href="https://wa.me/919876543210"
          className="whatsapp-button flex items-center gap-2 text-white px-4 py-2.5 rounded-xl font-bold text-[8px] uppercase tracking-widest"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          WhatsApp
        </motion.a>
      </div>
    </motion.nav>
  );
};
