import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function ServiceCard({ service, icon: Icon }) {
  return (
    <article className="service-card">
      <div className="service-card__icon">{Icon && <Icon size={24} strokeWidth={1.5} />}</div>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <Link to={`/services#${service.id}`} className="text-link">Read More <ArrowRight size={15} /></Link>
    </article>
  )
}
