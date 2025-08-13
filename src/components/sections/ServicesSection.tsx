/**
 * @fileoverview Services section component with accordion details
 * @module components/sections/ServicesSection
 */

'use client';

import { ReactElement, useState } from 'react';
import Image from 'next/image';
import { ConsultationButton } from '@/components/forms/ConsultationButton';

interface ServicesSectionProps {
  id?: string;
}

/**
 * Services section component with accordion expandable details
 */
export function ServicesSection({ id = "services" }: ServicesSectionProps): ReactElement {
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
            Услуги
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Три направления работы для развития вашего бизнеса
          </p>
        </div>

        {/* Services Sections */}
        <div className="space-y-16 lg:space-y-8">
          
          {/* 1. Обучение */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
            <div className="mb-6">
              <div>
                <h3 className="text-3xl font-bold text-brand-primary mb-2">
                  1. Обучение
                </h3>
                <p className="text-lg text-brand-primary font-medium">
                  Делаю сложное понятным
                </p>
              </div>
            </div>

            <div className="space-y-8">
              {/* Онлайн-курс */}
              <div>
                <h4 className="text-xl font-bold text-text-primary mb-3">
                  Онлайн-курс «5 шагов к финансовой модели»
                </h4>
                <p className="text-text-secondary leading-relaxed mb-4">
                  Практикум для предпринимателей, стартаперов и менеджеров. Учимся строить финансовую модель с нуля — вместе, понимая логику и добиваясь ясности. Пошаговые видео, задания и методика, которую можно применять к любому бизнесу.
                </p>
              </div>

              {/* Воркшопы и лекции */}
              <div>
                <h4 className="text-xl font-bold text-text-primary mb-3">
                  Воркшопы и лекции
                </h4>
                <p className="text-text-secondary leading-relaxed mb-4">
                  Живые мероприятия (онлайн и офлайн), где мы разбираем реальные кейсы и учимся «видеть» бизнес в цифрах. Для акселераторов, команд и программ развития.
                </p>
              </div>

              {/* Создание обучающих курсов */}
              <div>
                <h4 className="text-xl font-bold text-text-primary mb-3">
                  Создание обучающих курсов (RU/EN)
                </h4>
                <p className="text-text-secondary leading-relaxed mb-4">
                  Разрабатываю образовательные программы для вузов, акселераторов, школ предпринимательства — от идеи до запуска. Есть опыт подготовки курсов на русском и английском языке.
                </p>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => toggleService('training')}
                  className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-white bg-brand-primary rounded-lg hover:bg-brand-primary-hover transition-colors duration-200"
                >
                  {expandedService === 'training' ? 'Свернуть' : 'Подробнее об обучении'}
                </button>
              </div>

              {/* Training Details - Accordion Content */}
              <div className={`training-details overflow-hidden transition-all duration-300 ${
                expandedService === 'training' ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
              }`}>
                {expandedService === 'training' && (
                  <div className="pt-8 border-t border-gray-200 mt-8">
                    <h4 className="text-2xl font-bold text-brand-primary mb-6">
                      Форматы обучения
                    </h4>
                    
                    <div className="space-y-8">
                      {/* Онлайн курс */}
                      <div className="bg-gray-50 rounded-xl p-6">
                        <div className="mb-4">
                          <h5 className="text-xl font-bold text-brand-primary mb-2">
                            Онлайн курс-практикум «5 шагов к финансовой модели» на платформе Stepik.org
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
                                Видео-уроки, проверочные вопросы, домашние задания
                              </li>
                              <li className="flex items-start gap-2">
                                <span className="text-brand-primary">•</span>
                                Пошаговая методика
                              </li>
                            </ul>
                            
                            <p className="text-text-secondary">
                              Вы разберетесь, как правильно оцифровывать бизнес или проект и разрабатывать гибкие финансовые модели.
                              Вы поймете подход к построению финансовой модели, что позволит вам сделать расчеты для любой новой идеи.
                            </p>
                            
                            <p className="text-brand-primary font-medium">
                              💡 Можно пройти в своём темпе. Итог — собственная рабочая модель.
                            </p>
                            
                            <a
                              href="https://stepik.org/193124"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-white bg-brand-primary rounded-lg hover:bg-brand-primary-hover transition-colors duration-200"
                            >
                              Перейти на курс Stepik.org
                            </a>
                          </div>
                        </div>
                      </div>

                      {/* Форматы и стоимость */}
                      <div className="bg-gray-50 rounded-xl p-6">
                        <h5 className="text-xl font-bold text-brand-primary mb-4">
                          Форматы и стоимость
                        </h5>
                        
                        <div className="overflow-x-auto">
                          <table className="w-full">
                            <thead>
                              <tr className="border-b border-gray-200">
                                <th className="text-left py-4 px-4 font-bold text-brand-primary">Формат</th>
                                <th className="text-left py-4 px-4 font-bold text-brand-primary">Условия</th>
                                <th className="text-left py-4 px-4 font-bold text-brand-primary">Цена</th>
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
                                    Онлайн-курс
                                  </a>
                                </td>
                                <td className="py-4 px-4 text-text-secondary">В записи</td>
                                <td className="py-4 px-4 text-brand-primary font-semibold">2 000 ₽/курс</td>
                              </tr>
                              <tr className="border-b border-gray-100">
                                <td className="py-4 px-4 text-text-primary">Групповой воркшоп (5 встреч по часу)</td>
                                <td className="py-4 px-4 text-text-secondary">от 5 человек</td>
                                <td className="py-4 px-4 text-brand-primary font-semibold">от 13 000 ₽/участник</td>
                              </tr>
                              <tr>
                                <td className="py-4 px-4 text-text-primary">Индивидуальный формат</td>
                                <td className="py-4 px-4 text-text-secondary">По согласованию</td>
                                <td className="py-4 px-4 text-brand-primary font-semibold">от 15 000 ₽/час</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* CTA */}
                      <div className="text-center bg-gray-50 rounded-xl p-8">
                        <h5 className="text-xl font-bold text-brand-accent mb-4">
                          Финансовая модель - колоссальный внутренний ресурс для развития бизнеса. 
                          Хочешь научиться ее создавать и использовать?
                        </h5>
                        
                        <ConsultationButton
                          sourcePage="training-details"
                          variant="primary"
                          size="lg"
                          className="shadow-lg hover:shadow-xl"
                        >
                          Хочу научиться строить модель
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
                  2. Финансовый консалтинг и менторство
                </h3>
                <p className="text-lg text-brand-primary font-medium">
                  Погружаюсь в суть бизнеса и даю опору для роста
                </p>
              </div>
            </div>

            <div className="space-y-8">
              {/* Финансовое моделирование */}
              <div>
                <h4 className="text-xl font-bold text-text-primary mb-3">
                  Финансовое моделирование
                </h4>
                <p className="text-text-secondary leading-relaxed mb-4">
                  Разработка с нуля от концепции до расчётов, сценарный анализ, ключевые метрики, выявление точек роста. Вы получаете инструмент, который помогает принимать решения.
                </p>
              </div>

              {/* Аудит финансовой модели */}
              <div>
                <h4 className="text-xl font-bold text-text-primary mb-3">
                  Аудит финансовой модели
                </h4>
                <p className="text-text-secondary leading-relaxed mb-4">
                  Проверка финансовых моделей: логика, расчёты, сценарии, рекомендации по доработке. Вы добавите себе уверенности в понимании финансовых результатов вашего бизнеса.
                </p>
              </div>

              {/* Подготовка бизнес-плана */}
              <div>
                <h4 className="text-xl font-bold text-text-primary mb-3">
                  Подготовка бизнес-плана
                </h4>
                <p className="text-text-secondary leading-relaxed mb-4">
                  Разработка полного бизнес-плана нового или существующего бизнеса в соответствии с поставленными целями.
                </p>
              </div>

              {/* Подготовка к инвестициям */}
              <div>
                <h4 className="text-xl font-bold text-text-primary mb-3">
                  Подготовка к инвестициям и сделкам M&A
                </h4>
                <p className="text-text-secondary leading-relaxed mb-4">
                  Помощь в упаковке проекта для привлечения инвестиций: модель, питч, аргументы, структура сделки. Знаю, какие вопросы вам зададут — и как на них ответить.
                </p>
              </div>

              {/* Менторинг */}
              <div>
                <h4 className="text-xl font-bold text-text-primary mb-3">
                  Менторинг и стратегическая поддержка
                </h4>
                <p className="text-text-secondary leading-relaxed mb-4">
                  Формат диалога и совместной работы. Вы получаете обратную связь, «чистую голову» и помощь в структурировании задач, планов и решений.
                </p>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => toggleService('consulting')}
                  className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-white bg-brand-primary rounded-lg hover:bg-brand-primary-hover transition-colors duration-200"
                >
                  {expandedService === 'consulting' ? 'Свернуть' : 'Подробнее о консалтинге'}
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
                          Работаю с предпринимателями, которым важно разобраться с финансовой стороной бизнеса: 
                          увидеть и почувствовать свои цифры, понять потенциал, чтобы в итоге влиять на результат.
                        </p>
                        
                        <p className="text-lg leading-relaxed">
                          Каждый запрос уникален — и решение тоже. Включаюсь лично, при необходимости привлекаю 
                          узкий круг экспертов.
                        </p>
                      </div>
                    </div>

                    <h4 className="text-2xl font-bold text-brand-primary mb-6">
                      Форматы работы
                    </h4>
                    
                    <div className="space-y-6">
                      {[
                        {
                          title: '1. Финансовое моделирование',
                          items: [
                            'Построение модели с нуля под запрос Клиента с необходимой детализацией и аналитикой',
                            'Ключевые метрики, соответствующие целям, интерпретация, выявление точек роста, определение возможностей',
                            'Сценарный анализ и поиск эффективных решений'
                          ],
                          result: 'Вы получаете инструмент, который дает основу для уверенных действий'
                        },
                        {
                          title: '2. Аудит финансовой модели',
                          items: [
                            'Проверка логики финансовой модели и обоснованности допущений',
                            'Поиск слабых мест и расчетных ошибок',
                            'Заключение по результатам оценки финансовой модели, рекомендации по улучшению'
                          ],
                          result: 'Вы получаете дополнительную уверенность при принятии решений, перед переговорами и привлечением инвестиций'
                        },
                        {
                          title: '3. Бизнес-планирование',
                          items: [
                            'Подготовка полноценного бизнес-плана Проекта',
                            'В зависимости от цели Клиента (принятие решения о реализации проекта, привлечение средств, определение стратегии развития) создание индивидуальной структуры бизнес-плана, более детальная проработка отдельных разделов, специальные дополнения',
                            'Формирование подробной доказательной базы под допущения, используемые при создании финансовой модели, разработка операционного плана'
                          ],
                          result: 'Вы получаете готовый документ, который можно предоставить стейкхолдерам: партнёрам, инвесторам, государственным структурам'
                        },
                        {
                          title: '4. Подготовка к инвестициям / M&A',
                          items: [
                            'Помощь в упаковке Проекта: финансовая модель, структура презентации, питч',
                            'Поддержка на переговорах с потенциальными партнерами',
                            'Сопровождение сделки в качестве третьей незаинтересованной стороны'
                          ],
                          result: 'Вы будете готовы к любому вопросу о бизнесе'
                        },
                        {
                          title: '5. Менторинг',
                          items: [
                            '1:1. Разговор по делу — и по сути.',
                            'Мы разбираемся с настоящими вопросами: чего вы хотите, как работает бизнес, что не работает и почему. Помогаю достичь ясности, увидеть инсайты и опорные точки, определить финансовые цели — личные и стратегические, и пути их достижения.'
                          ],
                          result: 'Идеально, когда нужно осмыслить бизнес в целом и выбрать вектор'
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
                  3. Независимый директор / Финансовый директор
                </h3>
                <p className="text-lg text-brand-primary font-medium">
                  Финансовый директор как партнер собственника. Выстрою финансовую архитектуру бизнеса и помогу в реализации эффективных сделок
                </p>
              </div>
            </div>

            <div className="space-y-8">
              {/* Финансовый директор на проект */}
              <div>
                <h4 className="text-xl font-bold text-text-primary mb-3">
                  Финансовый директор на проект
                </h4>
                <p className="text-text-secondary leading-relaxed mb-4">
                  Участвую как CFO на аутсорсинге — выстраиваю управленческий учёт, планирование, контроль, работу с метриками. Подключаюсь точечно или на долгий срок. Помогаю команде увидеть точки роста, ресурсы и управляемые риски. От цифр — к действиям.
                </p>
              </div>

              {/* Сопровождение сделок */}
              <div>
                <h4 className="text-xl font-bold text-text-primary mb-3">
                  Сопровождение сделок
                </h4>
                <p className="text-text-secondary leading-relaxed mb-4">
                  Подготовим проект к инвестициям, разработаем стратегию и структуру сделки. Работаю в интересах компании — от идеи до закрытия сделки.
                </p>
              </div>

              {/* Независимый директор */}
              <div>
                <h4 className="text-xl font-bold text-text-primary mb-3">
                  Независимый директор, член экспертных и консультативных советов
                </h4>
                <p className="text-text-secondary leading-relaxed mb-4">
                  Участвую в стратегическом управлении, обеспечивая объективную оценку, защиту интересов компании и поддержку в принятии ключевых решений.
                </p>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => toggleService('cfo')}
                  className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-white bg-brand-primary rounded-lg hover:bg-brand-primary-hover transition-colors duration-200"
                >
                  {expandedService === 'cfo' ? 'Свернуть' : 'Подробнее о поддержке бизнеса'}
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