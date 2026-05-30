import { Search, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">
              AI
            </div>
            <span className="text-2xl font-bold text-gray-900 tracking-tight">AI Community</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">الرئيسية</a>
            <a href="#" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">التصنيفات</a>
            <a href="#" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">أحدث الأدوات</a>
            <a href="#" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">اضف أداة</a>
          </nav>

          {/* Nav Actions */}
          <div className="hidden md:flex items-center gap-4">
            <div className="relative">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input 
                type="text" 
                placeholder="ابحث عن أداة..." 
                className="pr-10 pl-4 py-2 bg-gray-50 border border-gray-100 rounded-full text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-all w-64"
              />
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-gray-600">
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 py-4 px-6 space-y-4">
          <a href="#" className="block text-gray-600 font-medium">الرئيسية</a>
          <a href="#" className="block text-gray-600 font-medium">التصنيفات</a>
          <a href="#" className="block text-gray-600 font-medium">أحدث الأدوات</a>
          <div className="relative pt-2">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 mt-1" />
            <input 
              type="text" 
              placeholder="ابحث عن أداة..." 
              className="w-full pr-10 pl-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm"
            />
          </div>
        </div>
      )}
    </header>
  );
}
