import { CheckCircle2 } from 'lucide-react'
import { motion } from 'framer-motion'
import SectionHeading from '../ui/SectionHeading'

function Experience({ points }) {
  return (
    <section className="bg-[#efe1d1] py-16 sm:py-24">
      <div className="container">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="relative overflow-hidden rounded-[28px] shadow-lift sm:rounded-[32px]"
          >
            <img
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80"
              alt="Cafe interior"
              className="h-[340px] w-full object-cover sm:h-[420px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cocoa/55 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 rounded-[22px] border border-white/20 bg-white/15 p-4 text-cream backdrop-blur-xl sm:bottom-6 sm:left-6 sm:right-6 sm:rounded-[24px] sm:p-5">
              <p className="text-[11px] uppercase tracking-[0.22em] text-cream/80 sm:text-sm sm:tracking-[0.28em]">
                Inside the cafe
              </p>
              <p className="mt-2 text-base font-semibold sm:text-lg">
                Warm light, inviting seats, and a calm pause from the bustle.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
          >
            <SectionHeading
              eyebrow="Experience"
              title="A Premium Yet Welcoming Space to Recharge"
              description="Whether you need a quick coffee break, a comfortable workspace, or a quiet place to relax between Boracay plans, Cafe Eight Thirty 830 offers a cozy environment that fits the moment."
            />

            <div className="mt-8 space-y-3 sm:space-y-4">
              {points.map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-3 rounded-2xl bg-white/75 p-4 shadow-soft"
                >
                  <CheckCircle2 className="mt-0.5 text-caramel" size={20} />
                  <p className="text-sm leading-7 text-mocha/85 sm:text-base">
                    {point}
                  </p>
                </div>
              ))}
            </div>

            <a
              href="#visit-us"
              className="mt-8 inline-flex items-center rounded-full bg-espresso px-6 py-3.5 text-sm font-semibold text-cream transition duration-300 hover:-translate-y-0.5 hover:bg-cocoa hover:shadow-lift"
            >
              Visit Today
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Experience
