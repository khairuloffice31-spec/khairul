"use client"

import { motion } from "motion/react"
import { personalInfo } from "@/data/portfolio"
import SectionHeading from "@/components/ui/SectionHeading"

export default function About() {
  return (
    <section id="about" className="px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          title="About Me"
          subtitle="A quick overview of who I am and what I do."
        />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-xl border border-border bg-card p-6 sm:p-8"
        >
          <p className="leading-relaxed text-muted">{personalInfo.summary}</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-border bg-background p-4">
              <span className="text-xs font-medium uppercase tracking-wider text-accent">
                Current Role
              </span>
              <p className="mt-1 font-medium">Junior Network Engineer</p>
              <p className="text-sm text-muted">Race Online Limited</p>
            </div>
            <div className="rounded-lg border border-border bg-background p-4">
              <span className="text-xs font-medium uppercase tracking-wider text-accent">
                Education
              </span>
              <p className="mt-1 font-medium">B.Sc. in CSE</p>
              <p className="text-sm text-muted">Northern University Bangladesh</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
