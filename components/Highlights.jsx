'use client'

import { motion } from 'framer-motion'
import {
  FileText,
  Sparkles,
  Shield,
  Award,
  FlaskConical,
  Globe,
  Trophy,
  Rocket,
} from 'lucide-react'
import { highlights } from '@/data/content'

const iconMap = {
  FileText,
  Sparkles,
  Shield,
  Award,
  FlaskConical,
  Globe,
  Trophy,
  Rocket,
}

const containerVariants = {
  animate: { transition: { staggerChildren: 0.06 } },
}

const cardVariants = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Highlights() {
  return (
    <section id="highlights" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16"
        >
          <p className="text-violet-600 dark:text-violet-400 text-sm font-medium tracking-widest uppercase mb-3">
            Credentials
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-zinc-50">
            Highlights
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {highlights.map((item, i) => {
            const Icon = iconMap[item.icon] || Sparkles
            return (
              <motion.div
                key={i}
                variants={cardVariants}
                className="group relative p-5 rounded-xl border border-zinc-200 dark:border-zinc-800/60 bg-white dark:bg-zinc-900/30 hover:bg-zinc-50 dark:hover:bg-zinc-900/60 hover:border-violet-300 dark:hover:border-violet-500/30 transition-all duration-300 cursor-default"
              >
                {/* Subtle glow on hover */}
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: 'radial-gradient(ellipse at top left, rgba(139,92,246,0.04) 0%, transparent 60%)',
                  }}
                />

                {/* Icon */}
                <div className="w-9 h-9 rounded-lg bg-violet-50 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/20 flex items-center justify-center mb-4 group-hover:bg-violet-100 dark:group-hover:bg-violet-500/20 transition-colors">
                  <Icon className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                </div>

                <p className="text-zinc-900 dark:text-zinc-100 font-semibold text-sm leading-snug mb-2">
                  {item.title}
                </p>
                <p className="text-zinc-500 dark:text-zinc-500 text-xs leading-relaxed">
                  {item.context}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
