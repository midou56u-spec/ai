import { Search, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative py-20 overflow-hidden bg-white" dir="rtl">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-blue-50 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-indigo-50 rounded-full blur-3xl opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full text-sm font-semibold mb-6">
              مجمع العرب لأدوات الـ AI 🚀
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
              كل أدوات الذكاء الاصطناعي <br />
              <span className="text-blue-600">في مكان واحد يا نجم!</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed">
              بدل ما تتوه وتدور في 100 موقع، إحنا روقنا عليك وجمعنالك أحسن الأدوات <br className="hidden md:block" />
              اللي هتخليك ملك السوشيال ميديا، التصميم، والبرمجة.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col md:flex-row gap-4 justify-center items-stretch"
          >
            <div className="relative flex-1 max-w-xl">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-6 h-6" />
              <input 
                type="text" 
                placeholder="عايز أداة تعملك إيه؟ (كتابة، تصميم، فيديو...)" 
                className="w-full pr-14 pl-6 py-5 bg-white border-2 border-gray-100 rounded-2xl text-lg shadow-sm focus:outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition-all"
              />
            </div>
            <button className="px-8 py-5 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all flex items-center justify-center gap-2 group">
              دور دلوقتي
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            </button>
          </motion.div>

          <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-gray-500 font-medium">
            <span className="flex items-center gap-2">✅ +1000 أداة</span>
            <span className="flex items-center gap-2">✅ تحديث يومي</span>
            <span className="flex items-center gap-2">✅ تقييمات حقيقية</span>
          </div>
        </div>
      </div>
    </section>
  );
}
