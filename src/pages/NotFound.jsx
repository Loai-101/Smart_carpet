import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { useTranslation } from 'react-i18next'
import { Home } from 'lucide-react'
import { Button } from '../components/Button'

export default function NotFound() {
  const { t } = useTranslation()

  return (
    <>
      <Helmet>
        <title>{t('notFound.title')} | Smart Prayer Mat</title>
      </Helmet>

      <div className="min-h-screen flex flex-col items-center justify-center px-4">
        <div className="text-center max-w-md">
          <p className="text-6xl font-bold text-emerald-600/80 mb-4">404</p>
          <h1 className="text-2xl md:text-3xl font-bold text-charcoal-900 mb-3">
            {t('notFound.title')}
          </h1>
          <p className="text-charcoal-600 mb-8">{t('notFound.message')}</p>
          <Button to="/" size="lg" className="inline-flex items-center gap-2">
            <Home className="w-5 h-5" />
            {t('notFound.backHome')}
          </Button>
        </div>
      </div>
    </>
  )
}
