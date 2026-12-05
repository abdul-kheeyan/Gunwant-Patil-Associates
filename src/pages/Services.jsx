import { useEffect } from 'react'
import { ReceiptText, ShieldCheck, Calculator, FileText, BriefcaseBusiness } from 'lucide-react'
import PageLayout from '../components/common/PageLayout'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import Button from '../components/common/Button'
import { services } from '../data/content'

const icons = {
  'income-tax-services': FileText,
  'gst-services': ReceiptText,
  'audit-assurance': ShieldCheck,
  'accounting-bookkeeping': Calculator,
  'business-advisory': BriefcaseBusiness,
}

export default function Services() {
  useEffect(() => {
    if (window.location.hash) document.querySelector(window.location.hash)?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <PageLayout title="Services" description="Explore income tax, GST, audit, accounting and business advisory services.">
      <section className="page-hero"><Container><p className="eyebrow eyebrow--light">Areas of Practice</p><h1>Professional services,<br />focused on your requirements.</h1></Container></section>
      <section className="section section--ivory"><Container><SectionHeading eyebrow="Scope of Assistance" title="Support across key financial matters." /><div className="service-detail-list">{services.map((service) => {
        const Icon = icons[service.id]
        return <article className="service-detail" id={service.id} key={service.id}><div className="service-detail__icon"><Icon size={28} strokeWidth={1.4} /></div><div><h2>{service.title}</h2><p>{service.description}</p><h3>Scope of assistance</h3><ul>{service.scope.map((item) => <li key={item}>{item}</li>)}</ul><Button to="/contact" variant="text" className="mt-24">View Contact Details</Button></div></article>
      })}</div></Container></section>
    </PageLayout>
  )
}
