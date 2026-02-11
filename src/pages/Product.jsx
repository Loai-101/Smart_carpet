import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useTranslation } from 'react-i18next'
import { product as productData } from '../data/product'
import { useCart } from '../context/CartContext'
import { useCurrency } from '../context/CurrencyContext'
import { useToast } from '../context/ToastContext'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { ProductQuantitySelector } from '../components/ProductQuantitySelector'

export default function Product() {
  const { t } = useTranslation()
  const { addItem } = useCart()
  const { addToast } = useToast()
  const { formatPriceIn } = useCurrency()
  const [quantity, setQuantity] = useState(1)
  const [activeImage, setActiveImage] = useState(0)
  const totalPrice = productData.price * quantity

  const product = {
    ...productData,
    name: t(productData.nameKey),
    description: t(productData.descriptionKey),
  }

  const handleAddToCart = () => {
    addItem(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
      },
      quantity
    )
    addToast(t('product.addedToCart'))
  }

  return (
    <>
      <Helmet>
        <title>{product.name} | Smart Prayer Mat</title>
        <meta name="description" content={product.description} />
      </Helmet>

      <div className="min-h-screen py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-4">
              <div className="aspect-square max-w-lg mx-auto rounded-2xl overflow-hidden bg-gradient-to-br from-sand-200 to-sand-300 border border-sand-400/50 shadow-xl">
                <img
                  src={product.images[activeImage]}
                  alt={`${product.name} - ${activeImage + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex gap-3 justify-center flex-wrap">
                {product.images.map((src, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveImage(i)}
                    className={`w-16 h-16 rounded-xl border-2 overflow-hidden transition-colors flex-shrink-0 ${
                      activeImage === i
                        ? 'border-emerald-600 bg-emerald-50 ring-2 ring-emerald-600/30'
                        : 'border-sand-300 hover:border-sand-400'
                    }`}
                  >
                    <img
                      src={src}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:sticky lg:top-24">
              <Card className="h-full flex flex-col">
                <h1 className="text-2xl md:text-3xl font-bold text-charcoal-900 mb-2">
                  {product.name}
                </h1>
                <p className="text-charcoal-600 mb-6">{product.description}</p>

                <div className="mb-6">
                  <span className="text-sm text-charcoal-500">{t('product.price')}</span>
                  <p className="text-2xl font-bold text-emerald-700">
                    {formatPriceIn(totalPrice, 'BHD')}
                  </p>
                  {quantity > 1 && (
                    <p className="text-sm text-charcoal-500 mt-1">
                      {formatPriceIn(product.price, 'BHD')} × {quantity}
                    </p>
                  )}
                </div>

                <div className="mb-6">
                  <h3 className="font-semibold text-charcoal-900 mb-2">
                    {t('product.specs')}
                  </h3>
                  <ul className="space-y-1.5 text-charcoal-600">
                    {product.specs.map((spec) => (
                      <li key={spec.key} className="flex gap-2">
                        <span className="font-medium text-charcoal-700">{spec.key}:</span>
                        <span>{spec.value}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6">
                  <h3 className="font-semibold text-charcoal-900 mb-2">
                    {t('product.inTheBox')}
                  </h3>
                  <ul className="list-disc list-inside text-charcoal-600 space-y-1">
                    {product.inTheBox.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-6 border-t border-sand-200 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                  <div className="flex items-center gap-3">
                    <span className="text-charcoal-700 font-medium">
                      {t('product.quantity')}:
                    </span>
                    <ProductQuantitySelector
                      value={quantity}
                      onChange={setQuantity}
                      max={99}
                    />
                  </div>
                  <Button
                    size="lg"
                    onClick={handleAddToCart}
                    className="w-full sm:w-auto shrink-0"
                  >
                    {t('product.addToCart')}
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
