import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { useCart } from '../context/CartContext'
import { useStore } from '../context/StoreContext'
import { useAuth } from '../context/AuthContext'
import { formatPrice, getDiscountedPrice } from '../data/products'
import PaymentMethods from '../components/ui/PaymentMethods'

export default function Checkout() {
  const { t, lang } = useLanguage()
  const { items, cartTotal, clearCart } = useCart()
  const { placeOrder } = useStore()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [payment, setPayment] = useState('cod')
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: 'Kathmandu',
    notes: '',
  })
  const [submitting, setSubmitting] = useState(false)

  if (items.length === 0) {
    return (
      <div className="py-20 text-center">
        <p>{t('emptyCart')}</p>
        <Link to="/shop" className="btn-primary mt-4">
          {t('continueShopping')}
        </Link>
      </div>
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    const orderItems = items.map((item) => ({
      id: item.id,
      name: item.name,
      quantity: item.quantity,
      price: getDiscountedPrice(item.price, item.discount),
    }))
    const order = placeOrder({
      userId: user?.uid || 'guest',
      customer: form,
      items: orderItems,
      total: cartTotal,
      paymentMethod: payment,
    })
    clearCart()
    setSubmitting(false)
    navigate(`/order-success/${order.id}`)
  }

  const inputClass =
    'mt-1 w-full rounded-xl border border-gray-200 bg-cream px-4 py-3 outline-none focus:border-bakery-red focus:ring-2 focus:ring-bakery-red/20'

  return (
    <div className="py-10">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-bold">{t('checkout')}</h1>
        <form onSubmit={handleSubmit} className="mt-8 space-y-8">
          <div className="rounded-2xl bg-white p-6 shadow-md">
            <h2 className="font-display text-xl font-semibold">{t('deliveryAddress')}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="text-sm font-medium">{t('fullName')}</label>
                <input
                  required
                  className={inputClass}
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium">{t('phone')}</label>
                <input
                  required
                  type="tel"
                  className={inputClass}
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium">{t('city')}</label>
                <input
                  required
                  className={inputClass}
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-sm font-medium">{t('address')}</label>
                <input
                  required
                  className={inputClass}
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-sm font-medium">{t('notes')}</label>
                <textarea
                  className={inputClass}
                  rows={2}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-md">
            <PaymentMethods selected={payment} onChange={setPayment} />
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-md">
            <h3 className="font-semibold">Order Summary</h3>
            <ul className="mt-4 space-y-2">
              {items.map((item) => (
                <li key={item.id} className="flex justify-between text-sm">
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <span>
                    {formatPrice(
                      getDiscountedPrice(item.price, item.discount) * item.quantity,
                      lang
                    )}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex justify-between border-t pt-4 text-lg font-bold">
              <span>{t('total')}</span>
              <span className="text-bakery-red">{formatPrice(cartTotal, lang)}</span>
            </div>
            <button type="submit" disabled={submitting} className="btn-primary mt-6 w-full">
              {submitting ? '...' : t('placeOrder')}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
