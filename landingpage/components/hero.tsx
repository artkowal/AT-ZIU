import { CalendarDays, MapPin, ArrowDown } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-end pb-16 md:pb-24 overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/hero-concert.jpg')" }}
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/20" />

      <div className="relative z-10 mx-auto max-w-7xl w-full px-6">
        <p className="text-primary text-sm uppercase tracking-[0.3em] font-semibold mb-4">
          12 lipca 2026
        </p>
        <h1 className="font-[var(--font-heading)] text-5xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tight text-foreground text-balance max-w-4xl">
          Tarnowska Noc Muzyki
        </h1>
        <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
          Jedna noc. Trzy sceny. Najlepsi artysci polskiej sceny muzycznej w samym sercu historycznego Tarnowa.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <a
            href="#bilety"
            className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-4 text-base font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Kup bilet
          </a>
          <a
            href="#lineup"
            className="inline-flex items-center justify-center rounded-md border border-border px-8 py-4 text-base font-semibold text-foreground hover:bg-secondary transition-colors"
          >
            Zobacz program
          </a>
        </div>

        <div className="mt-14 flex flex-col sm:flex-row gap-6 sm:gap-12 text-sm text-muted-foreground uppercase tracking-widest">
          <div className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-primary" />
            <span>12 lipca 2026, sobota</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-primary" />
            <span>Rynek, Tarnow</span>
          </div>
        </div>

        <div className="mt-16 flex justify-center">
          <a href="#lineup" aria-label="Przewin w dol" className="animate-bounce text-muted-foreground hover:text-foreground transition-colors">
            <ArrowDown className="h-6 w-6" />
          </a>
        </div>
      </div>
    </section>
  )
}
