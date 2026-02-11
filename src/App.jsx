import { HelmetProvider } from 'react-helmet-async'
import { CartProvider } from './context/CartContext'
import { CurrencyProvider } from './context/CurrencyContext'
import { ToastProvider } from './context/ToastContext'
import { AppRouter } from './router'

export default function App() {
  return (
    <HelmetProvider>
      <CurrencyProvider>
        <CartProvider>
          <ToastProvider>
            <AppRouter />
          </ToastProvider>
        </CartProvider>
      </CurrencyProvider>
    </HelmetProvider>
  )
}
