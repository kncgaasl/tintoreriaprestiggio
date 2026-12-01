import './Button.css'

/** variant: primary | secondary | ghost | light   ·   size: md | lg */
export default function Button({ href, variant = 'primary', size = 'md', icon, className = '', children, ...rest }) {
  const cls = `btn btn--${variant} btn--${size} ${className}`
  const Tag = href ? 'a' : 'button'
  return (
    <Tag className={cls} href={href} {...rest}>
      {children}
      {icon}
    </Tag>
  )
}
