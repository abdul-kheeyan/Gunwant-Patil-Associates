import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'

export default function PageLayout({ title, description, children }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28 }}
    >
      <Helmet>
        <title>{title} | Gunwant Patil & Associates</title>
        {description && <meta name="description" content={description} />}
      </Helmet>
      {children}
    </motion.div>
  )
}
