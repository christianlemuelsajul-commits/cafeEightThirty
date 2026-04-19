import { motion } from 'framer-motion'
import SectionHeading from '../ui/SectionHeading'

function About({ features }) {
  return (
    <section id="about" className="bg-[#f4e8da] py-16 sm:py-24">
      <div className="container">
        <SectionHeading
          eyebrow="Why Visit"
          title="Why Customers Love Cafe Eight Thirty"
          description="A warm cafe atmosphere, satisfying drinks, and a location that makes it easy to pause, recharge, and enjoy Boracay at your own pace."
          align="center"
        />

        <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon

            return (
              <motion.article
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group rounded-[24px] border border-white/60 bg-white/70 p-5 shadow-soft backdrop-blur-sm transition duration-300 hover:-translate-y-2 hover:shadow-lift sm:rounded-[28px] sm:p-6"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-oat text-mocha transition duration-300 group-hover:bg-espresso group-hover:text-cream">
                  <Icon size={24} />
                </span>
                <h3 className="mt-5 text-xl font-semibold text-cocoa">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-mocha/80">
                  {feature.description}
                </p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default About
