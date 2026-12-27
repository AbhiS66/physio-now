import { Link } from 'react-router-dom'
import { practice } from '../../data/practice'

export function Footer() {
  return <footer className="site-footer">
    <div className="page-container">
      <div className="site-footer__main">
        <div className="site-footer__brand-block">
          <Link to="/" className="brand brand--footer" aria-label="PhysioNOW home"><img className="brand__logo" src="/images/physionow-logo-ivory.png" alt="" width="104" height="53" decoding="async" /></Link>
          <p>Physiotherapy and rehabilitation in Powai &amp; Fort, Mumbai.</p>
        </div>
        <div className="site-footer__column"><h2>Explore</h2><Link to="/">Home</Link><Link to="/about">About</Link><Link to="/services">Areas of Care</Link><Link to="/contact">Contact</Link></div>
        <div className="site-footer__column site-footer__contact"><h2>Contact</h2><a href={practice.phoneHref}>{practice.phone}</a><a href={practice.emailHref}>{practice.email}</a>{practice.locations.map((location) => <span key={location.id}>{location.abbreviatedAddress}</span>)}</div>
        <div className="site-footer__note"><span className="site-footer__note-mark" aria-hidden="true">↗</span><p>Thoughtful physiotherapy. A steadier way back to movement.</p><Link to="/contact" className="text-link text-link--light">Get in touch <span aria-hidden="true">→</span></Link></div>
      </div>
      <div className="site-footer__bottom">
        <span>© {new Date().getFullYear()} PhysioNOW</span>
        <span>{practice.website}</span>
        {practice.locations.map((location) => (
          <a key={location.id} href={location.directionsUrl} target="_blank" rel="noopener noreferrer">
            {location.label}, Mumbai <span aria-hidden="true">↗</span>
          </a>
        ))}
        <span className="site-footer__credit">
          Website by
          <a className="ghostmade-credit" href="https://www.ghostmade.in" target="_blank" rel="noopener noreferrer">
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 44 44">
              <path fill="currentColor" d="M2.3 36.2V22.1C2.3 10.6 10 2.4 22 2.4s19.7 8.4 19.7 19.7v14.4c0 4-3.3 6-6.6 3.8l-3.8-2.6c-1.7-1.2-3.1-1.1-4.8.1l-2 1.6c-1.9 1.5-3.4 1.6-5.4.1l-2.5-1.9c-1.4-1.1-2.9-1.2-4.6-.1l-3.3 2.4c-3.7 2.7-6.4.1-6.4-3.7Z"/>
              <g className="ghostmade-eyes" fill="var(--forest-deep)">
                <rect x="15" y="14" width="5.5" height="11.6" rx="2.75"/>
                <rect x="27" y="14" width="5.5" height="11.6" rx="2.75"/>
              </g>
            </svg>
            Ghostmade
          </a>
        </span>
      </div>
    </div>
  </footer>
}
