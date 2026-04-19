import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import SectionHeading from '../ui/SectionHeading'

function Testimonials({ items }) {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % items.length)
    }, 4500)

    return () => window.clearInterval(interval)
  }, [items.length])

  const goTo = (direction) => {
    setActiveIndex((current) => (current + direction + items.length) % items.length)
  }

  return (
    <section className="bg-[#f4e8da] py-16 sm:py-24">
      <div className="container">
        <SectionHeading
          eyebrow="Testimonials"
          title="What Guests Remember Most"
          description="A few words that capture the atmosphere guests love after stopping by the cafe."
          align="center"
        />

        <div className="mt-10 flex flex-col items-center sm:mt-12">
          <div className="flex w-full max-w-4xl items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => goTo(-1)}
              className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/50 bg-white/70 text-espresso shadow-soft transition hover:bg-white md:inline-flex"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="relative min-h-[250px] flex-1 overflow-hidden rounded-[28px] border border-white/60 bg-white/80 p-6 shadow-soft sm:min-h-[280px] sm:rounded-[32px] sm:p-10">
              <AnimatePresence mode="wait">
                <motion.article
                  key={items[activeIndex].quote}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -24 }}
                  transition={{ duration: 0.35 }}
                  className="flex h-full flex-col justify-between"
                >
                  <Quote className="text-caramel" size={32} />
                  <p className="mt-6 font-display text-2xl leading-tight text-cocoa sm:mt-8 sm:text-4xl">
                    "{items[activeIndex].quote}"
                  </p>
                  <div className="mt-8">
                    <p className="text-base font-semibold text-espresso">
                      {items[activeIndex].author}
                    </p>
                    <p className="text-sm uppercase tracking-[0.24em] text-mocha/65">
                      {items[activeIndex].role}
                    </p>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => goTo(1)}
              className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/50 bg-white/70 text-espresso shadow-soft transition hover:bg-white md:inline-flex"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="mt-5 flex items-center gap-3 md:hidden">
            <button
              type="button"
              onClick={() => goTo(-1)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/50 bg-white/70 text-espresso shadow-soft transition hover:bg-white"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => goTo(1)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/50 bg-white/70 text-espresso shadow-soft transition hover:bg-white"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          <div className="mt-6 flex items-center gap-3">
            {items.map((item, index) => (
              <button
                key={item.quote}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`h-3 rounded-full transition ${
                  index === activeIndex
                    ? 'w-10 bg-espresso'
                    : 'w-3 bg-espresso/25 hover:bg-espresso/45'
                }`}
                aria-label={`View testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
