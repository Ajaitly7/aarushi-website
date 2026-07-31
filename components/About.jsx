'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import {
  FileText,
  Shield,
  ShieldAlert,
  Award,
  FlaskConical,
  Globe,
  Rocket,
  Scale,
  Sparkles,
} from 'lucide-react'
import { about, highlights } from '@/data/content'

const iconMap = { FileText, Shield, ShieldAlert, Award, FlaskConical, Globe, Rocket, Scale, Sparkles }

const containerVariants = {
  animate: { transition: { staggerChildren: 0.07 } },
}

const itemVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-16 items-start">

          {/* Left: bigger, creative photo */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto lg:mx-0 max-w-xs w-full"
          >
            {/* gradient glow behind */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-violet-500/30 via-fuchsia-500/20 to-pop/20 blur-2xl rounded-[2rem] opacity-70" />

            {/* gradient frame */}
            <div className="relative rounded-[1.75rem] p-[3px] bg-gradient-to-tr from-violet-500 via-fuchsia-500 to-pop shadow-2xl">
              <div className="rounded-[1.6rem] overflow-hidden bg-white dark:bg-zinc-950">
                <Image
                  src="/photo.jpg"
                  alt="Aarushi Jaitly"
                  width={520}
                  height={620}
                  className="w-full h-auto object-cover object-top aspect-[4/5]"
                  priority
                />
              </div>
            </div>

          </motion.div>

          {/* Right: creative intro + credentials */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-violet-600 dark:text-violet-400 text-sm font-medium tracking-widest uppercase mb-4">
              About
            </p>

            <h2 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 leading-[1.05] mb-1">
              {about.greeting}
            </h2>
            <p className="font-display text-3xl md:text-4xl font-extrabold tracking-tight text-gradient leading-[1.1] mb-6">
              {about.headline}
            </p>

            <div className="space-y-4 max-w-xl">
              {about.paragraphs.map((para, i) => (
                <p
                  key={i}
                  className="text-base md:text-lg text-zinc-500 dark:text-zinc-400 leading-relaxed"
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Credentials */}
            <div className="mt-10">
              <div className="flex items-center gap-3 mb-5">
                <span className="text-xs font-semibold text-zinc-400 dark:text-zinc-600 uppercase tracking-widest">
                  {about.receiptsLabel}
                </span>
                <span className="text-pop">↓</span>
                <span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
              </div>

              <motion.div
                variants={containerVariants}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-3"
              >
                {highlights.map((item, i) => {
                  const Icon = iconMap[item.icon] || Sparkles
                  return (
                    <motion.div
                      key={i}
                      variants={itemVariants}
                      className="flex gap-3 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800/60 bg-white dark:bg-zinc-900/30 hover:border-violet-300 dark:hover:border-violet-500/30 hover:bg-zinc-50 dark:hover:bg-zinc-900/60 transition-all duration-200 cursor-default"
                    >
                      <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-violet-50 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/20 flex items-center justify-center">
                        <Icon className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
                      </div>
                      <div>
                        <p className="text-zinc-900 dark:text-zinc-100 font-semibold text-xs leading-snug mb-0.5">
                          {item.title}
                        </p>
                        <p className="text-zinc-500 dark:text-zinc-500 text-xs leading-relaxed">
                          {item.context}
                        </p>
                      </div>
                    </motion.div>
                  )
                })}
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
