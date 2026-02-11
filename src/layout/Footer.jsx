import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const footerLinks = [
  { to: '/', key: 'nav.home' },
  { to: '/product', key: 'nav.product' },
  { to: '/order', key: 'nav.order' },
  { to: '/contact', key: 'nav.contact' },
]

export function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  return (
    <footer className="bg-charcoal-900 text-charcoal-300 mt-24">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-white font-semibold">Smart Prayer Mat</p>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap items-center justify-center gap-6">
              {footerLinks.map(({ to, key }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="hover:text-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 rounded transition-colors"
                  >
                    {t(key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-8 text-center text-sm text-charcoal-500">
          {t('footer.copyright', { year })}
        </p>
      </div>
    </footer>
  )
}
