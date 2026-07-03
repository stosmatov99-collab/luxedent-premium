export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <p className="font-serif text-3xl tracking-tight">LuxeDent</p>
            <p className="mt-4 max-w-xs leading-relaxed text-muted-foreground">
              Dentistry elevated to an art form. A sanctuary for your smile in
              the heart of Zurich.
            </p>
          </div>

          <nav aria-label="Clinic links">
            <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
              Clinic
            </p>
            <ul className="mt-4 flex flex-col gap-3">
              <li>
                <a
                  href="#services"
                  className="text-foreground transition-colors hover:text-accent"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#technology"
                  className="text-foreground transition-colors hover:text-accent"
                >
                  Technology
                </a>
              </li>
              <li>
                <a
                  href="#doctors"
                  className="text-foreground transition-colors hover:text-accent"
                >
                  Doctors
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Patient links">
            <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
              Patients
            </p>
            <ul className="mt-4 flex flex-col gap-3">
              <li>
                <a
                  href="#testimonials"
                  className="text-foreground transition-colors hover:text-accent"
                >
                  Stories
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="text-foreground transition-colors hover:text-accent"
                >
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="#appointment"
                  className="text-foreground transition-colors hover:text-accent"
                >
                  Book a visit
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
              Visit
            </p>
            <address className="mt-4 flex flex-col gap-3 not-italic text-foreground">
              <span>Bahnhofstrasse 21</span>
              <span>8001 Zurich, Switzerland</span>
              <a
                href="tel:+41440000000"
                className="transition-colors hover:text-accent"
              >
                +41 44 000 00 00
              </a>
            </address>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-sm text-muted-foreground md:flex-row">
          <p>© 2026 LuxeDent. All rights reserved.</p>
          <p>Mon–Fri 8:00–19:00 · Sat 9:00–14:00</p>
        </div>
      </div>
    </footer>
  )
}
