"use client"

import { ArrowUpRight, Trophy, Github } from "lucide-react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { describe } from "node:test"

const projects = [
  {
    title: "FlavorBlend",
    description:
      "AI-powered recipe generator using Llama 3 and Stable Diffusion. Generates culturally blended recipes from 190+ cuisines with RAG-based culinary assistant.",
    tech: ["Python", "FastAPI", "React", "Llama 3", "Stable Diffusion", "LangChain", "Supabase"],
    award: "Winner: Best AI Application (Cloudflare) & Coca-Cola Scholarship – CrimsonCode Hackathon 2025",
    link: "#",
    github: "#",
    gradient: "from-orange-500/20 via-red-500/10 to-yellow-500/20",
  },
  {
    title: "Personal Spotify Analysis",
    description: "An interactive project that turns personal Spotify listening history into network-based visualizations of artists, playlists, and listening patterns using R and graph analytics. It showcases techniques like centrality, community detection, signed networks, and temporal analysis to reveal hidden structure in an individual’s music tastes.",
    link: "https://spotify.simarjeet.dev",
    tech: ["R", "igraph", "ggplot2", "Spotify API"],
    github: "https://github.com/simarjeetss/personal-spotify-analysis",
    gradient: "from-purple-500/20 via-fuchsia-500/10 to-pink-500/20",
  },
  {
    title: "Phishing Detection Pipeline",
    description:
      "End-to-end ML pipeline to detect phishing websites using 10+ engineered features across 11,000+ samples. Automated data validation, model training, and deployment.",
    tech: ["Python", "scikit-learn", "MongoDB", "AWS", "MLflow", "Docker", "GitHub Actions"],
    link: "#",
    github: "https://github.com/simarjeetss/network-security-pipeline",
    gradient: "from-blue-500/20 via-cyan-500/10 to-teal-500/20",
  },
  {
    title: "Music Recommendation System",
    description:
      "Hybrid music recommender using KMeans clustering and cosine similarity, trained on 160K+ songs with audio features. Integrated with Spotify API for real-time recommendations.",
    tech: ["Python", "scikit-learn", "Spotipy", "Matplotlib"],
    link: "#",
    github: "https://github.com/simarjeetss/music-recommendation-system",
    gradient: "from-green-500/20 via-emerald-500/10 to-lime-500/20",
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-32 px-6 md:px-12 lg:px-24 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <p className="text-muted-foreground text-sm tracking-widest uppercase mb-4">
            Projects
          </p>
          <h2 className="text-2xl md:text-3xl font-light tracking-tight">
            Selected work
          </h2>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-2 md:-ml-4">
            {projects.map((project, index) => (
              <CarouselItem key={index} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/2">
                <Card className={`h-full bg-gradient-to-br ${project.gradient} border-border/50 hover:border-border transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 group`}>
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-xl font-semibold group-hover:text-primary transition-colors">
                        {project.title}
                      </CardTitle>
                      <div className="flex gap-1">
                        {project.github && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-foreground"
                            asChild
                          >
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`View ${project.title} on GitHub`}
                            >
                              <Github className="h-4 w-4" />
                            </a>
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-foreground"
                          asChild
                        >
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View ${project.title} project`}
                          >
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        </Button>
                      </div>
                    </div>
                    {project.award && (
                      <div className="flex items-start gap-2 mt-2 p-2 rounded-md bg-yellow-500/10 border border-yellow-500/20">
                        <Trophy className="h-4 w-4 text-yellow-500 shrink-0 mt-0.5" />
                        <p className="text-xs text-yellow-200/80 font-medium leading-relaxed">
                          {project.award}
                        </p>
                      </div>
                    )}
                  </CardHeader>
                  <CardContent className="pb-4">
                    <CardDescription className="text-sm leading-relaxed text-muted-foreground">
                      {project.description}
                    </CardDescription>
                  </CardContent>
                  <CardFooter className="pt-0">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="text-xs font-normal bg-background/50 hover:bg-background/80 transition-colors"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardFooter>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex items-center justify-center gap-2 mt-8">
            <CarouselPrevious className="static translate-y-0 bg-background/50 hover:bg-background border-border" />
            <CarouselNext className="static translate-y-0 bg-background/50 hover:bg-background border-border" />
          </div>
        </Carousel>
      </div>
    </section>
  )
}
