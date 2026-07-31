'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github, FileText, Star } from 'lucide-react'
import Link from 'next/link'
import { projects } from '@/data/content'

const statusColors = {
  active:
    'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/20',
  published:
    'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10 border-blue-200 dark:border-blue-500/20',
  research:
    'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/20',
}

const containerVariants = {
  animate: { transition: { staggerChildren: 0.07 } },
}

const cardVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured)
  const others = projects.filter((p) => !p.featured)

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16"
        >
          <p className="text-violet-600 dark:text-violet-400 text-sm font-medium tracking-widest uppercase mb-3">
            Work
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
            Things I've <span className="text-gradient">built</span>
          </h2>
        </motion.div>

        {/* Featured, 2-col large cards */}
        <div className="mb-5">
          <h3 className="text-xs font-semibold text-zinc-400 dark:text-zinc-600 uppercase tracking-widest mb-6 flex items-center gap-3">
            <Star className="w-3.5 h-3.5 text-violet-500" />
            <span>Featured</span>
            <span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
          </h3>

          <motion.div
            variants={containerVariants}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            {featured.map((project, i) => (
              <motion.div
                key={i}
                variants={cardVariants}
                className="group relative p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800/60 bg-white dark:bg-zinc-900/40 hover:bg-zinc-50 dark:hover:bg-zinc-900/70 hover:border-violet-300 dark:hover:border-violet-500/30 hover:shadow-2xl dark:hover:shadow-violet-500/10 transition-all duration-300 hover:-translate-y-1 flex flex-col overflow-hidden"
              >
                {/* gradient accent bar */}
                <span className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pop opacity-70 group-hover:opacity-100 transition-opacity" />

                <div className="flex items-start justify-between gap-3 mb-5">
                  {project.badge && (
                    <span className="inline-block text-xs font-semibold text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/20 px-2.5 py-1 rounded-full">
                      {project.badge}
                    </span>
                  )}
                  <span className={`ml-auto inline-block text-xs font-medium border px-2.5 py-1 rounded-full capitalize ${statusColors[project.status] || ''}`}>
                    {project.status}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-3">
                  {project.title}
                </h3>

                <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed mb-6 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, j) => (
                    <span key={j} className="text-xs text-zinc-500 dark:text-zinc-500 bg-zinc-100 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/50 px-2.5 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 flex-wrap">
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-violet-600 dark:text-violet-400 hover:text-violet-500 dark:hover:text-violet-300 font-medium transition-colors">
                      View project <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-100 font-medium transition-colors">
                      <Github className="w-3.5 h-3.5" /> GitHub
                    </a>
                  )}
                  {project.pdfUrl && (
                    <a href={project.pdfUrl} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-100 font-medium transition-colors">
                      <FileText className="w-3.5 h-3.5" /> Report
                    </a>
                  )}
                  {!project.link && !project.githubUrl && !project.pdfUrl && (
                    <span className="text-sm text-zinc-300 dark:text-zinc-700">Link coming soon</span>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Others, 3-col smaller cards */}
        <div className="mt-10">
          <h3 className="text-xs font-semibold text-zinc-400 dark:text-zinc-600 uppercase tracking-widest mb-6 flex items-center gap-3">
            <span>Open Source &amp; Safety Tools</span>
            <span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
          </h3>

          <motion.div
            variants={containerVariants}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {others.map((project, i) => (
              <motion.div
                key={i}
                variants={cardVariants}
                className="group p-5 rounded-xl border border-zinc-200 dark:border-zinc-800/60 bg-white dark:bg-zinc-900/20 hover:bg-zinc-50 dark:hover:bg-zinc-900/50 hover:border-zinc-300 dark:hover:border-zinc-700/60 transition-all duration-300 flex flex-col"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 leading-snug">
                    {project.title}
                    {project.isCapstone && (
                      <span className="ml-2 text-xs font-normal text-violet-500 dark:text-violet-400">Capstone</span>
                    )}
                  </h3>
                  <span className={`flex-shrink-0 text-xs font-medium border px-2 py-0.5 rounded-full capitalize ${statusColors[project.status] || ''}`}>
                    {project.status}
                  </span>
                </div>

                <p className="text-zinc-500 dark:text-zinc-500 text-xs leading-relaxed mb-4 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags.map((tag, j) => (
                    <span key={j} className="text-xs text-zinc-400 dark:text-zinc-600 bg-zinc-100 dark:bg-zinc-800/50 px-2 py-0.5 rounded">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 mt-auto flex-wrap">
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-violet-600 dark:text-violet-400 hover:text-violet-500 font-medium transition-colors">
                      View <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-zinc-400 dark:text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-200 font-medium transition-colors">
                      <Github className="w-3 h-3" /> GitHub
                    </a>
                  )}
                  {project.pdfUrl && (
                    <a href={project.pdfUrl} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-zinc-400 dark:text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-200 font-medium transition-colors">
                      <FileText className="w-3 h-3" /> Report
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  )
}
