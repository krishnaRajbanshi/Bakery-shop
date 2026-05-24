import { Banknote, Smartphone } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'

const methods = [
  { id: 'cod', icon: Banknote, color: 'border-soft-brown bg-cream' },
  { id: 'khalti', icon: Smartphone, color: 'border-purple-500 bg-purple-50', brand: 'Khalti' },
  { id: 'esewa', icon: Smartphone, color: 'border-green-600 bg-green-50', brand: 'eSewa' },
]

export default function PaymentMethods({ selected, onChange }) {
  const { t } = useLanguage()

  return (
    <div className="space-y-3">
      <h3 className="font-semibold text-gray-800">{t('paymentMethod')}</h3>
      <div className="grid gap-3 sm:grid-cols-3">
        {methods.map((method) => {
          const isSelected = selected === method.id
          const label =
            method.id === 'cod'
              ? t('cod')
              : method.id === 'khalti'
                ? t('khalti')
                : t('esewa')

          return (
            <button
              key={method.id}
              type="button"
              onClick={() => onChange(method.id)}
              className={`flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition ${
                isSelected
                  ? 'border-bakery-red bg-bakery-red/5 ring-2 ring-bakery-red/30'
                  : `${method.color} hover:border-bakery-red/50`
              }`}
            >
              {method.brand ? (
                <span
                  className={`text-lg font-bold ${
                    method.id === 'khalti' ? 'text-purple-600' : 'text-green-600'
                  }`}
                >
                  {method.brand}
                </span>
              ) : (
                <method.icon className="h-8 w-8 text-soft-brown" />
              )}
              <span className="text-sm font-semibold">{label}</span>
            </button>
          )
        })}
      </div>
      {(selected === 'khalti' || selected === 'esewa') && (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white p-4 text-center">
          <p className="text-sm text-gray-600">
            {selected === 'khalti'
              ? 'Scan Khalti QR or pay to: 98XXXXXXXX (Demo UI)'
              : 'Scan eSewa QR or pay to: 98XXXXXXXX (Demo UI)'}
          </p>
          <div className="mx-auto mt-3 flex h-32 w-32 items-center justify-center rounded-lg bg-gray-100 text-xs text-gray-400">
            QR Code Placeholder
          </div>
        </div>
      )}
    </div>
  )
}
