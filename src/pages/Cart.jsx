import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { useCart } from '../context/CartContext'
import { getDiscountedPrice, formatPrice } from '../data/products'

export default function Cart() {
  const { t, lang } = useLanguage()
  const { items, updateQuantity, removeFromCart, cartTotal } = useCart()

  if (items.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="text-xl text-gray-600">{t('emptyCart')}</p>
        <Link to="/shop" className="btn-primary mt-6">
          {t('continueShopping')}
        </Link>
      </div>
    )
  }

  return (
    <div className="py-10">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-bold">{t('cart')}</h1>
        <div className="mt-8 space-y-4">
          {items.map((item) => {
            const name = lang === 'ne' ? item.nameNe || item.name : item.name
            const price = getDiscountedPrice(item.price, item.discount)
            return (
              <div
                key={item.id}
                className="flex gap-4 rounded-2xl bg-white p-4 shadow-md sm:items-center"
              >
                <img src={item.image} alt={name} className="h-24 w-24 rounded-xl object-cover" />
                <div className="flex-1">
                  <h3 className="font-semibold">{name}</h3>
                  <p className="text-bakery-red font-bold">{formatPrice(price, lang)}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="rounded-full border p-1 hover:bg-cream"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-8 text-center font-semibold">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="rounded-full border p-1 hover:bg-cream"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <div className="flex flex-col items-end justify-between">
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className="text-gray-400 hover:text-bakery-red"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                  <p className="font-bold">{formatPrice(price * item.quantity, lang)}</p>
                </div>
              </div>
            )
          })}
        </div>
        <div className="mt-8 rounded-2xl bg-white p-6 shadow-md">
          <div className="flex justify-between text-lg font-bold">
            <span>{t('total')}</span>
            <span className="text-bakery-red">{formatPrice(cartTotal, lang)}</span>
          </div>
          <Link to="/checkout" className="btn-primary mt-6 w-full">
            {t('checkout')}
          </Link>
        </div>
      </div>
    </div>
  )
}
