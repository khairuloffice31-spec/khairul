"use client"

import { motion } from "motion/react"
import { personalInfo } from "@/data/portfolio"
import SectionHeading from "@/components/ui/SectionHeading"

export default function Contact() {
  return (
    <section id="contact" className="px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          title="Contact"
          subtitle="Let's connect. Reach out for opportunities or collaboration."
        />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-xl border border-border bg-card p-8 text-center"
        >
          <p className="text-muted">
            Feel free to email me or connect on LinkedIn and GitHub.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <a
              href={personalInfo.social.email}
              className="rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-background transition-opacity hover:opacity-90"
            >
              Email Me
            </a>
            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-border px-6 py-2.5 text-sm font-medium text-muted transition-colors hover:border-accent hover:text-foreground"
            >
              LinkedIn
            </a>
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-border px-6 py-2.5 text-sm font-medium text-muted transition-colors hover:border-accent hover:text-foreground"
            >
              GitHub
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
