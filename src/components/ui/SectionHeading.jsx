import { motion } from 'framer-motion'

function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className={`max-w-2xl ${alignment}`}
    >
      {eyebrow ? (
        <span className="mb-3 inline-flex rounded-full border border-white/40 bg-white/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-mocha shadow-soft backdrop-blur sm:px-4 sm:text-xs sm:tracking-[0.28em]">
          {eyebrow}
        </span>
      ) : null}
      <h2 className="font-display text-2xl leading-tight text-cocoa sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-sm leading-7 text-mocha/80 sm:text-base">
          {description}
        </p>
      ) : null}
    </motion.div>
  )
}

export default SectionHeading
