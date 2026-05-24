import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { t } = useLanguage()
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await login(email, password)
      navigate('/')
    } catch (err) {
      setError(err.message || 'Login failed')
    }
  }

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="text-center font-display text-3xl font-bold text-bakery-red">{t('signIn')}</h1>
        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</p>}
          <div>
            <label className="text-sm font-medium">{t('email')}</label>
            <input
              type="email"
              required
              className="mt-1 w-full rounded-xl border border-gray-200 bg-cream px-4 py-3 outline-none focus:border-bakery-red"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="text-sm font-medium">{t('password')}</label>
            <input
              type="password"
              required
              className="mt-1 w-full rounded-xl border border-gray-200 bg-cream px-4 py-3 outline-none focus:border-bakery-red"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button type="submit" className="btn-primary w-full">
            {t('login')}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-gray-600">
          {t('noAccount')}{' '}
          <Link to="/signup" className="font-semibold text-bakery-red hover:underline">
            {t('signup')}
          </Link>
        </p>
        <p className="mt-4 text-center text-xs text-gray-400">
          Demo admin: admin@kiranbakery.com / admin123
        </p>
      </div>
    </div>
  )
}
