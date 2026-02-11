import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ChevronDown } from 'lucide-react'
import { Card } from './Card'

const faqKeys = [
  { q: 'faq.q1', a: 'faq.a1' },
  { q: 'faq.q2', a: 'faq.a2' },
  { q: 'faq.q3', a: 'faq.a3' },
  { q: 'faq.q4', a: 'faq.a4' },
  { q: 'faq.q5', a: 'faq.a5' },
]

export function FAQAccordion() {
  const { t } = useTranslation()
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <div className="space-y-3 max-w-3xl mx-auto">
      {faqKeys.map((item, index) => {
        const isOpen = openIndex === index
        return (
          <Card key={item.q} glass className="overflow-hidden p-0">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="w-full flex items-center justify-between gap-4 p-6 text-start focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-inset rounded-2xl"
              aria-expanded={isOpen}
              aria-controls={`faq-answer-${index}`}
              id={`faq-question-${index}`}
            >
              <span className="font-semibold text-charcoal-900">{t(item.q)}</span>
              <ChevronDown
                className={`w-5 h-5 text-charcoal-500 shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            <div
              id={`faq-answer-${index}`}
              role="region"
              aria-labelledby={`faq-question-${index}`}
              className={`grid transition-[grid-template-rows] duration-200 ${
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-6 pb-6 pt-0 text-charcoal-600 border-t border-sand-200">
                  {t(item.a)}
                </p>
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
