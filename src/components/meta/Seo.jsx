import { useEffect } from 'react'

const seoConfig = {
  title: 'Cafe Eight Thirty 830 | Cozy Coffee Spot in Boracay',
  description:
    'Enjoy handcrafted coffee, desserts, snacks, and a relaxing free Wi-Fi friendly workspace at Cafe Eight Thirty 830 in Robinsons Place Boracay Station B.',
  imagePath: '/og-image.svg',
}

function setMeta(selector, attribute, value) {
  let element = document.head.querySelector(selector)

  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, selector.match(/"(.+?)"/)?.[1] || '')
    document.head.appendChild(element)
  }

  element.setAttribute('content', value)
}

function Seo() {
  useEffect(() => {
    const pageUrl = `${window.location.origin}${window.location.pathname}`
    const imageUrl = `${window.location.origin}${seoConfig.imagePath}`

    document.title = seoConfig.title
    document.documentElement.lang = 'en'

    setMeta('meta[name="description"]', 'name', seoConfig.description)
    setMeta('meta[name="robots"]', 'name', 'index, follow')
    setMeta('meta[name="theme-color"]', 'name', '#4b2e24')
    setMeta('meta[property="og:type"]', 'property', 'website')
    setMeta('meta[property="og:site_name"]', 'property', 'Cafe Eight Thirty 830')
    setMeta('meta[property="og:title"]', 'property', seoConfig.title)
    setMeta('meta[property="og:description"]', 'property', seoConfig.description)
    setMeta('meta[property="og:url"]', 'property', pageUrl)
    setMeta('meta[property="og:image"]', 'property', imageUrl)
    setMeta('meta[property="og:image:alt"]', 'property', 'Cafe Eight Thirty 830 coffee shop branding')
    setMeta('meta[name="twitter:card"]', 'name', 'summary_large_image')
    setMeta('meta[name="twitter:title"]', 'name', seoConfig.title)
    setMeta('meta[name="twitter:description"]', 'name', seoConfig.description)
    setMeta('meta[name="twitter:image"]', 'name', imageUrl)

    let canonical = document.head.querySelector('link[rel="canonical"]')

    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }

    canonical.setAttribute('href', pageUrl)

    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'CafeOrCoffeeShop',
      name: 'Cafe Eight Thirty 830',
      description: seoConfig.description,
      image: imageUrl,
      url: pageUrl,
      servesCuisine: ['Coffee', 'Desserts', 'Snacks'],
      priceRange: 'PHP',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Robinsons Place Boracay Station B',
        addressLocality: 'Boracay',
        addressCountry: 'PH',
      },
      amenityFeature: [
        {
          '@type': 'LocationFeatureSpecification',
          name: 'Free Wi-Fi',
          value: true,
        },
        {
          '@type': 'LocationFeatureSpecification',
          name: 'Workspace-friendly seating',
          value: true,
        },
      ],
    }

    let scriptTag = document.head.querySelector('script[data-seo="structured-data"]')

    if (!scriptTag) {
      scriptTag = document.createElement('script')
      scriptTag.type = 'application/ld+json'
      scriptTag.setAttribute('data-seo', 'structured-data')
      document.head.appendChild(scriptTag)
    }

    scriptTag.textContent = JSON.stringify(structuredData)
  }, [])

  return null
}

export default Seo
