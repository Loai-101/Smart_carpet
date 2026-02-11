import { useTranslation } from 'react-i18next'

export function SectionHeading({ titleKey, subtitleKey, title, subtitle }) {
  const { t } = useTranslation()
  const titleText = title ?? (titleKey ? t(titleKey) : '')
  const subtitleText = subtitle ?? (subtitleKey ? t(subtitleKey) : '')

  return (
    <div className="text-center mb-14">
      <h2 className="text-2xl md:text-4xl font-bold text-charcoal-900 mb-3 tracking-tight">
        {titleText}
      </h2>
      {subtitleText ? (
        <>
          <div className="w-12 h-0.5 rounded-full bg-emerald-500 mx-auto mb-4" />
          <p className="text-charcoal-600 max-w-2xl mx-auto text-lg leading-relaxed">
            {subtitleText}
          </p>
        </>
      ) : (
        <div className="w-12 h-0.5 rounded-full bg-emerald-500 mx-auto mt-2 mb-2" />
      )}
    </div>
  )
}
