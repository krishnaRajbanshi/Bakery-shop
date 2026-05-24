import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ShoppingCart,
  Search,
  Menu,
  X,
  User,
  Globe,
  Cake,
} from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'

export default function Navbar() {
  const { t, lang, toggleLang } = useLanguage()
  const { cartCount } = useCart()
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const navLinks = [
    { to: '/', label: t('home') },
    { to: '/shop', label: t('shop') },
    { to: '/gallery', label: t('gallery') },
    { to: '/about', label: t('about') },
    { to: '/contact', label: t('contact') },
  ]

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
      setMobileOpen(false)
    }
  }

  const linkClass = ({ isActive }) =>
    `text-sm font-semibold transition-colors hover:text-bakery-red ${
      isActive ? 'text-bakery-red' : 'text-gray-700'
    }`

  return (
    <header className="sticky top-0 z-50 bg-white/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4 lg:h-20">
          <Link to="/" className="flex shrink-0 items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-bakery-red text-white">
              <Cake className="h-5 w-5" />
            </div>
            <div>
              <span className="font-display text-lg font-bold text-bakery-red lg:text-xl">
                Kiran Bakery
              </span>
              <p className="hidden text-xs text-soft-brown sm:block">{t('tagline')}</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 lg:flex">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClass}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <form onSubmit={handleSearch} className="hidden max-w-xs flex-1 md:block lg:max-w-sm">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('searchPlaceholder')}
                className="w-full rounded-full border border-cream-dark bg-cream py-2 pl-10 pr-4 text-sm outline-none transition focus:border-bakery-red focus:ring-2 focus:ring-bakery-red/20"
              />
            </div>
          </form>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={toggleLang}
              className="flex items-center gap-1 rounded-full border border-cream-dark px-3 py-1.5 text-xs font-semibold text-soft-brown transition hover:border-bakery-red hover:text-bakery-red"
              aria-label="Toggle language"
            >
              <Globe className="h-4 w-4" />
              {lang === 'en' ? 'ने' : 'EN'}
            </button>

            <Link
              to="/cart"
              className="relative rounded-full p-2 text-gray-700 transition hover:bg-cream hover:text-bakery-red"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-bakery-red text-xs font-bold text-white">
                  {cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="hidden items-center gap-2 sm:flex">
                {user.isAdmin && (
                  <Link to="/admin" className="text-xs font-semibold text-soft-brown hover:text-bakery-red">
                    {t('admin')}
                  </Link>
                )}
                <button
                  type="button"
                  onClick={logout}
                  className="text-xs font-semibold text-gray-600 hover:text-bakery-red"
                >
                  {t('logout')}
                </button>
              </div>
            ) : (
              <Link to="/login" className="hidden rounded-full p-2 text-gray-700 transition hover:bg-cream sm:block">
                <User className="h-5 w-5" />
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="rounded-full p-2 text-gray-700 lg:hidden"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-cream-dark bg-white lg:hidden"
          >
            <div className="space-y-4 px-4 py-4">
              <form onSubmit={handleSearch}>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t('searchPlaceholder')}
                    className="w-full rounded-full border border-cream-dark bg-cream py-2.5 pl-10 pr-4 text-sm outline-none"
                  />
                </div>
              </form>
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={linkClass}
                >
                  {link.label}
                </NavLink>
              ))}
              <NavLink to="/track-order" onClick={() => setMobileOpen(false)} className={linkClass}>
                {t('trackOrder')}
              </NavLink>
              {!user && (
                <div className="flex gap-3 pt-2">
                  <Link to="/login" onClick={() => setMobileOpen(false)} className="btn-outline flex-1 text-sm py-2">
                    {t('login')}
                  </Link>
                  <Link to="/signup" onClick={() => setMobileOpen(false)} className="btn-primary flex-1 text-sm py-2">
                    {t('signup')}
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
