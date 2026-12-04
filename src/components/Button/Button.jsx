import './Button.css'

export default function Button({ href = '#contact', children, variant = 'primary', className = '', ...props }) {
  const Component = href ? 'a' : 'button'
  return <Component href={href} className={`btn btn-${variant} ${className}`} {...props}>{children}</Component>
}
