import { useState } from 'react'
import { MapPin, Mail, Phone, Send } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import ContactButtons from '../components/ui/ContactButtons'

export default function Contact() {
  const { t } = useLanguage()
  const [sent, setSent] = useState(false)
  const phone = import.meta.env.VITE_PHONE_NUMBER || '+977 984-2093801'
  const phoneTel = phone.replace(/[\s-]/g, '')

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="font-display text-3xl font-bold md:text-4xl">{t('contactTitle')}</h1>
          <p className="mt-2 text-gray-600">{t('contactSub')}</p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="rounded-2xl bg-white p-6 shadow-md">
              <h3 className="font-display text-xl font-semibold">{t('contactUs')}</h3>
              <ul className="mt-4 space-y-4">
                <li className="flex items-center gap-3 text-gray-600">
                  <MapPin className="h-5 w-5 text-bakery-red" />
                  Thamel, Kathmandu, Nepal
                </li>
                <li className="flex items-center gap-3 text-gray-600">
                  <Phone className="h-5 w-5 text-bakery-red" />
                  <a href={`tel:${phoneTel}`}>{phone}</a>
                </li>
                <li className="flex items-center gap-3 text-gray-600">
                  <Mail className="h-5 w-5 text-bakery-red" />
                  hello@kiranbakery.com
                </li>
              </ul>
              <div className="mt-6">
                <ContactButtons variant="footer" />
              </div>
            </div>

            {sent ? (
              <p className="rounded-xl bg-green-50 p-4 text-green-700">
                Thank you! We will get back to you soon.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-6 shadow-md space-y-4">
                <div>
                  <label className="text-sm font-medium">{t('fullName')}</label>
                  <input required className="mt-1 w-full rounded-xl border bg-cream px-4 py-3" />
                </div>
                <div>
                  <label className="text-sm font-medium">{t('email')}</label>
                  <input type="email" required className="mt-1 w-full rounded-xl border bg-cream px-4 py-3" />
                </div>
                <div>
                  <label className="text-sm font-medium">{t('subject')}</label>
                  <input required className="mt-1 w-full rounded-xl border bg-cream px-4 py-3" />
                </div>
                <div>
                  <label className="text-sm font-medium">{t('message')}</label>
                  <textarea required rows={4} className="mt-1 w-full rounded-xl border bg-cream px-4 py-3" />
                </div>
                <button type="submit" className="btn-primary w-full">
                  <Send className="h-4 w-4" />
                  {t('sendMessage')}
                </button>
              </form>
            )}
          </div>

          <div className="overflow-hidden rounded-2xl shadow-lg">
            <iframe
              title="Kiran Bakery Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2825.995887839062!2d85.3105!3d27.7172!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb198ef4675b7b%3A0x5d2b4c8e8e8e8e8e!2sThamel%2C%20Kathmandu!5e0!3m2!1sen!2snp!4v1"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="min-h-[400px] w-full"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
