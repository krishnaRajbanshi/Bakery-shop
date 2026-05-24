import { Link } from 'react-router-dom'
import { Cake, Share2, MapPin, Mail, Phone } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import ContactButtons from '../ui/ContactButtons'

export default function Footer() {
  const { t } = useLanguage()
  const phone = import.meta.env.VITE_PHONE_NUMBER || '+977 984-2093801'
  const phoneTel = phone.replace(/[\s-]/g, '')

  return (
    <footer className="mt-auto bg-soft-brown text-cream">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-bakery-red">
                <Cake className="h-5 w-5 text-white" />
              </div>
              <span className="font-display text-xl font-bold">Kiran Bakery</span>
            </div>
            <p className="text-sm leading-relaxed text-cream/80">{t('footerAbout')}</p>
            <div className="mt-4">
              <ContactButtons variant="footer" />
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-display text-lg font-semibold">{t('quickLinks')}</h4>
            <ul className="space-y-2 text-sm">
              {[
                { to: '/', label: t('home') },
                { to: '/shop', label: t('shop') },
                { to: '/about', label: t('about') },
                { to: '/gallery', label: t('gallery') },
                { to: '/contact', label: t('contact') },
                { to: '/track-order', label: t('trackOrder') },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-cream/80 transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-display text-lg font-semibold">{t('contactUs')}</h4>
            <ul className="space-y-3 text-sm text-cream/80">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                {t('location')}
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0" />
                <a href={`tel:${phoneTel}`} className="hover:text-white">
                  {phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0" />
                <a href="mailto:hello@kiranbakery.com" className="hover:text-white">
                  hello@kiranbakery.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-display text-lg font-semibold">{t('followUs')}</h4>
            <div className="flex gap-3">
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-cream/10 transition hover:bg-bakery-red"
                aria-label="Facebook"
              >
                <Share2 className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-cream/10 transition hover:bg-bakery-red"
                aria-label="Instagram"
              >
                <Share2 className="h-5 w-5" />
              </a>
            </div>
            <p className="mt-6 text-xs text-cream/60">{t('delivery')}</p>
          </div>
        </div>

        <div className="mt-10 border-t border-cream/20 pt-6 text-center text-sm text-cream/60">
          © {new Date().getFullYear()} Kiran Bakery, Nepal. {t('allRights')}
        </div>
      </div>
    </footer>
  )
}
