"use client"

import { ArrowDown } from "lucide-react"

export function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 relative">
      <div className="max-w-3xl">
        <p className="text-muted-foreground text-sm tracking-widest uppercase mb-4">
          Founding Engineer
        </p>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-tight text-balance">
          Simarjeet Singh
        </h1>
        <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
          Building AI-powered healthcare products at{" "}
          <span className="text-foreground">Cognera Health</span>. 
          I craft scalable systems and maintain cloud infrastructure 
          that powers mental health platforms.
        </p>
        <div className="flex items-center gap-6 mt-10">
          <a
            href="https://github.com/simarjeet-singh"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors text-sm"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/simarjeet-singh"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors text-sm"
          >
            LinkedIn
          </a>
          <a
            href="mailto:simarjeet@example.com"
            className="text-muted-foreground hover:text-foreground transition-colors text-sm"
          >
            Email
          </a>
        </div>
      </div>
      <button
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        className="absolute bottom-12 left-6 md:left-12 lg:left-24 text-muted-foreground hover:text-foreground transition-colors"
        aria-label="Scroll to about section"
      >
        <ArrowDown className="w-5 h-5 animate-bounce" />
      </button>
    </section>
  )
}
