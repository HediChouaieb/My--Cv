"use client"

import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { Reveal } from "./reveal"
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
    <article className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02]">
      <div className="grid lg:grid-cols-2">
        {/* Story */}
        <div className={cn("flex flex-col p-7 sm:p-10", flip && "lg:order-2")}>
          <div className="mb-6 flex items-center gap-3 text-xs">
            <span className="font-mono text-white/30">{String(index + 1).padStart(2, "0")}</span>
            <span className="h-px w-8 bg-white/15" />
            <span className={cn("inline-flex items-center gap-1.5 font-medium", project.accent.text)}>
              <span className={cn("h-1.5 w-1.5 rounded-full", project.accent.dot)} />
              {project.kicker}
            </span>
          </div>

          <h3 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{project.title}</h3>
          <p className="mt-3 text-lg leading-snug text-white/70 sm:text-xl">{project.tagline}</p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <div>
              <div className="mb-2 font-mono text-[11px] tracking-wider text-white/35 uppercase">The problem</div>
              <p className="text-sm leading-relaxed text-white/55">{project.problem}</p>
            </div>
            <div>
              <div className="mb-2 font-mono text-[11px] tracking-wider text-white/35 uppercase">What I built</div>
              <p className="text-sm leading-relaxed text-white/55">{project.solution}</p>
            </div>
          </div>

          {/* Pipeline */}
          <div className="mt-8">
            <div className="mb-3 font-mono text-[11px] tracking-wider text-white/35 uppercase">How it works</div>
            <ol className="flex flex-wrap items-center gap-2">
              {project.steps.map((step, i) => (
                <li key={step}>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] py-1 pr-3 pl-1 text-xs text-white/75">
                    <span
                      className={cn(
                        "flex h-5 w-5 items-center justify-center rounded-full bg-white/[0.06] font-mono text-[10px]",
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

          <div className="mt-auto pt-8">
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span key={t} className="rounded-md bg-white/[0.05] px-2 py-1 font-mono text-[11px] text-white/45">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Visual */}
        <div
          className={cn(
            "relative min-h-[360px] border-white/[0.06] lg:min-h-[520px]",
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
            className="pointer-events-none absolute inset-0 opacity-[0.35]"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)",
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
    <section id="projects" className="relative scroll-mt-16 overflow-hidden bg-[#09090B] py-24 text-white md:py-32">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[480px]"
        style={{
          background: "radial-gradient(ellipse 60% 60% at 50% 0%, rgba(255,255,255,0.07), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Heading */}
        <div className="mb-16 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal>
              <div className="mb-5 flex items-center gap-3">
                <span className="font-mono text-xs text-white/30">02</span>
                <span className="h-px w-10 bg-white/15" />
                <span className="text-sm font-medium text-white/50">Work</span>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="max-w-xl text-4xl font-bold tracking-tight md:text-6xl">
                Things I built
                <span className="text-white/35"> that run on their own.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={160}>
            <p className="max-w-sm text-white/50">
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
              <h3 className="text-2xl font-bold tracking-tight md:text-3xl">More client &amp; product work</h3>
              <span className="hidden font-mono text-xs text-white/30 sm:block">{projects.length} live sites</span>
            </div>
          </Reveal>

          <div className="grid gap-px overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
            {projects.map((p, i) => (
              <Reveal key={p.title} delay={(i % 4) * 70} className="h-full">
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col bg-[#09090B] p-6 transition-colors duration-300 hover:bg-[#111114]"
                >
                  <div className="mb-6 flex items-start justify-between">
                    <span className="font-mono text-[11px] text-white/30">
                      {p.year} · {p.role}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-white/25 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                  </div>
                  <h4 className="text-lg font-semibold tracking-tight text-white">{p.title}</h4>
                  <p className="mt-2 mb-6 text-sm leading-relaxed text-white/45">{p.description}</p>
                  <div className="mt-auto flex flex-wrap gap-1.5">
                    {p.tech.map((t) => (
                      <span key={t} className="font-mono text-[10px] text-white/35">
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
