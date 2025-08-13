/**
 * @fileoverview Home page component (main landing page)
 * @module app/page
 */

'use client';

import { ReactElement } from 'react';
import { Navigation } from '@/components/navigation/Navigation';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { ContactSection } from '@/components/sections/ContactSection';

/**
 * Home page component (main SPA landing page).
 * 
 * Single page application with all sections:
 * - Hero section
 * - About section  
 * - Services section (with accordion details)
 * - Contact section (with form)
 * 
 * @returns Home page JSX
 */
export default function HomePage(): ReactElement {
  return (
    <div>
      <Navigation />
      <main className="pt-20">
        <HeroSection id="home" />
        <AboutSection id="about" />
        <ServicesSection id="services" />
        <ContactSection id="contact" />
      </main>
      
      {/* Footer */}
      <footer className="bg-brand-primary text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Contact Info */}
            <div>
              <h3 className="text-xl font-bold mb-4">Контакты</h3>
              <div className="space-y-2">
                <p>Email: finmodelguru@gmail.com</p>
                <p>Телефон: +7 926 2240270</p>
                <p>Telegram: @FinModelGuru</p>
              </div>
            </div>
            
            {/* Quick Links */}
            <div>
              <h3 className="text-xl font-bold mb-4">Навигация</h3>
              <div className="space-y-2">
                <button 
                  onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })}
                  className="block hover:text-gray-300 transition-colors text-left"
                >
                  Главная
                </button>
                <button 
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                  className="block hover:text-gray-300 transition-colors text-left"
                >
                  Кто я
                </button>
                <button 
                  onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                  className="block hover:text-gray-300 transition-colors text-left"
                >
                  Услуги
                </button>
                <button 
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="block hover:text-gray-300 transition-colors text-left"
                >
                  Контакты
                </button>
              </div>
            </div>
            
            {/* Services */}
            <div>
              <h3 className="text-xl font-bold mb-4">Услуги</h3>
              <div className="space-y-2">
                <p>Обучение финансовому моделированию</p>
                <p>Финансовый консалтинг</p>
                <p>CFO на аутсорсе</p>
              </div>
            </div>
            
          </div>
          
          {/* Bottom Section */}
          <div className="border-t border-white/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p>&copy; 2024 Светлана Радченко. Все права защищены.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a 
                href="https://linkedin.com/in/svetlana-radchenko-finmodel" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-gray-300 transition-colors"
              >
                LinkedIn
              </a>
              <a 
                href="https://t.me/FinModelGuru" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-gray-300 transition-colors"
              >
                Telegram
              </a>
              <a 
                href="mailto:finmodelguru@gmail.com"
                className="hover:text-gray-300 transition-colors"
              >
                Email
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}