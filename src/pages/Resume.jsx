import React, { useState } from 'react'
import { resumeUrl } from '../data/resume'

const Resume = () => {
  const [isLoaded, setIsLoaded] = useState(false)

  return (
    <section id="resume" className="py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h2 style={{ color: 'var(--text-primary)' }} className="text-center text-3xl font-bold md:text-4xl">
          My Resume
        </h2>
        <p style={{ color: 'var(--text-secondary)' }} className="mx-auto mt-4 max-w-2xl text-center leading-7">
          Explore my experience, skills, and projects in my latest resume.
        </p>

        <div
          style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}
          className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-3xl border p-3 shadow-lg sm:p-5"
        >
          <div
            style={{ backgroundColor: 'var(--bg-tertiary)' }}
            className="relative min-h-[480px] overflow-hidden rounded-2xl"
          >
            {!isLoaded && (
              <div
                role="status"
                aria-live="polite"
                style={{ color: 'var(--text-secondary)' }}
                className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 p-6 text-center"
              >
                <svg className="h-10 w-10 animate-pulse" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M7 3.75h7l5 5v11.5H7a2 2 0 0 1-2-2v-12a2.5 2.5 0 0 1 2-2.5Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <path d="M14 4v5h5M8 14h8M8 17h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <span>Loading resume preview…</span>
              </div>
            )}
            <iframe
              src={resumeUrl}
              title="Resume PDF preview"
              onLoad={() => setIsLoaded(true)}
              className="relative block h-[min(85vh,1100px)] min-h-[480px] w-full"
            />
          </div>

          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <a
              href={resumeUrl}
              target="_blank"
              rel="noreferrer"
              style={{ backgroundColor: 'var(--button-bg)' }}
              className="inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:opacity-90 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
            >
              View Full Resume
            </a>
            <a
              href={resumeUrl}
              download
              style={{ borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
              className="inline-flex items-center justify-center rounded-full border px-6 py-3 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 hover:bg-[var(--bg-tertiary)] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
            >
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Resume
