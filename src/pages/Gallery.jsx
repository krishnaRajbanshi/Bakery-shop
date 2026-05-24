import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { galleryImages } from '../data/products'

export default function Gallery() {
  const { t } = useLanguage()
  const [lightbox, setLightbox] = useState(null)

  return (
    <div className="py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="font-display text-3xl font-bold md:text-4xl">{t('galleryTitle')}</h1>
          <p className="mt-2 text-gray-600">{t('gallerySub')}</p>
        </div>
        <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {galleryImages.map((src, i) => (
            <motion.button
              key={src}
              type="button"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setLightbox(src)}
              className="mb-4 block w-full overflow-hidden rounded-2xl focus:outline-none focus:ring-2 focus:ring-bakery-red"
            >
              <img
                src={src}
                alt={`Bakery ${i + 1}`}
                className="w-full object-cover transition hover:scale-105"
                loading="lazy"
              />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              type="button"
              className="absolute right-4 top-4 text-white"
              onClick={() => setLightbox(null)}
            >
              <X className="h-8 w-8" />
            </button>
            <img
              src={lightbox}
              alt="Gallery"
              className="max-h-[90vh] max-w-full rounded-lg object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
