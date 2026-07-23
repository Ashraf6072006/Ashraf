import { motion } from 'framer-motion';
import { Github, ExternalLink, Gamepad2, Server, Terminal, Cpu } from 'lucide-react';

type Project = {
  title: string;
  description: string;
  tags: string[];
  icon: typeof Gamepad2;
  gradient: string;
  glow: string;
  github?: string;
  live?: string;
};

const PROJECTS: Project[] = [
  {
    title: 'Roblox Adventure: Custom Mechanics',
    description:
      'A Roblox experience built with Luau featuring custom combat mechanics, procedural level generation, and a data-driven save system. Designed maps and scripted gameplay loops tuned for player retention.',
    tags: ['Luau', 'Roblox Studio', 'Game Design', 'Custom Mechanics'],
    icon: Gamepad2,
    gradient: 'from-neon-purple to-fuchsia-400',
    glow: 'hover:shadow-neon-purple',
    github: 'https://github.com/ashrafaltiti',
  },
  {
    title: 'Minecraft Modded Server Network',
    description:
      'Production Minecraft server cluster running Forge & NeoForge modpacks. Configured permission systems, automated backups, network troubleshooting, and modpack integration with custom tuning for stability.',
    tags: ['Minecraft', 'Forge', 'NeoForge', 'Server Admin', 'Networking'],
    icon: Server,
    gradient: 'from-blue-400 to-neon-cyan',
    glow: 'hover:shadow-neon-cyan',
    github: 'https://github.com/ashrafaltiti',
  },
  {
    title: 'Node.js CLI Toolkit',
    description:
      'A command-line toolkit built in Node.js for automating repetitive dev workflows — project scaffolding, file templating, and build utilities. Designed with a clean, extensible plugin architecture.',
    tags: ['Node.js', 'JavaScript', 'CLI', 'Automation'],
    icon: Terminal,
    gradient: 'from-neon-cyan to-neon-blue',
    glow: 'hover:shadow-neon-cyan',
    github: 'https://github.com/ashrafaltiti',
  },
  {
    title: 'Arduino Smart Home & IoT Automation',
    description:
      'An automated embedded system prototype built with Arduino. Features sensor integration (temperature, motion, light), automated motor controls, wireless communication, and optimized C++ firmware for energy-efficient hardware operations.',
    tags: ['Arduino', 'C++', 'Microcontrollers', 'Sensors & Actuators', 'IoT'],
    icon: Cpu,
    gradient: 'from-teal-400 to-emerald-500',
    glow: 'hover:shadow-neon-cyan',
    github: 'https://github.com/ashrafaltiti',
  },
  {
    title: 'C++ Data Structures & Algorithms Lab',
    description:
      'A collection of implementations covering core data structures and algorithms — trees, graphs, sorting, and dynamic programming — written in clean, templated C++ with test harnesses.',
    tags: ['C++', 'Data Structures', 'Algorithms', 'STL'],
    icon: Cpu,
    gradient: 'from-neon-cyan to-neon-purple',
    glow: 'hover:shadow-neon-purple',
    github: 'https://github.com/ashrafaltiti',
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const card = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 grid-bg radial-fade opacity-30" aria-hidden />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-14"
        >
          <p className="font-mono text-sm text-neon-purple mb-3">// featured projects</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            Things I've built
          </h2>
          <p className="mt-4 text-slate-400 leading-relaxed">
            A selection of projects spanning game development, systems engineering,
            and full-stack web work.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {PROJECTS.map((project) => {
            const Icon = project.icon;
            return (
              <motion.article
                key={project.title}
                variants={card}
                whileHover={{ scale: 1.03 }}
                className={`group relative glass rounded-2xl p-6 neon-border transition-all duration-300 ${project.glow} flex flex-col`}
              >
                <div className="flex items-start justify-between mb-5">
                  <span
                    className={`grid place-items-center w-12 h-12 rounded-xl bg-gradient-to-br ${project.gradient} text-ink-900 shadow-lg`}
                  >
                    <Icon size={24} strokeWidth={2.2} />
                  </span>
                </div>

                <h3 className="font-display font-semibold text-lg text-white mb-2 group-hover:text-neon-cyan transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-5 flex-grow">
                  {project.description}
                </p>

                <ul className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="px-2.5 py-1 rounded-md text-xs font-medium text-slate-400 bg-white/5 border border-white/5"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-neon-cyan transition-colors"
                    >
                      <Github size={16} />
                      Code
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-neon-purple transition-colors"
                    >
                      <ExternalLink size={16} />
                      Live
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
