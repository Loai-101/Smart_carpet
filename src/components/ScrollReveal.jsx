import { useInView } from '../hooks/useInView'

/**
 * Wraps children and adds scroll-reveal animation when the element enters the viewport.
 * Use className "scroll-reveal" for base styles; "scroll-reveal-stagger" for staggered children.
 */
export function ScrollReveal({ children, className = '', as: Tag = 'div', ...props }) {
  const [ref, isInView] = useInView({ threshold: 0.08, rootMargin: '0px 0px -50px 0px' })
  const visibleClass = isInView ? 'scroll-reveal-visible' : ''
  return (
    <Tag
      ref={ref}
      className={`scroll-reveal ${visibleClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </Tag>
  )
}
