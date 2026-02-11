import { useState, useEffect, useRef } from 'react'

/**
 * @param {Object} options
 * @param {number} [options.threshold=0.1] - 0–1, fraction of element visible to trigger
 * @param {string} [options.rootMargin='0px 0px -40px 0px'] - margin so element triggers slightly before fully in view
 * @returns {[React.RefObject, boolean]}
 */
export function useInView({ threshold = 0.1, rootMargin = '0px 0px -40px 0px' } = {}) {
  const ref = useRef(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsInView(true)
      },
      { threshold, rootMargin }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, rootMargin])

  return [ref, isInView]
}
