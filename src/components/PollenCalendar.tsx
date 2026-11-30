import { useMemo, useState } from 'react';
import { ArrowRight, Calendar, Stethoscope } from 'lucide-react';
import { motion } from 'motion/react';
import {
  MONTHLY_POLLEN_DATA,
  SYMPTOM_MATCHER_OPTIONS,
} from '../data/allergologyData';

interface PollenCalendarProps {
  onFilterBySymptoms: (relatedIds: string[]) => void;
}

type PollenSeriesKey = 'trees' | 'grasses' | 'weeds' | 'indoor';

const SERIES_META: {
  key: PollenSeriesKey;
  label: string;
  color: string;
}[] = [
  { key: 'trees', label: 'Daraxt changi', color: '#0D9488' },
  { key: 'grasses', label: 'Boshoqli o‘tlar', color: '#0284C7' },
  { key: 'weeds', label: 'Begona o‘tlar', color: '#D97706' },
  { key: 'indoor', label: 'Uy changi kanasi', color: '#64748B' },
];

export function PollenCalendar({ onFilterBySymptoms }: PollenCalendarProps) {
  const [selectedMonthIdx, setSelectedMonthIdx] = useState<number>(3); // Aprel
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);

  const activeMonth = MONTHLY_POLLEN_DATA[selectedMonthIdx];

  const chartDimensions = {
    width: 720,
    height: 240,
    padX: 32,
    padY: 22,
  };

  const buildPath = (key: PollenSeriesKey) => {
    const innerW = chartDimensions.width - chartDimensions.padX * 2;
    const innerH = chartDimensions.height - chartDimensions.padY * 2;
    return MONTHLY_POLLEN_DATA.map((d, idx) => {
      const x = chartDimensions.padX + (idx / (MONTHLY_POLLEN_DATA.length - 1)) * innerW;
      const y = chartDimensions.padY + innerH - (d[key] / 100) * innerH;
      return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(' ');
  };

  const toggleSymptom = (id: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const matchedIds = useMemo(() => {
    const idSet = new Set<string>();
    SYMPTOM_MATCHER_OPTIONS.forEach((opt) => {
      if (selectedSymptoms.includes(opt.id)) {
        opt.relatedIds.forEach((r) => idSet.add(r));
      }
    });
    return Array.from(idSet);
  }, [selectedSymptoms]);

  const activeX =
    chartDimensions.padX +
    (selectedMonthIdx / (MONTHLY_POLLEN_DATA.length - 1)) *
      (chartDimensions.width - chartDimensions.padX * 2);

  return (
    <section id="mavsum" className="py-16 lg:py-24 bg-[#F8FBFD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <p className="text-sm font-medium text-teal-700 mb-1 inline-flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  <span>O‘zbekiston iqlimi bo‘yicha</span>
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                  Yillik allergen faolligi kalendari
                </h2>
              </div>

              <div className="text-left sm:text-right">
                <p className="text-xs text-slate-500">Tanlangan oy</p>
                <p className="font-display text-lg font-bold text-slate-900">
                  {activeMonth.month} ·{' '}
                  <span
                    className={
                      activeMonth.riskLabel === 'Juda yuqori'
                        ? 'text-rose-700'
                        : activeMonth.riskLabel === 'Yuqori'
                          ? 'text-amber-700'
                          : 'text-teal-700'
                    }
                  >
                    {activeMonth.riskLabel} yuklama
                  </span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-4 text-xs text-slate-600">
              {SERIES_META.map((s) => (
                <div key={s.key} className="inline-flex items-center gap-2">
                  <span
                    className="w-3 h-[3px] rounded-full"
                    style={{ backgroundColor: s.color }}
                  />
                  <span>{s.label}</span>
                </div>
              ))}
            </div>

            <div className="w-full overflow-x-auto">
              <svg
                viewBox={`0 0 ${chartDimensions.width} ${chartDimensions.height}`}
                className="w-full min-w-[520px] h-auto select-none"
                role="img"
                aria-label="Oylik allergen faolligi grafigi"
              >
                {[0, 25, 50, 75, 100].map((tick) => {
                  const innerH = chartDimensions.height - chartDimensions.padY * 2;
                  const y = chartDimensions.padY + innerH - (tick / 100) * innerH;
                  return (
                    <g key={tick}>
                      <line
                        x1={chartDimensions.padX}
                        y1={y}
                        x2={chartDimensions.width - chartDimensions.padX}
                        y2={y}
                        stroke="#E2E8F0"
                        strokeDasharray="3 3"
                      />
                      <text
                        x={6}
                        y={y + 4}
                        className="fill-slate-400 text-[10px] font-mono"
                      >
                        {tick}
                      </text>
                    </g>
                  );
                })}

                <line
                  x1={activeX}
                  y1={chartDimensions.padY}
                  x2={activeX}
                  y2={chartDimensions.height - chartDimensions.padY}
                  stroke="#0F766E"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />

                {SERIES_META.map((series) => (
                  <path
                    key={series.key}
                    d={buildPath(series.key)}
                    fill="none"
                    stroke={series.color}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ))}

                {MONTHLY_POLLEN_DATA.map((d, idx) => {
                  const innerW = chartDimensions.width - chartDimensions.padX * 2;
                  const x =
                    chartDimensions.padX +
                    (idx / (MONTHLY_POLLEN_DATA.length - 1)) * innerW;
                  const isSelected = idx === selectedMonthIdx;
                  return (
                    <g
                      key={d.shortMonth}
                      onClick={() => setSelectedMonthIdx(idx)}
                      className="cursor-pointer"
                    >
                      <rect
                        x={x - 22}
                        y={0}
                        width={44}
                        height={chartDimensions.height}
                        fill="transparent"
                      />
                      <text
                        x={x}
                        y={chartDimensions.height - 4}
                        textAnchor="middle"
                        className={`text-[11px] font-mono ${
                          isSelected ? 'fill-teal-700 font-bold' : 'fill-slate-500'
                        }`}
                      >
                        {d.shortMonth}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {MONTHLY_POLLEN_DATA.map((m, idx) => (
                <button
                  key={m.shortMonth}
                  type="button"
                  onClick={() => setSelectedMonthIdx(idx)}
                  className={`px-2.5 py-1.5 text-xs font-mono rounded-lg transition-colors cursor-pointer ${
                    idx === selectedMonthIdx
                      ? 'bg-teal-600 text-white font-semibold'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {m.shortMonth}
                </button>
              ))}
            </div>

            <div className="mt-5 pt-5 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {SERIES_META.map((s) => (
                <div key={s.key}>
                  <p className="text-xs text-slate-500">{s.label}</p>
                  <p className="font-mono text-xl font-bold text-slate-900 mt-0.5">
                    {activeMonth[s.key]}
                    <span className="text-xs font-normal text-slate-400 ml-1">/100</span>
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm text-slate-600">{activeMonth.dominantNote}.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <p className="text-sm font-medium text-teal-700 mb-1 inline-flex items-center gap-1.5">
                <Stethoscope className="w-4 h-4" />
                <span>Tezkor yo‘naltiruvchi</span>
              </p>
              <h3 className="font-display text-2xl font-bold text-slate-900">
                Sizni qaysi belgilar bezovta qilmoqda?
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                O‘zingizdagi belgilarni belgilang — qidiruv tizimi sizga tegishli allergen va
                tahlillarni darhol ajratib ko‘rsatadi.
              </p>

              <div className="mt-5 space-y-2.5">
                {SYMPTOM_MATCHER_OPTIONS.map((option) => {
                  const checked = selectedSymptoms.includes(option.id);
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => toggleSymptom(option.id)}
                      aria-pressed={checked}
                      className={`w-full text-left px-4 py-3.5 rounded-2xl border text-sm font-medium transition-all duration-150 flex items-center justify-between gap-3 cursor-pointer ${
                        checked
                          ? 'bg-teal-50 border-teal-500 text-teal-900'
                          : 'bg-slate-50/70 border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <span>{option.label}</span>
                      <span
                        className={`w-5 h-5 rounded-md border flex items-center justify-center text-xs shrink-0 ${
                          checked
                            ? 'bg-teal-600 border-teal-600 text-white'
                            : 'bg-white border-slate-300'
                        }`}
                      >
                        {checked ? '✓' : ''}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200 flex items-center justify-between gap-4">
              <span className="text-xs text-slate-500">
                {selectedSymptoms.length > 0 ? (
                  <>
                    Mos yo‘nalishlar:{' '}
                    <strong className="font-mono text-slate-900">{matchedIds.length}</strong> ta
                  </>
                ) : (
                  'Kamida bitta belgini tanlang'
                )}
              </span>

              <button
                type="button"
                disabled={matchedIds.length === 0}
                onClick={() => onFilterBySymptoms(matchedIds)}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 disabled:bg-slate-200 disabled:text-slate-400 rounded-xl transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed"
              >
                <span>Natijalarni ko‘rish</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
