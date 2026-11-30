import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Clock, MapPin, Phone } from 'lucide-react';
import { SPECIALISTS } from '../data/allergologyData';

interface AppointmentSectionProps {
  preselectedTopic: string;
  preselectedSpecialist: string;
}

export function AppointmentSection({
  preselectedTopic,
  preselectedSpecialist,
}: AppointmentSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [specialist, setSpecialist] = useState(SPECIALISTS[0].name);
  const [topic, setTopic] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<{
    fullName: string;
    phone: string;
    specialist: string;
    topic: string;
    preferredDate: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedTopic) {
      setTopic(preselectedTopic);
      setSubmittedRecord(null);
    }
  }, [preselectedTopic]);

  useEffect(() => {
    if (preselectedSpecialist) {
      setSpecialist(preselectedSpecialist);
      setSubmittedRecord(null);
    }
  }, [preselectedSpecialist]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanName = fullName.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (cleanName.length < 2) {
      setErrorMsg('Iltimos, ism va familiyangizni kiriting.');
      return;
    }

    if (digitsOnly.length < 9) {
      setErrorMsg('Iltimos, to‘g‘ri telefon raqamini kiriting (masalan: +998 90 123 45 67).');
      return;
    }

    setSubmittedRecord({
      fullName: cleanName,
      phone: phone.trim(),
      specialist,
      topic: topic.trim() || 'Umumiy allergologik konsultatsiya',
      preferredDate: preferredDate || 'Eng yaqin bo‘sh vaqt',
    });
  };

  return (
    <section id="boglanish" className="py-16 lg:py-24 bg-[#F8FBFD] border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-medium text-teal-700 mb-2">Onlayn ro‘yxatdan o‘tish</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
                Shifokor ko‘rigi yoki tahlilga yoziling
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                Ariza qoldiring — klinika registraturasi 15 daqiqa ichida siz bilan bog‘lanib,
                qulay qabul vaqtini tasdiqlaydi.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200 space-y-4 text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-900">Manzil</p>
                  <p className="text-slate-600">
                    Toshkent sh., Yunusobod tumani, Amir Temur shoh ko‘chasi, 108-uy
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-900">Ish tartibi</p>
                  <p className="text-slate-600 font-mono text-xs mt-0.5">
                    Dushanba – Shanba · 08:30 – 18:00
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-900">Registratura telefoni</p>
                  <p className="text-slate-600 font-mono text-xs mt-0.5">+998 71 200 45 10</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8">
            {submittedRecord ? (
              <div className="py-6 space-y-5">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-teal-50 text-teal-700">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-slate-900">
                    So‘rovingiz qabul qilindi
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    Hurmatli <strong>{submittedRecord.fullName}</strong>, mutaxassis{' '}
                    <strong>{submittedRecord.specialist}</strong> qabuliga dastlabki ariza
                    rasmiylashtirildi.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 space-y-2 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">Telefon:</span>
                    <span className="font-mono text-slate-900">{submittedRecord.phone}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">Yo‘nalish:</span>
                    <span className="text-slate-900 text-right">{submittedRecord.topic}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">Sana:</span>
                    <span className="font-mono text-slate-900">
                      {submittedRecord.preferredDate}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRecord(null);
                    setFullName('');
                    setTopic('');
                  }}
                  className="px-5 py-2.5 text-sm font-semibold text-teal-700 hover:text-teal-900 bg-teal-50 hover:bg-teal-100 rounded-xl transition-colors cursor-pointer"
                >
                  Yana ariza yuborish
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      Ism va familiya
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Masalan: Jasur Karimov"
                      className="w-full px-4 py-3 text-sm text-slate-900 bg-slate-50/70 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      Telefon raqami
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+998 90 123 45 67"
                      className="w-full px-4 py-3 text-sm font-mono text-slate-900 bg-slate-50/70 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-specialist"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      Shifokorni tanlang
                    </label>
                    <select
                      id="booking-specialist"
                      value={specialist}
                      onChange={(e) => setSpecialist(e.target.value)}
                      className="w-full px-4 py-3 text-sm text-slate-900 bg-slate-50/70 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-teal-600 cursor-pointer"
                    >
                      {SPECIALISTS.map((doc) => (
                        <option key={doc.id} value={doc.name}>
                          {doc.name}
                        </option>
                      ))}
                      <option value="Aribova Noila">Aribova Noila</option>
                      <option value="Laboratoriya (ALEX2 / Prick-test)">
                        Laboratoriya (ALEX2 / Prick-test)
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      Qulay sana
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full px-4 py-3 text-sm font-mono text-slate-900 bg-slate-50/70 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-teal-600"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-topic"
                    className="block text-sm font-medium text-slate-700 mb-1.5"
                  >
                    Murojaat sababi yoki tahlil nomi
                  </label>
                  <input
                    id="booking-topic"
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="Masalan: Bahorgi pollinoz, ALEX2 tahlili yoki bolalar tekshiruvi"
                    className="w-full px-4 py-3 text-sm text-slate-900 bg-slate-50/70 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-sm font-medium text-rose-700">
                    {errorMsg}
                  </p>
                )}

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-slate-500">
                    Shaxsiy ma’lumotlar tibbiy sir sifatida himoyalanadi.
                  </p>
                  <button
                    type="submit"
                    className="px-6 py-3.5 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 active:scale-[0.98] rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Qabulni tasdiqlash
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
