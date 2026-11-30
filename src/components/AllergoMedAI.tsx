import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Bot,
  RotateCcw,
  SendHorizontal,
  ShieldAlert,
} from 'lucide-react';
import { motion } from 'motion/react';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  accepted?: boolean;
}

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  accepted: true,
  text: 'Assalomu alaykum! Men AllergoMed AI yordamchisiman. Faqat AllergoMed klinikasi, shifokorlar, ALEX2/ASIT tahlillari va allergiya yo‘nalishlari bo‘yicha savollarga javob beraman.',
};

const SUGGESTED_QUESTIONS = [
  'ALEX2 testi nechta allergenni aniqlaydi?',
  'Dr. Alima Nabiyeva qachon qabul qiladi?',
  'AllergoMed manzili va telefoni qanday?',
];

export function AllergoMedAI() {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorText, setErrorText] = useState('');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, isLoading]);

  const sendQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || isLoading) return;

    setErrorText('');
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setIsLoading(true);

    try {
      const historyPayload = nextMessages
        .filter((m) => m.id !== 'welcome')
        .slice(-7, -1)
        .map((m) => ({ role: m.role, text: m.text }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: historyPayload,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorText(
          data?.error || 'AI javobini olishda xatolik yuz berdi. Qayta urinib ko‘ring.'
        );
        return;
      }

      const accepted = Boolean(data.accepted);
      const replyText =
        typeof data.reply === 'string' && data.reply.trim()
          ? data.reply.trim()
          : accepted
            ? 'AllergoMed bo‘yicha ma’lumot topilmadi.'
            : 'Savol qabul qilinmadi.';

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          accepted,
          text: replyText,
        },
      ]);
    } catch {
      setErrorText('Server bilan bog‘lanib bo‘lmadi. Internet yoki server holatini tekshiring.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendQuestion(input);
  };

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE]);
    setErrorText('');
    setInput('');
  };

  return (
    <aside
      id="ai-yordamchi"
      aria-label="AllergoMed AI yordamchisi"
      className="bg-white border border-slate-200 rounded-3xl flex flex-col h-[560px] lg:h-[640px] lg:sticky lg:top-20 overflow-hidden"
    >
      <div className="px-5 py-4 border-b border-slate-200 bg-gradient-to-r from-teal-50/70 via-white to-sky-50/60 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0">
            <Bot className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h3 className="font-display text-base font-bold text-slate-900 truncate">
              AllergoMed AI
            </h3>
            <p className="text-xs text-slate-500 truncate">
              Faqat AllergoMed bo‘yicha savollar
            </p>
          </div>
        </div>

        {messages.length > 1 && (
          <button
            type="button"
            onClick={handleReset}
            aria-label="Suhbatni tozalash"
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        )}
      </div>

      <div
        ref={scrollContainerRef}
        className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3.5 bg-[#FAFDFE]"
      >
        {messages.map((msg) => {
          if (msg.role === 'user') {
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="flex justify-end"
              >
                <div className="max-w-[85%] bg-teal-600 text-white text-sm leading-relaxed px-4 py-2.5 rounded-2xl rounded-br-sm">
                  {msg.text}
                </div>
              </motion.div>
            );
          }

          if (msg.accepted === false) {
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                role="status"
                className="flex justify-start"
              >
                <div className="max-w-[92%] bg-rose-50 border border-rose-200 text-rose-900 px-4 py-3 rounded-2xl rounded-bl-sm space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-rose-700">
                    <ShieldAlert className="w-4 h-4 shrink-0" />
                    <span>Savol qabul qilinmadi</span>
                  </div>
                  <p className="text-sm leading-relaxed text-rose-900/90">{msg.text}</p>
                </div>
              </motion.div>
            );
          }

          return (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="flex justify-start"
            >
              <div className="max-w-[92%] bg-white border border-slate-200 text-slate-700 text-sm leading-relaxed px-4 py-3 rounded-2xl rounded-bl-sm">
                {msg.text}
              </div>
            </motion.div>
          );
        })}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border border-slate-200 text-slate-500 text-xs px-4 py-2.5 rounded-2xl rounded-bl-sm">
              Javob tayyorlanmoqda...
            </div>
          </div>
        )}

        {errorText && (
          <div
            role="alert"
            className="bg-amber-50 border border-amber-200 text-amber-900 text-xs px-3.5 py-2.5 rounded-xl flex items-start gap-2"
          >
            <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <span>{errorText}</span>
          </div>
        )}
      </div>

      {messages.length === 1 && (
        <div className="px-4 py-2.5 border-t border-slate-100 bg-white space-y-1.5">
          <p className="text-[11px] font-medium text-slate-500">Namuna savollar:</p>
          <div className="flex flex-col gap-1.5">
            {SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendQuestion(q)}
                className="text-left text-xs font-medium text-teal-700 hover:text-teal-900 hover:bg-teal-50/70 px-2.5 py-1.5 rounded-lg border border-slate-200/80 transition-colors cursor-pointer truncate"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="p-3.5 border-t border-slate-200 bg-white flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="AllergoMed haqida savol bering..."
          aria-label="AllergoMed AI ga savol yozing"
          disabled={isLoading}
          className="flex-1 min-w-0 px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-xl placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-teal-600 disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          aria-label="Savolni yuborish"
          className="w-10 h-10 rounded-xl bg-teal-600 hover:bg-teal-700 disabled:bg-slate-200 text-white disabled:text-slate-400 flex items-center justify-center transition-colors shrink-0 cursor-pointer disabled:cursor-not-allowed"
        >
          <SendHorizontal className="w-4 h-4" />
        </button>
      </form>
    </aside>
  );
}
