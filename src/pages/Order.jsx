import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { product as productData } from '../data/product'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { Button } from '../components/Button'
import { Card } from '../components/Card'

const initialForm = {
  fullName: '',
  phone: '',
  address: '',
  city: '',
  quantity: 1,
  notes: '',
}

export default function Order() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { items, total, clearCart } = useCart()
  const { addToast } = useToast()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})

  const orderItems = items.length > 0 ? items : [{ id: productData.id, name: t(productData.nameKey), price: productData.price, quantity: form.quantity }]
  const orderTotal = items.length > 0 ? total : productData.price * form.quantity

  const validate = () => {
    const e = {}
    if (!form.fullName.trim()) e.fullName = t('validation.required')
    if (!form.phone.trim()) e.phone = t('validation.required')
    else if (!/^[\d\s\-\+\(\)]{8,}$/.test(form.phone)) e.phone = t('validation.phone')
    if (!form.address.trim()) e.address = t('validation.required')
    if (!form.city.trim()) e.city = t('validation.required')
    if (form.quantity < 1) e.quantity = t('validation.required')
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    const payload = {
      customer: {
        fullName: form.fullName,
        phone: form.phone,
        address: form.address,
        city: form.city,
        notes: form.notes,
      },
      quantity: form.quantity,
      items: orderItems,
      subtotal: orderTotal,
    }
    console.log('Order payload:', payload)
    addToast(t('order.success'))
    clearCart()
    setForm(initialForm)
    navigate('/')
  }

  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: null }))
  }

  return (
    <>
      <Helmet>
        <title>{t('order.title')} | Smart Prayer Mat</title>
        <meta name="description" content={t('order.subtitle')} />
      </Helmet>

      <div className="min-h-screen py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold text-charcoal-900 mb-2 text-center">
            {t('order.title')}
          </h1>
          <p className="text-charcoal-600 text-center mb-10">{t('order.subtitle')}</p>

          <form onSubmit={handleSubmit} className="grid lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3 space-y-6">
              <Card>
                <label className="block text-lg font-semibold text-charcoal-900 mb-4">
                  {t('order.form.fullName')} *
                </label>
                <input
                  type="text"
                  value={form.fullName}
                  onChange={(e) => update('fullName', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-sand-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-shadow"
                  placeholder={t('order.form.fullName')}
                  aria-invalid={!!errors.fullName}
                  aria-describedby={errors.fullName ? 'err-fullName' : undefined}
                />
                {errors.fullName && (
                  <p id="err-fullName" className="mt-1 text-sm text-red-600">
                    {errors.fullName}
                  </p>
                )}
              </Card>

              <Card>
                <label className="block text-lg font-semibold text-charcoal-900 mb-4">
                  {t('order.form.phone')} *
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => update('phone', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-sand-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-shadow"
                  placeholder={t('order.form.phone')}
                  aria-invalid={!!errors.phone}
                />
                {errors.phone && (
                  <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
                )}
              </Card>

              <Card>
                <label className="block text-lg font-semibold text-charcoal-900 mb-4">
                  {t('order.form.address')} *
                </label>
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => update('address', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-sand-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-shadow"
                  placeholder={t('order.form.address')}
                  aria-invalid={!!errors.address}
                />
                {errors.address && (
                  <p className="mt-1 text-sm text-red-600">{errors.address}</p>
                )}
              </Card>

              <Card>
                <label className="block text-lg font-semibold text-charcoal-900 mb-4">
                  {t('order.form.city')} *
                </label>
                <input
                  type="text"
                  value={form.city}
                  onChange={(e) => update('city', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-sand-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-shadow"
                  placeholder={t('order.form.city')}
                  aria-invalid={!!errors.city}
                />
                {errors.city && (
                  <p className="mt-1 text-sm text-red-600">{errors.city}</p>
                )}
              </Card>

              <Card>
                <label className="block text-lg font-semibold text-charcoal-900 mb-4">
                  {t('order.form.quantity')} *
                </label>
                <input
                  type="number"
                  min="1"
                  max="99"
                  value={form.quantity}
                  onChange={(e) => update('quantity', parseInt(e.target.value, 10) || 1)}
                  className="w-full px-4 py-3 rounded-xl border border-sand-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-shadow"
                  aria-invalid={!!errors.quantity}
                />
                {errors.quantity && (
                  <p className="mt-1 text-sm text-red-600">{errors.quantity}</p>
                )}
              </Card>

              <Card>
                <label className="block text-lg font-semibold text-charcoal-900 mb-4">
                  {t('order.form.notes')}
                </label>
                <textarea
                  value={form.notes}
                  onChange={(e) => update('notes', e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-sand-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-shadow resize-none"
                  placeholder={t('order.form.notes')}
                />
              </Card>
            </div>

            <div className="lg:col-span-2">
              <div className="lg:sticky lg:top-24">
                <Card>
                  <h2 className="text-lg font-semibold text-charcoal-900 mb-4">
                    {t('order.summary')}
                  </h2>
                  <ul className="space-y-2 mb-4">
                    {orderItems.map((item) => (
                      <li
                        key={item.id}
                        className="flex justify-between text-charcoal-700"
                      >
                        <span>
                          {item.name} × {item.quantity}
                        </span>
                        <span className="font-medium">
                          {item.price * item.quantity} {productData.currency}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="border-t border-sand-200 pt-4 flex justify-between font-semibold text-charcoal-900">
                    <span>{t('order.subtotal')}</span>
                    <span>
                      {orderTotal} {productData.currency}
                    </span>
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full mt-6"
                  >
                    {t('order.submit')}
                  </Button>
                </Card>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}
