import { useTranslation } from 'react-i18next'
import { Quote } from 'lucide-react'
import { Card } from './Card'

export function TestimonialCard({ quoteKey, nameKey }) {
  const { t, i18n } = useTranslation()
  const isRtl = i18n.language === 'ar'
  return (
    <Card className="relative overflow-hidden border-sand-200/80" dir={isRtl ? 'rtl' : 'ltr'}>
      <Quote className="absolute top-5 end-5 w-12 h-12 text-emerald-200/90" />
      <p className="text-charcoal-700 mb-6 pe-14 text-lg leading-relaxed">
        "{t(quoteKey)}"
      </p>
      <p className="font-semibold text-charcoal-900 text-base">{t(nameKey)}</p>
    </Card>
  )
}
