'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { research } from '@/data/content'

export default function ResearchSection() {
  return (
    <section id="research" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-end justify-between mb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-violet-600 dark:text-violet-400 text-sm font-medium tracking-widest uppercase mb-3">
              Published Research
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-zinc-50">
              Papers & Writing
            </h2>
          </motion.div>

          <Link
            href="/research"
            className="hidden md:inline-flex items-center gap-1.5 text-sm text-zinc-400 dark:text-zinc-500 hover:text-violet-600 dark:hover:text-violet-400 transition-colors mb-1"
          >
            Read papers
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="max-w-3xl space-y-4">
          {research.papers.map((paper, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800/60 bg-white dark:bg-zinc-900/30 hover:border-zinc-300 dark:hover:border-zinc-700/60 transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-violet-600 dark:text-violet-400 mb-2">
                    {paper.venue} · {paper.year}
                  </p>
                  <h3 className="text-zinc-900 dark:text-zinc-100 font-semibold text-sm md:text-base leading-snug mb-1 text-balance">
                    {paper.title}
                  </h3>
                  <p className="text-zinc-400 dark:text-zinc-600 text-xs">{paper.authors}</p>
                </div>
                <span className="flex-shrink-0 text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 px-2.5 py-1 rounded-full capitalize">
                  {paper.status}
                </span>
              </div>
              {paper.pdfPath && (
                <Link
                  href="/research"
                  className="inline-flex items-center gap-1.5 text-sm text-violet-600 dark:text-violet-400 hover:text-violet-500 dark:hover:text-violet-300 mt-4 font-medium transition-colors"
                >
                  Read paper →
                </Link>
              )}
            </motion.div>
          ))}
        </div>

        <div className="mt-6 md:hidden">
          <Link
            href="/research"
            className="inline-flex items-center gap-1.5 text-sm text-zinc-400 dark:text-zinc-500 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
          >
            Read papers
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
