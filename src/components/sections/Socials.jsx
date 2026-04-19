import { motion } from 'framer-motion'
import SectionHeading from '../ui/SectionHeading'

function Socials({ links, highlights }) {
  return (
    <section id="socials" className="py-16 sm:py-24">
      <div className="container">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <SectionHeading
              eyebrow="Social Media"
              title="Stay Connected Through Social Media"
              description="Give visitors a faster, more mobile-friendly way to discover updates, message the cafe, and share their Boracay coffee moments."
            />

            <div className="mt-8 grid gap-4">
              {highlights.map((item) => {
                const Icon = item.icon

                return (
                  <div
                    key={item.title}
                    className="rounded-[28px] border border-white/60 bg-[#f5e7d7] p-5 shadow-soft"
                  >
                    <div className="flex items-start gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-espresso text-cream">
                        <Icon size={20} />
                      </span>
                      <div>
                        <p className="text-base font-semibold text-cocoa">{item.title}</p>
                        <p className="mt-2 text-sm leading-7 text-mocha/80">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
            {links.map((link, index) => {
              const Icon = link.icon

              return (
                <motion.a
                  key={link.title}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="group flex h-full flex-col rounded-[24px] border border-white/70 bg-white/80 p-5 shadow-soft transition duration-300 hover:-translate-y-2 hover:shadow-lift sm:rounded-[28px] sm:p-6"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-oat text-mocha transition duration-300 group-hover:bg-espresso group-hover:text-cream">
                    <Icon size={24} />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold text-cocoa">{link.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-mocha/80">
                    {link.description}
                  </p>
                  <span className="mt-6 inline-flex items-center justify-center rounded-full bg-espresso px-4 py-3 text-sm font-semibold text-cream transition duration-300 group-hover:bg-cocoa">
                    {link.cta}
                  </span>
                </motion.a>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Socials
