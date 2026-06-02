'use client'

import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { education } from '@/data/content'

export default function Education() {
  return (
    <section id="education" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16"
        >
          <p className="text-violet-600 dark:text-violet-400 text-sm font-medium tracking-widest uppercase mb-3">
            Academic
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-zinc-50">
            Education
          </h2>
        </motion.div>

        <div className="max-w-3xl relative">
          {/* Vertical line */}
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-zinc-200 dark:bg-zinc-800" />

          <div className="space-y-10">
            {education.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="flex gap-8"
              >
                {/* Dot */}
                <div className="relative flex-shrink-0 mt-1.5">
                  <div className={`w-3.5 h-3.5 rounded-full border-2 ${
                    item.current
                      ? 'bg-violet-500 border-violet-500'
                      : 'bg-white dark:bg-zinc-900 border-zinc-300 dark:border-zinc-600'
                  }`} />
                </div>

                {/* Content */}
                <div className="flex-1 pb-2">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="text-zinc-900 dark:text-zinc-100 font-semibold text-base">
                      {item.school}
                    </h3>
                    {item.current && (
                      <span className="text-xs text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/20 px-2 py-0.5 rounded-full">
                        Current
                      </span>
                    )}
                  </div>

                  <p className="text-zinc-700 dark:text-zinc-300 text-sm font-medium mb-0.5">
                    {item.degree}
                    {item.concentration && (
                      <span className="text-zinc-400 dark:text-zinc-500 font-normal"> · {item.concentration}</span>
                    )}
                  </p>

                  <p className={`text-sm mb-4 ${item.current ? 'text-violet-600 dark:text-violet-400' : 'text-zinc-400 dark:text-zinc-600'}`}>
                    {item.period}{item.location && ` · ${item.location}`}
                  </p>

                  {item.notes && item.notes.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {item.notes.map((note, j) => (
                        <span
                          key={j}
                          className="inline-flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/50 px-2.5 py-1 rounded-full"
                        >
                          <GraduationCap className="w-3 h-3 text-violet-500" />
                          {note}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
