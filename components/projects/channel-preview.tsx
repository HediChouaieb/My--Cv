"use client"

import { useState } from "react"
import { ArrowUpRight, Play, Youtube } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Channel } from "./data"

export function ChannelPreview({ channel, accentRing }: { channel: Channel; accentRing: string }) {
  const [playing, setPlaying] = useState<string | null>(null)

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 px-6 pt-6 text-xs text-muted-foreground">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
        </span>
        {channel.note}
      </div>

      {/* Three phones, the middle one in front */}
      <div className="relative flex flex-1 items-center justify-center gap-3 px-2 pt-4 pb-6 sm:gap-4">
        {channel.shorts.map((short, i) => {
          const isCenter = i === 1
          const isPlaying = playing === short.id
          return (
            <div
              key={short.id}
              className={cn(
                "relative shrink-0 overflow-hidden rounded-[1.6rem] border border-white/10 bg-black shadow-xl shadow-black/20 ring-1 transition-all duration-500",
                accentRing,
                isCenter
                  ? "z-10 w-[38%] max-w-[210px]"
                  : "w-[29%] max-w-[160px] opacity-70 hover:opacity-100",
                !isCenter && i === 0 && "-rotate-3 translate-y-3",
                !isCenter && i === 2 && "rotate-3 translate-y-3",
              )}
            >
              <div className="relative aspect-[9/16]">
                {isPlaying ? (
                  <iframe
                    className="absolute inset-0 h-full w-full"
                    src={`https://www.youtube-nocookie.com/embed/${short.id}?autoplay=1&playsinline=1&rel=0&modestbranding=1`}
                    title={short.title}
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setPlaying(short.id)}
                    className="group/short absolute inset-0 block h-full w-full text-left"
                    aria-label={`Play ${short.title}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`https://i.ytimg.com/vi/${short.id}/oar2.jpg`}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover/short:scale-105"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/30" />
                    <span className="absolute top-3 left-3 rounded-full bg-black/50 px-2 py-0.5 text-[10px] font-medium tracking-wide text-white/80 backdrop-blur">
                      SHORTS
                    </span>
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-black shadow-lg transition-transform duration-300 group-hover/short:scale-110">
                        <Play className="ml-0.5 h-4 w-4 fill-current" />
                      </span>
                    </span>
                    <span className="absolute right-3 bottom-3 left-3 text-[11px] leading-snug font-medium text-white/90 sm:text-xs">
                      {short.title}
                    </span>
                  </button>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Channel badge */}
      <a
        href={channel.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group/ch mx-4 mb-4 flex items-center gap-3 rounded-2xl border border-[#EEEEEE] bg-white/80 p-3 shadow-soft backdrop-blur transition-colors hover:bg-white sm:mx-6 sm:mb-6"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={channel.avatar} alt="" className="h-11 w-11 rounded-full border border-[#EEEEEE] object-cover" />
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-semibold text-foreground">{channel.name}</div>
          <div className="truncate text-xs text-muted-foreground">{channel.handle}</div>
        </div>
        <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-[#FF0033] px-3 py-1.5 text-xs font-semibold text-white">
          <Youtube className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Watch</span>
          <ArrowUpRight className="h-3 w-3 transition-transform group-hover/ch:translate-x-0.5 group-hover/ch:-translate-y-0.5" />
        </span>
      </a>
    </div>
  )
}
