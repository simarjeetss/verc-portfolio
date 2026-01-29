export function About() {
  const skills = [
    "Python",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "FastAPI",
    "Spring Boot",
    "Azure",
    "AWS",
    "PostgreSQL",
    "MongoDB",
    "LangChain",
    "RAG Systems",
  ]

  return (
    <section id="about" className="py-32 px-6 md:px-12 lg:px-24 border-t border-border">
      <div className="max-w-4xl">
        <p className="text-muted-foreground text-sm tracking-widest uppercase mb-4">
          About
        </p>
        <h2 className="text-2xl md:text-3xl font-light tracking-tight mb-8">
          Engineer focused on building products that matter.
        </h2>
        <div className="space-y-4 text-muted-foreground leading-relaxed">
          <p>
            I&apos;m a founding engineer at Cognera Health, where I develop the core product 
            and maintain cloud infrastructure for mental health platforms. My work spans 
            building RAG systems with Azure AI, migrating platforms to scalable container 
            architectures, and collaborating with clinical advisors to translate complex 
            healthcare logic into production-ready AI workflows.
          </p>
          <p>
            Previously, I&apos;ve built multi-agent orchestration platforms, real-time IoT 
            data pipelines for wind turbines, and optimized backend systems at scale. I enjoy 
            working at the intersection of AI and infrastructure, creating systems that are 
            both intelligent and reliable.
          </p>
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
