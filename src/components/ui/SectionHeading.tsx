interface SectionHeadingProps {
  title: string
  subtitle?: string
}

export default function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-12">
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      <div className="mt-2 h-1 w-16 rounded-full bg-accent" />
      {subtitle && (
        <p className="mt-4 text-lg text-muted max-w-2xl">{subtitle}</p>
      )}
    </div>
  )
}
