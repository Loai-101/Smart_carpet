import { createContext, useContext, useReducer, useEffect } from 'react'

const CART_KEY = 'smart-prayer-mat-cart'

const initialState = { items: [] }

function cartReducer(state, action) {
  switch (action.type) {
    case 'LOAD':
      return { items: action.payload || [] }
    case 'ADD':
      const existing = state.items.find((i) => i.id === action.payload.id)
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.id === action.payload.id
              ? { ...i, quantity: i.quantity + (action.payload.quantity || 1) }
              : i
          ),
        }
      }
      return {
        items: [...state.items, { ...action.payload, quantity: action.payload.quantity || 1 }],
      }
    case 'REMOVE':
      return { items: state.items.filter((i) => i.id !== action.payload) }
    case 'UPDATE_QTY':
      if (action.payload.quantity <= 0) {
        return { items: state.items.filter((i) => i.id !== action.payload.id) }
      }
      return {
        items: state.items.map((i) =>
          i.id === action.payload.id ? { ...i, quantity: action.payload.quantity } : i
        ),
      }
    case 'CLEAR':
      return { items: [] }
    default:
      return state
  }
}

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(CART_KEY)
      if (stored) dispatch({ type: 'LOAD', payload: JSON.parse(stored) })
    } catch (_) {}
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(state.items))
    } catch (_) {}
  }, [state.items])

  const addItem = (item, quantity = 1) =>
    dispatch({ type: 'ADD', payload: { ...item, quantity } })
  const removeItem = (id) => dispatch({ type: 'REMOVE', payload: id })
  const updateQuantity = (id, quantity) =>
    dispatch({ type: 'UPDATE_QTY', payload: { id, quantity } })
  const clearCart = () => dispatch({ type: 'CLEAR' })

  const count = state.items.reduce((acc, i) => acc + i.quantity, 0)
  const total = state.items.reduce((acc, i) => acc + i.price * i.quantity, 0)

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        count,
        total,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
