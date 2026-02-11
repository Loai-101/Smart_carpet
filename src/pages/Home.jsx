import { Helmet } from 'react-helmet-async'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import {
  Bell,
  Bluetooth,
  Speaker,
  Timer,
  Headphones,
  CalendarCheck,
  Hand,
  MousePointerClick,
  Mic2,
  Power,
  BookOpen,
} from 'lucide-react'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { SectionHeading } from '../components/SectionHeading'
import { FAQAccordion } from '../components/FAQAccordion'
import { TestimonialCard } from '../components/TestimonialCard'
import { ScrollReveal } from '../components/ScrollReveal'

const trustIcons = {
  easy: Hand,
  elderly: MousePointerClick,
  voice: Mic2,
}

const featureItems = [
  { key: 'motionDetection', descKey: 'motionDesc', icon: Bell },
  { key: 'voiceGuidance', descKey: 'voiceDesc', icon: Bluetooth },
  { key: 'simpleControls', descKey: 'simpleDesc', icon: Speaker },
  { key: 'rechargeable', descKey: 'rechargeableDesc', icon: Timer },
  { key: 'lightweight', descKey: 'lightweightDesc', icon: Headphones },
  { key: 'nightFriendly', descKey: 'nightFriendlyDesc', icon: CalendarCheck },
]

const steps = [
  { key: 'step1', descKey: 'step1Desc', icon: Power },
  { key: 'step2', descKey: 'step2Desc', icon: BookOpen },
  { key: 'step3', descKey: 'step3Desc', icon: Headphones },
]

export default function Home() {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()

  return (
    <>
      <Helmet>
        <title>{t('hero.title')} | Smart Prayer Mat</title>
        <meta name="description" content={t('hero.subtitle')} />
      </Helmet>

      <div>
        <section className="flex flex-col justify-start px-4 pt-2 md:pt-4 pb-16 md:pb-24">
          <ScrollReveal className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">
            <div className="relative min-h-[50vh] md:min-h-[60vh] flex items-center justify-center order-2 md:order-1">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-100/40 to-sand-100/40 rounded-3xl blur-2xl -z-10" />
              <div className="relative w-full max-w-lg drop-shadow-2xl">
                <img
                  src="https://res.cloudinary.com/dvybb2xnc/image/upload/v1770801882/ChatGPT_Image_Feb_11_2026_12_24_19_PM_wbemfv.png"
                  alt={t('hero.imageAlt')}
                  className="w-full h-full object-contain rounded-2xl"
                />
              </div>
            </div>
            <div className="order-1 md:order-2">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal-900 leading-tight mb-6 tracking-tight">
                {t('hero.title')}
              </h1>
              <p className="text-lg text-charcoal-600 mb-10 leading-relaxed max-w-xl">
                {t('hero.subtitle')}
              </p>
              <div className="flex flex-wrap gap-4">
                <Button to="/order" size="lg">
                  {t('hero.ctaPrimary')}
                </Button>
                <Button to="/product" variant="outline" size="lg">
                  {t('hero.ctaSecondary')}
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </section>

        <section className="py-16 border-y border-sand-200/80 bg-white/95 backdrop-blur-md">
          <ScrollReveal className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-10 scroll-reveal-stagger">
            {[
              { key: 'easyToUse', icon: 'easy' },
              { key: 'designedForElderly', icon: 'elderly' },
              { key: 'clearVoice', icon: 'voice' },
            ].map(({ key, icon }) => {
              const Icon = trustIcons[icon]
              return (
                <div
                  key={key}
                  className="flex flex-col items-center text-center gap-4 p-6 rounded-2xl border border-sand-200/60 bg-white/80 hover:bg-white hover:shadow-lg hover:border-emerald-200/80 transition-all duration-300"
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-100 to-emerald-50 flex items-center justify-center text-emerald-600 shadow-sm">
                    <Icon className="w-8 h-8" />
                  </div>
                  <span className="font-semibold text-charcoal-800 text-lg">
                    {t(`trust.${key}`)}
                  </span>
                </div>
              )
            })}
          </ScrollReveal>
        </section>

        <section className="py-24 px-4">
          <ScrollReveal className="max-w-6xl mx-auto scroll-reveal-stagger">
            <SectionHeading
              titleKey="features.title"
              subtitleKey="features.subtitle"
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {featureItems.map(({ key, descKey, icon: Icon }) => (
                <Card key={key} className="group hover:-translate-y-1.5 border-sand-200/80">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-100 to-emerald-50 text-emerald-600 flex items-center justify-center mb-5 group-hover:from-emerald-200 group-hover:to-emerald-100 transition-all duration-300 shadow-sm">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-semibold text-charcoal-900 mb-2">
                    {t(`features.${key}`)}
                  </h3>
                  <p className="text-charcoal-600 leading-relaxed">{t(`features.${descKey}`)}</p>
                </Card>
              ))}
            </div>
          </ScrollReveal>
        </section>

        <section className="py-24 px-4 bg-white/90 backdrop-blur-md">
          <ScrollReveal className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">
            <div className="flex justify-center items-center order-2 md:order-1">
              <div className="relative w-full max-w-md overflow-hidden p-4 border-0 shadow-none bg-transparent">
                <img
                  src="https://res.cloudinary.com/dvybb2xnc/image/upload/v1770804147/ChatGPT_Image_Feb_11_2026_12_36_44_PM_ybc1ni.png"
                  alt=""
                  className="w-full object-contain border-0 outline-none"
                />
              </div>
            </div>
            <div className="order-1 md:order-2">
              <SectionHeading
                titleKey="howItWorks.title"
                subtitleKey="howItWorks.subtitle"
              />
              <div className="grid sm:grid-cols-1 gap-8 mt-4">
                {steps.map(({ key, descKey, icon: Icon }, index) => (
                  <div key={key} className="flex gap-5 items-start p-4 rounded-2xl border border-sand-200/60 bg-white/70 hover:bg-white hover:shadow-md hover:border-emerald-200/60 transition-all duration-300">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-md font-bold text-lg">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-charcoal-900 mb-1">
                        {t(`howItWorks.${key}`)}
                      </h3>
                      <p className="text-charcoal-600 leading-relaxed">{t(`howItWorks.${descKey}`)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </section>

        <section key={i18n.language} className="py-24 px-4 overflow-hidden">
          <ScrollReveal className="max-w-6xl mx-auto">
            <SectionHeading
              titleKey="testimonials.title"
              subtitleKey="testimonials.subtitle"
            />
            <div className="relative -mx-4 md:-mx-6 overflow-hidden" dir="ltr">
              <div className="testimonials-marquee-inner flex gap-6 w-max">
                {[...Array(2)].map((_, set) =>
                  [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
                    <div key={`${set}-${i}`} className="flex-shrink-0 w-[320px] md:w-[360px]">
                      <TestimonialCard
                        quoteKey={`testimonials.t${i}Quote`}
                        nameKey={`testimonials.t${i}Name`}
                      />
                    </div>
                  ))
                )}
              </div>
            </div>
          </ScrollReveal>
        </section>

        <section className="py-24 px-4 bg-white/90 backdrop-blur-md">
          <ScrollReveal className="max-w-6xl mx-auto">
            <SectionHeading titleKey="faq.title" />
            <FAQAccordion />
          </ScrollReveal>
        </section>

        <section className="py-24 px-4">
          <ScrollReveal className="max-w-4xl mx-auto">
            <Card className="text-center py-16 px-8 !bg-gradient-to-br from-emerald-50 to-white border-2 border-emerald-200/60 shadow-2xl shadow-emerald-500/10">
              <h2 className="text-2xl md:text-4xl font-bold text-charcoal-900 mb-8 leading-tight">
                {t('ctaBanner.title')}
              </h2>
              <Button to="/order" size="lg" onClick={() => navigate('/order')}>
                {t('ctaBanner.button')}
              </Button>
            </Card>
          </ScrollReveal>
        </section>
      </div>
    </>
  )
}
