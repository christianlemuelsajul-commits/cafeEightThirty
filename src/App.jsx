import Navbar from './components/layout/Navbar'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import MenuHighlights from './components/sections/MenuHighlights'
import Experience from './components/sections/Experience'
import Location from './components/sections/Location'
import Testimonials from './components/sections/Testimonials'
import Socials from './components/sections/Socials'
import Footer from './components/layout/Footer'
import MobileQuickActions from './components/layout/MobileQuickActions'
import Seo from './components/meta/Seo'
import {
  aboutFeatures,
  experiencePoints,
  menuHighlights,
  navLinks,
  socialHighlights,
  socialLinks,
  testimonials,
} from './data/siteContent'

function App() {
  return (
    <div className="bg-cream pb-24 text-espresso md:pb-0">
      <Seo />
      <Navbar links={navLinks} />
      <main className="overflow-hidden">
        <Hero />
        <About features={aboutFeatures} />
        <MenuHighlights items={menuHighlights} />
        <Experience points={experiencePoints} />
        <Location />
        <Testimonials items={testimonials} />
        <Socials links={socialLinks} highlights={socialHighlights} />
      </main>
      <Footer links={navLinks} socialLinks={socialLinks} />
      <MobileQuickActions />
    </div>
  )
}

export default App
