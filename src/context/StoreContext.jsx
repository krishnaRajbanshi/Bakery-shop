import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { initialProducts } from '../data/products'

const StoreContext = createContext()
const PRODUCTS_KEY = 'kiran-products'
const ORDERS_KEY = 'kiran-orders'

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem(PRODUCTS_KEY)
      const list = saved ? JSON.parse(saved) : initialProducts
      const redVelvetImage = initialProducts.find((p) => p.id === 'p9')?.image
      return list
        .filter((p) => p.id !== 'p6')
        .map((p) => (p.id === 'p9' && redVelvetImage ? { ...p, image: redVelvetImage } : p))
    } catch {
      return initialProducts
    }
  })

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem(ORDERS_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products))
  }, [products])

  useEffect(() => {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders))
  }, [orders])

  const addProduct = useCallback((product) => {
    const newProduct = { ...product, id: `p${Date.now()}` }
    setProducts((prev) => [...prev, newProduct])
    return newProduct
  }, [])

  const updateProduct = useCallback((id, updates) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    )
  }, [])

  const deleteProduct = useCallback((id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id))
  }, [])

  const placeOrder = useCallback((orderData) => {
    const order = {
      ...orderData,
      id: `KB-${Date.now().toString(36).toUpperCase()}`,
      status: 'pending',
      createdAt: new Date().toISOString(),
    }
    setOrders((prev) => [order, ...prev])
    return order
  }, [])

  const updateOrderStatus = useCallback((orderId, status) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    )
  }, [])

  const getOrder = useCallback(
    (orderId) => orders.find((o) => o.id === orderId),
    [orders]
  )

  return (
    <StoreContext.Provider
      value={{
        products,
        orders,
        addProduct,
        updateProduct,
        deleteProduct,
        placeOrder,
        updateOrderStatus,
        getOrder,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
