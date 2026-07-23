import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Send, CheckCircle2 } from 'lucide-react';

const SOCIALS = [
  { icon: Github, label: 'GitHub', href: 'https://github.com/ashrafaltiti', color: 'hover:text-neon-cyan' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com/in/ashraf-altiti', color: 'hover:text-neon-blue' },
  { icon: Mail, label: 'Email', href: 'mailto:ashraf.altiti@example.com', color: 'hover:text-neon-purple' },
];

const fieldBase =
  'w-full px-4 py-3 rounded-xl bg-ink-700/60 border border-white/10 text-white placeholder:text-slate-500 outline-none transition-all focus:border-neon-cyan/60 focus:shadow-neon-cyan focus:bg-ink-700';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="max-w-5xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-14"
        >
          <p className="font-mono text-sm text-neon-cyan mb-3">// contact</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            Let's build something together
          </h2>
          <p className="mt-4 text-slate-400 leading-relaxed">
            Whether it's a game, a server setup, or a full-stack project — I'm
            always open to collaborating. Drop a message and I'll get back to you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 glass rounded-2xl p-6 sm:p-8 space-y-5"
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
                Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className={fieldBase}
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className={fieldBase}
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project..."
                className={`${fieldBase} resize-none`}
              />
            </div>

            <button
              type="submit"
              disabled={sent}
              className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-ink-900 bg-gradient-to-r from-neon-cyan to-neon-purple transition-transform hover:scale-[1.02] disabled:opacity-70 shadow-neon-cyan"
            >
              {sent ? (
                <>
                  <CheckCircle2 size={18} />
                  Message Sent
                </>
              ) : (
                <>
                  <Send size={18} />
                  Send Message
                </>
              )}
            </button>
          </motion.form>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2 flex flex-col gap-4"
          >
            <p className="text-sm font-medium text-slate-400 px-1">Or reach me directly:</p>
            {SOCIALS.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex items-center gap-4 glass rounded-2xl p-5 neon-border transition-all hover:scale-[1.02] ${social.color}`}
                >
                  <span className="grid place-items-center w-11 h-11 rounded-xl bg-white/5 text-slate-300 group-hover:bg-white/10 transition-colors">
                    <Icon size={20} />
                  </span>
                  <span className="font-medium text-slate-200 group-hover:text-white transition-colors">
                    {social.label}
                  </span>
                </a>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
