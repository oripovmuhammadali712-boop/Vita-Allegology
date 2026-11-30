import { FormEvent, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_IMAGE_PATH } from '../data/allergologyData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onHeroSearch: (query: string) => void;
  onBookClick: () => void;
}

const CLINICAL_STATS = [
  {
    value: '295+',
    unit: 'allergen',
    label: 'ALEX2 molekulyar tahlil qamrovi',
  },
  {
    value: '20 daq',
    unit: 'ekspress',
    label: 'Teri prik-testining aniq natijasi',
  },
  {
    value: '94.2%',
    unit: 'remissiya',
    label: 'ASIT immunoterapiya samaradorligi',
  },
  {
    value: '14+ yil',
    unit: 'tajriba',
    label: 'EAACI protokollari asosida davolash',
  },
];

export function HeroSection({ onHeroSearch, onBookClick }: HeroSectionProps) {
  const [heroQuery, setHeroQuery] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onHeroSearch(heroQuery.trim());
  };

  return (
    <section
      id="bosh-sahifa"
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#F4FAFC] to-[#F8FBFD] border-b border-slate-200/80"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-gradient-to-br from-teal-100/60 via-sky-100/40 to-amber-50/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-[420px] h-[420px] rounded-full bg-gradient-to-tr from-emerald-100/40 via-cyan-100/30 to-transparent blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between py-2"
          >
            <div>
              <p className="text-sm font-medium text-teal-700 mb-4">
                Toshkent Allergologiya va Klinik Immunologiya Markazi
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4vw,3.75rem)] font-extrabold tracking-tight leading-[1.08] text-slate-900 text-balance max-w-xl">
                Allergiyadan xoli, erkin nafas olish madaniyati
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Yevropaning molekulyar allergodiagnostika texnologiyalari, xavfsiz ASIT
                immunoterapiyasi va bolalar hamda kattalar uchun aniq davolash dasturlari.
              </p>

              <form
                onSubmit={handleSubmit}
                className="mt-7 max-w-xl bg-white border border-slate-200 rounded-2xl p-2 shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center gap-2 focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-500/15 transition-all"
              >
                <div className="flex items-center flex-1 pl-3 pr-2 gap-3 min-w-0">
                  <Search className="w-5 h-5 text-teal-600 shrink-0" />
                  <input
                    type="text"
                    value={heroQuery}
                    onChange={(e) => setHeroQuery(e.target.value)}
                    placeholder="Allergen, alomat yoki tahlilni izlang (masalan: pollinoz)..."
                    aria-label="Tezkor allergen qidiruvi"
                    className="w-full py-2.5 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 bg-transparent focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-3 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 active:scale-[0.98] rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <span>Izlab topish</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200/80 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onBookClick}
                className="px-6 py-3 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 active:scale-[0.98] rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
              >
                Shifokor qabuliga yozilish
              </button>
              <a
                href="#ai-yordamchi"
                className="text-sm font-semibold text-teal-700 hover:text-teal-800 transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
              >
                <span>AllergoMed AI dan so‘rash</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#mavsum"
                className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
              >
                Mavsum kalendari
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex"
          >
            <div className="relative w-full min-h-[300px] sm:min-h-[380px] lg:min-h-full rounded-3xl overflow-hidden border border-slate-200/90 bg-slate-100 group">
              <ResilientImage
                src={HERO_IMAGE_PATH}
                alt="AllergoMed zamonaviy va yorug‘ allergologiya klinikasi"
                fallbackTitle="AllergoMed Klinikasi"
                className="w-full h-full lg:h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-900/15 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 text-white">
                <p className="text-xs font-medium text-teal-200 mb-1">
                  Gipoallergen muhit · Xalqaro laboratoriya
                </p>
                <p className="font-display text-lg sm:text-xl font-semibold leading-snug max-w-md">
                  Aniq tashxis qo‘yishdan barqaror sog‘ayishgacha yagona zamonaviy markaz
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {CLINICAL_STATS.map((stat) => (
            <div
              key={stat.label}
              className="bg-white border border-slate-200/90 rounded-2xl p-5 flex flex-col justify-between transition-colors duration-150 hover:border-teal-300"
            >
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-2xl sm:text-3xl font-bold text-slate-900">
                  {stat.value}
                </span>
                <span className="text-xs font-medium text-teal-700">{stat.unit}</span>
              </div>
              <p className="mt-2 text-sm text-slate-600 leading-snug">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
