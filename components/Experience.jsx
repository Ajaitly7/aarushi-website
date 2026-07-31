'use client'

import { motion } from 'framer-motion'
import { experience } from '@/data/content'

export default function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16"
        >
          <p className="text-violet-600 dark:text-violet-400 text-sm font-medium tracking-widest uppercase mb-3">
            Career
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
            Experience
          </h2>
        </motion.div>

        <div className="max-w-3xl">
          {experience.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: i * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex gap-6 md:gap-12 py-6 border-b border-zinc-100 dark:border-zinc-800/50 last:border-0 group"
            >
              {/* Period */}
              <div className="w-28 md:w-36 flex-shrink-0 pt-0.5">
                <span
                  className={`text-sm tabular-nums font-medium ${
                    item.current
                      ? 'text-violet-600 dark:text-violet-400'
                      : 'text-zinc-400 dark:text-zinc-600'
                  }`}
                >
                  {item.period}
                </span>
              </div>

              {/* Details */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h3 className="text-zinc-900 dark:text-zinc-100 font-semibold text-sm">
                    {item.company}
                  </h3>
                  {item.current && (
                    <span className="text-xs text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/20 px-2 py-0.5 rounded-full">
                      Current
                    </span>
                  )}
                </div>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-1">{item.role}</p>
                {item.description && (
                  <p className="text-zinc-400 dark:text-zinc-600 text-xs leading-relaxed">
                    {item.description}
                  </p>
                )}
                {item.skills && item.skills.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {item.skills.map((skill, j) => (
                      <span
                        key={j}
                        className="text-[11px] font-medium text-violet-700 dark:text-violet-300 bg-violet-50 dark:bg-violet-500/10 border border-violet-200/70 dark:border-violet-500/20 px-2 py-0.5 rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
