import { Facebook, MapPinned } from 'lucide-react'
import { motion } from 'framer-motion'
import SectionHeading from '../ui/SectionHeading'

const mapsUrl =
  'https://www.google.com/maps/search/?api=1&query=Robinsons+Place+Boracay+Station+B'
const facebookSearchUrl =
  'https://www.facebook.com/search/top/?q=Cafe%20Eight%20Thirty%20830'

function Location() {
  return (
    <section id="visit-us" className="py-16 sm:py-24">
      <div className="container">
        <SectionHeading
          eyebrow="Visit Us"
          title="Find Your Next Coffee Break at Robinsons Place Boracay Station B"
          description="Easy to stop by, easy to stay awhile. Drop in for coffee, dessert, a recharge between errands, or a cozy seat while you plan the rest of your day."
        />

        <div className="mt-10 grid gap-6 sm:mt-12 sm:gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="overflow-hidden rounded-[28px] border border-white/60 bg-white/80 shadow-soft sm:rounded-[32px]"
          >
            <iframe
              title="Cafe Eight Thirty location map"
              src="https://www.google.com/maps?q=Robinsons%20Place%20Boracay%20Station%20B&z=16&output=embed"
              className="h-[300px] w-full border-0 sm:h-[360px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-[28px] border border-white/60 bg-[#f5e7d7] p-6 shadow-soft sm:rounded-[32px] sm:p-8"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-espresso text-cream">
              <MapPinned size={24} />
            </div>
            <h3 className="mt-6 text-2xl font-semibold text-cocoa">
              Robinsons Place Boracay Station B
            </h3>
            <p className="mt-4 text-sm leading-7 text-mocha/85 sm:text-base">
              Convenient for tourists, students, and remote workers who want a
              cozy stop with coffee, desserts, and a welcoming atmosphere.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 sm:gap-4">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-espresso px-5 py-3.5 text-sm font-semibold text-cream transition duration-300 hover:-translate-y-0.5 hover:bg-cocoa hover:shadow-lift"
              >
                Open Maps
              </a>
              <a
                href={facebookSearchUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-espresso/15 bg-white px-5 py-3.5 text-sm font-semibold text-espresso transition duration-300 hover:-translate-y-0.5 hover:shadow-soft"
              >
                <Facebook size={18} />
                Message on Facebook
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Location
