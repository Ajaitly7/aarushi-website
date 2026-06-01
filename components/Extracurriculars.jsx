'use client'

import { motion } from 'framer-motion'
import { Trophy } from 'lucide-react'
import { extracurriculars } from '@/data/content'

const iconMap = { Trophy }

export default function Extracurriculars() {
  if (!extracurriculars.length) return null

  return (
    <section id="extracurriculars" className="py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10"
        >
          <p className="text-violet-600 dark:text-violet-400 text-sm font-medium tracking-widest uppercase mb-3">
            Outside Work
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-zinc-50">
            Extracurriculars
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap gap-3"
        >
          {extracurriculars.map((item, i) => {
            const Icon = iconMap[item.icon] || Trophy
            return (
              <div
                key={i}
                className="inline-flex items-center gap-3 px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800/60 bg-white dark:bg-zinc-900/30 hover:border-violet-300 dark:hover:border-violet-500/30 transition-all duration-200 group"
              >
                <div className="w-7 h-7 rounded-lg bg-violet-50 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-violet-100 dark:group-hover:bg-violet-500/20 transition-colors">
                  <Icon className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 leading-none mb-0.5">
                    {item.title}
                  </p>
                  <p className="text-xs text-zinc-400 dark:text-zinc-500">{item.context}</p>
                </div>
              </div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
