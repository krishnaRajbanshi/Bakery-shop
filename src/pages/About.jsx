import { motion } from 'framer-motion'
import { Heart, Award, Users } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

export default function About() {
  const { t } = useLanguage()

  const values = [
    {
      icon: Heart,
      title: 'Baked with Love',
      titleNe: 'मायाको साथ बेक',
      desc: 'Every item is crafted with care using premium ingredients sourced locally in Nepal.',
      descNe: 'नेपालमा स्थानीय रूपमा प्राप्त प्रिमियम सामग्री प्रयोग गरेर हरेक वस्तु बनाइन्छ।',
    },
    {
      icon: Award,
      title: 'Quality First',
      titleNe: 'गुणस्तर पहिलो',
      desc: 'We maintain the highest hygiene and quality standards in our kitchen.',
      descNe: 'हाम्रो भान्सामा उच्चतम स्वच्छता र गुणस्तर मापदण्ड कायम राख्छौं।',
    },
    {
      icon: Users,
      title: 'Community Focused',
      titleNe: 'समुदाय केन्द्रित',
      desc: 'Proudly serving families across Kathmandu and beyond since our founding.',
      descNe: 'स्थापनादेखि काठमाडौं र परेका परिवारहरूलाई गर्वका साथ सेवा।',
    },
  ]

  return (
    <div>
      <section className="relative h-64 overflow-hidden md:h-80">
        <img
          src="https://images.unsplash.com/photo-1517433670267-08bbd2be890f?w=1920&q=80"
          alt="Bakery"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/50">
          <div className="text-center text-white">
            <h1 className="font-display text-4xl font-bold">{t('aboutTitle')}</h1>
            <p className="mt-2 text-lg text-white/90">{t('aboutSub')}</p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="text-lg leading-relaxed text-gray-600">
            Kiran Bakery started with a simple dream: to bring the warmth of home-baked goodness to
            every table in Nepal. From our first chocolate cake to today&apos;s full menu of cakes,
            pastries, bread, and snacks — we have grown alongside our community. Our bakers wake up
            before dawn to ensure everything on our shelves is fresh, delicious, and made with love.
          </p>
        </div>
      </section>

      <section className="bg-cream-dark py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl bg-white p-8 text-center shadow-md"
            >
              <v.icon className="mx-auto h-12 w-12 text-bakery-red" />
              <h3 className="mt-4 font-display text-xl font-semibold">{v.title}</h3>
              <p className="mt-2 text-gray-600">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}
