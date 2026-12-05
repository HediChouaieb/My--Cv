"use client"

import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { Reveal } from "./reveal"
import { SectionLabel } from "./section-label"
import { featured, projects, type FeaturedProject } from "./projects/data"
import { ChannelPreview } from "./projects/channel-preview"
import { BitBuilderMock, DevAgentMock } from "./projects/mockups"

function Media({ project }: { project: FeaturedProject }) {
  if (project.media === "channel" && project.channel) {
    return <ChannelPreview channel={project.channel} accentRing={project.accent.ring} />
  }
  if (project.media === "bitbuilder") return <BitBuilderMock />
  return <DevAgentMock />
}

function CaseStudy({ project, index }: { project: FeaturedProject; index: number }) {
  const flip = index % 2 === 1

  return (
    <article className="relative overflow-hidden rounded-3xl border border-[#EEEEEE] bg-card shadow-soft">
      <div className="grid lg:grid-cols-2">
        {/* Story */}
        <div className={cn("flex flex-col p-7 sm:p-10", flip && "lg:order-2")}>
          <div className="mb-6 flex items-center gap-3 text-xs">
            <span className="font-mono text-muted-foreground/50">{String(index + 1).padStart(2, "0")}</span>
            <span className="h-px w-8 bg-border" />
            <span className={cn("inline-flex items-center gap-1.5 font-medium", project.accent.text)}>
              <span className={cn("h-1.5 w-1.5 rounded-full", project.accent.dot)} />
              {project.kicker}
            </span>
          </div>

          <h3 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{project.title}</h3>
          <p className="mt-3 text-lg leading-snug text-foreground/70 sm:text-xl">{project.tagline}</p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <div>
              <div className="mb-2 font-mono text-[11px] tracking-wider text-muted-foreground/60 uppercase">
                The problem
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{project.problem}</p>
            </div>
            <div>
              <div className="mb-2 font-mono text-[11px] tracking-wider text-muted-foreground/60 uppercase">
                What I built
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{project.solution}</p>
            </div>
          </div>

          {/* Pipeline */}
          <div className="mt-8">
            <div className="mb-3 font-mono text-[11px] tracking-wider text-muted-foreground/60 uppercase">
              How it works
            </div>
            <ol className="flex flex-wrap items-center gap-2">
              {project.steps.map((step, i) => (
                <li key={step}>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#EEEEEE] bg-secondary/60 py-1 pr-3 pl-1 text-xs text-foreground/75">
                    <span
                      className={cn(
                        "flex h-5 w-5 items-center justify-center rounded-full bg-white font-mono text-[10px] shadow-soft",
                        project.accent.text,
                      )}
                    >
                      {i + 1}
                    </span>
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-auto flex flex-col gap-6 pt-8">
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span key={t} className="rounded-md bg-secondary px-2 py-1 font-mono text-[11px] text-muted-foreground">
                  {t}
                </span>
              ))}
            </div>
            {project.link && (
              <a
                href={project.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex w-fit items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-colors hover:bg-foreground/85"
              >
                {project.link.label}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </a>
            )}
          </div>
        </div>

        {/* Visual */}
        <div
          className={cn(
            "relative min-h-[360px] border-[#EEEEEE] bg-[#F7F7F8] lg:min-h-[520px]",
            flip ? "border-b lg:order-1 lg:border-r lg:border-b-0" : "border-t lg:border-t-0 lg:border-l",
          )}
        >
          <div
            className={cn(
              "pointer-events-none absolute inset-0 bg-gradient-to-br via-transparent to-transparent",
              project.accent.glow,
            )}
          />
          <div
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              backgroundImage: "radial-gradient(rgba(0,0,0,0.07) 1px, transparent 1px)",
              backgroundSize: "18px 18px",
              maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
            }}
          />
          <div className="relative h-full">
            <Media project={project} />
          </div>
        </div>
      </div>
    </article>
  )
}

export function ProjectsSection() {
  return (
    <section id="projects" className="relative scroll-mt-16 bg-background py-24 md:py-32">
      <div className="relative mx-auto max-w-6xl px-6">
        {/* Heading */}
        <div className="mb-16 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal>
              <SectionLabel index="02" label="Work" />
            </Reveal>
            <Reveal delay={80}>
              <h2 className="max-w-xl text-4xl font-bold tracking-tight text-foreground md:text-6xl">
                Things I built
                <span className="text-muted-foreground/60"> that run on their own.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={160}>
            <p className="max-w-sm text-muted-foreground">
              My recent work is mostly automation: one input goes in, and a video, a website or a whole store comes
              out. Two of these run real YouTube channels.
            </p>
          </Reveal>
        </div>

        {/* Case studies */}
        <div className="space-y-8 md:space-y-10">
          {featured.map((project, i) => (
            <Reveal key={project.slug} y={32}>
              <CaseStudy project={project} index={i} />
            </Reveal>
          ))}
        </div>

        {/* Other work */}
        <div className="mt-24 md:mt-32">
          <Reveal>
            <div className="mb-8 flex items-end justify-between gap-4">
              <h3 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                More client &amp; product work
              </h3>
              <span className="hidden font-mono text-xs text-muted-foreground/60 sm:block">
                {projects.length} live sites
              </span>
            </div>
          </Reveal>

          <div className="grid gap-px overflow-hidden rounded-3xl border border-[#EEEEEE] bg-[#EEEEEE] sm:grid-cols-2 lg:grid-cols-4">
            {projects.map((p, i) => (
              <Reveal key={p.title} delay={(i % 4) * 70} className="h-full">
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col bg-card p-6 transition-colors duration-300 hover:bg-[#FAFAFA]"
                >
                  <div className="mb-6 flex items-start justify-between">
                    <span className="font-mono text-[11px] text-muted-foreground/60">
                      {p.year} · {p.role}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                  </div>
                  <h4 className="text-lg font-semibold tracking-tight text-foreground">{p.title}</h4>
                  <p className="mt-2 mb-6 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
                  <div className="mt-auto flex flex-wrap gap-1.5">
                    {p.tech.map((t) => (
                      <span key={t} className="font-mono text-[10px] text-muted-foreground/60">
                        #{t.replace(/\s+/g, "")}
                      </span>
                    ))}
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
