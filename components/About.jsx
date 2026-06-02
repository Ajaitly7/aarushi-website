'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import {
  FileText,
  Shield,
  Award,
  FlaskConical,
  Globe,
  Rocket,
  Sparkles,
} from 'lucide-react'
import { about, highlights } from '@/data/content'

const iconMap = { FileText, Shield, Award, FlaskConical, Globe, Rocket, Sparkles }

const containerVariants = {
  animate: { transition: { staggerChildren: 0.07 } },
}

const itemVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left: photo + Who I am */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Photo */}
            <div className="mb-7">
              <div className="w-20 h-20 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-700/60 shadow-sm">
                <Image
                  src="/photo.jpg"
                  alt="Aarushi Jaitly"
                  width={80}
                  height={80}
                  className="w-full h-full object-cover object-top"
                  priority
                />
              </div>
            </div>

            <p className="text-violet-600 dark:text-violet-400 text-sm font-medium tracking-widest uppercase mb-3">
              About
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-zinc-50 mb-8">
              Who I am
            </h2>
            <div className="space-y-5">
              {about.paragraphs.map((para, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="text-base md:text-lg text-zinc-500 dark:text-zinc-400 leading-relaxed"
                >
                  {para}
                </motion.p>
              ))}
            </div>
          </motion.div>

          {/* Right: Highlights grid */}
          <motion.div
            variants={containerVariants}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-3"
          >
            {highlights.map((item, i) => {
              const Icon = iconMap[item.icon] || Sparkles
              return (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800/60 bg-white dark:bg-zinc-900/30 hover:border-violet-300 dark:hover:border-violet-500/30 hover:bg-zinc-50 dark:hover:bg-zinc-900/60 transition-all duration-200 cursor-default"
                >
                  <div className="w-8 h-8 rounded-lg bg-violet-50 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/20 flex items-center justify-center mb-3">
                    <Icon className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
                  </div>
                  <p className="text-zinc-900 dark:text-zinc-100 font-semibold text-xs leading-snug mb-1">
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
      </div>
    </section>
  )
}
