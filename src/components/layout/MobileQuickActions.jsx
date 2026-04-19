import { Coffee, Instagram, MapPinned } from 'lucide-react'

const quickActions = [
  {
    label: 'Menu',
    href: '#menu',
    icon: Coffee,
  },
  {
    label: 'Maps',
    href: 'https://www.google.com/maps/search/?api=1&query=Robinsons+Place+Boracay+Station+B',
    icon: MapPinned,
    external: true,
  },
  {
    label: 'Insta',
    href: 'https://instagram.com/cafe830_boracay',
    icon: Instagram,
    external: true,
  },
]

function MobileQuickActions() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 px-4 pb-4 md:hidden"
      style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}
    >
      <div className="mx-auto flex max-w-md items-center justify-between gap-2 rounded-full border border-white/50 bg-white/85 p-2 shadow-lift backdrop-blur-xl">
        {quickActions.map((action) => {
          const Icon = action.icon

          return (
            <a
              key={action.label}
              href={action.href}
              target={action.external ? '_blank' : undefined}
              rel={action.external ? 'noreferrer' : undefined}
              className="flex min-w-0 flex-1 items-center justify-center gap-2 rounded-full px-2 py-3 text-xs font-semibold text-espresso transition hover:bg-oat sm:px-3 sm:text-sm"
            >
              <Icon size={18} />
              <span>{action.label}</span>
            </a>
          )
        })}
      </div>
    </div>
  )
}

export default MobileQuickActions
