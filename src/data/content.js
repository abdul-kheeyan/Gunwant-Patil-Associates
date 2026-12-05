const coordinates = { latitude: 19.8618277, longitude: 75.3285558 }

export const firm = {
  name: 'Gunwant Patil & Associates',
  title: 'Chartered Accountants',
  address: '1st Floor, Patil Plaza, Beside Sankalp Mangal Karyalaya, State Bank Colony, New Usmanpura, Chhatrapati Sambhajinagar, Maharashtra - 431005, India',
  location: 'New Usmanpura, Chhatrapati Sambhajinagar, Maharashtra, India',
  phone: '+91 9420380630',
  phoneHref: '+919420380630',
  coordinates,
  directionsUrl: `https://www.google.com/maps/search/?api=1&query=${coordinates.latitude}%2C${coordinates.longitude}`,
  mapEmbedUrl: `https://maps.google.com/maps?q=${coordinates.latitude}%2C${coordinates.longitude}&z=16&output=embed`,
}

export const navigation = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Our Approach', to: '/approach' },
  { label: 'Insights', to: '/insights' },
  { label: 'Contact', to: '/contact' },
]

export const services = [
  { id: 'income-tax-services', title: 'Income Tax Services', description: 'Professional support with income tax matters and related filing requirements.', scope: ['Income tax information review', 'Return preparation support', 'Tax compliance assistance'] },
  { id: 'gst-services', title: 'GST Services', description: 'Support with GST registration, returns and compliance requirements.', scope: ['GST registration assistance', 'Return preparation support', 'GST compliance guidance'] },
  { id: 'audit-assurance', title: 'Audit & Assurance', description: 'Audit and professional assurance services within the agreed engagement scope.', scope: ['Audit engagement support', 'Professional assurance services', 'Review and reporting assistance'] },
  { id: 'accounting-bookkeeping', title: 'Accounting & Bookkeeping', description: 'Support with accounting records, bookkeeping and financial reporting.', scope: ['Accounting records', 'Bookkeeping support', 'Financial reporting assistance'] },
  { id: 'business-advisory', title: 'Business Advisory', description: 'Business-related financial guidance based on the requirements discussed.', scope: ['Review of relevant information', 'Financial guidance', 'Support within agreed scope'] },
]

export const articles = [
  { id: 'income-tax-return-filing', category: 'Taxation', date: 'Publication date to be confirmed', readTime: '5 min read', title: 'Income Tax Return Filing: Important Information', excerpt: 'A general overview of information and records that may be relevant when preparing an income tax return. Content requires review before publication.' },
  { id: 'gst-compliance', category: 'GST', date: 'Publication date to be confirmed', readTime: '4 min read', title: 'Understanding GST Compliance', excerpt: 'An editorial introduction to GST compliance records and processes, for review against current requirements before publication.' },
  { id: 'financial-record-keeping', category: 'Accounting', date: 'Publication date to be confirmed', readTime: '6 min read', title: 'Importance of Proper Accounting Records', excerpt: 'How organised accounting records can support reporting and informed business decisions.' },
  { id: 'tax-regulatory-updates', category: 'Tax & Compliance', date: 'Publication date to be confirmed', readTime: '4 min read', title: 'Important Tax and Regulatory Updates', excerpt: 'A placeholder for verified, dated updates. No deadlines or legal changes are stated until reviewed and approved.' },
]
