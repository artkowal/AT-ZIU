export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div>
            <a href="#" className="font-[var(--font-heading)] text-lg font-bold tracking-tight text-foreground">
              TNM<span className="text-primary">26</span>
            </a>
            <p className="mt-2 text-sm text-muted-foreground max-w-sm leading-relaxed">
              Tarnowska Noc Muzyki 2026. Wydarzenie organizowane przez Urzad Miasta Tarnowa we wspolpracy z lokalnymi instytucjami kultury.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-8 sm:gap-16">
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Wydarzenie</p>
              <ul className="flex flex-col gap-2">
                <li><a href="#lineup" className="text-sm text-foreground hover:text-primary transition-colors">Artysci</a></li>
                <li><a href="#info" className="text-sm text-foreground hover:text-primary transition-colors">Informacje</a></li>
                <li><a href="#bilety" className="text-sm text-foreground hover:text-primary transition-colors">Bilety</a></li>
                <li><a href="#faq" className="text-sm text-foreground hover:text-primary transition-colors">FAQ</a></li>
              </ul>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Kontakt</p>
              <ul className="flex flex-col gap-2">
                <li><span className="text-sm text-foreground">info@tnm.pl</span></li>
                <li><span className="text-sm text-foreground">+48 14 688 00 00</span></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            {'2026 Tarnowska Noc Muzyki. Wszelkie prawa zastrzezone.'}
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Regulamin</a>
            <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Polityka prywatnosci</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
