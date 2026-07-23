import { motion } from 'framer-motion';
import { Cpu, Gamepad2, Server, Code2 } from 'lucide-react';

type SkillCategory = {
  icon: typeof Cpu;
  title: string;
  accent: string;
  glow: string;
  skills: string[];
};

const CATEGORIES: SkillCategory[] = [
  {
    icon: Cpu,
    title: 'Academic & Core',
    accent: 'from-neon-cyan to-blue-400',
    glow: 'group-hover:shadow-neon-cyan',
    skills: ['Computer Engineering', 'Arduino & Embedded Systems', 'C++', 'Data Structures', 'Algorithms'],
  },
  {
    icon: Gamepad2,
    title: 'Game Development',
    accent: 'from-neon-purple to-fuchsia-400',
    glow: 'group-hover:shadow-neon-purple',
    skills: ['Roblox Custom Mechanics', 'Luau Scripting', 'Level / Map Design'],
  },
  {
    icon: Server,
    title: 'Systems & Server Management',
    accent: 'from-blue-400 to-neon-cyan',
    glow: 'group-hover:shadow-neon-cyan',
    skills: [
      'Minecraft Server Administration',
      'Network Troubleshooting',
      'Forge / NeoForge Modpack Integration',
    ],
  },
  {
    icon: Code2,
    title: 'Web & Scripting',
    accent: 'from-neon-cyan to-neon-purple',
    glow: 'group-hover:shadow-neon-purple',
    skills: ['JavaScript', 'Node.js', 'CLI Tools'],
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};
const card = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-14"
        >
          <p className="font-mono text-sm text-neon-cyan mb-3">// technical skills</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            A versatile toolkit across the stack
          </h2>
          <p className="mt-4 text-slate-400 leading-relaxed">
            From low-level systems and algorithms to game scripting and server
            administration — here's what I work with day to day.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <motion.article
                key={cat.title}
                variants={card}
                whileHover={{ scale: 1.02 }}
                className={`group relative glass rounded-2xl p-7 neon-border transition-shadow ${cat.glow}`}
              >
                <div className="flex items-center gap-4 mb-6">
                  <span
                    className={`grid place-items-center w-12 h-12 rounded-xl bg-gradient-to-br ${cat.accent} text-ink-900 shadow-lg`}
                  >
                    <Icon size={24} strokeWidth={2.2} />
                  </span>
                  <h3 className="font-display font-semibold text-xl text-white">
                    {cat.title}
                  </h3>
                </div>

                <ul className="flex flex-wrap gap-2.5">
                  {cat.skills.map((skill) => (
                    <li
                      key={skill}
                      className="px-3.5 py-1.5 rounded-lg text-sm font-medium text-slate-300 bg-white/5 border border-white/5 transition-all hover:border-neon-cyan/40 hover:text-white hover:bg-neon-cyan/5 hover:shadow-neon-cyan"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
