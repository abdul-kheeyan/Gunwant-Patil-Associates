import PageLayout from '../components/common/PageLayout'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import { firm, services } from '../data/content'
import meetingImage from '../assets/images/meeting.jpg'

export default function About() {
  return (
    <PageLayout title="About Us" description="Learn about Gunwant Patil & Associates, its professional philosophy and approach.">
      <section className="page-hero"><Container><p className="eyebrow eyebrow--light">About the Firm</p><h1>Professional judgment,<br />with a personal perspective.</h1></Container></section>
      <section className="section"><Container><div className="two-column"><div><SectionHeading eyebrow="Who We Are" title="A chartered accountancy practice in Chhatrapati Sambhajinagar." /><p>{firm.name} provides professional support to individuals and businesses in New Usmanpura and the surrounding area.</p><p>The firm focuses on understanding each requirement, reviewing relevant information and communicating the professional approach clearly.</p><p><strong>Office:</strong> {firm.address}</p></div><div className="content-image"><img src={meetingImage} alt="Professional office consultation" /></div></div></Container></section>
      <section className="section section--ivory"><Container><SectionHeading eyebrow="Services" title="Professional services for financial matters." /><div className="practice-chips">{services.map((service) => <span key={service.id}>{service.title}</span>)}</div></Container></section>
      <section className="section"><Container><SectionHeading eyebrow="Professional Philosophy" title="Care, clarity and accountability." /><div className="values-grid">{[
        ['01', 'Professional Integrity', 'Responsible conduct and respect for professional standards.'],
        ['02', 'Careful Review', 'Attention to the records and matters relevant to each engagement.'],
        ['03', 'Clear Communication', 'Plain-language explanations and transparent next steps.'],
        ['04', 'Practical Perspective', 'Guidance focused on the client’s real professional requirements.'],
      ].map(([n,t,c]) => <article key={n} className="value-card"><span>{n}</span><h3>{t}</h3><p>{c}</p></article>)}</div></Container></section>
    </PageLayout>
  )
}
