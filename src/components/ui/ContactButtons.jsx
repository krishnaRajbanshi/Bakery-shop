import { Phone, MessageCircle } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'

export default function ContactButtons({ variant = 'floating' }) {
  const { t } = useLanguage()
  const phone = import.meta.env.VITE_PHONE_NUMBER || '+977 984-2093801'
  const phoneTel = phone.replace(/[\s-]/g, '')
  const whatsapp = import.meta.env.VITE_WHATSAPP_NUMBER || '9779842093801'
  const waLink = `https://wa.me/${whatsapp}?text=${encodeURIComponent('Hello Kiran Bakery! I would like to place an order.')}`

  if (variant === 'footer') {
    return (
      <div className="flex flex-wrap gap-2">
        <a href={waLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-green-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-700">
          <MessageCircle className="h-4 w-4" />
          {t('whatsapp')}
        </a>
        <a href={`tel:${phoneTel}`} className="inline-flex items-center gap-2 rounded-full bg-bakery-red px-4 py-2 text-sm font-semibold text-white transition hover:bg-bakery-red-dark">
          <Phone className="h-4 w-4" />
          {t('callUs')}
        </a>
      </div>
    )
  }

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      <a
        href={waLink}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition hover:scale-110 hover:bg-green-600"
        aria-label={t('whatsapp')}
        title={t('whatsapp')}
      >
        <MessageCircle className="h-6 w-6" />
      </a>
      <a
        href={`tel:${phoneTel}`}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-bakery-red text-white shadow-lg transition hover:scale-110 hover:bg-bakery-red-dark"
        aria-label={t('callUs')}
        title={t('callUs')}
      >
        <Phone className="h-6 w-6" />
      </a>
    </div>
  )
}
