import BrandLogo from '../ui/BrandLogo'

const currentYear = new Date().getFullYear()

function Footer({ links, socialLinks }) {
  return (
    <footer className="bg-cocoa text-cream">
      <div className="container py-12 sm:py-14">
        <div className="grid gap-8 sm:gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr]">
          <div>
            <div className="flex flex-col items-start gap-4 sm:flex-row">
              <div className="inline-flex rounded-xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-sm">
                <BrandLogo className="h-10 w-auto shrink-0 opacity-100 sm:h-11" inverted />
              </div>
              <div className="sm:pt-2">
                <p className="font-display text-xl sm:text-2xl">Cafe Eight Thirty 830</p>
                <p className="text-sm text-cream/70">
                  Cozy coffee, desserts, and workspace comfort in Boracay
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-7 text-cream/75">
              A premium but welcoming coffee stop for tourists, remote workers,
              coffee lovers, and students exploring Robinsons Place Boracay.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cream/60">
              Quick links
            </p>
            <div className="mt-4 flex flex-col gap-3">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-cream/80 transition hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cream/60">
              Socials
            </p>
            <div className="mt-4 flex flex-col gap-3">
              {socialLinks.slice(0, 3).map((link) => (
                <a
                  key={link.title}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-cream/80 transition hover:text-white"
                >
                  {link.title}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cream/60">
              Opening hours
            </p>
            <div className="mt-4 space-y-3 text-sm text-cream/80">
              <p>Daily hours placeholder</p>
              <p>Updated schedule coming soon</p>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-sm text-cream/60">
          <p>
            (c) {currentYear} Cafe Eight Thirty 830. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
