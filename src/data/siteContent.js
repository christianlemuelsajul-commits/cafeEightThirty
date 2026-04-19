import {
  Bean,
  CakeSlice,
  Compass,
  Facebook,
  Hash,
  Instagram,
  MessagesSquare,
  Sofa,
} from 'lucide-react'

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'About', href: '#about' },
  { label: 'Visit Us', href: '#visit-us' },
  { label: 'Socials', href: '#socials' },
]

export const aboutFeatures = [
  {
    title: 'Relaxing Atmosphere',
    description:
      'Soft lighting, warm tones, and a calm cafe feel that makes guests want to stay longer.',
    icon: Sofa,
  },
  {
    title: 'Espresso & Iced Favorites',
    description:
      'From bold espresso drinks to refreshing iced coffee, every cup is made to feel like a treat.',
    icon: Bean,
  },
  {
    title: 'Desserts & Snacks',
    description:
      'Pair your drink with sweet desserts or easy cafe bites for a satisfying break.',
    icon: CakeSlice,
  },
  {
    title: 'Perfect Boracay Stop',
    description:
      'Free Wi-Fi and a workspace-friendly setting inside Robinsons make it ideal between adventures.',
    icon: Compass,
  },
]

export const menuHighlights = [
  {
    category: 'Espresso Drinks',
    name: 'Signature Espresso',
    description: 'Rich, aromatic espresso crafted for guests who love a bold coffee start.',
    price: 'PHP ---',
    image:
      'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=80',
  },
  {
    category: 'Iced Coffee',
    name: 'Boracay Iced Brew',
    description: 'A smooth and refreshing cold coffee perfect after a sunny island walk.',
    price: 'PHP ---',
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80',
  },
  {
    category: 'Milk-based Coffee',
    name: 'Velvet Latte',
    description: 'Creamy, balanced, and comforting with silky milk over premium coffee.',
    price: 'PHP ---',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
  },
  {
    category: 'Desserts',
    name: 'Caramel Cake Slice',
    description: 'Soft, sweet, and made for slow afternoons with your favorite hot drink.',
    price: 'PHP ---',
    image:
      'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80',
  },
  {
    category: 'Snacks',
    name: 'Cafe Toast Bites',
    description: 'Simple savory bites that pair perfectly with coffee during quick breaks.',
    price: 'PHP ---',
    image:
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80',
  },
]

export const experiencePoints = [
  'Comfortable seating for casual meetups, remote work sessions, and study time.',
  'Friendly environment that feels premium without losing its welcoming local warmth.',
  'Perfect for quick coffee breaks while exploring Robinsons Place Boracay.',
  'A relaxing indoor spot to cool down, recharge, and enjoy dessert with your drink.',
]

export const testimonials = [
  {
    quote: 'The perfect place to relax after walking around Boracay.',
    author: 'Lea M.',
    role: 'Tourist',
  },
  {
    quote: 'Great coffee and cozy atmosphere!',
    author: 'Marco T.',
    role: 'Remote worker',
  },
  {
    quote: 'Best cafe stop inside Robinsons!',
    author: 'Aly P.',
    role: 'Coffee lover',
  },
]

export const socialLinks = [
  {
    title: 'Facebook',
    description:
      'Check updates, opening posts, and customer messages while the official page setup continues.',
    cta: 'Open Facebook',
    href: 'https://www.facebook.com/search/top/?q=Cafe%20Eight%20Thirty%20830',
    icon: Facebook,
  },
  {
    title: 'Instagram',
    description:
      'Follow cafe moments, drinks, and Boracay snapshots through the public Instagram profile.',
    cta: 'View Instagram',
    href: 'https://instagram.com/cafe830_boracay',
    icon: Instagram,
  },
  {
    title: 'Tag Your Visit',
    description:
      'Share your coffee break with photos, reels, or stories and tag the cafe to help more travelers find it.',
    cta: 'Use #CafeEightThirty830',
    href: 'https://www.instagram.com/explore/tags/cafeeightthirty830/',
    icon: Hash,
  },
]

export const socialHighlights = [
  {
    title: 'Message for updates',
    description: 'Reach out for opening times, menu favorites, and quick visit questions.',
    icon: MessagesSquare,
  },
  {
    title: 'Share your Boracay stop',
    description: 'Turn guest photos and stories into a warm social proof loop for new visitors.',
    icon: Instagram,
  },
]
