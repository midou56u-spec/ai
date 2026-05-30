/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import CategoryCard from './components/CategoryCard';
import ToolCard from './components/ToolCard';
import BloggerExporter from './components/BloggerExporter';
import { categories, tools } from './data';
import { Sparkles, Info, BookOpen, Layers } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-blue-100 selection:text-blue-900">
      <Header />
      
      <main>
        {/* Hero Section */}
        <Hero />

        {/* Categories Section */}
        <section className="py-20 bg-[#F8F4EE]/30" dir="rtl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <Layers className="w-8 h-8 text-blue-600" />
                  دور حسب المجال
                </h2>
                <p className="text-gray-500 font-medium">كل حاجة وليها أدواتها، اختار اللي يناسبك</p>
              </div>
              <button className="text-blue-600 font-bold hover:underline">كل التصنيفات</button>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {categories.map((cat) => (
                <CategoryCard key={cat.id} category={cat} />
              ))}
            </div>
          </div>
        </section>

        {/* Featured Tools */}
        <section className="py-20" dir="rtl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <Sparkles className="w-8 h-8 text-amber-500" />
                  أدوات "تريند" دلوقتي
                </h2>
                <p className="text-gray-500 font-medium">الأدوات اللي شاغلة العالم كله النهاردة</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {tools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          </div>
        </section>

        {/* Blogger Selection Tools (Exporter) */}
        <BloggerExporter />

        {/* Guide Section */}
        <section className="py-24 bg-white border-t border-gray-100" dir="rtl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
               <h2 className="text-4xl font-bold text-gray-900 mb-4">إزاي تشغل دليلك في 3 دقايق؟</h2>
               <p className="text-gray-500 text-lg">بسيطة جداً، اتبع الخطوات دي وهتبقى "الرئيس" بتاع موقعك.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-12">
              <div className="relative p-8 bg-gray-50 rounded-3xl group hover:bg-blue-600 transition-all">
                <div className="w-12 h-12 bg-blue-600 group-hover:bg-white text-white group-hover:text-blue-600 rounded-full flex items-center justify-center font-bold text-xl mb-6 shadow-lg">1</div>
                <h3 className="text-xl font-bold mb-4 group-hover:text-white transition-colors">تحميل الكود</h3>
                <p className="text-gray-600 group-hover:text-blue-100 transition-colors leading-relaxed">
                  احصل على ملف الـ XML من الزرار اللي فوق ده (تحميل ملف الـ XML).
                </p>
              </div>

              <div className="relative p-8 bg-gray-50 rounded-3xl group hover:bg-blue-600 transition-all">
                <div className="w-12 h-12 bg-blue-600 group-hover:bg-white text-white group-hover:text-blue-600 rounded-full flex items-center justify-center font-bold text-xl mb-6 shadow-lg">2</div>
                <h3 className="text-xl font-bold mb-4 group-hover:text-white transition-colors">رفع القالب</h3>
                <p className="text-gray-600 group-hover:text-blue-100 transition-colors leading-relaxed">
                  ادخل على لوحة تحكم بلوجر - المظهر - تعديل HTML - واعمل لصق للكود اللي نسخته.
                </p>
              </div>

              <div className="relative p-8 bg-gray-50 rounded-3xl group hover:bg-blue-600 transition-all">
                <div className="w-12 h-12 bg-blue-600 group-hover:bg-white text-white group-hover:text-blue-600 rounded-full flex items-center justify-center font-bold text-xl mb-6 shadow-lg">3</div>
                <h3 className="text-xl font-bold mb-4 group-hover:text-white transition-colors">إضافة الأدوات</h3>
                <p className="text-gray-600 group-hover:text-blue-100 transition-colors leading-relaxed">
                  ابدأ نزل تدوينة جديدة، حط اسم الأداة والوصف بتاعها ولينك الصورة.. ومبروك عليك يا بطل!
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-50 py-12 border-t border-gray-100" dir="rtl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">AI</div>
              <span className="text-xl font-bold text-gray-900 tracking-tight">AI Community</span>
            </div>
            
            <div className="flex gap-8 text-sm font-medium text-gray-500">
              <a href="#" className="hover:text-blue-600 transition-colors">سياسة الخصوصية</a>
              <a href="#" className="hover:text-blue-600 transition-colors">اتصل بنا</a>
              <a href="#" className="hover:text-blue-600 transition-colors">عن الموقع</a>
            </div>

            <div className="text-sm text-gray-400 font-medium tracking-wide">
              © 2026 تم التصميم بكل❤️ للذكاء الاصطناعي
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
