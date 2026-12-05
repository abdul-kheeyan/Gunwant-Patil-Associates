import PageLayout from '../components/common/PageLayout'
import Container from '../components/common/Container'
import Button from '../components/common/Button'

export default function NotFound() {
  return (
    <PageLayout title="Page Not Found"><section className="not-found"><Container><p className="eyebrow">404</p><h1>Page not found.</h1><p>The page you requested is unavailable or may have moved.</p><Button to="/">Return Home</Button></Container></section></PageLayout>
  )
}
