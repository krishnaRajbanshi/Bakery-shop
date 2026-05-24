import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { Plus, Trash2, Package } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { useAuth } from '../context/AuthContext'
import { useStore } from '../context/StoreContext'
import { categories } from '../i18n/translations'
import { formatPrice } from '../data/products'

export default function Admin() {
  const { t } = useLanguage()
  const { user } = useAuth()
  const { products, orders, addProduct, deleteProduct, updateOrderStatus } = useStore()
  const [tab, setTab] = useState('orders')
  const [form, setForm] = useState({
    name: '',
    nameNe: '',
    category: 'cakes',
    price: '',
    discount: 0,
    image: '',
    description: '',
    featured: false,
    inStock: true,
  })

  if (!user?.isAdmin) {
    return <Navigate to="/login" replace />
  }

  const handleAddProduct = (e) => {
    e.preventDefault()
    addProduct({
      ...form,
      price: Number(form.price),
      discount: Number(form.discount),
      rating: 4.5,
      reviews: 0,
    })
    setForm({
      name: '',
      nameNe: '',
      category: 'cakes',
      price: '',
      discount: 0,
      image: '',
      description: '',
      featured: false,
      inStock: true,
    })
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-bold text-bakery-red">{t('adminDashboard')}</h1>

        <div className="mt-6 flex gap-2">
          <button
            type="button"
            onClick={() => setTab('orders')}
            className={`rounded-full px-5 py-2 font-semibold ${
              tab === 'orders' ? 'bg-bakery-red text-white' : 'bg-white text-gray-700'
            }`}
          >
            {t('orders')} ({orders.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('products')}
            className={`rounded-full px-5 py-2 font-semibold ${
              tab === 'products' ? 'bg-bakery-red text-white' : 'bg-white text-gray-700'
            }`}
          >
            {t('products')} ({products.length})
          </button>
        </div>

        {tab === 'orders' && (
          <div className="mt-8 space-y-4">
            {orders.length === 0 ? (
              <p className="text-gray-500">No orders yet.</p>
            ) : (
              orders.map((order) => (
                <div key={order.id} className="rounded-2xl bg-white p-6 shadow-md">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <Package className="h-6 w-6 text-bakery-red" />
                      <div>
                        <p className="font-mono font-bold">{order.id}</p>
                        <p className="text-sm text-gray-500">
                          {order.customer?.fullName} · {order.customer?.phone}
                        </p>
                        <p className="text-sm text-gray-500">
                          {new Date(order.createdAt).toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-bakery-red">{formatPrice(order.total)}</span>
                      <select
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                        className="rounded-lg border px-3 py-2 text-sm"
                      >
                        <option value="pending">{t('pending')}</option>
                        <option value="preparing">{t('preparing')}</option>
                        <option value="delivered">{t('delivered')}</option>
                        <option value="cancelled">{t('cancelled')}</option>
                      </select>
                    </div>
                  </div>
                  <ul className="mt-4 text-sm text-gray-600">
                    {order.items?.map((item) => (
                      <li key={item.id}>
                        {item.name} × {item.quantity}
                      </li>
                    ))}
                  </ul>
                </div>
              ))
            )}
          </div>
        )}

        {tab === 'products' && (
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <form onSubmit={handleAddProduct} className="rounded-2xl bg-white p-6 shadow-md space-y-3">
              <h2 className="font-display text-xl font-semibold flex items-center gap-2">
                <Plus className="h-5 w-5" /> {t('addProduct')}
              </h2>
              <input
                placeholder={t('name')}
                required
                className="w-full rounded-lg border px-3 py-2"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <input
                placeholder="Name (Nepali)"
                className="w-full rounded-lg border px-3 py-2"
                value={form.nameNe}
                onChange={(e) => setForm({ ...form, nameNe: e.target.value })}
              />
              <select
                className="w-full rounded-lg border px-3 py-2"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.en}
                  </option>
                ))}
              </select>
              <input
                type="number"
                placeholder={t('price')}
                required
                className="w-full rounded-lg border px-3 py-2"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
              />
              <input
                placeholder="Image URL"
                className="w-full rounded-lg border px-3 py-2"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
              />
              <textarea
                placeholder={t('description')}
                className="w-full rounded-lg border px-3 py-2"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
              <button type="submit" className="btn-primary w-full">
                {t('save')}
              </button>
            </form>

            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {products.map((p) => (
                <div key={p.id} className="flex items-center gap-3 rounded-xl bg-white p-3 shadow">
                  <img src={p.image} alt={p.name} className="h-14 w-14 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold truncate">{p.name}</p>
                    <p className="text-sm text-bakery-red">{formatPrice(p.price)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteProduct(p.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
