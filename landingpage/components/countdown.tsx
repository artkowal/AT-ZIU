"use client"

import { useEffect, useState } from "react"

function getTimeRemaining() {
  const target = new Date("2026-07-12T14:00:00+02:00").getTime()
  const now = Date.now()
  const diff = Math.max(0, target - now)

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

export function Countdown() {
  const [time, setTime] = useState(getTimeRemaining)

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getTimeRemaining())
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const blocks = [
    { value: time.days, label: "Dni" },
    { value: time.hours, label: "Godzin" },
    { value: time.minutes, label: "Minut" },
    { value: time.seconds, label: "Sekund" },
  ]

  return (
    <section className="py-20 border-t border-border">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <p className="text-primary text-sm uppercase tracking-[0.3em] font-semibold mb-10">
          Do wydarzenia pozostalo
        </p>
        <div className="flex justify-center gap-4 md:gap-8">
          {blocks.map((block) => (
            <div key={block.label} className="flex flex-col items-center">
              <span className="font-[var(--font-heading)] text-4xl md:text-6xl lg:text-7xl font-bold text-foreground tabular-nums">
                {String(block.value).padStart(2, "0")}
              </span>
              <span className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">
                {block.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
