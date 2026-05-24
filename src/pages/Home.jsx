import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Star } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { useStore } from '../context/StoreContext'
import { categories } from '../i18n/translations'
import { customerReviews, festiveOffers } from '../data/products'
import ProductCard from '../components/ui/ProductCard'

export default function Home() {
  const { t, lang } = useLanguage()
  const { products } = useStore()
  const featured = products.filter((p) => p.featured).slice(0, 4)

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[85vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1486427948969-1f0d4e4e0e0e?w=1920&q=80)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
        <div className="relative mx-auto flex min-h-[85vh] max-w-7xl items-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-xl text-white"
          >
            <span className="inline-block rounded-full bg-bakery-red px-4 py-1 text-sm font-semibold">
              🇳🇵 Nepal&apos;s Favorite Bakery
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              {t('heroTitle')}
            </h1>
            <p className="mt-4 text-lg text-white/90">{t('heroSub')}</p>
            <p className="mt-2 text-cream/80 italic">{t('tagline')}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/shop" className="btn-primary">
                {t('shopNow')}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/shop?category=birthday-cakes" className="btn-outline border-white text-white hover:bg-white hover:text-bakery-red">
                Birthday Cakes
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-display text-3xl font-bold text-gray-900">{t('categories')}</h2>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:gap-6">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  to={`/shop?category=${cat.id}`}
                  className="card-hover flex flex-col items-center rounded-2xl bg-white p-6 shadow-md"
                >
                  <span className="text-4xl">{cat.icon}</span>
                  <span className="mt-3 text-center font-semibold text-gray-800">
                    {lang === 'ne' ? cat.ne : cat.en}
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Festive Offers */}
      <section className="bg-bakery-red py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold">{t('offers')}</h2>
            <p className="mt-2 text-white/80">{t('offersSub')}</p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {festiveOffers.map((offer, i) => (
              <motion.div
                key={offer.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="overflow-hidden rounded-2xl bg-white/10 backdrop-blur-sm"
              >
                <div className="relative h-48">
                  <img src={offer.image} alt={offer.title} className="h-full w-full object-cover" />
                  <span className="absolute right-3 top-3 rounded-full bg-white px-3 py-1 text-sm font-bold text-bakery-red">
                    {offer.discount}% {t('off')}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-display text-xl font-semibold">
                    {lang === 'ne' ? offer.titleNe : offer.title}
                  </h3>
                  <Link to="/shop" className="mt-2 inline-flex items-center gap-1 text-sm font-semibold hover:underline">
                    {t('shopNow')} <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <h2 className="font-display text-3xl font-bold text-gray-900">{t('featured')}</h2>
            <Link to="/shop" className="text-bakery-red font-semibold hover:underline">
              {t('viewAll')} →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-cream-dark py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-display text-3xl font-bold text-gray-900">{t('reviews')}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {customerReviews.map((review, i) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl bg-white p-6 shadow-md"
              >
                <div className="flex items-center gap-3">
                  <img src={review.avatar} alt={review.name} className="h-12 w-12 rounded-full object-cover" />
                  <div>
                    <p className="font-semibold">{review.name}</p>
                    <div className="flex text-amber-500">
                      {Array.from({ length: review.rating }).map((_, j) => (
                        <Star key={j} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="mt-4 text-gray-600 leading-relaxed">
                  {lang === 'ne' ? review.textNe : review.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
