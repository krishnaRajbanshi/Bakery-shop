import { Link, useParams } from 'react-router-dom'
import { CheckCircle } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

export default function OrderSuccess() {
  const { orderId } = useParams()
  const { t } = useLanguage()

  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4 py-16">
      <div className="max-w-md text-center">
        <CheckCircle className="mx-auto h-16 w-16 text-green-500" />
        <h1 className="mt-4 font-display text-3xl font-bold text-gray-900">{t('orderSuccess')}</h1>
        <p className="mt-2 text-gray-600">
          {t('orderId')}: <span className="font-mono font-bold text-bakery-red">{orderId}</span>
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link to={`/track-order?id=${orderId}`} className="btn-primary">
            {t('trackYourOrder')}
          </Link>
          <Link to="/shop" className="btn-outline">
            {t('continueShopping')}
          </Link>
        </div>
      </div>
    </div>
  )
}
