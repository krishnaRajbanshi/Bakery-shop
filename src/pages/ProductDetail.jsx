import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Star, Minus, Plus, ShoppingCart, ArrowLeft } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { useStore } from '../context/StoreContext'
import { useCart } from '../context/CartContext'
import { getDiscountedPrice, formatPrice } from '../data/products'
import { categories } from '../i18n/translations'

export default function ProductDetail() {
  const { id } = useParams()
  const { lang, t } = useLanguage()
  const { products } = useStore()
  const { addToCart } = useCart()
  const [qty, setQty] = useState(1)

  const product = products.find((p) => p.id === id)

  if (!product) {
    return (
      <div className="py-20 text-center">
        <p>Product not found.</p>
        <Link to="/shop" className="mt-4 text-bakery-red hover:underline">
          Back to shop
        </Link>
      </div>
    )
  }

  const name = lang === 'ne' ? product.nameNe || product.name : product.name
  const desc = lang === 'ne' ? product.descriptionNe || product.description : product.description
  const finalPrice = getDiscountedPrice(product.price, product.discount)
  const cat = categories.find((c) => c.id === product.category)

  return (
    <div className="py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link to="/shop" className="mb-6 inline-flex items-center gap-2 text-soft-brown hover:text-bakery-red">
          <ArrowLeft className="h-4 w-4" /> {t('shop')}
        </Link>

        <div className="grid gap-10 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl shadow-lg">
            <img src={product.image} alt={name} className="aspect-square w-full object-cover" />
          </div>
          <div>
            {cat && (
              <span className="text-sm font-semibold text-soft-brown">
                {cat.icon} {lang === 'ne' ? cat.ne : cat.en}
              </span>
            )}
            <h1 className="mt-2 font-display text-3xl font-bold text-gray-900 md:text-4xl">{name}</h1>
            <div className="mt-2 flex items-center gap-2 text-amber-500">
              <Star className="h-5 w-5 fill-current" />
              <span className="font-medium text-gray-700">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>
            <p className="mt-4 text-gray-600 leading-relaxed">{desc}</p>
            <div className="mt-6 flex items-baseline gap-3">
              {product.discount > 0 && (
                <span className="text-xl text-gray-400 line-through">
                  {formatPrice(product.price, lang)}
                </span>
              )}
              <span className="text-3xl font-bold text-bakery-red">
                {formatPrice(finalPrice, lang)}
              </span>
              {product.discount > 0 && (
                <span className="rounded-full bg-bakery-red/10 px-3 py-1 text-sm font-bold text-bakery-red">
                  {product.discount}% {t('off')}
                </span>
              )}
            </div>
            <p className="mt-2 text-sm font-medium text-green-600">
              {product.inStock ? t('inStock') : t('outOfStock')}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="flex items-center rounded-full border border-gray-200">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="p-3 text-gray-600 hover:text-bakery-red"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-12 text-center font-semibold">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="p-3 text-gray-600 hover:text-bakery-red"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => addToCart(product, qty)}
                disabled={!product.inStock}
                className="btn-primary"
              >
                <ShoppingCart className="h-4 w-4" />
                {t('addToCart')}
              </button>
              <Link to="/checkout" className="btn-outline">
                {t('buyNow')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
