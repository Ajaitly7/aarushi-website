'use client'

import { motion } from 'framer-motion'
import { Mail, Linkedin, Github } from 'lucide-react'
import { contact } from '@/data/content'

const iconMap = { Mail, Linkedin, Github }

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-40">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-violet-600 dark:text-violet-400 text-sm font-medium tracking-widest uppercase mb-6">
            Contact
          </p>

          <h2 className="font-display text-4xl md:text-6xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 mb-4 max-w-2xl mx-auto leading-[1.05] text-balance">
            {contact.line}
          </h2>

          <p className="text-zinc-400 dark:text-zinc-500 mb-12 text-base">
            I&apos;m always open to interesting conversations.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center gap-3 flex-wrap"
          >
            {contact.links.map((link, i) => {
              const Icon = iconMap[link.icon] || Mail
              return (
                <a
                  key={i}
                  href={link.href}
                  target={link.href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-violet-300 dark:hover:border-violet-500/40 text-zinc-600 dark:text-zinc-400 hover:text-violet-600 dark:hover:text-violet-300 bg-white dark:bg-zinc-900/40 hover:bg-violet-50 dark:hover:bg-violet-500/5 transition-all duration-200 text-sm font-medium hover:-translate-y-0.5 hover:shadow-md dark:hover:shadow-violet-500/10"
                >
                  <Icon className="w-4 h-4" />
                  {link.label}
                </a>
              )
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
