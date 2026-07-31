'use client'

import { motion } from 'framer-motion'
import { ShieldAlert, Scale, Wrench } from 'lucide-react'
import { focusAreas } from '@/data/content'

const iconMap = { ShieldAlert, Scale, Wrench }

export default function Focus() {
  return (
    <section className="py-20 md:py-28 border-y border-zinc-200 dark:border-zinc-800/60 bg-zinc-50/50 dark:bg-white/[0.02]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 max-w-2xl"
        >
          <p className="text-violet-600 dark:text-violet-400 text-sm font-medium tracking-widest uppercase mb-3">
            What I do
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
            Three ways I keep AI{' '}
            <span className="text-gradient">honest</span>.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {focusAreas.map((f, i) => {
            const Icon = iconMap[f.icon] || ShieldAlert
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group relative p-7 rounded-2xl border border-zinc-200 dark:border-zinc-800/60 bg-white dark:bg-zinc-900/40 hover:border-violet-300 dark:hover:border-violet-500/30 hover:shadow-xl dark:hover:shadow-violet-500/5 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              >
                {/* oversized index number */}
                <span className="pointer-events-none absolute -top-4 -right-2 font-display text-8xl font-extrabold text-zinc-100 dark:text-white/[0.04] select-none">
                  {f.kicker}
                </span>

                <div className="relative">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center mb-5 shadow-lg shadow-violet-500/20">
                    <Icon className="w-5 h-5 text-white" />
                  </div>

                  <h3 className="font-display text-xl font-bold text-zinc-900 dark:text-zinc-50 mb-2">
                    {f.title}
                  </h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed mb-5">
                    {f.body}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {f.tags.map((t, j) => (
                      <span
                        key={j}
                        className="text-xs font-medium text-zinc-500 dark:text-zinc-500 bg-zinc-100 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/50 px-2 py-0.5 rounded-full"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
