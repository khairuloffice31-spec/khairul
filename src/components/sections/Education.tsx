"use client"

import { motion } from "motion/react"
import { education } from "@/data/portfolio"
import SectionHeading from "@/components/ui/SectionHeading"

export default function Education() {
  return (
    <section id="education" className="px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl">
        <SectionHeading title="Education" subtitle="My academic background." />
        {education.map((edu, index) => (
          <motion.div
            key={edu.institution}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="rounded-xl border border-border bg-card p-6"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h3 className="text-lg font-semibold">{edu.degree}</h3>
                <p className="text-sm text-accent">{edu.institution}</p>
              </div>
              <span className="text-sm text-muted">{edu.duration}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
