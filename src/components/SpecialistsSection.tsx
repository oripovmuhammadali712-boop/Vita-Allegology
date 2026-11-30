import { CalendarCheck2 } from 'lucide-react';
import { motion } from 'motion/react';
import { SPECIALISTS } from '../data/allergologyData';
import { ResilientImage } from './ResilientImage';

interface SpecialistsSectionProps {
  onSelectSpecialist: (specialistName: string) => void;
}

export function SpecialistsSection({ onSelectSpecialist }: SpecialistsSectionProps) {
  return (
    <section id="shifokorlar" className="py-16 lg:py-24 bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 lg:mb-12">
          <div>
            <p className="text-sm font-medium text-teal-700 mb-2">Klinik jamoa</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
              Tajribali allergolog va pulmonolog shifokorlar
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md leading-relaxed">
            Har bir bemor uchun xalqaro klinik protokollar (EAACI va GINA) asosida
            individuallashtirilgan diagnostika hamda uzoq muddatli nazorat rejasi tuziladi.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {SPECIALISTS.map((doc, idx) => (
            <motion.article
              key={doc.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#F8FBFD] border border-slate-200 rounded-3xl overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch"
            >
              <div className="sm:col-span-5 aspect-[3/4] sm:aspect-auto bg-slate-100 overflow-hidden">
                <ResilientImage
                  src={doc.image}
                  alt={doc.name}
                  fallbackTitle={doc.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-slate-500 mb-2">
                    {doc.experience} · {doc.degree}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-slate-900">
                    {doc.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-teal-700">{doc.role}</p>

                  <div className="mt-5 pt-4 border-t border-slate-200/80 space-y-2 text-sm text-slate-600">
                    <p>
                      <span className="font-semibold text-slate-800">Ixtisoslik: </span>
                      {doc.focus.join(', ')}
                    </p>
                    <p>
                      <span className="font-semibold text-slate-800">Qabul tillari: </span>
                      {doc.languages}
                    </p>
                    <p>
                      <span className="font-semibold text-slate-800">Ish vaqti: </span>
                      <span className="font-mono text-xs text-slate-700">{doc.schedule}</span>
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectSpecialist(doc.name)}
                    className="w-full sm:w-auto px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <CalendarCheck2 className="w-4 h-4" />
                    <span>Qabuliga yozilish</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
