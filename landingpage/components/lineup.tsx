import { Music } from "lucide-react"

const artists = [
  {
    name: "Kwiat Jabloni",
    role: "Headliner",
    time: "22:00",
    stage: "Scena Glowna",
  },
  {
    name: "Dawid Podsiadlo",
    role: "Headliner",
    time: "20:00",
    stage: "Scena Glowna",
  },
  {
    name: "Mrozu",
    role: "Special Guest",
    time: "18:30",
    stage: "Scena Glowna",
  },
  {
    name: "Sanah",
    role: "Special Guest",
    time: "17:00",
    stage: "Scena Zachodnia",
  },
  {
    name: "Taco Hemingway",
    role: "Performer",
    time: "16:00",
    stage: "Scena Zachodnia",
  },
  {
    name: "Daria Zawialow",
    role: "Performer",
    time: "15:00",
    stage: "Scena Akustyczna",
  },
]

export function Lineup() {
  return (
    <section id="lineup" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-center gap-3 mb-4">
          <Music className="h-5 w-5 text-primary" />
          <p className="text-primary text-sm uppercase tracking-[0.3em] font-semibold">
            Line-up
          </p>
        </div>
        <h2 className="font-[var(--font-heading)] text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-16 text-balance">
          Artysci
        </h2>

        <div className="flex flex-col divide-y divide-border">
          {artists.map((artist) => (
            <div
              key={artist.name}
              className="group flex flex-col md:flex-row md:items-center justify-between py-6 md:py-8 gap-4 hover:bg-secondary/50 px-4 -mx-4 rounded-md transition-colors"
            >
              <div className="flex items-baseline gap-6">
                <span className="text-sm text-primary font-mono tracking-wider w-16 shrink-0">
                  {artist.time}
                </span>
                <h3 className="font-[var(--font-heading)] text-2xl md:text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {artist.name}
                </h3>
              </div>
              <div className="flex items-center gap-6 md:gap-8 ml-22 md:ml-0">
                <span className="text-xs uppercase tracking-widest text-muted-foreground border border-border rounded-full px-3 py-1">
                  {artist.role}
                </span>
                <span className="text-sm text-muted-foreground">
                  {artist.stage}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
