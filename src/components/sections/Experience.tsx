"use client"

import { motion } from "motion/react"
import { experience } from "@/data/portfolio"
import SectionHeading from "@/components/ui/SectionHeading"

export default function Experience() {
  return (
    <section id="experience" className="px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          title="Experience"
          subtitle="Where I currently work and what I do."
        />
        <div className="relative">
          <div className="absolute left-4 top-0 h-full w-px bg-border" />
          {experience.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative ml-12 pb-12 last:pb-0"
            >
              <div className="absolute -left-[3.15rem] top-1 h-3 w-3 rounded-full border-2 border-accent bg-background" />
              <div className="rounded-xl border border-border bg-card p-6">
                <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold">{exp.role}</h3>
                    <p className="text-sm text-accent">{exp.company}</p>
                  </div>
                  <span className="text-sm text-muted">{exp.duration}</span>
                </div>
                <ul className="space-y-2">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/60" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
