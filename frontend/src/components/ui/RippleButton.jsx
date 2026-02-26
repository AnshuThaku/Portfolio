import useRipple from '../../hooks/useRipple'

/**
 * Drop-in button replacement with ripple + press animation.
 * Props: className, onClick, children, href (renders <a> if provided), ...rest
 */
export default function RippleButton({ className = '', onClick, children, href, target, rel, ...rest }) {
  const createRipple = useRipple()

  const handleClick = (e) => {
    createRipple(e)
    onClick?.(e)
  }

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className={`ripple-btn ${className}`}
        onClick={handleClick}
        {...rest}
      >
        {children}
      </a>
    )
  }

  return (
    <button className={`ripple-btn ${className}`} onClick={handleClick} {...rest}>
      {children}
    </button>
  )
}
