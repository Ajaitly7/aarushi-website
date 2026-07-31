'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { hero, marqueeItems } from '@/data/content'
import HeroBackground from '@/components/HeroBackground'

function RotatingRole({ roles }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % roles.length), 2600)
    return () => clearInterval(t)
  }, [roles.length])

  return (
    <span className="relative inline-block align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={i}
          initial={{ opacity: 0, y: '0.5em' }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: '-0.5em' }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block text-gradient font-semibold"
        >
          {roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden grain"
    >
      {/* Interactive neural-node canvas */}
      <div className="absolute inset-0 -z-10">
        <HeroBackground />
      </div>

      {/* Ambient glow orbs */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div
          className="absolute top-[-160px] right-[-100px] w-[680px] h-[680px] rounded-full opacity-25 dark:opacity-30 animate-orb1"
          style={{
            background: 'radial-gradient(circle at center, #8b5cf6 0%, transparent 65%)',
            filter: 'blur(90px)',
          }}
        />
        <div
          className="absolute bottom-[-140px] left-[-90px] w-[520px] h-[520px] rounded-full opacity-20 dark:opacity-25 animate-orb2"
          style={{
            background: 'radial-gradient(circle at center, #d946ef 0%, transparent 65%)',
            filter: 'blur(100px)',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative max-w-5xl mx-auto px-6 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Availability pill */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="inline-flex items-center gap-2 mb-8 px-3.5 py-1.5 rounded-full border border-zinc-300/70 dark:border-zinc-700/70 bg-white/50 dark:bg-white/5 backdrop-blur-sm text-xs font-medium text-zinc-600 dark:text-zinc-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-pop opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-pop" />
            </span>
            AI Safety · Policy · Product
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-[104px] font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 leading-[0.95] mb-6"
          >
            {hero.name}
          </motion.h1>

          {/* Rotating role line */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="font-display text-2xl md:text-3xl lg:text-4xl text-zinc-500 dark:text-zinc-400 mb-6 leading-tight"
          >
            <RotatingRole roles={hero.roles} />
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-base md:text-lg text-zinc-500 dark:text-zinc-400 mb-10 max-w-xl mx-auto leading-relaxed"
          >
            {hero.description}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex items-center justify-center gap-3 flex-wrap"
          >
            {hero.ctas.map((cta, i) =>
              cta.primary ? (
                <a
                  key={i}
                  href={cta.href}
                  className="group inline-flex items-center gap-2 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 hover:shadow-xl hover:shadow-violet-500/20 hover:-translate-y-0.5"
                >
                  {cta.label}
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </a>
              ) : (
                <a
                  key={i}
                  href={cta.href}
                  className="inline-flex items-center gap-2 border border-zinc-300 dark:border-zinc-700 hover:border-violet-400 dark:hover:border-violet-500/50 text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-zinc-100 px-6 py-3 rounded-xl font-medium text-sm transition-all duration-200 hover:-translate-y-0.5"
                >
                  {cta.label}
                </a>
              )
            )}
          </motion.div>
        </motion.div>
      </div>

      {/* Credential marquee */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.7 }}
        className="absolute bottom-10 left-0 right-0 overflow-hidden mask-fade-x"
      >
        <div className="flex w-max animate-marquee whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="flex items-center text-sm font-medium text-zinc-400 dark:text-zinc-600">
              <span className="px-6">{item}</span>
              <span className="text-pop">✦</span>
            </span>
          ))}
        </div>
      </motion.div>

      {/* Fade to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white dark:from-ink to-transparent -z-0 pointer-events-none" />
    </section>
  )
}
