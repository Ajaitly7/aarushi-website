'use client'

import { motion } from 'framer-motion'
import { GraduationCap, Sparkles } from 'lucide-react'
import { skills, trainings, trainingStats } from '@/data/content'

function MarqueeRow({ items, reverse = false }) {
  return (
    <div className="overflow-hidden mask-fade-x py-1.5">
      <div
        className={`flex w-max ${reverse ? 'animate-marquee-slow' : 'animate-marquee'}`}
        style={reverse ? { animationDirection: 'reverse' } : undefined}
      >
        {[...items, ...items].map((s, i) => (
          <span
            key={i}
            className="mx-1.5 whitespace-nowrap text-sm font-medium text-zinc-600 dark:text-zinc-300 bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800/70 px-4 py-2 rounded-full"
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function SkillsTraining() {
  const technical = skills['Technical']
  const governance = skills['AI Governance & Policy']

  return (
    <section id="skills" className="py-24 md:py-32 border-t border-zinc-200 dark:border-zinc-800/60 bg-zinc-50/50 dark:bg-white/[0.02]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header + counts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end mb-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-violet-600 dark:text-violet-400 text-sm font-medium tracking-widest uppercase mb-3">
              Skills & Training
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
              Always <span className="text-gradient">leveling up</span>.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-3 gap-4"
          >
            {trainingStats.map((s, i) => (
              <div key={i} className="text-center lg:text-right">
                <div className="font-display text-3xl md:text-4xl font-extrabold text-zinc-900 dark:text-white tabular-nums">
                  {s.value}
                </div>
                <p className="text-[11px] md:text-xs text-zinc-500 dark:text-zinc-500 leading-tight mt-1">
                  {s.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scrolling skills */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="space-y-2 mb-16"
        >
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-violet-500" />
            <span className="text-xs font-semibold text-zinc-400 dark:text-zinc-600 uppercase tracking-widest">
              The toolkit
            </span>
          </div>
          <MarqueeRow items={technical} />
          <MarqueeRow items={governance} reverse />
        </motion.div>

        {/* Trainings roster */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <GraduationCap className="w-3.5 h-3.5 text-violet-500" />
            <span className="text-xs font-semibold text-zinc-400 dark:text-zinc-600 uppercase tracking-widest">
              Trainings & Coursework
            </span>
            <span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-0">
            {trainings.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: (i % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="group flex items-center gap-4 py-4 border-b border-zinc-200/70 dark:border-zinc-800/50"
              >
                <span className="font-display text-sm font-bold text-zinc-300 dark:text-zinc-700 group-hover:text-violet-500 dark:group-hover:text-violet-400 transition-colors tabular-nums">
                  {t.n}
                </span>
                <span className="flex-1 text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                  {t.title}
                </span>
                <span className="text-xs text-zinc-400 dark:text-zinc-600">
                  {t.src}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
