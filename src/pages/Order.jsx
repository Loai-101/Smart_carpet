import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useCurrency } from '../context/CurrencyContext'
import { useToast } from '../context/ToastContext'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { ShoppingBag, Truck, CreditCard } from 'lucide-react'

const SHIPPING_STANDARD_SAR = 0
const SHIPPING_EXPRESS_SAR = 50

const initialForm = {
  fullName: '',
  phone: '',
  address: '',
  city: '',
  country: '',
  postalCode: '',
  shippingMethod: 'standard',
  notes: '',
}

export default function Order() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { items, total, clearCart, removeItem } = useCart()
  const { formatPriceIn } = useCurrency()
  const { addToast } = useToast()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})

  const shippingCostSAR = form.shippingMethod === 'express' ? SHIPPING_EXPRESS_SAR : SHIPPING_STANDARD_SAR
  const orderTotalSAR = total + shippingCostSAR

  const validate = () => {
    const e = {}
    if (!form.fullName.trim()) e.fullName = t('validation.required')
    if (!form.phone.trim()) e.phone = t('validation.required')
    else if (!/^[\d\s\-\+\(\)]{8,}$/.test(form.phone)) e.phone = t('validation.phone')
    if (!form.address.trim()) e.address = t('validation.required')
    if (!form.city.trim()) e.city = t('validation.required')
    if (!form.country.trim()) e.country = t('validation.required')
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (items.length === 0) return
    if (!validate()) return
    const payload = {
      customer: {
        fullName: form.fullName,
        phone: form.phone,
        address: form.address,
        city: form.city,
        country: form.country,
        postalCode: form.postalCode || undefined,
        notes: form.notes || undefined,
      },
      shippingMethod: form.shippingMethod,
      shippingCostSAR,
      items,
      subtotalSAR: total,
      totalSAR: orderTotalSAR,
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

  if (items.length === 0) {
    return (
      <>
        <Helmet>
          <title>{t('order.title')} | Smart Prayer Mat</title>
        </Helmet>
        <div className="min-h-screen py-12 px-4 flex items-center justify-center">
          <div className="max-w-md mx-auto text-center">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-sand-100 flex items-center justify-center">
              <ShoppingBag className="w-8 h-8 text-charcoal-500" />
            </div>
            <h1 className="text-2xl font-bold text-charcoal-900 mb-2">{t('order.emptyCart')}</h1>
            <p className="text-charcoal-600 mb-6">{t('order.emptyCartCta')}</p>
            <Button to="/product" size="lg">
              {t('nav.product')}
            </Button>
          </div>
        </div>
      </>
    )
  }

  const steps = [
    { key: 'cart', label: t('order.steps.cart'), icon: ShoppingBag },
    { key: 'shipping', label: t('order.steps.shipping'), icon: Truck },
    { key: 'review', label: t('order.steps.review'), icon: CreditCard },
  ]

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
          <p className="text-charcoal-600 text-center mb-8">{t('order.subtitle')}</p>

          <div className="flex items-center justify-center gap-2 mb-10 flex-wrap">
            {steps.map((step, i) => {
              const Icon = step.icon
              return (
                <div key={step.key} className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <Icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{step.label}</span>
                  </div>
                  {i < steps.length - 1 && (
                    <span className="text-sand-400" aria-hidden>→</span>
                  )}
                </div>
              )
            })}
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <section aria-labelledby="order-summary-heading">
              <h2 id="order-summary-heading" className="text-lg font-semibold text-charcoal-900 mb-4 flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-emerald-600" />
                {t('order.summary')}
              </h2>
              <Card className="mb-6">
                <ul className="space-y-4">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex gap-4 items-center py-3 border-b border-sand-100 last:border-0 last:pb-0 first:pt-0"
                    >
                      {item.image && (
                        <img
                          src={item.image}
                          alt=""
                          className="w-16 h-16 rounded-lg object-cover bg-sand-100 flex-shrink-0"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-charcoal-900">{item.name}</p>
                        <p className="text-sm text-charcoal-500">
                          {formatPriceIn(item.price, 'BHD')} × {item.quantity}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-charcoal-900">
                          {formatPriceIn(item.price * item.quantity, 'BHD')}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="text-red-600 hover:text-red-700 text-sm font-medium"
                          aria-label={t('order.removeItem')}
                        >
                          {t('order.removeItem')}
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="border-t border-sand-200 pt-4 mt-4 flex justify-between text-charcoal-700">
                  <span>{t('order.subtotal')}</span>
                  <span className="font-semibold">{formatPriceIn(total, 'BHD')}</span>
                </div>
              </Card>
            </section>

            <section aria-labelledby="shipping-heading">
              <h2 id="shipping-heading" className="text-lg font-semibold text-charcoal-900 mb-4 flex items-center gap-2">
                <Truck className="w-5 h-5 text-emerald-600" />
                {t('order.shippingTitle')}
              </h2>
              <div className="grid sm:grid-cols-2 gap-6">
                <Card>
                  <label className="block text-sm font-semibold text-charcoal-900 mb-2">
                    {t('order.form.fullName')} *
                  </label>
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={(e) => update('fullName', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-sand-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                    placeholder={t('order.form.fullName')}
                    aria-invalid={!!errors.fullName}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-sm text-red-600">{errors.fullName}</p>
                  )}
                </Card>
                <Card>
                  <label className="block text-sm font-semibold text-charcoal-900 mb-2">
                    {t('order.form.phone')} *
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => update('phone', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-sand-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                    placeholder={t('order.form.phone')}
                    aria-invalid={!!errors.phone}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
                  )}
                </Card>
                <Card className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-charcoal-900 mb-2">
                    {t('order.form.address')} *
                  </label>
                  <input
                    type="text"
                    value={form.address}
                    onChange={(e) => update('address', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-sand-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                    placeholder={t('order.form.address')}
                    aria-invalid={!!errors.address}
                  />
                  {errors.address && (
                    <p className="mt-1 text-sm text-red-600">{errors.address}</p>
                  )}
                </Card>
                <Card>
                  <label className="block text-sm font-semibold text-charcoal-900 mb-2">
                    {t('order.form.city')} *
                  </label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => update('city', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-sand-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                    placeholder={t('order.form.city')}
                    aria-invalid={!!errors.city}
                  />
                  {errors.city && (
                    <p className="mt-1 text-sm text-red-600">{errors.city}</p>
                  )}
                </Card>
                <Card>
                  <label className="block text-sm font-semibold text-charcoal-900 mb-2">
                    {t('order.form.country')} *
                  </label>
                  <input
                    type="text"
                    value={form.country}
                    onChange={(e) => update('country', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-sand-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                    placeholder={t('order.form.country')}
                    aria-invalid={!!errors.country}
                  />
                  {errors.country && (
                    <p className="mt-1 text-sm text-red-600">{errors.country}</p>
                  )}
                </Card>
                <Card>
                  <label className="block text-sm font-semibold text-charcoal-900 mb-2">
                    {t('order.form.postalCode')}
                  </label>
                  <input
                    type="text"
                    value={form.postalCode}
                    onChange={(e) => update('postalCode', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-sand-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                    placeholder={t('order.form.postalCode')}
                  />
                </Card>
                <Card className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-charcoal-900 mb-3">
                    {t('order.shippingMethod')}
                  </label>
                  <div className="flex flex-wrap gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="shippingMethod"
                        value="standard"
                        checked={form.shippingMethod === 'standard'}
                        onChange={(e) => update('shippingMethod', e.target.value)}
                        className="text-emerald-600 focus:ring-emerald-500"
                      />
                      <span className="text-charcoal-700">{t('order.shippingStandard')}</span>
                      <span className="text-emerald-600 font-medium">{formatPriceIn(0, 'BHD')}</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="shippingMethod"
                        value="express"
                        checked={form.shippingMethod === 'express'}
                        onChange={(e) => update('shippingMethod', e.target.value)}
                        className="text-emerald-600 focus:ring-emerald-500"
                      />
                      <span className="text-charcoal-700">{t('order.shippingExpress')}</span>
                      <span className="text-emerald-600 font-medium">
                        {formatPriceIn(SHIPPING_EXPRESS_SAR, 'BHD')}
                      </span>
                    </label>
                  </div>
                </Card>
                <Card className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-charcoal-900 mb-2">
                    {t('order.form.notes')}
                  </label>
                  <textarea
                    value={form.notes}
                    onChange={(e) => update('notes', e.target.value)}
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-sand-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none resize-none"
                    placeholder={t('order.form.notes')}
                  />
                </Card>
              </div>
            </section>

            <section aria-labelledby="payment-heading">
              <h2 id="payment-heading" className="text-lg font-semibold text-charcoal-900 mb-4 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-emerald-600" />
                {t('order.paymentTitle')}
              </h2>
              <Card className="space-y-4">
                <p className="text-charcoal-600 text-sm">{t('order.paymentNote')}</p>
                <div className="border-t border-sand-200 pt-4 space-y-2">
                  <div className="flex justify-between text-charcoal-700">
                    <span>{t('order.subtotal')}</span>
                    <span>{formatPriceIn(total, 'BHD')}</span>
                  </div>
                  <div className="flex justify-between text-charcoal-700">
                    <span>{t('order.shippingCost')}</span>
                    <span>{formatPriceIn(shippingCostSAR, 'BHD')}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold text-charcoal-900 pt-2 border-t border-sand-200">
                    <span>{t('order.total')}</span>
                    <span className="text-emerald-700">{formatPriceIn(orderTotalSAR, 'BHD')}</span>
                  </div>
                </div>
                <Button type="submit" size="lg" className="w-full mt-4">
                  {t('order.submit')}
                </Button>
              </Card>
            </section>
          </form>
        </div>
      </div>
    </>
  )
}
