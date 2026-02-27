import { MapPin, Clock, Train, CarFront, Utensils, ShieldCheck } from "lucide-react"

const details = [
  {
    icon: MapPin,
    title: "Lokalizacja",
    description: "Rynek Tarnowski, 33-100 Tarnow. Scena glowna usytuowana przy Ratuszu.",
  },
  {
    icon: Clock,
    title: "Godziny",
    description: "Otwarcie bram o 14:00. Koncerty od 15:00 do polnocy. Zamkniecie terenu o 01:00.",
  },
  {
    icon: Train,
    title: "Dojazd",
    description: "Dojazd PKP do stacji Tarnow (10 min pieszo). Autobusy miejskie linie 2, 5, 9.",
  },
  {
    icon: CarFront,
    title: "Parking",
    description: "Bezplatny parking przy ul. Krakowskiej (500 miejsc). Park & Ride czynny do 02:00.",
  },
  {
    icon: Utensils,
    title: "Strefa gastronomiczna",
    description: "Food trucki i lokalne restauracje. Strefa VIP z dedykowanym barem i widokiem na scene.",
  },
  {
    icon: ShieldCheck,
    title: "Bezpieczenstwo",
    description: "Profesjonalna ochrona, punkt medyczny, strefa chill-out. Wstep od 16 lat.",
  },
]

export function EventInfo() {
  return (
    <section id="info" className="py-24 md:py-32 border-t border-border">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-primary text-sm uppercase tracking-[0.3em] font-semibold mb-4">
          Praktyczne informacje
        </p>
        <h2 className="font-[var(--font-heading)] text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-16 text-balance">
          Wszystko, co musisz wiedziec
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {details.map((item) => (
            <div
              key={item.title}
              className="group rounded-lg border border-border bg-card p-8 hover:border-primary/50 transition-colors"
            >
              <item.icon className="h-6 w-6 text-primary mb-5" />
              <h3 className="font-[var(--font-heading)] text-lg font-bold text-card-foreground mb-3">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
