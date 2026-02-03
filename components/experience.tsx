const experiences = [
  {
    company: "Cognera Health",
    role: "Founding Engineer",
    location: "United States",
    period: "June 2025 - Present",
    highlights: [
      "Developed a RAG system using Azure AI Search and proprietary multimodal data to power AI-assistant features across HealScript and HealConnect, Cognera's provider and patient-facing mental-health platforms.",
      "Built and integrated a custom RAG pipeline using optimized embeddings, retrieval tuning, and domain-specific system prompts, replacing standard Azure LLM responses and significantly improving clinical note accuracy.",
      "Migrated the entire platform from Azure App Service to self-managed VMSS-based containers, cutting cloud spend by 25% and eliminating serverless cold-start latency.",
    ],
  },
  {
    company: "RAAY",
    role: "Software Engineering Intern",
    location: "United States",
    period: "April 2025 - May 2025",
    highlights: [
      "Contributed to the development of multi-agent orchestration platform (Node.js/Express.js) where specialized agents handled research, extraction, summarization, and outreach tasks.",
      "Integrated E2B's sandboxed execution environment into the tooling layer to securely process sensitive client data.",
    ],
  },
  {
    company: "WinSun Green",
    role: "Software Engineer",
    location: "India",
    period: "January 2023 - December 2023",
    highlights: [
      "Built a data pipeline for a fleet of 120+ wind turbines using Azure IoT Hub and Azure Event Hubs for ingestion and streaming, with Spring Boot services performing backend processing and analytics.",
      "Implemented an Azure Redis-based caching layer to support real-time KPIs, reducing dashboard data-access latency.",
    ],
  },
  {
    company: "Cactus Communications",
    role: "Software Engineering Intern",
    location: "India",
    period: "May 2022 - August 2022",
    highlights: [
      "Developed RESTful APIs using Java Spring Boot for ingestion and search of academic publications, supporting advanced queries by keywords, authors, and filters.",
      "Optimized MongoDB operations through indexing & query optimization, improving query performance and data retrieval speed.",
    ],
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-32 px-6 md:px-12 lg:px-24 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <p className="text-muted-foreground text-sm tracking-widest uppercase mb-4">
          Experience
        </p>
        <h2 className="text-2xl md:text-3xl font-light tracking-tight mb-16">
          Where I&apos;ve worked
        </h2>
        <div className="space-y-16 max-w-4xl">
          {experiences.map((exp, index) => (
            <div key={index} className="group">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-lg font-medium">{exp.company}</h3>
                  <p className="text-muted-foreground">{exp.role}</p>
                </div>
                <div className="text-sm text-muted-foreground md:text-right">
                  <p>{exp.period}</p>
                  <p>{exp.location}</p>
                </div>
              </div>
              <ul className="space-y-3">
                {exp.highlights.map((highlight, i) => (
                  <li key={i} className="text-muted-foreground text-sm leading-relaxed pl-4 border-l border-border">
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
