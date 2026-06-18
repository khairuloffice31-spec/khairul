"use client"

import { motion } from "motion/react"
import { projects } from "@/data/portfolio"
import SectionHeading from "@/components/ui/SectionHeading"

export default function Projects() {
  return (
    <section id="projects" className="px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          title="Projects"
          subtitle="Networking projects I have designed and implemented."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group rounded-xl border border-border bg-card p-5 transition-colors hover:border-accent/50"
            >
              <h3 className="font-semibold">{project.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-accent/10 px-2.5 py-0.5 text-[11px] font-medium text-accent"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
