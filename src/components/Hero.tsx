import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Mail, Sparkles } from 'lucide-react';
import avatar from '@/assets/avatar.jpg';


const ROLES = [
  'Full-Stack Developer',
  'Computer Engineering Student',
  'Arduino & Embedded Systems',
  'Game Developer',
  'Systems Engineer',
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

function useTypewriter(words: string[], typingSpeed = 90, deletingSpeed = 45, pause = 1600) {
  const [text, setText] = useState('');
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && text === word) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === '') {
      setDeleting(false);
      setIndex((i) => i + 1);
    } else {
      timeout = setTimeout(
        () => {
          setText((prev) =>
            deleting ? word.slice(0, prev.length - 1) : word.slice(0, prev.length + 1),
          );
        },
        deleting ? deletingSpeed : typingSpeed,
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, index, words, typingSpeed, deletingSpeed, pause]);

  return text;
}

export default function Hero() {
  const typed = useTypewriter(ROLES);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <header
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated background layers */}
      <div className="absolute inset-0 grid-bg radial-fade opacity-70" aria-hidden />
      <div className="absolute inset-0 overflow-hidden" aria-hidden>
        <div className="absolute -top-24 -left-24 w-[28rem] h-[28rem] rounded-full bg-neon-cyan/10 blur-[120px] animate-float-slow" />
        <div className="absolute top-1/3 -right-24 w-[32rem] h-[32rem] rounded-full bg-neon-purple/10 blur-[140px] animate-float-slow" style={{ animationDelay: '3s' }} />
        <div className="absolute bottom-0 left-1/3 w-[24rem] h-[24rem] rounded-full bg-neon-blue/10 blur-[120px] animate-float-slow" style={{ animationDelay: '6s' }} />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center pt-28 pb-16 min-h-screen lg:min-h-0"
      >
        {/* Left Column: Text Content */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
          <motion.span
            variants={item}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-medium text-slate-300 mb-8"
          >
            <Sparkles size={14} className="text-neon-cyan" />
            Tafila Technical University
          </motion.span>

          <motion.p variants={item} className="text-slate-400 font-mono text-sm mb-3">
            Hi, I'm
          </motion.p>

          <motion.h1
            variants={item}
            className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight text-white"
          >
            <span className="gradient-text animate-gradient-pan">Ashraf Mustafa Altiti</span>
          </motion.h1>

          <motion.div
            variants={item}
            className="mt-6 h-9 flex items-center justify-center lg:justify-start gap-1 text-lg sm:text-xl font-medium text-slate-300 w-full"
          >
            <span>{typed}</span>
            <span className="w-0.5 h-6 bg-neon-cyan animate-blink" />
          </motion.div>

          <motion.p
            variants={item}
            className="mt-8 max-w-2xl text-slate-400 text-base sm:text-lg leading-relaxed"
          >
            Computer Engineering student crafting full-stack web apps, Arduino smart systems, game mechanics, and
            robust server networks. I__ bridge low-level hardware design and C++ programming with modern
            product development — from embedded firmware to Node.js backends and Luau.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 w-full"
          >
            <button
              onClick={() => scrollTo('projects')}
              className="group relative w-full sm:w-auto px-7 py-3.5 rounded-xl font-semibold text-ink-900 bg-gradient-to-r from-neon-cyan to-neon-blue overflow-hidden transition-transform hover:scale-[1.03] shadow-neon-cyan"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                View My Work
                <ArrowDown size={18} />
              </span>
            </button>
            <button
              onClick={() => scrollTo('contact')}
              className="group w-full sm:w-auto px-7 py-3.5 rounded-xl font-semibold text-white glass border border-white/10 hover:border-neon-purple/50 transition-all hover:scale-[1.03] hover:shadow-neon-purple"
            >
              <span className="flex items-center justify-center gap-2">
                <Mail size={18} />
                Contact Me
              </span>
            </button>
          </motion.div>
        </div>

        {/* Right Column: Avatar Showcase */}
        <motion.div
          variants={item}
          className="lg:col-span-5 flex justify-center items-center order-1 lg:order-2 relative mt-8 lg:mt-0 w-full"
        >
          {/* Glowing backdrops */}
          <div className="absolute -inset-4 bg-gradient-to-tr from-neon-cyan via-neon-blue to-neon-purple opacity-20 blur-2xl rounded-[2.5rem] animate-pulse pointer-events-none" style={{ animationDuration: '4s' }} />
          
          <div className="relative group w-64 h-[22rem] sm:w-72 sm:h-[25rem] rounded-[2rem] overflow-hidden glass p-3 border border-white/10 hover:border-neon-cyan/50 transition-all duration-500 shadow-neon-soft hover:shadow-neon-cyan">
            
            {/* Inner Image Container with subtle scale hover */}
            <div className="w-full h-full rounded-[1.5rem] overflow-hidden relative">
              <img
                src={avatar}
                alt="Ashraf Mustafa Altiti"
                className="w-full h-full object-cover object-center grayscale contrast-[1.1] brightness-[0.85] group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700 ease-out scale-105 group-hover:scale-100"
              />
              
              {/* Image Vignette / Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-transparent to-transparent opacity-85 pointer-events-none" />
              
              {/* Decorative Tech Corners/Borders */}
              <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-neon-cyan opacity-60 group-hover:opacity-100 transition-opacity" />
              <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-neon-cyan opacity-60 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-neon-purple opacity-60 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-neon-purple opacity-60 group-hover:opacity-100 transition-opacity" />
              
              {/* Floating Info Tag */}
              <div className="absolute bottom-5 left-5 right-5 p-3 rounded-xl glass border border-white/10 flex items-center justify-between backdrop-blur-md">
                <div className="text-left">
                  <h4 className="text-[10px] font-mono text-neon-cyan mb-0.5 tracking-wider">// STATUS</h4>
                  <p className="text-xs font-semibold text-white">Available for work</p>
                </div>
                <div className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </div>
              </div>

            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => scrollTo('skills')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500 hover:text-neon-cyan transition-colors"
        aria-label="Scroll down"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={22} />
        </motion.div>
      </motion.button>
    </header>
  );
}
