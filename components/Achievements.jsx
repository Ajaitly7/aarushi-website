'use client'

import { motion } from 'framer-motion'
import { Trophy } from 'lucide-react'
import { achievements } from '@/data/content'

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute top-1/4 -right-32 w-[420px] h-[420px] rounded-full bg-fuchsia-500/10 dark:bg-fuchsia-500/[0.06] blur-[120px] -z-10" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 max-w-2xl"
        >
          <p className="text-violet-600 dark:text-violet-400 text-sm font-medium tracking-widest uppercase mb-3">
            Recognition
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
            Things I&apos;m <span className="text-gradient">proud of</span>.
          </h2>
        </motion.div>

        <div className="max-w-4xl">
          {achievements.map((a, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="group flex gap-4 md:gap-5 py-6 border-b border-zinc-100 dark:border-zinc-800/50 first:border-t first:border-zinc-100 dark:first:border-zinc-800/50"
            >
              {/* Marker */}
              <div className="flex-shrink-0 mt-0.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-violet-500/20">
                  <Trophy className="w-4 h-4 text-white" />
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 pt-0.5">
                <h3 className="text-zinc-900 dark:text-zinc-100 font-semibold text-base md:text-lg leading-snug mb-1 text-balance">
                  {a.title}
                </h3>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">
                  {a.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
