import { useEffect, useRef } from 'react'

/**
 * Attaches an IntersectionObserver to a ref and adds
 * the class `animate-in` when the element enters the viewport.
 *
 * @param {object}  options
 * @param {number}  options.threshold  - 0–1, default 0.15
 * @param {string}  options.rootMargin - default '0px 0px -60px 0px'
 * @returns React ref to attach to the element
 */
export default function useScrollAnimation(options = {}) {
  const ref = useRef(null)
  const { threshold = 0.15, rootMargin = '0px 0px -60px 0px' } = options

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('animate-in')
          observer.unobserve(el) // fire once
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, rootMargin])

  return ref
}
