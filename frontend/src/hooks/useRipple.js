import { useCallback } from 'react'

/**
 * Returns a click handler that injects a ripple element
 * at the cursor position inside the target element.
 */
export default function useRipple() {
  const createRipple = useCallback((e) => {
    const button = e.currentTarget
    const existing = button.querySelector('.ripple')
    if (existing) existing.remove()

    const rect = button.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height) * 2
    const x = e.clientX - rect.left - size / 2
    const y = e.clientY - rect.top - size / 2

    const ripple = document.createElement('span')
    ripple.className = 'ripple'
    ripple.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${x}px;
      top: ${y}px;
    `
    button.appendChild(ripple)
    ripple.addEventListener('animationend', () => ripple.remove())
  }, [])

  return createRipple
}
