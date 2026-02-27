import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Countdown } from "@/components/countdown"
import { Lineup } from "@/components/lineup"
import { EventInfo } from "@/components/event-info"
import { Tickets } from "@/components/tickets"
import { FAQ } from "@/components/faq"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <Countdown />
      <Lineup />
      <Tickets />
      <EventInfo />
      <FAQ />
      <Footer />
    </main>
  )
}
