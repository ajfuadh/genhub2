import React from 'react';
import { HeartPulse, Droplets, Zap, Wrench, User, Scale, Calculator, HardHat, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

const services = [
  { icon: HeartPulse, title: "Healthcare", price: "From ₹500", neonColor: "#00F5FF", bgGlow: "rgba(0, 245, 255, 0.1)" },
  { icon: Droplets, title: "Plumbing", price: "From ₹600", neonColor: "#8A2BE2", bgGlow: "rgba(138, 43, 226, 0.1)" },
  { icon: Zap, title: "Electrician", price: "From ₹550", neonColor: "#FF00FF", bgGlow: "rgba(255, 0, 255, 0.1)" },
  { icon: Wrench, title: "Mechanic", price: "From ₹700", neonColor: "#00F5FF", bgGlow: "rgba(0, 245, 255, 0.1)" },
  { icon: User, title: "Maid Services", price: "From ₹500", neonColor: "#FF00FF", bgGlow: "rgba(255, 0, 255, 0.1)" },
  { icon: Scale, title: "Legal Services", price: "From ₹800", neonColor: "#8A2BE2", bgGlow: "rgba(138, 43, 226, 0.1)" },
  { icon: Calculator, title: "CA Experts", price: "From ₹750", neonColor: "#00F5FF", bgGlow: "rgba(0, 245, 255, 0.1)" },
  { icon: HardHat, title: "Construction", price: "From ₹800", neonColor: "#FF00FF", bgGlow: "rgba(255, 0, 255, 0.1)" },
];

interface ServicesProps {
  onSelectCategory: (category: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectCategory }) => {
  return (
    <section id="expert-network" className="py-24 relative overflow-hidden">
      {/* Neon Background Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[radial-gradient(circle_at_center,rgba(0,245,255,0.05)_0%,transparent_70%)] -z-10" />
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/4 -right-1/4 w-[600px] h-[600px] rounded-full border border-[#00F5FF]/5 -z-10"
      />
      <motion.div 
        animate={{ rotate: -360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        className="absolute -bottom-1/4 -left-1/4 w-[800px] h-[800px] rounded-full border border-[#8A2BE2]/5 -z-10"
      />
      
      <div className="branded-container relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-10">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1.5 rounded-full bg-[#00F5FF]/5 border border-[#00F5FF]/20 text-[9px] font-black uppercase tracking-[0.2em] text-[#00F5FF] mb-5 shadow-[0_0_20px_rgba(0,245,255,0.15)]"
            >
              Expert Network
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-2xl lg:text-5xl font-black font-headline mb-6 leading-[0.95] text-white tracking-[-0.04em]"
            >
              PREMIUM <br />
              <span className="gradient-text">VERIFIED SERVICES.</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-sm text-on-surface-variant font-medium max-w-xl"
            >
              Every professional undergoes a 12-point AI verification process before joining our network. Quality is non-negotiable.
            </motion.p>
          </div>
          <motion.button 
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="neon-button px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest text-white flex items-center gap-2"
          >
            Explore All
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              whileHover={{ 
                y: -12, 
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
              onClick={() => onSelectCategory(service.title)}
              className="group p-8 rounded-[2rem] cursor-pointer relative overflow-hidden transition-all duration-500"
              style={{
                background: 'rgba(255, 255, 255, 0.02)',
                border: `1px solid ${service.neonColor}15`,
                boxShadow: `0 4px 30px rgba(0, 0, 0, 0.3)`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.border = `1px solid ${service.neonColor}50`;
                e.currentTarget.style.boxShadow = `0 0 40px ${service.bgGlow}, inset 0 0 30px ${service.bgGlow}`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.border = `1px solid ${service.neonColor}15`;
                e.currentTarget.style.boxShadow = `0 4px 30px rgba(0, 0, 0, 0.3)`;
              }}
            >
              {/* Animated Glow Background */}
              <motion.div 
                className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl -mr-16 -mt-16 transition-opacity duration-500 opacity-0 group-hover:opacity-100"
                style={{ background: service.bgGlow }}
              />
              
              {/* Icon Container */}
              <motion.div 
                whileHover={{ rotate: 5, scale: 1.1 }}
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 relative"
                style={{
                  background: service.bgGlow,
                  border: `1px solid ${service.neonColor}30`,
                  boxShadow: `0 0 20px ${service.bgGlow}`,
                }}
              >
                <service.icon 
                  className="w-8 h-8 transition-all duration-500 group-hover:drop-shadow-[0_0_10px_currentColor]"
                  style={{ color: service.neonColor }}
                />
              </motion.div>

              {/* Title */}
              <h3 
                className="text-xl font-black font-headline mb-2 tracking-tight text-white group-hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.3)] transition-all duration-500"
              >
                {service.title}
              </h3>

              {/* Price Tag */}
              <p 
                className="text-[10px] mb-6 font-bold uppercase tracking-widest transition-all duration-500"
                style={{ color: `${service.neonColor}80` }}
              >
                {service.price}
              </p>
              
              {/* CTA */}
              <div 
                className="flex items-center gap-3 text-[9px] font-black uppercase tracking-[0.2em] transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500"
                style={{ color: service.neonColor }}
              >
                View Experts 
                <motion.span 
                  className="inline-block"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  →
                </motion.span>
              </div>

              {/* Bottom Glow Line */}
              <div 
                className="absolute bottom-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ 
                  background: `linear-gradient(90deg, transparent, ${service.neonColor}, transparent)`,
                  boxShadow: `0 0 20px ${service.neonColor}`
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
