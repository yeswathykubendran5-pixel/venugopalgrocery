import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { Product } from '../data/products'

export interface CartItem extends Product { qty: number }

type Action =
  | { type: 'ADD'; product: Product }
  | { type: 'REMOVE'; id: string }
  | { type: 'INC'; id: string }
  | { type: 'DEC'; id: string }
  | { type: 'CLEAR' }

const load = (): CartItem[] => {
  try { return JSON.parse(localStorage.getItem('vg_cart') || '[]') } catch { return [] }
}

const reducer = (state: CartItem[], action: Action): CartItem[] => {
  switch (action.type) {
    case 'ADD': {
      const ex = state.find(i => i.id === action.product.id)
      if (ex) return state.map(i => i.id === action.product.id ? { ...i, qty: i.qty + 1 } : i)
      return [...state, { ...action.product, qty: 1 }]
    }
    case 'REMOVE': return state.filter(i => i.id !== action.id)
    case 'INC':    return state.map(i => i.id === action.id ? { ...i, qty: i.qty + 1 } : i)
    case 'DEC':    return state.map(i => i.id === action.id && i.qty > 1 ? { ...i, qty: i.qty - 1 } : i).filter(i => i.qty > 0)
    case 'CLEAR':  return []
    default: return state
  }
}

const CartCtx = createContext<{
  cart: CartItem[]
  add: (p: Product) => void
  remove: (id: string) => void
  inc: (id: string) => void
  dec: (id: string) => void
  clear: () => void
  total: number
  count: number
}>({} as any)

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, dispatch] = useReducer(reducer, [], load)
  useEffect(() => { localStorage.setItem('vg_cart', JSON.stringify(cart)) }, [cart])
  const total = cart.reduce((s, i) => {
    const disc = i.discount ? i.price * (1 - i.discount / 100) : i.price
    return s + disc * i.qty
  }, 0)
  const count = cart.reduce((s, i) => s + i.qty, 0)
  return (
    <CartCtx.Provider value={{
      cart,
      add: p => dispatch({ type: 'ADD', product: p }),
      remove: id => dispatch({ type: 'REMOVE', id }),
      inc: id => dispatch({ type: 'INC', id }),
      dec: id => dispatch({ type: 'DEC', id }),
      clear: () => dispatch({ type: 'CLEAR' }),
      total, count
    }}>
      {children}
    </CartCtx.Provider>
  )
}

export const useCart = () => useContext(CartCtx)
