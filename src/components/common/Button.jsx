import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export default function Button({ to, href, children, variant = 'primary', icon = true, onClick, type, className = '' }) {
  const classes = `button button--${variant} ${className}`
  const content = <>{children}{icon && <ArrowUpRight size={16} strokeWidth={1.7} />}</>

  if (href) return <a className={classes} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{content}</a>
  if (to) return <Link className={classes} to={to}>{content}</Link>
  return <button className={classes} type={type || 'button'} onClick={onClick}>{content}</button>
}
