'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, FileText, ShieldAlert, Scale, GraduationCap, Sparkles } from 'lucide-react'
import { research } from '@/data/content'

const iconMap = { ShieldAlert, Scale, GraduationCap, Sparkles }

export default function ResearchSection() {
  return (
    <section id="research" className="py-24 md:py-32 relative overflow-hidden">
      {/* soft accent glow */}
      <div className="absolute top-1/3 -left-32 w-[400px] h-[400px] rounded-full bg-violet-500/10 dark:bg-violet-500/[0.07] blur-[120px] -z-10" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 max-w-2xl"
        >
          <p className="text-violet-600 dark:text-violet-400 text-sm font-medium tracking-widest uppercase mb-3">
            Research
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
            AI safety, <span className="text-gradient">on the record</span>.
          </h2>
          <p className="mt-4 text-zinc-500 dark:text-zinc-400 text-base leading-relaxed">
            Peer-reviewed work and applied research across model evaluation, red-teaming, and AI governance.
          </p>
        </motion.div>

        {/* Featured publication */}
        {research.papers.map((paper, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="group relative rounded-3xl border border-zinc-200 dark:border-zinc-800/60 bg-white dark:bg-zinc-900/40 p-8 md:p-10 mb-6 overflow-hidden"
          >
            <span className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pop" />

            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-700 dark:text-violet-300 bg-violet-50 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/20 px-3 py-1 rounded-full">
                <FileText className="w-3.5 h-3.5" />
                Publication
              </span>
              <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-300">
                {paper.venue} · {paper.year}
              </span>
              <span className="ml-auto text-xs font-medium text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 px-2.5 py-1 rounded-full capitalize">
                {paper.status}
              </span>
            </div>

            <h3 className="font-display text-xl md:text-2xl font-bold text-zinc-900 dark:text-zinc-50 leading-snug mb-3 text-balance">
              {paper.title}
            </h3>
            <p className="text-zinc-400 dark:text-zinc-500 text-xs md:text-sm mb-5">
              {paper.authors}
            </p>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed max-w-3xl">
              {paper.abstract}
            </p>

            <Link
              href="/research"
              className="inline-flex items-center gap-1.5 text-sm text-violet-600 dark:text-violet-400 hover:text-violet-500 dark:hover:text-violet-300 mt-6 font-semibold transition-colors"
            >
              Read the paper
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </motion.div>
        ))}

        {/* Safety & policy research track */}
        <div className="mt-10">
          <h3 className="text-xs font-semibold text-zinc-400 dark:text-zinc-600 uppercase tracking-widest mb-6 flex items-center gap-3">
            <ShieldAlert className="w-3.5 h-3.5 text-violet-500" />
            <span>Applied AI Safety &amp; Policy</span>
            <span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {research.safetyWork.map((item, i) => {
              const Icon = iconMap[item.icon] || Sparkles
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex flex-col p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800/60 bg-white dark:bg-zinc-900/30 hover:border-violet-300 dark:hover:border-violet-500/30 hover:-translate-y-1 hover:shadow-xl dark:hover:shadow-violet-500/5 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/20 flex items-center justify-center mb-4">
                    <Icon className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                  </div>

                  <h4 className="font-display text-base font-bold text-zinc-900 dark:text-zinc-50 leading-snug mb-1">
                    {item.title}
                  </h4>
                  <p className="text-xs font-medium text-violet-600 dark:text-violet-400 mb-3">
                    {item.role} · {item.period}
                  </p>
                  <p className="text-zinc-500 dark:text-zinc-500 text-xs leading-relaxed mb-4 flex-1">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {item.tags.map((t, j) => (
                      <span
                        key={j}
                        className="text-[11px] font-medium text-zinc-400 dark:text-zinc-600 bg-zinc-100 dark:bg-zinc-800/50 px-2 py-0.5 rounded"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {item.pdfUrl && (
                    <a
                      href={item.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 hover:text-violet-600 dark:hover:text-violet-300 font-medium transition-colors mt-auto"
                    >
                      <FileText className="w-3 h-3" /> Read report
                    </a>
                  )}
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
