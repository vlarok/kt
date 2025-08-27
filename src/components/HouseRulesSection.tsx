'use client'

import { useLanguage } from '@/contexts/LanguageContext'

export default function HouseRulesSection() {
  const { language, t } = useLanguage()

  const rulesData = {
    est: {
      sections: [
        {
          title: "Üldsätted",
          items: [
            "Käesolev kodukord kehtib kõikidele Kalaranna 42 korteriühistu liikmetele ning isikutele, kes kasutavad korteriomandisse kuuluvaid garaažibokse (nt üürnikud, rendilevõtjad, külalised).",
            "Korteriomandi omanik vastutab selle eest, et tema poolt volitatud kasutajad täidavad kodukorda."
          ]
        },
        {
          title: "Maksekord",
          items: [
            "Aastamaksu suuruse kehtestab üldkoosolek vastavalt kinnitatud majanduskavale.",
            "Halduskulude ja muude kulude katteks esitatakse kord aastas aasta alguses üks koondarve, mis katab kogu aasta kulud. Jooksvaid arveid ei esitata. Välja arvatud elektriarved, mis esitatakse vastavalt punktis 3 kirjeldatud korrale.",
            "Kõik arved (sh aastaarve ja elektriarved) tuleb tasuda 30 päeva jooksul alates arve väljastamise kuupäevast, kui arvel ei ole märgitud teistsugust tähtaega."
          ]
        },
        {
          title: "Elektrinäidud",
          items: [
            "Elektrinäit tuleb esitada siis, kui tarbimine alates viimati esitatud näidust on ületanud 20 kWh.",
            "Kui tarbimist ei ole või see jääb alla 20 kWh, tuleb näit esitada vähemalt kord aastas (hiljemalt 31. detsembriks).",
            "Kui näitu ei esitata, ei esitata ka elektriarvet.",
            "Näidud tuleb saata e-posti aadressile: arved@kalaranna42.ee"
          ]
        },
        {
          title: "Korraldus ja heakord",
          items: [
            "Iga korteriomandi omanik (või tema poolt volitatud kasutaja) on kohustatud hoidma korras ja puhtana nii oma garaažiukse ümbruse kui kogu ühistu territooriumi ja selle ümbruse.",
            "Korteriomanikud ja nende kasutajad peavad ühistu territooriumil käituma kooskõlas heakorraeeskirjade, avaliku korra ning heade tavadega, arvestades teiste omanike õigust puhtale ja rahulikule keskkonnale.",
            "Ühistu ühiskasutuses aladele (sealhulgas hoonete katustele) ei ole lubatud paigutada ega ladustada esemeid. Kõik isiklikud asjad peavad paiknema korteriomandis ehk garaažiboksis.",
            "Garaažiboksides ei ole lubatud hoiustada aineid või esemeid, mis on vastuolus tuleohutusnõuetega või võivad ohustada elu, tervist või vara.",
            "Garaažibokside konstruktsiooni muutmine (sh ümberehitus, seinte eemaldamine või lisamine, avatäidete muutmine) ja elektrisüsteemi ümbertegemine on lubatud ainult korteriühistu juhatuse kirjaliku nõusoleku alusel."
          ]
        },
        {
          title: "Prügi",
          items: [
            "Prügi ei ole lubatud ladustada territooriumil ega prügikastide ümbruses.",
            "Prügikasti tohib panna ainult segaolmejäätmeid.",
            "Ohtlikud jäätmed, ehituspraht ja muu eriliigiline prügi tuleb igaühel ise utiliseerida."
          ]
        },
        {
          title: "Parkimine",
          items: [
            "Parkimine ei tohi takistada teiste garaažide ustele ligipääsu ega sulgeda läbisõitu.",
            "Läbipääsuteedele parkimine ja seal seismine on keelatud. Need teed on mõeldud ainult liikumiseks, mitte sõidukite hoiustamiseks."
          ]
        },
        {
          title: "Uste värvikood",
          items: [
            "Kõigi garaažide uste lubatud värvikood on RR29.",
            "Muus toonis uksed tuleb viia vastavusse kehtiva värvikoodiga hiljemalt 3 kuu jooksul kodukorra kinnitamisest."
          ]
        },
        {
          title: "Videovalve",
          items: [
            "Korteriühistu territooriumil kasutatakse liikumisanduriga videovalvet, mille eesmärk on hoida korda ja ennetada rikkumisi.",
            "Salvestisi võidakse kasutada rikkumiste tuvastamiseks ning edastada pädevatele asutustele.",
            "Videovalvest teavitatakse vastavate siltidega territooriumil."
          ]
        }
      ]
    },
    rus: {
      sections: [
        {
          title: "Общие положения",
          items: [
            "Настоящие правила обязательны для всех членов Квартирного товарищества Kalaranna 42, а также для лиц, использующих принадлежащие к квартирной собственности гаражные боксы (например, арендаторы, гости).",
            "Собственник квартирной собственности несет ответственность за то, чтобы уполномоченные им пользователи соблюдали данные правила."
          ]
        },
        {
          title: "Порядок платежей",
          items: [
            "Размер ежегодного взноса утверждается общим собранием в соответствии с утвержденным хозяйственным планом.",
            "Для покрытия административных и иных расходов один раз в год в начале года выставляется сводный счет, который включает все расходы года. Текущие счета не выставляются, за исключением счетов за электроэнергию, которые выставляются в соответствии с порядком, описанным в пункте 3.",
            "Все счета (включая годовой и счета за электроэнергию) должны быть оплачены в течение 30 дней с даты выставления, если в счёте не указан иной срок."
          ]
        },
        {
          title: "Показания электросчётчиков",
          items: [
            "Показания электросчётчика необходимо подавать, если потребление с момента последней подачи превысило 20 кВт·ч.",
            "Если потребления нет или оно ниже 20 кВт·ч, показания должны быть поданы не реже одного раза в год (не позднее 31 декабря).",
            "Если показания не поданы, счёт за электроэнергию не выставляется.",
            "Показания необходимо отправлять на адрес электронной почты: arved@kalaranna42.ee"
          ]
        },
        {
          title: "Порядок и благоустройство",
          items: [
            "Каждый собственник (или уполномоченный им пользователь) обязан поддерживать чистоту и порядок как у своего гаражного бокса, так и на всей территории товарищества и прилегающей территории.",
            "Собственники и пользователи обязаны на территории товарищества вести себя в соответствии с правилами благоустройства, общественного порядка и добрыми обычаями, учитывая право других собственников на чистую и спокойную среду.",
            "На общие территории товарищества (в том числе крыши зданий) запрещается размещать или хранить предметы. Все личные вещи должны находиться в квартирной собственности, то есть в гаражном боксе.",
            "В гаражных боксах запрещается хранить вещества или предметы, противоречащие требованиям пожарной безопасности либо представляющие угрозу жизни, здоровью или имуществу.",
            "Изменение конструкции гаражных боксов (в том числе перепланировка, удаление или добавление стен, изменение проёмов) и переделка электросистемы допускаются только с письменного согласия правления товарищества."
          ]
        },
        {
          title: "Мусор",
          items: [
            "Запрещается складировать мусор на территории или возле мусорных контейнеров.",
            "В контейнер можно выбрасывать только смешанные бытовые отходы.",
            "Опасные отходы, строительный мусор и иные особые виды мусора каждый обязан утилизировать самостоятельно."
          ]
        },
        {
          title: "Парковка",
          items: [
            "Парковка не должна препятствовать доступу к дверям других гаражей или перекрывать проезд.",
            "Стоянка и парковка на проездных путях запрещены. Эти пути предназначены только для движения, а не для хранения транспортных средств."
          ]
        },
        {
          title: "Цветовой код дверей",
          items: [
            "Разрешённый цветовой код дверей всех гаражей — RR29.",
            "Двери другого цвета должны быть приведены в соответствие с установленным цветовым кодом в течение 3 месяцев с момента утверждения правил."
          ]
        },
        {
          title: "Видеонаблюдение",
          items: [
            "На территории товарищества используется видеонаблюдение с датчиками движения с целью поддержания порядка и предотвращения нарушений.",
            "Записи могут использоваться для выявления нарушений и передаваться компетентным органам.",
            "О ведении видеонаблюдения уведомляют соответствующие таблички на территории."
          ]
        }
      ]
    }
  }

  const currentRules = rulesData[language]

  return (
    <section id="rules" className="py-16 bg-slate-50 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            {t('rulesTitle')}
          </h2>
          <div className="inline-flex items-center px-4 py-2 bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-200 rounded-full text-sm font-medium">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
            {language === 'est' ? 'Kinnitamata projekt' : 'Проект, не утвержден'}
          </div>
        </div>

        {/* Rules sections */}
        <div className="space-y-8">
          {currentRules.sections.map((section, index) => (
            <div key={index} className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
              <div className="p-6">
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center">
                  <span className="flex items-center justify-center w-8 h-8 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 rounded-lg mr-3 text-sm font-bold">
                    {index + 1}
                  </span>
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start text-slate-700 dark:text-slate-300">
                      <span className="flex items-center justify-center w-6 h-6 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 rounded-full mr-3 mt-0.5 text-xs font-medium flex-shrink-0">
                        {index + 1}.{itemIndex + 1}
                      </span>
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Important notice */}
        <div className="mt-12 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6">
          <div className="flex items-start">
            <svg className="w-6 h-6 text-red-600 dark:text-red-400 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
            <div>
              <h4 className="text-lg font-semibold text-red-800 dark:text-red-200 mb-2">
                {language === 'est' ? 'Vastutus kodukorra rikkumise eest' : 'Ответственность за нарушение правил'}
              </h4>
              <div className="text-red-700 dark:text-red-300 space-y-2 text-sm">
                <p>{language === 'est' 
                  ? 'Kodukorra rikkumise või hooletuse tõttu tekkinud kahju hüvitab rikkumise eest vastutav isik seaduses sätestatud korras.'
                  : 'Убытки, причинённые нарушением правил или небрежностью, возмещает виновное лицо в порядке, установленном законом.'
                }</p>
                <p>{language === 'est'
                  ? 'Kui korteriomanik või tema kasutaja rikub kodukorda korduvalt, võib korteriomanike üldkoosolek häälteenamusega otsustada korteriomandi võõrandamise taotlemise vastavalt korteriomandiseadusele.'
                  : 'Если собственник или его пользователь неоднократно нарушает правила, общее собрание собственников может большинством голосов принять решение о подаче в суд иска о принудительной продаже соответствующей квартирной собственности в соответствии с Законом о квартирной собственности.'
                }</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}