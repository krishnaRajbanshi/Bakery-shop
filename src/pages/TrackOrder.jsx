import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Package, Clock, ChefHat, CheckCircle, XCircle } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { useStore } from '../context/StoreContext'
import { formatPrice } from '../data/products'

const statusSteps = [
  { key: 'pending', icon: Clock, color: 'text-amber-500' },
  { key: 'preparing', icon: ChefHat, color: 'text-blue-500' },
  { key: 'delivered', icon: CheckCircle, color: 'text-green-500' },
  { key: 'cancelled', icon: XCircle, color: 'text-red-500' },
]

export default function TrackOrder() {
  const { t } = useLanguage()
  const { getOrder } = useStore()
  const [searchParams] = useSearchParams()
  const [orderId, setOrderId] = useState(searchParams.get('id') || '')
  const [order, setOrder] = useState(null)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    const id = searchParams.get('id')
    if (id) {
      setOrderId(id)
      const found = getOrder(id)
      setOrder(found || null)
      setNotFound(!found)
    }
  }, [searchParams, getOrder])

  const handleTrack = (e) => {
    e.preventDefault()
    const found = getOrder(orderId.trim())
    setOrder(found || null)
    setNotFound(!found)
  }

  const currentStep = statusSteps.findIndex((s) => s.key === order?.status)

  return (
    <div className="py-10">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-bold text-center">{t('trackYourOrder')}</h1>
        <form onSubmit={handleTrack} className="mt-8 flex gap-2">
          <input
            type="text"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            placeholder={t('enterOrderId')}
            className="flex-1 rounded-full border border-gray-200 bg-white px-4 py-3 outline-none focus:border-bakery-red"
          />
          <button type="submit" className="btn-primary">
            {t('track')}
          </button>
        </form>

        {notFound && (
          <p className="mt-8 text-center text-red-500">Order not found. Please check your order ID.</p>
        )}

        {order && (
          <div className="mt-10 rounded-2xl bg-white p-6 shadow-lg">
            <div className="flex items-center gap-3 border-b pb-4">
              <Package className="h-8 w-8 text-bakery-red" />
              <div>
                <p className="font-mono font-bold text-lg">{order.id}</p>
                <p className="text-sm text-gray-500">
                  {new Date(order.createdAt).toLocaleString()}
                </p>
              </div>
            </div>

            <div className="mt-8 flex justify-between">
              {statusSteps.slice(0, 3).map((step, i) => {
                const Icon = step.icon
                const active = i <= currentStep && order.status !== 'cancelled'
                return (
                  <div key={step.key} className="flex flex-col items-center text-center">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-full ${
                        active ? 'bg-bakery-red text-white' : 'bg-gray-100 text-gray-400'
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="mt-2 text-xs font-semibold">{t(step.key)}</span>
                  </div>
                )
              })}
            </div>

            {order.status === 'cancelled' && (
              <p className="mt-4 text-center text-red-500 font-semibold">{t('cancelled')}</p>
            )}

            <div className="mt-8">
              <h3 className="font-semibold">Items</h3>
              <ul className="mt-2 space-y-2">
                {order.items.map((item) => (
                  <li key={item.id} className="flex justify-between text-sm">
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 font-bold text-bakery-red">Total: {formatPrice(order.total)}</p>
              <p className="mt-2 text-sm text-gray-600">
                Payment: {order.paymentMethod?.toUpperCase()}
              </p>
              <p className="text-sm text-gray-600">
                Deliver to: {order.customer?.fullName}, {order.customer?.address},{' '}
                {order.customer?.city}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
