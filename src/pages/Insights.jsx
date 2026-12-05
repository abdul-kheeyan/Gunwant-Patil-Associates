import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import PageLayout from '../components/common/PageLayout'
import Container from '../components/common/Container'
import ArticleCard from '../components/common/ArticleCard'
import { articles } from '../data/content'

export default function Insights() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const categories = ['All', ...new Set(articles.map((article) => article.category))]
  const filtered = useMemo(() => articles.filter((article) =>
    (category === 'All' || article.category === category) &&
    `${article.title} ${article.excerpt}`.toLowerCase().includes(query.toLowerCase())
  ), [category, query])

  return (
    <PageLayout title="Insights" description="Sample editorial insights on taxation, GST and financial record keeping.">
      <section className="page-hero"><Container><p className="eyebrow eyebrow--light">Insights</p><h1>Perspective for informed decisions.</h1></Container></section>
      <section className="section"><Container>
        <p className="sample-label">Sample editorial content — for review and approval</p>
        {filtered.length > 0 && <div className="featured-article"><ArticleCard article={filtered[0]} featured /></div>}
        <div className="insights-toolbar"><div className="category-filters">{categories.map((item) => <button type="button" className={category === item ? 'active' : ''} key={item} onClick={() => setCategory(item)}>{item}</button>)}</div><label className="search-box"><Search size={17} /><span className="sr-only">Search insights</span><input type="search" placeholder="Search insights" value={query} onChange={(event) => setQuery(event.target.value)} /></label></div>
        {filtered.length > 0
          ? <div className="articles-grid">{filtered.slice(1).map((article) => <ArticleCard key={article.id} article={article} />)}</div>
          : <p className="no-results">No articles match your search.</p>}
      </Container></section>
    </PageLayout>
  )
}
