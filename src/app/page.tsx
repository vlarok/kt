'use client'

import Navigation from "@/components/Navigation"
import HeroSection from "@/components/HeroSection"
import InfoCardsSection from "@/components/InfoCardsSection"
import HouseRulesSection from "@/components/HouseRulesSection"
import ContactSection from "@/components/ContactSection"
import { useLanguage } from "@/contexts/LanguageContext"

export default function Home() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <InfoCardsSection />
      <HouseRulesSection />
      <ContactSection />
      
      {/* Footer */}
      <footer className="bg-slate-100 dark:bg-slate-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-4">
              <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                Kalaranna 42
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              Kalaranna tn 42 korteriühistu
            </p>
            <div className="flex justify-center items-center space-x-4 text-sm text-slate-500 dark:text-slate-400">
              <span>© 2024</span>
              <span>•</span>
              <span>{t('allRightsReserved')}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
