'use client'

import { createContext, useContext, useState, ReactNode } from 'react'

export type Language = 'est' | 'rus'

interface Translations {
  est: {
    [key: string]: string
  }
  rus: {
    [key: string]: string
  }
}

export const translations: Translations = {
  est: {
    // Navigation
    home: 'Avaleht',
    rules: 'Kodukord',
    management: 'Juhatus',
    readings: 'Näidud',
    contact: 'Kontakt',
    
    // Hero section
    heroTitle: 'Kalaranna 42 Korteriühistu',
    heroSubtitle: 'Tänapäevane elukeskkond Tallinna südames',
    heroDescription: 'Meie korteriühistu pakub kvaliteetset ja mugavat elukeskkonda kõigile elanikele. Oleme pühendunud meie kodu säilitamisele ja arendamisele.',
    contactUs: 'Võta ühendust',
    learnMore: 'Lisainfo',
    submitReadings: 'Esita näidud',
    viewRules: 'Vaata kodukorda',
    
    // Info cards
    rulesTitle: 'Kodukord',
    rulesDescription: 'Tutvuge meie maja reeglite ja määrustega, mis tagavad kõigi elanike mugava elu.',
    managementTitle: 'Juhatus',
    managementDescription: 'Informatsioon juhatuse liikmete kohta ja meie tegevuse põhimõtete kohta.',
    readingsTitle: 'Elektrinäidud',
    readingsDescription: 'Esitage oma elektrinäidud e-posti aadressile arved@kalaranna42.ee. Näidud tuleb esitada, kui tarbimine on ületanud 20 kWh.',
    
    // Contact section
    contactTitle: 'Kontakt',
    contactSubtitle: 'Võtke meiega ühendust',
    managementEmail: 'Juhatus',
    readingsEmail: 'Näidud',
    location: 'Asukoht',
    registration: 'Registrikood',
    
    // House rules sections
    generalProvisionsTitle: 'Üldsätted',
    paymentOrderTitle: 'Maksekord',
    electricityReadingsTitle: 'Elektrinäidud',
    orderAndMaintenance: 'Korraldus ja heakord',
    wasteManagement: 'Prügi',
    parking: 'Parkimine',
    doorColorCode: 'Uste värvikood',
    notifications: 'Teavitamine',
    videoSurveillance: 'Videovalve',
    responsibility: 'Vastutus kodukorra rikkumise eest',
    
    // Important notices
    importantNotices: 'Olulised teatised',
    electricitySubmission: 'Elektrinäidud - arved@kalaranna42.ee',
    managementContact: 'Juhatus - juhatus@kalaranna42.ee',
    electricityThreshold: 'Näidud esitada alates 20 kWh tarbimisest',
    doorColor: 'Garaažiuste värvikood: RR29',
    
    // Footer
    allRightsReserved: 'Kõik õigused kaitstud'
  },
  rus: {
    // Navigation
    home: 'Главная',
    rules: 'Правила',
    management: 'Правление',
    readings: 'Показания',
    contact: 'Контакты',
    
    // Hero section
    heroTitle: 'Товарищество Kalaranna 42',
    heroSubtitle: 'Современная жилая среда в центре Таллинна',
    heroDescription: 'Наше товарищество предлагает качественную и комфортную жилую среду для всех жителей. Мы посвящены сохранению и развитию нашего дома.',
    contactUs: 'Связаться с нами',
    learnMore: 'Подробнее',
    submitReadings: 'Подать показания',
    viewRules: 'Посмотреть правила',
    
    // Info cards
    rulesTitle: 'Правила внутреннего распорядка',
    rulesDescription: 'Ознакомьтесь с правилами и положениями нашего дома, обеспечивающими комфортную жизнь всех жителей.',
    managementTitle: 'Правление',
    managementDescription: 'Информация о членах правления и принципах нашей деятельности.',
    readingsTitle: 'Показания электросчётчиков',
    readingsDescription: 'Подавайте показания электричества на адрес arved@kalaranna42.ee. Показания нужно подавать при превышении потребления 20 кВт·ч.',
    
    // Contact section
    contactTitle: 'Контакты',
    contactSubtitle: 'Свяжитесь с нами',
    managementEmail: 'Правление',
    readingsEmail: 'Показания',
    location: 'Местоположение',
    registration: 'Регистрационный код',
    
    // House rules sections
    generalProvisionsTitle: 'Общие положения',
    paymentOrderTitle: 'Порядок платежей',
    electricityReadingsTitle: 'Показания электросчётчиков',
    orderAndMaintenance: 'Порядок и благоустройство',
    wasteManagement: 'Мусор',
    parking: 'Парковка',
    doorColorCode: 'Цветовой код дверей',
    notifications: 'Уведомления',
    videoSurveillance: 'Видеонаблюдение',
    responsibility: 'Ответственность за нарушение правил',
    
    // Important notices
    importantNotices: 'Важные уведомления',
    electricitySubmission: 'Показания электричества - arved@kalaranna42.ee',
    managementContact: 'Правление - juhatus@kalaranna42.ee',
    electricityThreshold: 'Показания подавать от 20 кВт·ч потребления',
    doorColor: 'Цветовой код гаражных дверей: RR29',
    
    // Footer
    allRightsReserved: 'Все права защищены'
  }
}

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('est')

  const t = (key: string): string => {
    return translations[language][key] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}