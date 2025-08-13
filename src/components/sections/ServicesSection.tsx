/**
 * @fileoverview Services section component with accordion details
 * @module components/sections/ServicesSection
 */

'use client';

import { ReactElement, useState } from 'react';
import Image from 'next/image';
import { ConsultationButton } from '@/components/forms/ConsultationButton';
import { useTranslation } from '@/hooks/useTranslation';

interface ServicesSectionProps {
  id?: string;
}

/**
 * Services section component with accordion expandable details
 */
export function ServicesSection({ id = "services" }: ServicesSectionProps): ReactElement {
  const { t } = useTranslation();
  const [expandedService, setExpandedService] = useState<string | null>(null);

  const toggleService = (serviceId: string) => {
    setExpandedService(expandedService === serviceId ? null : serviceId);
  };

  return (
    <section id={id} className="bg-bg-primary">
      <div className="max-w-6xl mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-primary mb-6">
            {t('services.title')}
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            {t('services.subtitle')}
          </p>
        </div>

        {/* Services Sections */}
        <div className="space-y-16 lg:space-y-8">
          
          {/* 1. Обучение */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
            <div className="mb-6">
              <div>
                <h3 className="text-3xl font-bold text-brand-primary mb-2">
                  {t('services.training.title')}
                </h3>
                <p className="text-lg text-brand-primary font-medium">
                  {t('services.training.subtitle')}
                </p>
              </div>
            </div>

            <div className="space-y-8">
              {/* Онлайн-курс */}
              <div>
                <h4 className="text-xl font-bold text-text-primary mb-3">
                  {t('services.training.course.title')}
                </h4>
                <p className="text-text-secondary leading-relaxed mb-4">
                  {t('services.training.course.description')}
                </p>
              </div>

              {/* Воркшопы и лекции */}
              <div>
                <h4 className="text-xl font-bold text-text-primary mb-3">
                  {t('services.training.workshops.title')}
                </h4>
                <p className="text-text-secondary leading-relaxed mb-4">
                  {t('services.training.workshops.description')}
                </p>
              </div>

              {/* Создание обучающих курсов */}
              <div>
                <h4 className="text-xl font-bold text-text-primary mb-3">
                  {t('services.training.courses.title')}
                </h4>
                <p className="text-text-secondary leading-relaxed mb-4">
                  {t('services.training.courses.description')}
                </p>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => toggleService('training')}
                  className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-white bg-brand-primary rounded-lg hover:bg-brand-primary-hover transition-colors duration-200"
                >
                  {expandedService === 'training' ? t('services.training.collapse') : t('services.training.details')}
                </button>
              </div>

              {/* Training Details - Accordion Content */}
              <div className={`training-details overflow-hidden transition-all duration-300 ${
                expandedService === 'training' ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
              }`}>
                {expandedService === 'training' && (
                  <div className="pt-8 border-t border-gray-200 mt-8">
                    <h4 className="text-2xl font-bold text-brand-primary mb-6">
                      {t('services.training.expanded.formats_title')}
                    </h4>
                    
                    <div className="space-y-8">
                      {/* Онлайн курс */}
                      <div className="bg-gray-50 rounded-xl p-6">
                        <div className="mb-4">
                          <h5 className="text-xl font-bold text-brand-primary mb-2">
                            {t('services.training.expanded.stepik_course.title')}
                          </h5>
                        </div>
                        
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
                          <div className="flex justify-center lg:justify-start">
                            <div className="relative w-full max-w-sm">
                              <Image
                                src="/images/image14.jpg"
                                alt="Видео-уроки"
                                width={150}
                                height={300}
                                className="rounded-xl shadow-md w-full h-auto"
                              />
                            </div>
                          </div>
                          
                          <div className="space-y-4">
                            <ul className="space-y-2 text-text-primary">
                              <li className="flex items-start gap-2">
                                <span className="text-brand-primary">•</span>
                                {t('services.training.expanded.stepik_course.features.videos')}
                              </li>
                              <li className="flex items-start gap-2">
                                <span className="text-brand-primary">•</span>
                                {t('services.training.expanded.stepik_course.features.methodology')}
                              </li>
                            </ul>
                            
                            <p className="text-text-secondary">
                              {t('services.training.expanded.stepik_course.description')}
                            </p>
                            
                            <p className="text-brand-primary font-medium">
                              {t('services.training.expanded.stepik_course.benefit')}
                            </p>
                            
                            <a
                              href="https://stepik.org/193124"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-white bg-brand-primary rounded-lg hover:bg-brand-primary-hover transition-colors duration-200"
                            >
                              {t('services.training.expanded.stepik_course.link_text')}
                            </a>
                          </div>
                        </div>
                      </div>

                      {/* Форматы и стоимость */}
                      <div className="bg-gray-50 rounded-xl p-6">
                        <h5 className="text-xl font-bold text-brand-primary mb-4">
                          {t('services.training.expanded.pricing.title')}
                        </h5>
                        
                        <div className="overflow-x-auto">
                          <table className="w-full">
                            <thead>
                              <tr className="border-b border-gray-200">
                                <th className="text-left py-4 px-4 font-bold text-brand-primary">{t('services.training.expanded.pricing.format_header')}</th>
                                <th className="text-left py-4 px-4 font-bold text-brand-primary">{t('services.training.expanded.pricing.conditions_header')}</th>
                                <th className="text-left py-4 px-4 font-bold text-brand-primary">{t('services.training.expanded.pricing.price_header')}</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr className="border-b border-gray-100">
                                <td className="py-4 px-4 text-text-primary">
                                  <a 
                                    href="https://stepik.org/193124"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-brand-primary hover:underline"
                                  >
                                    {t('services.training.expanded.pricing.online_course')}
                                  </a>
                                </td>
                                <td className="py-4 px-4 text-text-secondary">{t('services.training.expanded.pricing.recorded')}</td>
                                <td className="py-4 px-4 text-brand-primary font-semibold">{t('services.training.expanded.pricing.online_price')}</td>
                              </tr>
                              <tr className="border-b border-gray-100">
                                <td className="py-4 px-4 text-text-primary">{t('services.training.expanded.pricing.group_workshop')}</td>
                                <td className="py-4 px-4 text-text-secondary">{t('services.training.expanded.pricing.group_min')}</td>
                                <td className="py-4 px-4 text-brand-primary font-semibold">{t('services.training.expanded.pricing.group_price')}</td>
                              </tr>
                              <tr>
                                <td className="py-4 px-4 text-text-primary">{t('services.training.expanded.pricing.individual')}</td>
                                <td className="py-4 px-4 text-text-secondary">{t('services.training.expanded.pricing.by_agreement')}</td>
                                <td className="py-4 px-4 text-brand-primary font-semibold">{t('services.training.expanded.pricing.individual_price')}</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* CTA */}
                      <div className="text-center bg-gray-50 rounded-xl p-8">
                        <h5 className="text-xl font-bold text-brand-accent mb-4">
                          {t('services.training.expanded.cta.title')}
                        </h5>
                        
                        <ConsultationButton
                          sourcePage="training-details"
                          variant="primary"
                          size="lg"
                          className="shadow-lg hover:shadow-xl"
                        >
                          {t('services.training.expanded.cta.button')}
                        </ConsultationButton>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 2. Финансовый консалтинг и менторство */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
            <div className="mb-6">
              <div>
                <h3 className="text-3xl font-bold text-brand-primary mb-2">
                  {t('services.consulting.title')}
                </h3>
                <p className="text-lg text-brand-primary font-medium">
                  {t('services.consulting.subtitle')}
                </p>
              </div>
            </div>

            <div className="space-y-8">
              {/* Финансовое моделирование */}
              <div>
                <h4 className="text-xl font-bold text-text-primary mb-3">
                  {t('services.consulting.modeling.title')}
                </h4>
                <p className="text-text-secondary leading-relaxed mb-4">
                  {t('services.consulting.modeling.description')}
                </p>
              </div>

              {/* Аудит финансовой модели */}
              <div>
                <h4 className="text-xl font-bold text-text-primary mb-3">
                  {t('services.consulting.audit.title')}
                </h4>
                <p className="text-text-secondary leading-relaxed mb-4">
                  {t('services.consulting.audit.description')}
                </p>
              </div>

              {/* Подготовка бизнес-плана */}
              <div>
                <h4 className="text-xl font-bold text-text-primary mb-3">
                  {t('services.consulting.business_plan.title')}
                </h4>
                <p className="text-text-secondary leading-relaxed mb-4">
                  {t('services.consulting.business_plan.description')}
                </p>
              </div>

              {/* Подготовка к инвестициям */}
              <div>
                <h4 className="text-xl font-bold text-text-primary mb-3">
                  {t('services.consulting.investment.title')}
                </h4>
                <p className="text-text-secondary leading-relaxed mb-4">
                  {t('services.consulting.investment.description')}
                </p>
              </div>

              {/* Менторинг */}
              <div>
                <h4 className="text-xl font-bold text-text-primary mb-3">
                  {t('services.consulting.mentoring.title')}
                </h4>
                <p className="text-text-secondary leading-relaxed mb-4">
                  {t('services.consulting.mentoring.description')}
                </p>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => toggleService('consulting')}
                  className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-white bg-brand-primary rounded-lg hover:bg-brand-primary-hover transition-colors duration-200"
                >
                  {expandedService === 'consulting' ? t('services.consulting.collapse') : t('services.consulting.details')}
                </button>
              </div>

              {/* Consulting Details - Accordion Content */}
              <div className={`consulting-details overflow-hidden transition-all duration-300 ${
                expandedService === 'consulting' ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
              }`}>
                {expandedService === 'consulting' && (
                  <div className="pt-8 border-t border-gray-200 mt-8">
                    <div className="text-center mb-8">
                      <div className="relative w-full max-w-md mx-auto">
                        <Image
                          src="/images/image17.jpeg"
                          alt="Финансовый консалтинг и менторство"
                          width={400}
                          height={200}
                          className="rounded-2xl shadow-lg w-full h-auto"
                        />
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-xl p-6 mb-8">
                      <div className="space-y-6 text-text-primary">
                        <p className="text-lg leading-relaxed">
                          {t('services.consulting.expanded.intro_paragraph1')}
                        </p>
                        
                        <p className="text-lg leading-relaxed">
                          {t('services.consulting.expanded.intro_paragraph2')}
                        </p>
                      </div>
                    </div>

                    <h4 className="text-2xl font-bold text-brand-primary mb-6">
                      {t('services.consulting.expanded.formats_title')}
                    </h4>
                    
                    <div className="space-y-6">
                      {[
                        {
                          title: t('services.consulting.expanded.services.modeling.title'),
                          items: [
                            t('services.consulting.expanded.services.modeling.items.0'),
                            t('services.consulting.expanded.services.modeling.items.1'), 
                            t('services.consulting.expanded.services.modeling.items.2')
                          ],
                          result: t('services.consulting.expanded.services.modeling.result')
                        },
                        {
                          title: t('services.consulting.expanded.services.audit.title'),
                          items: [
                            t('services.consulting.expanded.services.audit.items.0'),
                            t('services.consulting.expanded.services.audit.items.1'),
                            t('services.consulting.expanded.services.audit.items.2')
                          ],
                          result: t('services.consulting.expanded.services.audit.result')
                        },
                        {
                          title: t('services.consulting.expanded.services.business_planning.title'),
                          items: [
                            t('services.consulting.expanded.services.business_planning.items.0'),
                            t('services.consulting.expanded.services.business_planning.items.1'),
                            t('services.consulting.expanded.services.business_planning.items.2')
                          ],
                          result: t('services.consulting.expanded.services.business_planning.result')
                        }
                      ].map((service, index) => (
                        <div key={index} className="bg-gray-50 rounded-xl p-6">
                          <div className="mb-4">
                            <h5 className="text-xl font-bold text-brand-primary mb-4">
                              {service.title}
                            </h5>
                          </div>
                          
                          <div className="space-y-4">
                            <ul className="space-y-3 text-text-primary">
                              {service.items.map((item, itemIndex) => (
                                <li key={itemIndex} className="flex items-start gap-2">
                                  <span className="text-brand-primary mt-1">•</span>
                                  <span className="leading-relaxed">{item}</span>
                                </li>
                              ))}
                            </ul>
                            
                            <div className="mt-6 p-4 bg-brand-primary/5 rounded-lg border-l-4 border-brand-primary">
                              <p className="text-brand-primary font-medium">
                                💡 {service.result}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* CTA */}
                    <div className="text-center bg-gray-50 rounded-xl p-8 mt-8">
                      <h5 className="text-xl font-bold text-brand-accent mb-4">
                        Готовы обсудить ваш проект?
                      </h5>
                      
                      <p className="text-lg text-text-secondary mb-8">
                        📩 Заполните форму или напишите на{' '}
                        <a 
                          href="mailto:finmodelguru@gmail.com"
                          className="text-brand-primary hover:underline"
                        >
                          finmodelguru@gmail.com
                        </a>
                      </p>
                      
                      <ConsultationButton
                        sourcePage="consulting-details"
                        variant="primary"
                        size="lg"
                        className="shadow-lg hover:shadow-xl"
                      >
                        Обсудить задачу / получить предложение
                      </ConsultationButton>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 3. Независимый директор / Финансовый директор */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200 lg:max-w-none lg:mx-0">
            <div className="mb-6">
              <div>
                <h3 className="text-3xl font-bold text-brand-primary mb-2">
                  {t('services.cfo.title')}
                </h3>
                <p className="text-lg text-brand-primary font-medium">
                  {t('services.cfo.subtitle')}
                </p>
              </div>
            </div>

            <div className="space-y-8">
              {/* Финансовый директор на проект */}
              <div>
                <h4 className="text-xl font-bold text-text-primary mb-3">
                  {t('services.cfo.project_cfo.title')}
                </h4>
                <p className="text-text-secondary leading-relaxed mb-4">
                  {t('services.cfo.project_cfo.description')}
                </p>
              </div>

              {/* Сопровождение сделок */}
              <div>
                <h4 className="text-xl font-bold text-text-primary mb-3">
                  {t('services.cfo.deals.title')}
                </h4>
                <p className="text-text-secondary leading-relaxed mb-4">
                  {t('services.cfo.deals.description')}
                </p>
              </div>

              {/* Независимый директор */}
              <div>
                <h4 className="text-xl font-bold text-text-primary mb-3">
                  {t('services.cfo.board.title')}
                </h4>
                <p className="text-text-secondary leading-relaxed mb-4">
                  {t('services.cfo.board.description')}
                </p>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => toggleService('cfo')}
                  className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-white bg-brand-primary rounded-lg hover:bg-brand-primary-hover transition-colors duration-200"
                >
                  {expandedService === 'cfo' ? t('services.cfo.collapse') : t('services.cfo.details')}
                </button>
              </div>

              {/* CFO Details - Accordion Content */}
              <div className={`cfo-details overflow-hidden transition-all duration-300 ${
                expandedService === 'cfo' ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
              }`}>
                {expandedService === 'cfo' && (
                  <div className="pt-8 border-t border-gray-200 mt-8">
                    <div className="text-center mb-8">
                      <div className="relative w-full max-w-md mx-auto">
                        <Image
                          src="/images/image18.jpeg"
                          alt="Финансовый директор на аутсорсе и сопровождение сделок"
                          width={400}
                          height={200}
                          className="rounded-2xl shadow-lg w-full h-auto"
                        />
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-xl p-6 mb-8">
                      <p className="text-lg leading-relaxed text-text-primary">
                        Работаю как внешний CFO в проектах, где нужен контроль, стратегическое развитие, 
                        оценка сторонних проектов и помощь в проведении сделок M&A. Настрою систему, 
                        помогу собственнику минимизировать ручное управление, предложу решения по оптимизации 
                        работы компании в соответствии с поставленными целями.
                      </p>
                    </div>

                    <h4 className="text-2xl font-bold text-brand-primary mb-6">
                      Услуги и форматы
                    </h4>
                    
                    <div className="space-y-6">
                      {[
                        {
                          title: 'Финансовый директор на аутсорсе',
                          subtitle: 'Создадим систему финансового управления и систему мониторинга финансовых результатов.',
                          items: [
                            'Построение управленческого учёта и контроля',
                            'Финансовое планирование и бюджетирование',
                            'Решение текущих финансовых задач',
                            'Поиск точек роста, оптимизация затрат и процессов',
                            'Разработка стратегический планов компании'
                          ],
                          result: 'Работаю в партнёрстве с собственником и управленческой командой. Помогаю видеть главное, формулировать цели в цифрах и принимать обоснованные решения. Отличная альтернатива финансисту в штате.'
                        },
                        {
                          title: 'Сопровождение инвестиционных сделок / M&A',
                          subtitle: 'Ваш представитель и стратегический партнёр в сделке.',
                          items: [
                            'Формирование структуры сделки и инвестиционного предложения',
                            'Подготовка инвестиционного пакета, включая финансовые и стратегические документы',
                            'Проведение Due Diligence, грамотное взаимодействие со сторонами сделки',
                            'Участие в переговорах и сопровождение сделки до финализации'
                          ],
                          result: 'Сфокусирована на интересах компании, прозрачности условий и стратегической выгоде собственника.'
                        },
                        {
                          title: 'Независимый директор / Член экспертных и консультативных советов',
                          subtitle: 'Усиливаю управленческую команду независимым взглядом и опытом, найдем баланс между ростом, рисками и устойчивостью.',
                          items: [
                            'Оценка рисков, стратегических инициатив и инвестиционных решений',
                            'Представление интересов миноритарных акционеров и независимая позиция',
                            'Консультативная поддержка собственников и CEO',
                            'Работа на пересечении стратегии, устойчивости и развития бизнеса'
                          ],
                          result: 'Обеспечиваю объективный взгляд, профессиональную независимость и практический опыт в принятии ключевых решений. Эффективна в сложных, неоднозначных контекстах.'
                        }
                      ].map((service, index) => (
                        <div key={index} className="bg-gray-50 rounded-xl p-6">
                          <div className="mb-4">
                            <h5 className="text-xl font-bold text-brand-primary mb-2">
                              {service.title}
                            </h5>
                            <p className="text-lg text-text-secondary mb-4">
                              {service.subtitle}
                            </p>
                          </div>
                          
                          <div className="space-y-4">
                            <ul className="space-y-3 text-text-primary">
                              {service.items.map((item, itemIndex) => (
                                <li key={itemIndex} className="flex items-start gap-2">
                                  <span className="text-brand-primary mt-1">•</span>
                                  <span className="leading-relaxed">{item}</span>
                                </li>
                              ))}
                            </ul>
                            
                            <div className="mt-6 p-4 bg-brand-primary/5 rounded-lg border-l-4 border-brand-primary">
                              <p className="text-brand-primary font-medium">
                                💡 {service.result}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Pricing Table */}
                    <div className="bg-gray-50 rounded-xl p-6 mt-8">
                      <h5 className="text-xl font-bold text-brand-primary mb-6">
                        Форматы и стоимость
                      </h5>
                      
                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead>
                            <tr className="border-b border-gray-200">
                              <th className="text-left py-4 px-4 font-bold text-brand-primary">Формат</th>
                              <th className="text-left py-4 px-4 font-bold text-brand-primary">Подходит для</th>
                              <th className="text-left py-4 px-4 font-bold text-brand-primary">Цена от</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr className="border-b border-gray-100">
                              <td className="py-4 px-4 text-text-primary font-medium">CFO 5–10 ч/мес</td>
                              <td className="py-4 px-4 text-text-secondary">Малый бизнес</td>
                              <td className="py-4 px-4 text-brand-primary font-semibold">от 50 000 ₽ / месяц</td>
                            </tr>
                            <tr className="border-b border-gray-100">
                              <td className="py-4 px-4 text-text-primary font-medium">Сопровождение сделки</td>
                              <td className="py-4 px-4 text-text-secondary">Стартап (продажа бизнеса, долей), инвесторы (покупка бизнеса, участие в финансировании)</td>
                              <td className="py-4 px-4 text-brand-primary font-semibold">от 15 000 ₽/час + %</td>
                            </tr>
                            <tr>
                              <td className="py-4 px-4 text-text-primary font-medium">Стратегический анализ</td>
                              <td className="py-4 px-4 text-text-secondary">Компании в росте</td>
                              <td className="py-4 px-4 text-brand-primary font-semibold">Индивидуально</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="text-center bg-gray-50 rounded-xl p-8 mt-8">
                      <h5 className="text-xl font-bold text-brand-accent mb-4">
                        Вам нужен грамотный CFO?
                      </h5>
                      
                      <ConsultationButton
                        sourcePage="cfo-details"
                        variant="primary"
                        size="lg"
                        className="shadow-lg hover:shadow-xl"
                      >
                        Задать вопрос / Обсудить задачу
                      </ConsultationButton>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}