import { Helmet } from 'react-helmet-async'

export function SEO({ title, description, canonical, image, type = 'website' }) {
  const site = 'Vision International'
  const fullTitle = title ? `${title} | ${site}` : `${site} ? Hydrological & Meteorological Instruments`
  const desc = description || 'Manufacturer of hydrological, meteorological and environmental monitoring instruments in Haridwar, India. Rain gauges, water level recorders, weather stations, soil moisture sensors.'
  const url = canonical ? `https://visioninternationalco.in${canonical}` : 'https://visioninternationalco.in'

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      {image && <meta property="og:image" content={image} />}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
    </Helmet>
  )
}

export function ProductJsonLd({ product }) {
  if (!product) return null
  const data = {
    '@context': 'https://schema.org/',
    '@type': 'Product',
    name: product.name,
    description: product.description || product.short_description,
    image: product.image_url || undefined,
    sku: product.sku || undefined,
    category: product.category || undefined,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: product.price,
      availability: product.stock > 0
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      url: `https://visioninternationalco.in/product/${product.id}`
    }
  }
  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(data)}</script>
    </Helmet>
  )
}

export function OrganizationJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Vision International',
    url: 'https://visioninternationalco.in',
    description: 'Manufacturer of hydrological, meteorological and environmental monitoring instruments.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Haridwar',
      addressRegion: 'Uttarakhand',
      addressCountry: 'IN'
    }
  }
  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(data)}</script>
    </Helmet>
  )
}
