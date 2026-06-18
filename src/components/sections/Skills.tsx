"use client"

import { motion } from "motion/react"
import { skills } from "@/data/portfolio"
import SectionHeading from "@/components/ui/SectionHeading"

const categoryColors: Record<string, string> = {
  "Networking Fundamentals": "border-blue-500/30 bg-blue-500/10 text-blue-400",
  Networking: "border-cyan-500/30 bg-cyan-500/10 text-cyan-400",
  "Network Services": "border-green-500/30 bg-green-500/10 text-green-400",
  Security: "border-red-500/30 bg-red-500/10 text-red-400",
  Tools: "border-purple-500/30 bg-purple-500/10 text-purple-400",
}

export default function Skills() {
  return (
    <section id="skills" className="px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          title="Skills"
          subtitle="Core networking competencies I work with daily."
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="rounded-lg border border-border bg-card p-4 transition-colors hover:border-accent/50"
            >
              <div className="flex items-center justify-between">
                <span className="font-medium">{skill.name}</span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${categoryColors[skill.category] || "border-border text-muted"}`}
                >
                  {skill.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
