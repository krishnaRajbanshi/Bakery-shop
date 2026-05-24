import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShoppingCart, Star } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { useCart } from '../../context/CartContext'
import { getDiscountedPrice, formatPrice } from '../../data/products'

export default function ProductCard({ product, index = 0 }) {
  const { lang, t } = useLanguage()
  const { addToCart } = useCart()
  const name = lang === 'ne' ? product.nameNe || product.name : product.name
  const finalPrice = getDiscountedPrice(product.price, product.discount)

  const handleAdd = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product)
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="card-hover group overflow-hidden rounded-2xl bg-white shadow-md"
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative aspect-square overflow-hidden">
          <img
            src={product.image}
            alt={name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
            loading="lazy"
          />
          {product.discount > 0 && (
            <span className="absolute left-3 top-3 rounded-full bg-bakery-red px-3 py-1 text-xs font-bold text-white">
              {product.discount}% {t('off')}
            </span>
          )}
          {product.featured && (
            <span className="absolute right-3 top-3 rounded-full bg-soft-brown px-3 py-1 text-xs font-bold text-white">
              ★ Featured
            </span>
          )}
        </div>
        <div className="p-4">
          <h3 className="font-display text-lg font-semibold text-gray-900 line-clamp-1">{name}</h3>
          <div className="mt-1 flex items-center gap-1 text-amber-500">
            <Star className="h-3.5 w-3.5 fill-current" />
            <span className="text-xs font-medium text-gray-600">
              {product.rating} ({product.reviews})
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between">
            <div>
              {product.discount > 0 && (
                <span className="mr-2 text-sm text-gray-400 line-through">
                  {formatPrice(product.price, lang)}
                </span>
              )}
              <span className="text-lg font-bold text-bakery-red">
                {formatPrice(finalPrice, lang)}
              </span>
            </div>
            <button
              type="button"
              onClick={handleAdd}
              disabled={!product.inStock}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-bakery-red text-white transition hover:bg-bakery-red-dark disabled:opacity-50"
              aria-label={t('addToCart')}
            >
              <ShoppingCart className="h-4 w-4" />
            </button>
          </div>
        </div>
      </Link>
    </motion.article>
  )
}
