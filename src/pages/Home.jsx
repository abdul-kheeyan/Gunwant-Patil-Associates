import { motion } from 'framer-motion'
import { Scale, Calculator, ReceiptText, Building2, ShieldCheck, Compass, SearchCheck, MessageSquareText, FileText } from 'lucide-react'
import PageLayout from '../components/common/PageLayout'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import Button from '../components/common/Button'
import ServiceCard from '../components/common/ServiceCard'
import ArticleCard from '../components/common/ArticleCard'
import { services, articles, firm } from '../data/content'
import officeImage from '../assets/images/office.jpg'
import meetingImage from '../assets/images/meeting.jpg'

const serviceIcons = {
  'income-tax-services': FileText,
  'gst-services': ReceiptText,
  'audit-assurance': ShieldCheck,
  'accounting-bookkeeping': Calculator,
  'business-advisory': Building2,
}

export default function Home() {
  return (
    <PageLayout title="Chartered Accountants" description="Professional taxation, accounting, compliance and financial guidance in Chhatrapati Sambhajinagar.">
      <section className="hero-section">
        <Container>
          <div className="hero-grid">
            <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              <p className="eyebrow eyebrow--light">{firm.name} · {firm.title}</p>
              <h1>Clarity in Finance.<br /><em>Confidence</em> in Every Decision.</h1>
              <p className="hero-lead">Thoughtful financial guidance, taxation expertise and professional assurance for individuals and businesses.</p>
              <div className="hero-actions">
                <Button to="/services">Explore Our Services</Button>
                <Button to="/contact" variant="outline-light">View Office Details</Button>
              </div>
            </motion.div>
            <motion.div className="hero-image-wrap" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.15 }}>
              <img src={officeImage} alt="Modern professional office interior" />
              <div className="hero-image-caption"><span>Professional guidance</span><strong>Clarity at every step</strong></div>
            </motion.div>
          </div>
        </Container>
      </section>

      <section className="section section--ivory">
        <Container>
          <div className="intro-grid">
            <motion.div className="intro-image" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}><img src={meetingImage} alt="Professional consultation meeting" /></motion.div>
            <motion.div className="intro-copy" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <SectionHeading eyebrow="The Firm" title="Professional Support. Clear Communication." />
              <p>{firm.name} is a Chartered Accountancy firm serving individuals and businesses in New Usmanpura, Chhatrapati Sambhajinagar.</p>
              <p>The practice aims to communicate clearly and review information relevant to each agreed engagement.</p>
              <Button to="/about" variant="text">Discover the Firm</Button>
            </motion.div>
          </div>
        </Container>
      </section>

      <section className="section">
        <Container>
          <SectionHeading eyebrow="Areas of Practice" title="Our Areas of Practice" copy="Focused professional support across key financial and compliance matters." />
          <motion.div className="services-grid" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{ visible: { transition: { staggerChildren: 0.08 } } }}>
            {services.map((service) => (
              <motion.div key={service.id} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                <ServiceCard service={service} icon={serviceIcons[service.id]} />
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </section>

      <section className="section section--ivory">
        <Container>
          <SectionHeading eyebrow="Our Principles" title="A Thoughtful Approach to Financial Matters" />
          <div className="principles-grid">
            {[
              [Scale, 'Professional Integrity', 'A principled approach grounded in professional standards and responsible conduct.'],
              [SearchCheck, 'Attention to Detail', 'Careful review of relevant records, requirements and supporting information.'],
              [MessageSquareText, 'Clear Communication', 'Straightforward explanations that make financial matters easier to understand.'],
              [Compass, 'Practical Financial Guidance', 'Relevant guidance shaped around the requirements of each professional engagement.'],
            ].map(([Icon, title, copy]) => (
              <article className="principle" key={title}><Icon size={26} strokeWidth={1.4} /><h3>{title}</h3><p>{copy}</p></article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section section--navy">
        <Container>
          <SectionHeading eyebrow="How We Work" title="A Clear, Considered Process" light />
          <div className="approach-timeline">
            {[
              ['01', 'Understand', 'Understand the client\'s requirements.'],
              ['02', 'Evaluate', 'Review the relevant financial and compliance matters.'],
              ['03', 'Advise', 'Explain suitable professional guidance.'],
              ['04', 'Support', 'Assist with the agreed professional engagement.'],
            ].map(([number, title, copy]) => (
              <article className="timeline-step" key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>
            ))}
          </div>
          <div className="section-action"><Button to="/approach" variant="outline-light">View Our Approach</Button></div>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="heading-row"><SectionHeading eyebrow="Insights" title="Insights That Keep You Informed" /><Button to="/insights" variant="text">View All Insights</Button></div>
          <div className="articles-grid">{articles.map((article) => <ArticleCard key={article.id} article={article} />)}</div>
        </Container>
      </section>

      <section className="contact-band">
        <Container>
          <div className="contact-band__inner">
            <div><p className="eyebrow eyebrow--gold">Office Information</p><h2>Contact Details and Enquiries.</h2><p>Office address, contact information and an enquiry form.</p></div>
            <div className="contact-band__actions"><Button to="/contact" variant="gold">View Contact Details</Button><Button href={`tel:${firm.phoneHref}`} variant="outline-light">Call {firm.phone}</Button></div>
          </div>
        </Container>
      </section>
    </PageLayout>
  )
}
