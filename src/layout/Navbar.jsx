import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Menu, X, ShoppingCart, Globe } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useCurrency } from '../context/CurrencyContext'

const navLinks = [
  { to: '/', key: 'nav.home' },
  { to: '/product', key: 'nav.product' },
  { to: '/contact', key: 'nav.contact' },
]

const CURRENCY_OPTIONS = [
  { value: 'SAR', key: 'nav.currencySAR' },
  { value: 'AED', key: 'nav.currencyAED' },
  { value: 'KWD', key: 'nav.currencyKWD' },
  { value: 'BHD', key: 'nav.currencyBHD' },
  { value: 'OMR', key: 'nav.currencyOMR' },
  { value: 'QAR', key: 'nav.currencyQAR' },
  { value: 'USD', key: 'nav.currencyDollar' },
  { value: 'EUR', key: 'nav.currencyEuro' },
]

export function Navbar() {
  const { t, i18n } = useTranslation()
  const location = useLocation()
  const { count } = useCart()
  const { currency, setCurrency } = useCurrency()
  const [mobileOpen, setMobileOpen] = useState(false)

  const isRtl = i18n.language === 'ar'
  const switchLang = () => {
    const next = isRtl ? 'en' : 'ar'
    i18n.changeLanguage(next)
    localStorage.setItem('lang', next)
    document.documentElement.setAttribute('dir', next === 'ar' ? 'rtl' : 'ltr')
    document.documentElement.setAttribute('lang', next === 'ar' ? 'ar' : 'en')
    setMobileOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 bg-white/[0.98] backdrop-blur-lg border-b border-sand-200 shadow-sm">
      <nav className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="text-xl font-bold text-charcoal-900 hover:text-emerald-600 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 rounded-lg"
        >
          {t('nav.brand')}
        </Link>

        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map(({ to, key }) => (
            <li key={to}>
              <Link
                to={to}
                className={`px-4 py-2 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                  location.pathname === to
                    ? 'text-emerald-600 bg-emerald-50'
                    : 'text-charcoal-700 hover:bg-sand-100'
                }`}
              >
                {t(key)}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="px-3 py-2 rounded-lg text-charcoal-700 bg-sand-50 border border-sand-200 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 cursor-pointer"
            aria-label={t('nav.currency')}
          >
            {CURRENCY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {t(opt.key)}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={switchLang}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-charcoal-700 hover:bg-sand-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors font-medium"
            aria-label={isRtl ? 'Switch to English' : 'Switch to Arabic'}
          >
            <Globe className="w-4 h-4" />
            <span>{isRtl ? 'EN' : 'AR'}</span>
          </button>

          <Link
            to="/order"
            className="relative p-2 rounded-lg text-charcoal-700 hover:bg-sand-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors"
            aria-label={t('nav.cart')}
          >
            <ShoppingCart className="w-5 h-5" />
            {count > 0 && (
              <span className="absolute -top-0.5 -end-0.5 w-5 h-5 rounded-full bg-emerald-600 text-white text-xs font-bold flex items-center justify-center">
                {count > 99 ? '99+' : count}
              </span>
            )}
          </Link>

          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-charcoal-700 hover:bg-sand-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="md:hidden border-t border-sand-200 bg-white/95 backdrop-blur-md">
          <div className="px-4 pt-4 pb-2">
            <label className="block text-sm font-medium text-charcoal-600 mb-1">{t('nav.currency')}</label>
            <select
              value={currency}
              onChange={(e) => { setCurrency(e.target.value); setMobileOpen(false) }}
              className="w-full px-3 py-2 rounded-lg text-charcoal-700 bg-sand-50 border border-sand-200"
            >
              {CURRENCY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{t(opt.key)}</option>
              ))}
            </select>
          </div>
          <ul className="px-4 py-4 flex flex-col gap-1">
            {navLinks.map(({ to, key }) => (
              <li key={to}>
                <Link
                  to={to}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-4 py-3 rounded-lg font-medium ${
                    location.pathname === to
                      ? 'text-emerald-600 bg-emerald-50'
                      : 'text-charcoal-700 hover:bg-sand-100'
                  }`}
                >
                  {t(key)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
