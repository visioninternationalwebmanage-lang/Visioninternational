import { SEO } from '../lib/seo.jsx'

export default function About() {
  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '50px 24px' }}>
      <SEO
        title="About Us"
        description="Vision International is a manufacturer of hydrological, meteorological and environmental monitoring instruments based in Haridwar, Uttarakhand, India."
        canonical="/about"
      />
      <h1 style={{ fontSize: 34, marginBottom: 8 }}>About Vision International</h1>
      <p style={{ color: '#6b7c8f', fontSize: 16, marginTop: 0 }}>Hydrological & Meteorological Instruments Manufacturer</p>
      <div className="card" style={{ padding: 28, marginTop: 24, fontSize: 15, lineHeight: 1.8, color: '#3a4a5c' }}>
        <p>Vision International is a manufacturer and supplier of hydrological, meteorological, and environmental monitoring instruments based in Haridwar, Uttarakhand, India.</p>
        <p>We design, develop, and manufacture equipment for:</p>
        <ul>
          <li>Water resources departments and irrigation agencies</li>
          <li>Meteorological departments and weather stations</li>
          <li>Agricultural research institutes and universities</li>
          <li>Environmental monitoring agencies</li>
        </ul>
        <p>Our product range includes rain gauges, water level recorders, current meters, weather stations, soil moisture sensors, and data loggers ? all calibrated and field-tested for reliability in Indian conditions.</p>
      </div>
    </div>
  )
}
