import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Info,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ALLERGOLOGY_ITEMS,
  AllergenCategory,
  AllergenSeason,
  AllergologyItem,
  SeverityLevel,
} from '../data/allergologyData';
import { AllergoMedAI } from './AllergoMedAI';

interface InteractiveSearchProps {
  externalSearchTrigger: { query: string; nonce: number };
  externalIdsFilter: string[] | null;
  onClearExternalIds: () => void;
  onSelectForBooking: (topicTitle: string) => void;
}

const CATEGORIES: AllergenCategory[] = [
  'Barchasi',
  'Nafas yo‘llari',
  'Oziq-ovqat',
  'Teri',
  'Dori va hasharot',
  'Diagnostika',
];

const SEASONS: AllergenSeason[] = [
  'Barcha mavsumlar',
  'Bahor',
  'Yoz',
  'Kuz',
  'Yil bo‘yi',
];

const QUICK_TOPICS = [
  'Pollinoz',
  'Uy changi',
  'Atopik dermatit',
  'ALEX2',
  'ASIT',
  'Astma',
  'Sut',
];

function SeverityIndicator({ level }: { level: SeverityLevel }) {
  if (level === 'Yuqori') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-700">
        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
        <span>Yuqori xavf</span>
      </span>
    );
  }
  if (level === 'O‘rta') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700">
        <Info className="w-3.5 h-3.5 shrink-0" />
        <span>O‘rtacha kechish</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-700">
      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
      <span>Nazorat va tahlil</span>
    </span>
  );
}

export function InteractiveSearch({
  externalSearchTrigger,
  externalIdsFilter,
  onClearExternalIds,
  onSelectForBooking,
}: InteractiveSearchProps) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<AllergenCategory>('Barchasi');
  const [activeSeason, setActiveSeason] = useState<AllergenSeason>('Barcha mavsumlar');
  const [selectedItem, setSelectedItem] = useState<AllergologyItem | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (externalSearchTrigger.nonce > 0) {
      setQuery(externalSearchTrigger.query);
      setActiveCategory('Barchasi');
      setActiveSeason('Barcha mavsumlar');
    }
  }, [externalSearchTrigger]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA' &&
        document.activeElement?.tagName !== 'SELECT'
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      } else if (e.key === 'Escape' && selectedItem) {
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem]);

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return ALLERGOLOGY_ITEMS.filter((item) => {
      if (externalIdsFilter && externalIdsFilter.length > 0) {
        if (!externalIdsFilter.includes(item.id)) return false;
      }

      if (activeCategory !== 'Barchasi' && item.category !== activeCategory) {
        return false;
      }

      if (activeSeason !== 'Barcha mavsumlar' && item.season !== activeSeason) {
        return false;
      }

      if (!normalizedQuery) return true;

      const searchableText = [
        item.title,
        item.latinName,
        item.category,
        item.season,
        item.shortDesc,
        item.igeMarker,
        item.diagnosisMethod,
        item.treatment,
        ...item.symptoms,
        ...item.triggers,
      ]
        .join(' ')
        .toLowerCase();

      return searchableText.includes(normalizedQuery);
    });
  }, [query, activeCategory, activeSeason, externalIdsFilter]);

  const resetAllFilters = () => {
    setQuery('');
    setActiveCategory('Barchasi');
    setActiveSeason('Barcha mavsumlar');
    onClearExternalIds();
  };

  const hasActiveFilters =
    query.trim().length > 0 ||
    activeCategory !== 'Barchasi' ||
    activeSeason !== 'Barcha mavsumlar' ||
    (externalIdsFilter !== null && externalIdsFilter.length > 0);

  return (
    <section id="qidiruv" className="py-16 lg:py-20 bg-[#F8FBFD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-sm font-medium text-teal-700 mb-2">
              Interaktiv allergologik bilimlar bazasi
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
              Allergenlar, alomatlar va tahlillarni izlang
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md leading-relaxed">
            Kerakli allergen nomi, tana belgisi (masalan, aksirish, toshma) yoki diagnostika
            turini kiriting. Natijalar bir zumda yangilanadi.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          <div className="lg:col-span-8">
            <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-7 space-y-5">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  if (externalIdsFilter) onClearExternalIds();
                }}
                placeholder="Qidiruv: pollinoz, uy changi, yeryong‘oq, ALEX2, IgE, aksirish..."
                aria-label="Allergologiya bazasidan qidirish"
                className="w-full pl-12 pr-20 py-3.5 text-base text-slate-900 bg-slate-50/70 border border-slate-200 rounded-2xl placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15 transition-all"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Qidiruvni tozalash"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
                <kbd className="hidden sm:inline-block px-2 py-0.5 text-xs font-mono text-slate-400 bg-white border border-slate-200 rounded">
                  /
                </kbd>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="season-select" className="sr-only">
                Mavsum bo‘yicha saralash
              </label>
              <select
                id="season-select"
                value={activeSeason}
                onChange={(e) => setActiveSeason(e.target.value as AllergenSeason)}
                className="h-full min-h-[48px] px-4 py-3 text-sm font-medium text-slate-700 bg-slate-50/70 border border-slate-200 rounded-2xl focus:bg-white focus:outline-none focus:border-teal-600 cursor-pointer"
              >
                {SEASONS.map((season) => (
                  <option key={season} value={season}>
                    {season}
                  </option>
                ))}
              </select>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="min-h-[48px] px-4 py-3 text-sm font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 rounded-2xl transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span className="hidden sm:inline">Tozalash</span>
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-1">
            <div
              role="tablist"
              aria-label="Allergiya yo‘nalishlari"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100/90 rounded-xl"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveCategory(category);
                      if (externalIdsFilter) onClearExternalIds();
                    }}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-white text-teal-800 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center flex-wrap gap-2">
              <span className="text-xs font-medium text-slate-500">Tezkor so‘rovlar:</span>
              {QUICK_TOPICS.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => {
                    setQuery(topic);
                    if (externalIdsFilter) onClearExternalIds();
                  }}
                  className="text-xs font-medium text-teal-700 hover:text-teal-900 underline decoration-teal-300 underline-offset-4 hover:decoration-teal-600 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>

          {externalIdsFilter && externalIdsFilter.length > 0 && (
            <div className="flex items-center justify-between gap-4 px-4 py-3 rounded-xl bg-teal-50/80 border border-teal-200 text-sm text-teal-900">
              <span>
                Alomatlar moslashtiruvchisi bo‘yicha saralangan natijalar ko‘rsatilmoqda
              </span>
              <button
                type="button"
                onClick={onClearExternalIds}
                className="text-xs font-semibold text-teal-800 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Barchasini ko‘rsatish
              </button>
            </div>
          )}
        </div>

        <div className="mt-6 flex items-center justify-between text-sm text-slate-600 px-1">
          <span>
            Topilgan ma’lumotlar:{' '}
            <strong className="font-mono text-slate-900">{filteredItems.length}</strong> ta
          </span>
          <span className="hidden sm:inline text-xs text-slate-500">
            Batafsil klinik protokolni ko‘rish uchun kartochkani bosing
          </span>
        </div>

        {filteredItems.length === 0 ? (
          <div className="mt-6 bg-white border border-slate-200 rounded-3xl p-12 text-center">
            <p className="font-display text-xl font-semibold text-slate-900">
              So‘rovingiz bo‘yicha ma’lumot topilmadi
            </p>
            <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
              Boshqa kalit so‘z kiriting (masalan: &ldquo;pollinoz&rdquo;, &ldquo;toshma&rdquo;,
              &ldquo;sut&rdquo;) yoki barcha filtrlarni tozalang.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-5 px-5 py-2.5 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-xl transition-colors cursor-pointer"
            >
              Filtrlarni tiklash
            </button>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-white border border-slate-200/90 rounded-2xl p-6 flex flex-col justify-between hover:border-teal-400 transition-colors duration-150"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs text-slate-500 mb-3">
                      <span className="truncate">
                        {item.category} · {item.season}
                      </span>
                      <SeverityIndicator level={item.severity} />
                    </div>

                    <h3 className="font-display text-lg font-bold text-slate-900 leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-slate-500">{item.latinName}</p>

                    <p className="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {item.shortDesc}
                    </p>

                    <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                      <p className="text-xs text-slate-500">
                        <span className="font-semibold text-slate-700">Asosiy belgilar: </span>
                        {item.symptoms.slice(0, 2).join(', ')}
                      </p>
                      <p className="text-xs text-slate-500">
                        <span className="font-semibold text-slate-700">Marker: </span>
                        <span className="font-mono text-teal-800">{item.igeMarker}</span>
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 pt-3 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setSelectedItem(item)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-900 transition-colors cursor-pointer"
                    >
                      <span>Klinik protokolni ochish</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        )}
          </div>

          <div className="lg:col-span-4">
            <AllergoMedAI />
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedItem && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setSelectedItem(null)}
              className="absolute inset-0 bg-slate-900/50 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xl"
            >
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2">
                    <span>{selectedItem.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>Mavsum: {selectedItem.season}</span>
                    <span aria-hidden="true">·</span>
                    <SeverityIndicator level={selectedItem.severity} />
                  </div>
                  <h3
                    id="modal-title"
                    className="font-display text-2xl font-bold text-slate-900 leading-tight"
                  >
                    {selectedItem.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-slate-500">
                    {selectedItem.latinName} · Marker: {selectedItem.igeMarker}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label="Oynani yopish"
                  className="p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="py-5 space-y-5 text-sm text-slate-700 leading-relaxed">
                <p className="text-base text-slate-800">{selectedItem.shortDesc}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                  <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4">
                    <h4 className="font-display font-semibold text-slate-900 mb-2.5">
                      Klinik belgilar (Simptomlar)
                    </h4>
                    <ul className="space-y-1.5 text-slate-600">
                      {selectedItem.symptoms.map((sym) => (
                        <li key={sym} className="flex items-start gap-2">
                          <span className="text-teal-600 font-bold">·</span>
                          <span>{sym}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4">
                    <h4 className="font-display font-semibold text-slate-900 mb-2.5">
                      Asosiy qo‘zg‘atuvchilar
                    </h4>
                    <ul className="space-y-1.5 text-slate-600">
                      {selectedItem.triggers.map((trig) => (
                        <li key={trig} className="flex items-start gap-2">
                          <span className="text-amber-600 font-bold">·</span>
                          <span>{trig}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <div>
                    <h4 className="font-display font-semibold text-slate-900">
                      Diagnostika usuli
                    </h4>
                    <p className="mt-1 text-slate-600">{selectedItem.diagnosisMethod}</p>
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-slate-900">
                      Zamonaviy davolash yondashuvi
                    </h4>
                    <p className="mt-1 text-slate-600">{selectedItem.treatment}</p>
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-slate-900">
                      Profilaktika va parvarish
                    </h4>
                    <p className="mt-1 text-slate-600">{selectedItem.prevention}</p>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <span className="text-xs text-slate-500">
                  Aniq tashxis allergolog shifokor ko‘rigidan so‘ng qo‘yiladi.
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const topic = selectedItem.title;
                    setSelectedItem(null);
                    onSelectForBooking(topic);
                  }}
                  className="px-5 py-3 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Shu yo‘nalish bo‘yicha yozilish
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
