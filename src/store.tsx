import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from 'react'
import { productById, promoCodes, TRACKING_STAGES } from './data'

export interface CartItem {
  productId: string
  qty: number
  color: string
  size: string
}

export interface Address {
  id: string
  label: string
  name: string
  line1: string
  city: string
  state: string
  zip: string
  phone: string
  default?: boolean
}

export interface PaymentCard {
  id: string
  brand: string
  last4: string
  expiry: string
  default?: boolean
}

export interface Order {
  id: string
  items: CartItem[]
  total: number
  subtotal: number
  shipping: number
  tax: number
  discount: number
  placedAt: string
  stageIndex: number
  tracking: string
  eta: string
  address: string
}

export interface UserReview {
  productId: string
  rating: number
  title: string
  text: string
  date: string
}

export interface Notification {
  id: string
  type: 'order' | 'promo'
  title: string
  text: string
  date: string
  read: boolean
}

export interface Profile {
  name: string
  email: string
  phone: string
}

interface State {
  cart: CartItem[]
  savedForLater: CartItem[]
  wishlist: string[]
  compare: string[]
  recentlyViewed: string[]
  orders: Order[]
  addresses: Address[]
  cards: PaymentCard[]
  myReviews: UserReview[]
  notifications: Notification[]
  profile: Profile
  searchHistory: string[]
  promo: string | null
}

const initialState: State = {
  cart: [],
  savedForLater: [],
  wishlist: [],
  compare: [],
  recentlyViewed: [],
  orders: [],
  addresses: [
    {
      id: 'addr-1',
      label: 'Home',
      name: 'Travis Muley',
      line1: '141 A5 (Samora Ave)',
      city: 'Harare',
      state: 'Harare',
      zip: '00263',
      phone: '077 707 0000',
      default: true,
    },
  ],
  cards: [
    { id: 'card-1', brand: 'Visa', last4: '4242', expiry: '08/28', default: true },
  ],
  myReviews: [],
  notifications: [
    {
      id: 'n-welcome',
      type: 'promo',
      title: 'Welcome to Lifestyle Centre Furniture',
      text: 'Enjoy 15% off your first order with code WELCOME15.',
      date: new Date().toISOString(),
      read: false,
    },
  ],
  profile: { name: 'Travis Muley', email: 'travis@example.com', phone: '077 707 0000' },
  searchHistory: [],
  promo: null,
}

type Action =
  | { type: 'ADD_TO_CART'; productId: string; qty?: number; color?: string; size?: string }
  | { type: 'SET_QTY'; index: number; qty: number }
  | { type: 'REMOVE_FROM_CART'; index: number }
  | { type: 'SAVE_FOR_LATER'; index: number }
  | { type: 'MOVE_TO_CART'; index: number }
  | { type: 'REMOVE_SAVED'; index: number }
  | { type: 'CLEAR_CART' }
  | { type: 'TOGGLE_WISHLIST'; productId: string }
  | { type: 'TOGGLE_COMPARE'; productId: string }
  | { type: 'CLEAR_COMPARE' }
  | { type: 'VIEW_PRODUCT'; productId: string }
  | { type: 'PLACE_ORDER'; order: Order }
  | { type: 'ADVANCE_ORDER'; orderId: string }
  | { type: 'ADD_ADDRESS'; address: Address }
  | { type: 'REMOVE_ADDRESS'; id: string }
  | { type: 'SET_DEFAULT_ADDRESS'; id: string }
  | { type: 'ADD_CARD'; card: PaymentCard }
  | { type: 'REMOVE_CARD'; id: string }
  | { type: 'ADD_REVIEW'; review: UserReview }
  | { type: 'MARK_NOTIFICATIONS_READ' }
  | { type: 'ADD_NOTIFICATION'; notification: Notification }
  | { type: 'UPDATE_PROFILE'; profile: Profile }
  | { type: 'ADD_SEARCH'; term: string }
  | { type: 'CLEAR_SEARCH_HISTORY' }
  | { type: 'SET_PROMO'; code: string | null }

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const p = productById(action.productId)
      if (!p) return state
      const color = action.color ?? p.colors[0]?.name ?? ''
      const size = action.size ?? p.sizes[0] ?? ''
      const qty = action.qty ?? 1
      const idx = state.cart.findIndex(
        (i) => i.productId === action.productId && i.color === color && i.size === size,
      )
      if (idx >= 0) {
        const cart = [...state.cart]
        cart[idx] = { ...cart[idx], qty: cart[idx].qty + qty }
        return { ...state, cart }
      }
      return { ...state, cart: [...state.cart, { productId: action.productId, qty, color, size }] }
    }
    case 'SET_QTY': {
      const cart = [...state.cart]
      cart[action.index] = { ...cart[action.index], qty: Math.max(1, action.qty) }
      return { ...state, cart }
    }
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter((_, i) => i !== action.index) }
    case 'SAVE_FOR_LATER': {
      const item = state.cart[action.index]
      if (!item) return state
      return {
        ...state,
        cart: state.cart.filter((_, i) => i !== action.index),
        savedForLater: [...state.savedForLater, item],
      }
    }
    case 'MOVE_TO_CART': {
      const item = state.savedForLater[action.index]
      if (!item) return state
      return {
        ...state,
        savedForLater: state.savedForLater.filter((_, i) => i !== action.index),
        cart: [...state.cart, item],
      }
    }
    case 'REMOVE_SAVED':
      return { ...state, savedForLater: state.savedForLater.filter((_, i) => i !== action.index) }
    case 'CLEAR_CART':
      return { ...state, cart: [], promo: null }
    case 'TOGGLE_WISHLIST':
      return {
        ...state,
        wishlist: state.wishlist.includes(action.productId)
          ? state.wishlist.filter((id) => id !== action.productId)
          : [...state.wishlist, action.productId],
      }
    case 'TOGGLE_COMPARE': {
      if (state.compare.includes(action.productId))
        return { ...state, compare: state.compare.filter((id) => id !== action.productId) }
      if (state.compare.length >= 4) return state
      return { ...state, compare: [...state.compare, action.productId] }
    }
    case 'CLEAR_COMPARE':
      return { ...state, compare: [] }
    case 'VIEW_PRODUCT':
      return {
        ...state,
        recentlyViewed: [
          action.productId,
          ...state.recentlyViewed.filter((id) => id !== action.productId),
        ].slice(0, 8),
      }
    case 'PLACE_ORDER':
      return {
        ...state,
        orders: [action.order, ...state.orders],
        cart: [],
        promo: null,
        notifications: [
          {
            id: `n-${action.order.id}`,
            type: 'order',
            title: `Order ${action.order.id} confirmed`,
            text: `We're preparing your ${action.order.items.length} item(s). Estimated delivery ${action.order.eta}.`,
            date: new Date().toISOString(),
            read: false,
          },
          ...state.notifications,
        ],
      }
    case 'ADVANCE_ORDER':
      return {
        ...state,
        orders: state.orders.map((o) =>
          o.id === action.orderId && o.stageIndex < TRACKING_STAGES.length - 1
            ? { ...o, stageIndex: o.stageIndex + 1 }
            : o,
        ),
      }
    case 'ADD_ADDRESS':
      return { ...state, addresses: [...state.addresses, action.address] }
    case 'REMOVE_ADDRESS':
      return { ...state, addresses: state.addresses.filter((a) => a.id !== action.id) }
    case 'SET_DEFAULT_ADDRESS':
      return {
        ...state,
        addresses: state.addresses.map((a) => ({ ...a, default: a.id === action.id })),
      }
    case 'ADD_CARD':
      return { ...state, cards: [...state.cards, action.card] }
    case 'REMOVE_CARD':
      return { ...state, cards: state.cards.filter((c) => c.id !== action.id) }
    case 'ADD_REVIEW':
      return { ...state, myReviews: [action.review, ...state.myReviews] }
    case 'MARK_NOTIFICATIONS_READ':
      return { ...state, notifications: state.notifications.map((n) => ({ ...n, read: true })) }
    case 'ADD_NOTIFICATION':
      return { ...state, notifications: [action.notification, ...state.notifications] }
    case 'UPDATE_PROFILE':
      return { ...state, profile: action.profile }
    case 'ADD_SEARCH':
      return {
        ...state,
        searchHistory: [
          action.term,
          ...state.searchHistory.filter((t) => t !== action.term),
        ].slice(0, 6),
      }
    case 'CLEAR_SEARCH_HISTORY':
      return { ...state, searchHistory: [] }
    case 'SET_PROMO':
      return { ...state, promo: action.code }
    default:
      return state
  }
}

export interface Toast {
  id: number
  message: string
  type: 'success' | 'error' | 'info'
}

interface UI {
  cartOpen: boolean
  searchOpen: boolean
  quickViewId: string | null
}

interface StoreValue {
  state: State
  dispatch: React.Dispatch<Action>
  ui: UI
  setUi: React.Dispatch<React.SetStateAction<UI>>
  toasts: Toast[]
  toast: (message: string, type?: Toast['type']) => void
  cartCount: number
  cartTotals: { subtotal: number; discount: number; shipping: number; tax: number; total: number }
}

const StoreContext = createContext<StoreValue | null>(null)

const STORAGE_KEY = 'lcf-store-v1'

function loadState(): State {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return initialState
    return { ...initialState, ...JSON.parse(raw) }
  } catch {
    return initialState
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadState)
  const [ui, setUi] = useState<UI>({ cartOpen: false, searchOpen: false, quickViewId: null })
  const [toasts, setToasts] = useState<Toast[]>([])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const toast = useCallback((message: string, type: Toast['type'] = 'success') => {
    const id = Date.now() + Math.random()
    setToasts((t) => [...t, { id, message, type }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200)
  }, [])

  const cartCount = state.cart.reduce((s, i) => s + i.qty, 0)

  const cartTotals = useMemo(() => {
    const subtotal = state.cart.reduce(
      (s, i) => s + (productById(i.productId)?.price ?? 0) * i.qty,
      0,
    )
    const promo = state.promo ? promoCodes[state.promo] : null
    const discount = promo
      ? promo.type === 'percent'
        ? Math.round(subtotal * (promo.value / 100))
        : Math.min(promo.value, subtotal)
      : 0
    const shipping = subtotal === 0 || subtotal - discount >= 500 ? 0 : 25
    const tax = Math.round((subtotal - discount) * 0.08)
    return { subtotal, discount, shipping, tax, total: subtotal - discount + shipping + tax }
  }, [state.cart, state.promo])

  const value = useMemo(
    () => ({ state, dispatch, ui, setUi, toasts, toast, cartCount, cartTotals }),
    [state, ui, toasts, toast, cartCount, cartTotals],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
