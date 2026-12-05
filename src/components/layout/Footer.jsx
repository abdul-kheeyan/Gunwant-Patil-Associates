import { Link } from 'react-router-dom'
import { MapPin, Phone } from 'lucide-react'
import { firm, navigation, services } from '../../data/content'
import Container from '../common/Container'

export default function Footer() {
  return (
    <footer className="footer">
      <Container>
        <div className="footer__grid">
          <div className="footer__brand">
            <p className="footer__name">{firm.name}</p>
            <p className="footer__title">{firm.title}</p>
            <p className="footer__copy">Professional guidance in taxation, accounting, compliance and financial matters.</p>
          </div>
          <div>
            <p className="footer__heading">Navigation</p>
            <div className="footer__links">
              {navigation.map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}
            </div>
          </div>
          <div>
            <p className="footer__heading">Areas of Practice</p>
            <div className="footer__links">
              {services.map((service) => <Link key={service.id} to={`/services#${service.id}`}>{service.title}</Link>)}
            </div>
          </div>
          <div className="footer__contact">
            <p className="footer__heading">Office</p>
            <a href={firm.directionsUrl} target="_blank" rel="noreferrer">
              <MapPin size={17} /> <span>{firm.address}</span>
            </a>
            <a href={`tel:${firm.phoneHref}`}><Phone size={17} /> {firm.phone}</a>
          </div>
        </div>
        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} {firm.name}. All rights reserved.</p>
          <p>Review content against current ICAI requirements before publication.</p>
        </div>
      </Container>
    </footer>
  )
}
