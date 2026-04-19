import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import BrandLogo from '../ui/BrandLogo'

function Navbar({ links }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/30 bg-cream/70 backdrop-blur-xl">
      <div className="container">
        <nav className="flex items-center justify-between py-4">
          <a
            href="#home"
            className="inline-flex items-center rounded-xl border border-white/70 bg-white/80 px-3 py-2 shadow-soft"
          >
            <BrandLogo className="h-9 w-auto shrink-0 drop-shadow-[0_3px_10px_rgba(47,29,24,0.12)] md:h-11" />
          </a>

          <div className="hidden items-center gap-8 lg:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-mocha transition hover:text-cocoa"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:block">
            <a
              href="#socials"
              className="inline-flex items-center rounded-full bg-espresso px-5 py-3 text-sm font-semibold text-cream transition duration-300 hover:-translate-y-0.5 hover:bg-cocoa hover:shadow-lift"
            >
              Follow Cafe
            </a>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/50 bg-white/60 text-espresso shadow-soft transition hover:bg-white lg:hidden"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-white/30 bg-cream/95 lg:hidden"
          >
            <div className="container flex flex-col gap-4 py-5">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="rounded-2xl px-4 py-3 text-sm font-semibold text-mocha transition hover:bg-white/70 hover:text-cocoa"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#socials"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center justify-center rounded-full bg-espresso px-5 py-3 text-sm font-semibold text-cream transition hover:bg-cocoa"
              >
                Follow Cafe
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
