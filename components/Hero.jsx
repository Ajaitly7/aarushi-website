'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { hero } from '@/data/content'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated background — dark mode only */}
      <div className="absolute inset-0 -z-10 hidden dark:block">
        {/* Dot grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle, rgba(139,92,246,0.12) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />
        {/* Orb 1 */}
        <div
          className="absolute top-[-150px] right-[-100px] w-[700px] h-[700px] rounded-full opacity-25 animate-orb1"
          style={{
            background:
              'radial-gradient(circle at center, #8b5cf6 0%, transparent 65%)',
            filter: 'blur(80px)',
          }}
        />
        {/* Orb 2 */}
        <div
          className="absolute bottom-[-120px] left-[-80px] w-[500px] h-[500px] rounded-full opacity-15 animate-orb2"
          style={{
            background:
              'radial-gradient(circle at center, #6366f1 0%, transparent 65%)',
            filter: 'blur(100px)',
          }}
        />
      </div>

      {/* Light mode subtle grid */}
      <div
        className="absolute inset-0 -z-10 dark:hidden"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(139,92,246,0.06) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Label */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-violet-600 dark:text-violet-400 text-sm font-medium tracking-widest uppercase mb-8"
          >
            AI Safety · Policy · Product
          </motion.p>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="text-6xl sm:text-7xl md:text-8xl lg:text-[96px] font-black tracking-tight text-zinc-900 dark:text-zinc-50 leading-none mb-6"
          >
            {hero.name}
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="text-xl md:text-2xl text-zinc-500 dark:text-zinc-400 mb-4 max-w-2xl mx-auto font-medium"
          >
            {hero.tagline}
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="text-base md:text-lg text-zinc-400 dark:text-zinc-500 mb-12 max-w-lg mx-auto leading-relaxed"
          >
            {hero.description}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center gap-3 flex-wrap"
          >
            {hero.ctas.map((cta, i) =>
              cta.primary ? (
                <a
                  key={i}
                  href={cta.href}
                  className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white px-6 py-3 rounded-xl font-medium text-sm transition-all duration-200 hover:shadow-lg hover:shadow-violet-500/30 hover:-translate-y-0.5"
                >
                  {cta.label}
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              ) : (
                <a
                  key={i}
                  href={cta.href}
                  className="inline-flex items-center gap-2 border border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-600 text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-zinc-100 px-6 py-3 rounded-xl font-medium text-sm transition-all duration-200 hover:-translate-y-0.5"
                >
                  {cta.label}
                </a>
              )
            )}
          </motion.div>
        </motion.div>
      </div>

      {/* Fade to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white dark:from-zinc-950 to-transparent" />
    </section>
  )
}
