import PageLayout from '../components/common/PageLayout'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import Button from '../components/common/Button'

export default function Approach() {
  const steps = [
    ['01', 'Initial Discussion', 'We begin with a discussion of the matter and the assistance you are seeking.'],
    ['02', 'Requirement Assessment', 'The relevant context, professional scope and possible next steps are identified.'],
    ['03', 'Documentation', 'Required information and documents are organised for orderly review.'],
    ['04', 'Professional Review', 'Relevant records and requirements are carefully considered.'],
    ['05', 'Guidance and Agreed Support', 'Clear guidance is provided and professional support is undertaken within the agreed scope.'],
  ]
  return (
    <PageLayout title="Our Approach" description="A clear professional process for understanding requirements and providing agreed support.">
      <section className="page-hero"><Container><p className="eyebrow eyebrow--light">Our Approach</p><h1>A clear process.<br />A considered engagement.</h1></Container></section>
      <section className="section"><Container><SectionHeading eyebrow="Working Method" title="How we work" copy="A structured process helps ensure that requirements are understood and the scope of work remains clear." /><div className="process-list">{steps.map(([n,t,c]) => <article className="process-row" key={n}><span>{n}</span><h2>{t}</h2><p>{c}</p></article>)}</div><div className="process-note"><p>Professional outcomes depend on applicable law and the information made available. This process does not imply guaranteed results or outcomes.</p><Button to="/contact">View Contact Details</Button></div></Container></section>
    </PageLayout>
  )
}
