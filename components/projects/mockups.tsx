"use client"

import { useEffect, useState } from "react"
import { Check, Globe, Loader2, MapPin, MessageCircle, Search, Star } from "lucide-react"
import { cn } from "@/lib/utils"

function useCycle(length: number, ms: number) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % length), ms)
    return () => clearInterval(t)
  }, [length, ms])
  return i
}

function WindowChrome({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111113] shadow-2xl shadow-black/60">
      <div className="flex h-9 items-center gap-1.5 border-b border-white/5 bg-white/[0.03] px-4">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]/80" />
        <span className="ml-3 font-mono text-[11px] text-white/35">{title}</span>
      </div>
      {children}
    </div>
  )
}

/* ---------------- BitBuilder ---------------- */

const businesses = [
  { name: "Boulangerie El Medina", rating: "4.8", area: "Sfax Medina" },
  { name: "Atelier Couture Nour", rating: "4.6", area: "Route Tunis" },
  { name: "Café Les Palmiers", rating: "4.5", area: "Sakiet Ezzit" },
]

const files = ["app/page.tsx", "components/hero.tsx", "components/menu.tsx", "app/order/page.tsx"]

export function BitBuilderMock() {
  const step = useCycle(4, 2600)
  const stages = ["Search", "Select", "Generate", "Live"]

  return (
    <div className="flex h-full items-center p-5 sm:p-8">
      <WindowChrome title="BitBuilder">
        <div className="grid grid-cols-[92px_1fr] sm:grid-cols-[120px_1fr]">
          {/* Sidebar with stages */}
          <div className="space-y-1 border-r border-white/5 p-3">
            {stages.map((s, i) => (
              <div
                key={s}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-2 py-1.5 text-[11px] transition-colors duration-300 sm:text-xs",
                  i === step ? "bg-amber-400/15 text-amber-200" : i < step ? "text-white/50" : "text-white/25",
                )}
              >
                <span
                  className={cn(
                    "flex h-4 w-4 items-center justify-center rounded-full border text-[9px]",
                    i < step ? "border-amber-400/50 bg-amber-400/20" : "border-white/15",
                  )}
                >
                  {i < step ? <Check className="h-2.5 w-2.5" /> : i + 1}
                </span>
                {s}
              </div>
            ))}
          </div>

          {/* Content */}
          <div className="relative h-[230px] p-4 sm:h-[250px]">
            {step <= 1 && (
              <div key="search" className="animate-fade-in space-y-3">
                <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-white/70">
                  <Search className="h-3.5 w-3.5 text-white/40" />
                  bakery, tailor, café in Sfax
                </div>
                {businesses.map((b, i) => (
                  <div
                    key={b.name}
                    className={cn(
                      "flex items-center gap-3 rounded-lg border px-3 py-2 transition-all duration-500",
                      step === 1 && i === 0
                        ? "border-amber-400/40 bg-amber-400/10"
                        : "border-white/5 bg-white/[0.02]",
                    )}
                  >
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-amber-300/70" />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-xs font-medium text-white/85">{b.name}</div>
                      <div className="text-[10px] text-white/35">{b.area} · no website</div>
                    </div>
                    <span className="flex items-center gap-0.5 text-[10px] text-white/50">
                      <Star className="h-2.5 w-2.5 fill-amber-300 text-amber-300" />
                      {b.rating}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {step === 2 && (
              <div key="gen" className="animate-fade-in space-y-2 font-mono text-[11px]">
                <div className="mb-3 flex items-center gap-2 text-amber-200">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Writing Boulangerie El Medina…
                </div>
                {files.map((f, i) => (
                  <div
                    key={f}
                    className="flex items-center gap-2 text-white/55 opacity-0 animate-fade-in"
                    style={{ animationDelay: `${i * 380}ms` }}
                  >
                    <Check className="h-3 w-3 text-emerald-400" />
                    {f}
                  </div>
                ))}
                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/5">
                  <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-amber-400 to-orange-400" />
                </div>
                <div className="text-white/30">next build · fixing 1 type error · retry ok</div>
              </div>
            )}

            {step === 3 && (
              <div key="live" className="animate-fade-in">
                <div className="mb-3 flex items-center gap-2 rounded-lg border border-emerald-400/20 bg-emerald-400/10 px-3 py-2 text-xs text-emerald-200">
                  <Globe className="h-3.5 w-3.5" />
                  boulangerie-el-medina.vercel.app
                </div>
                <div className="overflow-hidden rounded-lg border border-white/10 bg-[#F6EFE6]">
                  <div className="flex items-center justify-between px-3 py-2">
                    <span className="text-[11px] font-bold text-[#5B3A1E]">El Medina</span>
                    <span className="rounded-full bg-[#5B3A1E] px-2 py-0.5 text-[9px] text-white">Order</span>
                  </div>
                  <div className="px-3 pb-3">
                    <div className="text-sm leading-tight font-bold text-[#3B2410]">Fresh bread, every morning.</div>
                    <div className="mt-2 grid grid-cols-3 gap-1.5">
                      {["bg-[#E8C9A0]", "bg-[#D9A877]", "bg-[#C58B5A]"].map((c) => (
                        <div key={c} className={cn("aspect-square rounded", c)} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </WindowChrome>
    </div>
  )
}

/* ---------------- DevAgent ---------------- */

const tiles = [
  "from-rose-300 to-orange-200",
  "from-sky-300 to-indigo-200",
  "from-amber-200 to-rose-200",
  "from-emerald-200 to-teal-300",
  "from-fuchsia-200 to-pink-300",
  "from-slate-300 to-zinc-200",
]

export function DevAgentMock() {
  const phase = useCycle(2, 3200)

  return (
    <div className="flex h-full items-center justify-center gap-3 p-5 sm:gap-5 sm:p-8">
      {/* Instagram page */}
      <div className="w-[42%] max-w-[200px] overflow-hidden rounded-2xl border border-white/10 bg-[#111113] p-3 shadow-2xl shadow-black/60">
        <div className="mb-3 flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-amber-400 via-pink-500 to-purple-600 p-[2px]">
            <div className="h-full w-full rounded-full bg-[#111113]" />
          </div>
          <div>
            <div className="text-[11px] font-semibold text-white/85">ma_boutique</div>
            <div className="text-[9px] text-white/35">WhatsApp in bio</div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-1">
          {tiles.map((t, i) => (
            <div
              key={t}
              className={cn(
                "aspect-square rounded-sm bg-gradient-to-br transition-all duration-700",
                t,
                phase === 0 ? "opacity-100" : "opacity-40",
              )}
              style={{ transitionDelay: `${i * 60}ms` }}
            />
          ))}
        </div>
      </div>

      {/* Flow */}
      <div className="flex flex-col items-center gap-1.5">
        <div className="relative h-px w-10 overflow-hidden bg-white/10 sm:w-16">
          <span className="absolute inset-y-0 w-1/2 animate-[slide_1.6s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-lime-300 to-transparent" />
        </div>
        <span className="font-mono text-[9px] tracking-wider text-lime-300/70">BUILD</span>
      </div>

      {/* Generated store */}
      <div className="w-[46%] max-w-[230px] overflow-hidden rounded-2xl border border-white/10 bg-white shadow-2xl shadow-black/60">
        <div className="flex items-center justify-between border-b border-black/5 px-3 py-2">
          <span className="text-[11px] font-bold text-black">Ma Boutique</span>
          <span className="hidden text-[9px] text-black/40 sm:inline">Shop · About</span>
        </div>
        <div className="grid grid-cols-2 gap-2 p-2.5">
          {tiles.slice(0, 4).map((t, i) => (
            <div
              key={t}
              className={cn("transition-all duration-500", phase === 1 ? "opacity-100 translate-y-0" : "opacity-30 translate-y-1")}
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <div className={cn("aspect-[4/3] rounded-md bg-gradient-to-br", t)} />
              <div className="mt-1 flex items-center justify-between">
                <span className="text-[9px] font-medium text-black/70">{["Robe", "Sac", "Foulard", "Bijou"][i]}</span>
                <span className="text-[9px] font-semibold text-black">{[59, 45, 25, 30][i]} DT</span>
              </div>
              <div className="mt-1 flex items-center justify-center gap-1 rounded bg-[#25D366] py-0.5 text-[8px] font-semibold text-white">
                <MessageCircle className="h-2.5 w-2.5" />
                Acheter
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
