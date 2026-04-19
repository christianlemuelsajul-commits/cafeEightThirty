import { motion } from 'framer-motion'
import SectionHeading from '../ui/SectionHeading'

function MenuHighlights({ items }) {
  return (
    <section id="menu" className="py-16 sm:py-24">
      <div className="container">
        <SectionHeading
          eyebrow="Menu Highlights"
          title="Signature Picks for Every Coffee Mood"
          description="A curated preview of our bestselling drinks and cafe bites for tourists, coffee lovers, and anyone looking for a delicious Boracay break."
        />

        <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6 xl:grid-cols-5">
          {items.map((item, index) => (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
              className="group overflow-hidden rounded-[24px] border border-white/70 bg-white/80 shadow-soft transition duration-300 hover:-translate-y-2 hover:shadow-lift sm:rounded-[28px]"
            >
              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-48 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-52"
                />
              </div>
              <div className="p-5 sm:p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-caramel sm:text-xs sm:tracking-[0.25em]">
                  {item.category}
                </p>
                <h3 className="mt-3 text-xl font-semibold text-cocoa">
                  {item.name}
                </h3>
                <p className="mt-3 text-sm leading-7 text-mocha/80">
                  {item.description}
                </p>
                <div className="mt-6 flex items-center justify-between">
                  <span className="text-sm font-medium text-mocha/70">
                    Price placeholder
                  </span>
                  <span className="rounded-full bg-oat px-3 py-1 text-sm font-bold text-espresso">
                    {item.price}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default MenuHighlights
