import { Github, Linkedin, Mail, Terminal } from 'lucide-react';

const SOCIALS = [
  { icon: Github, href: 'https://github.com/ashrafaltiti', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/ashraf-altiti', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:ashraf.altiti@example.com', label: 'Email' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <span className="grid place-items-center w-8 h-8 rounded-lg bg-gradient-to-br from-neon-cyan to-neon-purple text-ink-900">
            <Terminal size={16} strokeWidth={2.5} />
          </span>
          <span className="font-display font-semibold text-white">
            Ashraf Mustafa Altiti
          </span>
        </div>

        <p className="text-sm text-slate-500 order-3 sm:order-2">
          &copy; {new Date().getFullYear()} Ashraf Mustafa Altiti. Built with React, Tailwind & Framer Motion.
        </p>

        <div className="flex items-center gap-3 order-2 sm:order-3">
          {SOCIALS.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="grid place-items-center w-9 h-9 rounded-lg glass text-slate-400 hover:text-neon-cyan hover:shadow-neon-cyan transition-all"
              >
                <Icon size={18} />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
