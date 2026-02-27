"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const questions = [
  {
    q: "Czy moge wniesc wlasne jedzenie i napoje?",
    a: "Na teren wydarzenia nie mozna wnosic wlasnego alkoholu. Jedzenie i napoje bezalkoholowe sa dozwolone w niewielkich ilosciach. Na miejscu dostepna jest bogata oferta gastronomiczna.",
  },
  {
    q: "Czy wydarzenie odbywa sie mimo deszczu?",
    a: "Tak, wydarzenie odbywa sie bez wzgledu na warunki pogodowe. Rekomendujemy zabranie kurtki przeciwdeszczowej. W strefie VIP dostepne sa zadaszone miejsca.",
  },
  {
    q: "Od jakiego wieku mozna wziac udzial?",
    a: "Wstep na wydarzenie mozliwy jest od 16 roku zycia. Osoby niepelnoletnie (16-17 lat) musza posiadac pisemna zgode opiekuna prawnego.",
  },
  {
    q: "Jak moge zwrocic bilet?",
    a: "Zwrot biletu mozliwy jest do 14 dni przed wydarzeniem. Prosimy o kontakt mailowy na bilety@tnm.pl. Zwrot nastepuje w ciagu 7 dni roboczych.",
  },
  {
    q: "Czy sa udogodnienia dla osob z niepelnosprawnosciami?",
    a: "Tak, zapewniamy strefy dedykowane dla osob z niepelnosprawnosciami, wolne od barier architektonicznych, z doskonalym widokiem na scene glowna. Prosimy o wczesniejszy kontakt.",
  },
]

export function FAQ() {
  return (
    <section id="faq" className="py-24 md:py-32 border-t border-border">
      <div className="mx-auto max-w-3xl px-6">
        <p className="text-primary text-sm uppercase tracking-[0.3em] font-semibold mb-4">
          FAQ
        </p>
        <h2 className="font-[var(--font-heading)] text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-16 text-balance">
          Najczesciej zadawane pytania
        </h2>

        <Accordion type="single" collapsible className="w-full">
          {questions.map((item, idx) => (
            <AccordionItem key={idx} value={`item-${idx}`}>
              <AccordionTrigger className="text-left text-base font-semibold text-foreground hover:text-primary cursor-pointer">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
