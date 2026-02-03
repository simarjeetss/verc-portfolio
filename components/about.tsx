export function About() {
  const skills = [
    "Python",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "FastAPI",
    "containers",
    "Docker",
    "Azure",
    "PostgreSQL",
    "Supabase",
    "MongoDB",
    "LangChain",
    "RAG Systems",
  ]

  return (
    <section id="about" className="py-32 px-6 md:px-12 lg:px-24 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <p className="text-muted-foreground text-sm tracking-widest uppercase mb-4">
          About
        </p>
        <h2 className="text-2xl md:text-3xl font-light tracking-tight mb-8">
          engineer with a "figuring out" mindset
        </h2>
        <div className="space-y-4 text-muted-foreground leading-relaxed max-w-4xl">
          <ul className="list-disc pl-6 space-y-2">
            <li>founding engineer at Cognera Health</li>
            <li>developed the core features of our product</li>
            <li>maintain scalable cloud infrastructure</li>
            <li>build RAG systems with Azure AI</li>
            <li>migrate platforms to container architectures</li>
            <li>collaborate with clinical advisors to turn healthcare logic into production AI workflows</li>
          </ul>
        </div>
        <div className="mt-12">
          <p className="text-sm text-muted-foreground mb-4">Technologies I work with</p>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 text-xs text-muted-foreground border border-border rounded-full hover:text-foreground hover:border-muted-foreground transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
