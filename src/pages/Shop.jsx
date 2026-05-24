import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { useStore } from '../context/StoreContext'
import { categories } from '../i18n/translations'
import ProductCard from '../components/ui/ProductCard'

export default function Shop() {
  const { t, lang } = useLanguage()
  const { products } = useStore()
  const [searchParams, setSearchParams] = useSearchParams()
  const category = searchParams.get('category') || 'all'
  const search = searchParams.get('search')?.toLowerCase() || ''

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCategory = category === 'all' || p.category === category
      const name = (lang === 'ne' ? p.nameNe : p.name) || p.name
      const matchSearch =
        !search ||
        name.toLowerCase().includes(search) ||
        p.name.toLowerCase().includes(search) ||
        p.category.includes(search)
      return matchCategory && matchSearch
    })
  }, [products, category, search, lang])

  const setCategory = (cat) => {
    const params = new URLSearchParams(searchParams)
    if (cat === 'all') params.delete('category')
    else params.set('category', cat)
    setSearchParams(params)
  }

  return (
    <div className="py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-bold text-gray-900 md:text-4xl">{t('shop')}</h1>
        {search && (
          <p className="mt-2 text-gray-600">
            Results for &quot;{searchParams.get('search')}&quot; ({filtered.length})
          </p>
        )}

        <div className="mt-8 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCategory('all')}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              category === 'all'
                ? 'bg-bakery-red text-white'
                : 'bg-white text-gray-700 hover:bg-cream-dark'
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                category === cat.id
                  ? 'bg-bakery-red text-white'
                  : 'bg-white text-gray-700 hover:bg-cream-dark'
              }`}
            >
              {cat.icon} {lang === 'ne' ? cat.ne : cat.en}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="mt-16 text-center text-gray-500">No products found.</p>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
