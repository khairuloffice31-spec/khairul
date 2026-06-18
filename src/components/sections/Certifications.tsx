"use client"

import { motion } from "motion/react"
import { certifications } from "@/data/portfolio"
import SectionHeading from "@/components/ui/SectionHeading"

export default function Certifications() {
  return (
    <section id="certifications" className="px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          title="Certifications"
          subtitle="Professional certifications and coursework."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="rounded-lg border border-border bg-card p-4 transition-colors hover:border-accent/50"
            >
              <p className="text-sm font-semibold">{cert.name}</p>
              <p className="mt-1 text-xs text-muted">{cert.issuer}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
