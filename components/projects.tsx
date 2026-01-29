import { ArrowUpRight } from "lucide-react"

const projects = [
  {
    title: "FlavorBlend",
    description:
      "AI-powered recipe generator using Llama 3 and Stable Diffusion. Generates culturally blended recipes from 190+ cuisines with RAG-based culinary assistant.",
    tech: ["Python", "FastAPI", "React", "Llama 3", "Stable Diffusion", "LangChain", "Supabase"],
    award: "Winner: Best AI Application (Cloudflare) & Coca-Cola Scholarship – CrimsonCode Hackathon 2025",
    link: "#",
  },
  {
    title: "Phishing Detection Pipeline",
    description:
      "End-to-end ML pipeline to detect phishing websites using 10+ engineered features across 11,000+ samples. Automated data validation, model training, and deployment.",
    tech: ["Python", "scikit-learn", "MongoDB", "AWS", "MLflow", "Docker", "GitHub Actions"],
    link: "#",
  },
  {
    title: "Music Recommendation System",
    description:
      "Hybrid music recommender using KMeans clustering and cosine similarity, trained on 160K+ songs with audio features. Integrated with Spotify API for real-time recommendations.",
    tech: ["Python", "scikit-learn", "Spotipy", "Matplotlib"],
    link: "#",
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-32 px-6 md:px-12 lg:px-24 border-t border-border">
      <div className="max-w-4xl">
        <p className="text-muted-foreground text-sm tracking-widest uppercase mb-4">
          Projects
        </p>
        <h2 className="text-2xl md:text-3xl font-light tracking-tight mb-16">
          Selected work
        </h2>
        <div className="space-y-16">
          {projects.map((project, index) => (
            <article key={index} className="group">
              <div className="flex items-start justify-between gap-4 mb-3">
                <h3 className="text-xl font-medium group-hover:text-muted-foreground transition-colors">
                  {project.title}
                </h3>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors shrink-0"
                  aria-label={`View ${project.title} project`}
                >
                  <ArrowUpRight className="w-5 h-5" />
                </a>
              </div>
              {project.award && (
                <p className="text-sm text-foreground/80 mb-3 font-medium">
                  {project.award}
                </p>
              )}
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 text-xs text-muted-foreground bg-secondary rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
