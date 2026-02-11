import { createContext, useContext, useState, useEffect } from 'react'

const CURRENCY_KEY = 'smart-prayer-mat-currency'

// GCC + USD/EUR. Base price is in SAR; rate = SAR per 1 unit of currency (so value = priceInSAR * rate gives amount in that currency)
const RATES = {
  SAR: 1,
  AED: 0.98,
  KWD: 0.0816,
  BHD: 0.1,
  OMR: 0.105,
  QAR: 0.98,
  USD: 0.27,
  EUR: 0.25,
}
const SYMBOLS = { SAR: 'ر.س', AED: 'د.إ', KWD: 'د.ك', BHD: 'د.ب', OMR: 'ر.ع', QAR: 'ر.ق', USD: '$', EUR: '€' }
const CODES = { SAR: 'SAR', AED: 'AED', KWD: 'KWD', BHD: 'BHD', OMR: 'OMR', QAR: 'QAR', USD: 'USD', EUR: 'EUR' }
const VALID_CURRENCIES = ['SAR', 'AED', 'KWD', 'BHD', 'OMR', 'QAR', 'USD', 'EUR']

const CurrencyContext = createContext(null)

export function CurrencyProvider({ children }) {
  const [currency, setCurrencyState] = useState(() => {
    try {
      return localStorage.getItem(CURRENCY_KEY) || 'SAR'
    } catch {
      return 'SAR'
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(CURRENCY_KEY, currency)
    } catch (_) {}
  }, [currency])

  const setCurrency = (code) => {
    if (VALID_CURRENCIES.includes(code)) setCurrencyState(code)
  }

  const convert = (priceInSAR) => {
    const rate = RATES[currency]
    const value = Math.round(priceInSAR * rate)
    return { value, symbol: SYMBOLS[currency], code: CODES[currency] }
  }

  const formatPrice = (priceInSAR) => {
    const { value, symbol, code } = convert(priceInSAR)
    return `${value} ${code}`
  }

  const formatPriceIn = (priceInSAR, currencyCode = currency) => {
    if (!VALID_CURRENCIES.includes(currencyCode)) currencyCode = currency
    const rate = RATES[currencyCode]
    const value = Math.round(priceInSAR * rate)
    return `${value} ${CODES[currencyCode]}`
  }

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        setCurrency,
        symbol: SYMBOLS[currency],
        code: CODES[currency],
        convert,
        formatPrice,
        formatPriceIn,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  )
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext)
  if (!ctx) throw new Error('useCurrency must be used within CurrencyProvider')
  return ctx
}
