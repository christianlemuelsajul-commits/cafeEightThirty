import { Coffee, MapPin, Wifi } from 'lucide-react'
import { motion } from 'framer-motion'

const heroHighlights = [
  {
    icon: Coffee,
    title: 'Handcrafted Daily',
    text: 'Espresso drinks, iced favorites, and cafe treats made for slow mornings.',
  },
  {
    icon: Wifi,
    title: 'Work-Friendly Comfort',
    text: 'Free Wi-Fi, cozy corners, and a calm atmosphere for remote work or study.',
  },
  {
    icon: MapPin,
    title: 'Easy Boracay Stop',
    text: 'Find us inside Robinsons Place Boracay Station B while you explore the island.',
  },
]

function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[calc(100svh-72px)] items-center overflow-hidden"
    >
      <div className="absolute inset-0">
        <div
          className="h-full w-full bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(120deg, rgba(47,29,24,0.84), rgba(47,29,24,0.45)), url('https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1600&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-coffee-glow opacity-80" />
      </div>

      <div className="container relative py-16 sm:py-20 lg:py-24">
        <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto flex max-w-2xl flex-col items-center text-center text-cream lg:mx-0 lg:items-start lg:text-left"
          >
            <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-cream/90 backdrop-blur sm:px-4 sm:text-xs sm:tracking-[0.28em]">
              Cozy cafe in Boracay
            </span>
            <h1 className="mt-5 font-display text-4xl leading-tight sm:mt-6 sm:text-6xl lg:text-7xl">
              Your Cozy Coffee Spot in Boracay
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-7 text-cream/85 sm:mt-6 sm:text-lg sm:leading-8">
              Enjoy handcrafted coffee, desserts, and a relaxing workspace with
              free Wi-Fi at Cafe Eight Thirty 830.
            </p>

            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4">
              <a
                href="#menu"
                className="inline-flex w-full items-center justify-center rounded-full bg-cream px-6 py-3.5 text-sm font-bold text-espresso transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-lift sm:w-auto"
              >
                View Menu
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Robinsons+Place+Boracay+Station+B"
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-cream backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:bg-white/20 sm:w-auto"
              >
                Get Directions
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="grid gap-3 sm:gap-4"
          >
            {heroHighlights.map((highlight, index) => {
              const Icon = highlight.icon

              return (
                <motion.div
                  key={highlight.title}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45, delay: 0.2 + index * 0.1 }}
                  className="rounded-[24px] border border-white/20 bg-white/12 p-4 text-cream shadow-soft backdrop-blur-xl sm:rounded-[28px] sm:p-5"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15 sm:h-12 sm:w-12">
                      <Icon size={22} />
                    </span>
                    <div>
                      <h2 className="text-base font-semibold sm:text-lg">{highlight.title}</h2>
                      <p className="mt-2 text-sm leading-6 text-cream/80">
                        {highlight.text}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero
