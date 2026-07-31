import Link from 'next/link'
import { ArrowLeft, ExternalLink, Download, FileText } from 'lucide-react'
import { research, siteConfig } from '@/data/content'

export const metadata = {
  title: `Published Research · ${siteConfig.name}`,
  description: 'Published papers, essays, and research notes by Aarushi Jaitly.',
}

export default function ResearchPage() {
  return (
    <main className="min-h-screen pt-32 pb-24">
      <div className="max-w-3xl mx-auto px-6">
        {/* Back */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-violet-600 dark:hover:text-violet-400 transition-colors mb-12"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back home
        </Link>

        {/* Header */}
        <div className="mb-16">
          <p className="text-violet-600 dark:text-violet-400 text-sm font-medium tracking-widest uppercase mb-3">
            Published Research
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
            Papers & Writing
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 text-lg leading-relaxed">
            Peer-reviewed research, essays, and thinking-in-public.
          </p>
        </div>

        {/* Papers */}
        <section className="mb-16">
          <h2 className="text-xs font-semibold text-zinc-400 dark:text-zinc-600 uppercase tracking-widest mb-8 flex items-center gap-4">
            <span>Peer-reviewed Papers</span>
            <span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
          </h2>

          <div className="space-y-10">
            {research.papers.map((paper, i) => (
              <div key={i}>
                {/* Paper metadata card */}
                <div className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800/60 bg-zinc-50 dark:bg-zinc-900/30 mb-4">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h3 className="text-zinc-900 dark:text-zinc-100 font-semibold leading-snug text-balance text-lg">
                      {paper.title}
                    </h3>
                    <span className="flex-shrink-0 text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 px-2.5 py-1 rounded-full capitalize">
                      {paper.status}
                    </span>
                  </div>

                  <p className="text-sm font-medium text-violet-600 dark:text-violet-400 mb-1">
                    {paper.venue} · {paper.year}
                  </p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-500 mb-4">{paper.authors}</p>

                  <p className="text-sm text-zinc-500 dark:text-zinc-500 leading-relaxed mb-5">
                    {paper.abstract}
                  </p>

                  <div className="flex items-center gap-4 flex-wrap">
                    {paper.link && (
                      <a
                        href={paper.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-violet-600 dark:text-violet-400 hover:text-violet-500 dark:hover:text-violet-300 font-medium transition-colors"
                      >
                        Publisher link
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    {paper.pdfPath && (
                      <a
                        href={paper.pdfPath}
                        download
                        className="inline-flex items-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 font-medium transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Download PDF
                      </a>
                    )}
                  </div>
                </div>

                {/* Inline PDF viewer */}
                {paper.pdfPath ? (
                  <div className="rounded-xl border border-zinc-200 dark:border-zinc-800/60 overflow-hidden bg-zinc-50 dark:bg-zinc-900/20">
                    <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-200 dark:border-zinc-800/60 bg-white dark:bg-zinc-900/50">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-violet-500" />
                        <span className="text-sm text-zinc-600 dark:text-zinc-400 font-medium">
                          Full Paper
                        </span>
                      </div>
                      <a
                        href={paper.pdfPath}
                        download
                        className="text-xs text-zinc-400 dark:text-zinc-600 hover:text-violet-600 dark:hover:text-violet-400 transition-colors flex items-center gap-1"
                      >
                        <Download className="w-3 h-3" />
                        Download
                      </a>
                    </div>
                    <iframe
                      src={paper.pdfPath}
                      className="w-full"
                      style={{ height: '780px' }}
                      title={paper.title}
                    />
                  </div>
                ) : (
                  <div className="p-8 rounded-xl border border-dashed border-zinc-200 dark:border-zinc-800/60 text-center bg-zinc-50/50 dark:bg-zinc-900/10">
                    <FileText className="w-8 h-8 text-zinc-300 dark:text-zinc-700 mx-auto mb-3" />
                    <p className="text-zinc-400 dark:text-zinc-600 text-sm font-medium">
                      PDF available once published
                    </p>
                    <p className="text-zinc-300 dark:text-zinc-700 text-xs mt-1">
                      Drop your PDF at{' '}
                      <code className="font-mono bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded">
                        public/papers/ieee-ichi-2026.pdf
                      </code>{' '}
                      and set <code className="font-mono bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded">pdfPath</code> in{' '}
                      <code className="font-mono bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded">
                        data/content.js
                      </code>
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Essays */}
        <section>
          <h2 className="text-xs font-semibold text-zinc-400 dark:text-zinc-600 uppercase tracking-widest mb-8 flex items-center gap-4">
            <span>Essays</span>
            <span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
          </h2>

          {research.essays.length === 0 ? (
            <div className="p-10 rounded-xl border border-dashed border-zinc-200 dark:border-zinc-800/60 text-center">
              <p className="text-zinc-400 dark:text-zinc-600 text-sm">Essays coming soon.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {research.essays.map((essay, i) => (
                <div
                  key={i}
                  className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800/60 bg-zinc-50 dark:bg-zinc-900/30"
                >
                  <h3 className="text-zinc-900 dark:text-zinc-100 font-semibold mb-1">
                    {essay.title}
                  </h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-500">{essay.date}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
