import { HelmetProvider } from 'react-helmet-async'
import { CartProvider } from './context/CartContext'
import { ToastProvider } from './context/ToastContext'
import { AppRouter } from './router'

export default function App() {
  return (
    <HelmetProvider>
      <CartProvider>
        <ToastProvider>
          <AppRouter />
        </ToastProvider>
      </CartProvider>
    </HelmetProvider>
  )
}
