'use client'

import { useLanguage } from '@/contexts/LanguageContext'

export default function ContactSection() {
  const { t } = useLanguage()

  const contactInfo = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      label: t('managementEmail'),
      value: 'juhatus@kalaranna42.ee',
      href: 'mailto:juhatus@kalaranna42.ee'
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      label: t('readingsEmail'),
      value: 'naidud@kalaranna42.ee',
      href: 'mailto:naidud@kalaranna42.ee'
    }
  ]

  const companyInfo = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      label: t('location'),
      value: 'Kalaranna tn 42, 10416 Tallinn, Harju maakond, Põhja-Tallinna linnaosa'
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      label: t('registration'),
      value: '80646395'
    }
  ]

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-slate-50 via-white to-orange-50/30 dark:from-slate-900 dark:via-slate-800 dark:to-[#6d342d]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            {t('contactTitle')}
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            {t('contactSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold text-slate-900 dark:text-white mb-6">
              {t('contact')}
            </h3>
            
            {contactInfo.map((item, index) => (
              <div key={index} className="group">
                <a
                  href={item.href}
                  className="flex items-start space-x-4 p-6 bg-white/80 dark:bg-slate-800/80 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 backdrop-blur-sm"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-slate-900 dark:text-white mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {item.label}
                    </h4>
                    <p className="text-slate-600 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {item.value}
                    </p>
                  </div>
                </a>
              </div>
            ))}
          </div>

          {/* Company Information */}
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold text-slate-900 dark:text-white mb-6">
              Kalaranna tn 42 korteriühistu
            </h3>
            
            {companyInfo.map((item, index) => (
              <div key={index} className="flex items-start space-x-4 p-6 bg-white/80 dark:bg-slate-800/80 rounded-2xl shadow-sm backdrop-blur-sm">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-cyan-500 to-cyan-600 rounded-xl flex items-center justify-center text-white">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-slate-900 dark:text-white mb-1">
                    {item.label}
                  </h4>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute left-0 top-1/2 w-32 h-32 bg-gradient-to-r from-[#6d342d]/10 to-orange-400/10 rounded-full blur-2xl -translate-y-1/2"></div>
        <div className="absolute right-0 bottom-1/4 w-40 h-40 bg-gradient-to-r from-orange-400/10 to-[#6d342d]/10 rounded-full blur-2xl"></div>
      </div>
    </section>
  )
}