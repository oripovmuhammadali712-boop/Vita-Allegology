import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { DIAGNOSTIC_CAPABILITIES } from '../data/allergologyData';
import { ResilientImage } from './ResilientImage';

interface DiagnosticsBentoProps {
  onBookService: (serviceName: string) => void;
}

export function DiagnosticsBento({ onBookService }: DiagnosticsBentoProps) {
  const [first, second, third, fourth] = DIAGNOSTIC_CAPABILITIES;

  return (
    <section id="diagnostika" className="py-16 lg:py-24 bg-white border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 lg:mb-12">
          <p className="text-sm font-medium text-teal-700 mb-2">
            Diagnostika va davolash texnologiyalari
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
            Aniq tashxisdan tubdan davolashgacha bo‘lgan tizim
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-[#F8FBFD] border border-slate-200 rounded-3xl overflow-hidden flex flex-col justify-between"
          >
            <div className="p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 text-xs text-slate-500 mb-3">
                <span className="font-mono font-semibold text-teal-700">{first.index}</span>
                <span className="font-mono">
                  {first.duration} · {first.accuracy}
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold text-slate-900">{first.title}</h3>
              <p className="mt-1 text-sm font-medium text-teal-700">{first.subtitle}</p>
              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                {first.description}
              </p>

              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-700">
                {first.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {first.image && (
              <div className="px-6 sm:px-8 pb-6 sm:pb-8">
                <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200/80 bg-slate-100">
                  <ResilientImage
                    src={first.image}
                    alt={first.imageAlt || first.title}
                    fallbackTitle={first.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="mt-5 flex justify-end">
                  <button
                    type="button"
                    onClick={() => onBookService(first.title)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-900 transition-colors cursor-pointer"
                  >
                    <span>Tahlilga yozilish</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 bg-[#F8FBFD] border border-slate-200 rounded-3xl overflow-hidden flex flex-col justify-between"
          >
            <div className="p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 text-xs text-slate-500 mb-3">
                <span className="font-mono font-semibold text-teal-700">{second.index}</span>
                <span className="font-mono">
                  {second.duration} · {second.accuracy}
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold text-slate-900">{second.title}</h3>
              <p className="mt-1 text-sm font-medium text-teal-700">{second.subtitle}</p>
              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                {second.description}
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                {second.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {second.image && (
              <div className="px-6 sm:px-8 pb-6 sm:pb-8">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200/80 bg-slate-100">
                  <ResilientImage
                    src={second.image}
                    alt={second.imageAlt || second.title}
                    fallbackTitle={second.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="mt-5 flex justify-end">
                  <button
                    type="button"
                    onClick={() => onBookService(second.title)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-900 transition-colors cursor-pointer"
                  >
                    <span>ASIT dasturini boshlash</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </motion.div>

          {[third, fourth].map((capability, idx) => (
            <motion.div
              key={capability.index}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08 * (idx + 1), ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 flex flex-col justify-between hover:border-teal-300 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-4 text-xs text-slate-500 mb-3">
                  <span className="font-mono font-semibold text-teal-700">{capability.index}</span>
                  <span className="font-mono">
                    {capability.duration} · {capability.accuracy}
                  </span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                  {capability.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-teal-700">{capability.subtitle}</p>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {capability.description}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-xs text-slate-600 space-y-1">
                  {capability.highlights.map((h) => (
                    <div key={h} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => onBookService(capability.title)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-900 whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-end"
                >
                  <span>Tekshiruvga yozilish</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
