import { Check } from "lucide-react"

const tiers = [
  {
    name: "Standard",
    price: "89",
    features: [
      "Wstep na teren wydarzenia",
      "Dostep do trzech scen",
      "Strefa gastronomiczna",
    ],
    highlight: false,
  },
  {
    name: "VIP",
    price: "199",
    features: [
      "Wszystko z pakietu Standard",
      "Strefa VIP z widokiem na scene",
      "Dedykowany bar",
      "Miejsce parkingowe VIP",
      "Pamiatki festiwalowe",
    ],
    highlight: true,
  },
  {
    name: "Grupowy (4 os.)",
    price: "299",
    features: [
      "4 bilety Standard w cenie",
      "Wspolne wejscie",
      "Rezerwacja strefy piknikowej",
    ],
    highlight: false,
  },
]

export function Tickets() {
  return (
    <section id="bilety" className="py-24 md:py-32 border-t border-border">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-primary text-sm uppercase tracking-[0.3em] font-semibold mb-4">
          Bilety
        </p>
        <h2 className="font-[var(--font-heading)] text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-16 text-balance">
          Wybierz swoj bilet
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative rounded-lg border p-8 flex flex-col ${
                tier.highlight
                  ? "border-primary bg-primary/5"
                  : "border-border bg-card"
              }`}
            >
              {tier.highlight && (
                <span className="absolute -top-3 left-6 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                  Popularny
                </span>
              )}
              <h3 className="font-[var(--font-heading)] text-xl font-bold text-foreground mb-2">
                {tier.name}
              </h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="font-[var(--font-heading)] text-4xl font-bold text-foreground">
                  {tier.price}
                </span>
                <span className="text-sm text-muted-foreground">PLN</span>
              </div>
              <ul className="flex-1 flex flex-col gap-3 mb-8">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className={`inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-semibold transition-colors ${
                  tier.highlight
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "border border-border text-foreground hover:bg-secondary"
                }`}
              >
                Kup teraz
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
