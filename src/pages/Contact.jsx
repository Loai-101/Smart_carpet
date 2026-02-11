import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useTranslation } from 'react-i18next'
import { Mail, MessageCircle } from 'lucide-react'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { useToast } from '../context/ToastContext'

const WHATSAPP_PLACEHOLDER = '966500000000'
const EMAIL_PLACEHOLDER = 'support@smartprayermat.example'

export default function Contact() {
  const { t } = useTranslation()
  const { addToast } = useToast()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = t('validation.required')
    if (!form.email.trim()) e.email = t('validation.required')
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = t('validation.email')
    if (!form.message.trim()) e.message = t('validation.required')
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    console.log('Contact form:', form)
    addToast(t('contact.success'))
    setForm({ name: '', email: '', message: '' })
    setErrors({})
  }

  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: null }))
  }

  return (
    <>
      <Helmet>
        <title>{t('contact.title')} | Smart Prayer Mat</title>
        <meta name="description" content={t('contact.subtitle')} />
      </Helmet>

      <div className="min-h-screen py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold text-charcoal-900 mb-2 text-center">
            {t('contact.title')}
          </h1>
          <p className="text-charcoal-600 text-center mb-10">{t('contact.subtitle')}</p>

          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <Button
              href={`https://wa.me/${WHATSAPP_PLACEHOLDER}`}
              variant="outline"
              size="lg"
              className="flex-1 flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              {t('contact.whatsapp')}
            </Button>
            <Button
              href={`mailto:${EMAIL_PLACEHOLDER}`}
              variant="secondary"
              size="lg"
              className="flex-1 flex items-center justify-center gap-2"
            >
              <Mail className="w-5 h-5" />
              {t('contact.emailLabel')}
            </Button>
          </div>

          <Card>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block font-semibold text-charcoal-900 mb-2">
                  {t('contact.form.name')} *
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-sand-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-shadow"
                  placeholder={t('contact.form.name')}
                  aria-invalid={!!errors.name}
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                )}
              </div>
              <div>
                <label className="block font-semibold text-charcoal-900 mb-2">
                  {t('contact.form.email')} *
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => update('email', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-sand-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-shadow"
                  placeholder={t('contact.form.email')}
                  aria-invalid={!!errors.email}
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                )}
              </div>
              <div>
                <label className="block font-semibold text-charcoal-900 mb-2">
                  {t('contact.form.message')} *
                </label>
                <textarea
                  value={form.message}
                  onChange={(e) => update('message', e.target.value)}
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border border-sand-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-shadow resize-none"
                  placeholder={t('contact.form.message')}
                  aria-invalid={!!errors.message}
                />
                {errors.message && (
                  <p className="mt-1 text-sm text-red-600">{errors.message}</p>
                )}
              </div>
              <Button type="submit" size="lg" className="w-full">
                {t('contact.submit')}
              </Button>
            </form>
          </Card>

          <div className="mt-8 flex justify-center gap-6">
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-sand-200 flex items-center justify-center text-charcoal-600 hover:bg-emerald-100 hover:text-emerald-600 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500"
              aria-label="Facebook"
            >
              <span className="text-lg font-bold">f</span>
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-sand-200 flex items-center justify-center text-charcoal-600 hover:bg-emerald-100 hover:text-emerald-600 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500"
              aria-label="Twitter"
            >
              <span className="text-lg font-bold">𝕏</span>
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-sand-200 flex items-center justify-center text-charcoal-600 hover:bg-emerald-100 hover:text-emerald-600 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500"
              aria-label="Instagram"
            >
              <span className="text-lg font-bold">📷</span>
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
