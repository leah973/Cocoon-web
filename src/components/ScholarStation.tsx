import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  Download,
  Lightbulb,
  Loader2,
  Send,
  Sparkles,
} from 'lucide-react';
import {
  DEFAULT_ROUTINE_BY_SKIN,
  QUICK_PROMPTS_BY_SKIN,
  SKIN_PROFILES,
} from '../data/exhibitionData';
import { downloadRoutineCard } from '../utils/downloadRoutine';
import type { ConsultMessage, RoutineStep, SkinTypeId } from '../types';

interface ScholarStationProps {
  selectedSkin: SkinTypeId;
  checkedInToday: boolean;
  onBackToMap: () => void;
  onChangeSkin: () => void;
  onCheckIn: () => void;
  onOpenShop: () => void;
}

export function ScholarStation({
  selectedSkin,
  checkedInToday,
  onBackToMap,
  onChangeSkin,
  onCheckIn,
  onOpenShop,
}: ScholarStationProps) {
  const skinProfile = SKIN_PROFILES.find((s) => s.id === selectedSkin) ?? SKIN_PROFILES[3];
  const defaultRoutine = DEFAULT_ROUTINE_BY_SKIN[selectedSkin];
  const quickPrompts = QUICK_PROMPTS_BY_SKIN[selectedSkin];

  const [questionInput, setQuestionInput] = useState('');
  const [questionsRemaining, setQuestionsRemaining] = useState(3);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [messages, setMessages] = useState<ConsultMessage[]>([]);
  const [activeRoutine, setActiveRoutine] = useState<{
    title: string;
    steps: RoutineStep[];
    adviceTip: string;
  } | null>(null);
  const [downloadedNotice, setDownloadedNotice] = useState(false);

  const displayedRoutine = activeRoutine ?? defaultRoutine;

  const submitQuestion = async (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed || isLoading) return;
    if (questionsRemaining <= 0) {
      setErrorMsg('Bạn đã dùng hết 3 lượt hỏi đáp miễn phí hôm nay. Bạn có thể tải routine hiện tại về máy hoặc ghé mua sản phẩm nhé!');
      return;
    }

    setErrorMsg(null);
    setIsLoading(true);
    setQuestionInput('');

    const userMsg: ConsultMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);

    try {
      const response = await fetch('/api/consult', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: trimmed,
          skinType: selectedSkin,
          history: nextHistory.map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Không thể nhận phản hồi từ Bác Học Sen AI.');
      }

      const aiMsg: ConsultMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: data.reply,
        adviceTip: data.adviceTip,
        routine: data.routine,
      };
      setMessages((prev) => [...prev, aiMsg]);
      setQuestionsRemaining((prev) => Math.max(0, prev - 1));

      if (Array.isArray(data.routine) && data.routine.length > 0) {
        setActiveRoutine({
          title: `ROUTINE CÁ NHÂN HÓA CHO ${skinProfile.label.toUpperCase()}`,
          steps: data.routine,
          adviceTip: data.adviceTip || defaultRoutine.adviceTip,
        });
      }
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Lỗi kết nối tới Bác Học Sen AI.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    submitQuestion(questionInput);
  };

  const handleDownloadRoutine = () => {
    downloadRoutineCard({
      skinLabel: skinProfile.label,
      routineTitle: displayedRoutine.title,
      steps: displayedRoutine.steps,
      adviceTip: displayedRoutine.adviceTip,
    });
    setDownloadedNotice(true);
    window.setTimeout(() => setDownloadedNotice(false), 3000);
  };

  return (
    <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-4 pb-8 pt-4 sm:px-6 lg:px-8">
      {/* Sub-header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DDD6C7] bg-[#FBF9F2]/90 px-4 py-2.5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBackToMap}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#DDD6C7] bg-white px-3.5 py-2 text-xs font-semibold text-[#2E4228] transition-colors hover:border-[#8E7349] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Trở lại Bản đồ Đảo Sen</span>
          </button>

          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#EC6F7A]">
              03 · Trạm 3: Bác Học Sen
            </div>
            <h1 className="font-display text-sm font-extrabold text-[#2E4228] sm:text-base">
              Hỏi Đáp &amp; Tư Vấn Da Liễu
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onChangeSkin}
            className="rounded-xl border border-[#DDD6C7] bg-white px-3 py-1.5 text-xs font-medium text-[#3E5535] hover:border-[#EC6F7A] cursor-pointer"
          >
            Loại da: <strong className="text-[#2E4228]">{skinProfile.label}</strong>
          </button>

          <span className="rounded-xl border border-[#DDD6C7] bg-white px-3 py-1.5 text-xs font-semibold text-[#2E4228] tabular-nums">
            Lượt hỏi đáp: {questionsRemaining}/3
          </span>

          <button
            type="button"
            onClick={onCheckIn}
            disabled={checkedInToday}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
              checkedInToday
                ? 'border-[#C9D6C2] bg-[#EAF2E5] text-[#3E5535] cursor-default'
                : 'border-[#DDD6C7] bg-white text-[#2E4228] hover:border-[#8E7349] cursor-pointer'
            }`}
          >
            <CalendarCheck className="h-3.5 w-3.5 text-[#5D7A4C]" />
            <span>{checkedInToday ? 'Đã điểm danh hôm nay' : 'Điểm Danh (+1 Lượt Quay)'}</span>
          </button>
        </div>
      </div>

      {/* Main Split View */}
      <div className="grid flex-1 grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        {/* Left Wooden Pagoda & Bác Học Sen Scene */}
        <section className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#DDD6C7] bg-[#E7EFE6] shadow-sm lg:col-span-6">
          <div className="relative flex flex-1 items-center justify-center">
            <svg
              viewBox="40 185 1420 1280"
              className="h-full w-full max-h-[660px] object-contain select-none"
              role="img"
              aria-label="Bác Học Sen ngồi tại đình gỗ trên hồ sen Hậu Giang"
            >
              <image
                href="/assets/aistudio/tr_m_3_b_c_h_c_sen_6ada0950.png"
                x="0"
                y="0"
                width="2688"
                height="1512"
              />
            </svg>
          </div>
        </section>

        {/* Right Interactive AI Consultation & Routine Panel */}
        <section className="flex flex-col justify-between gap-4 rounded-3xl border border-[#DDD6C7] bg-[#FBF9F2] p-5 shadow-sm sm:p-7 lg:col-span-6">
          <div className="space-y-4">
            <div className="text-center">
              <h2 className="font-display text-lg font-extrabold text-[#2E4228] sm:text-xl">
                HỎI ĐÁP &amp; TƯ VẤN ROUTINE
              </h2>
              <p className="mt-1 text-xs font-medium text-[#5B6E54]">
                Giải đáp thắc mắc da liễu · Thiết kế routine cho{' '}
                <strong className="text-[#2E4228]">{skinProfile.label}</strong>
              </p>
            </div>

            {/* Interactive AI Q&A Card */}
            <div className="rounded-2xl border border-[#E5DEC9] bg-white p-4">
              <p className="text-sm font-bold text-[#2E4228]">
                Chào bạn! Mình là Bác Học Sen. Da bạn đang cần tư vấn vấn đề gì nhất?
              </p>

              {/* Quick Prompt Chips */}
              <div className="mt-3 flex flex-wrap gap-2">
                {quickPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    disabled={isLoading || questionsRemaining <= 0}
                    onClick={() => submitQuestion(prompt)}
                    className="rounded-xl border border-[#DDD6C7] bg-[#FBF9F2] px-3 py-1.5 text-xs font-medium text-[#2E4228] transition-colors hover:border-[#EC6F7A] hover:bg-[#FFF4F5] disabled:opacity-50 cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              {/* Conversation Output if user asked questions */}
              {messages.length > 0 && (
                <div className="mt-3 max-h-[180px] space-y-2.5 overflow-y-auto rounded-xl border border-[#EDE7D9] bg-[#FCFBF7] p-3">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`text-xs leading-relaxed ${
                        msg.role === 'user'
                          ? 'text-right font-semibold text-[#8E7349]'
                          : 'text-left text-[#2E4228]'
                      }`}
                    >
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#8E9683]">
                        {msg.role === 'user' ? 'Bạn hỏi' : 'Bác Học Sen AI'}
                      </span>
                      <p className="mt-0.5">{msg.text}</p>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex items-center gap-2 text-xs text-[#5B6E54]">
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-[#EC6F7A]" />
                      <span>Bác Học Sen đang phân tích cho làn da {skinProfile.label}...</span>
                    </div>
                  )}
                </div>
              )}

              {/* Error Banner */}
              {errorMsg && (
                <div className="mt-3 flex items-start gap-2 rounded-xl border border-[#F0C2C7] bg-[#FFF2F3] p-3 text-xs text-[#9E323D]">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Question Form */}
              <form onSubmit={handleFormSubmit} className="mt-3 flex items-center gap-2">
                <input
                  type="text"
                  value={questionInput}
                  onChange={(e) => setQuestionInput(e.target.value)}
                  disabled={isLoading || questionsRemaining <= 0}
                  placeholder="Nhập câu hỏi của bạn tại đây..."
                  className="flex-1 rounded-xl border border-[#DDD6C7] bg-[#FBF9F2] px-3.5 py-2.5 text-sm text-[#2E4228] placeholder:text-[#8E9683] focus:border-[#EC6F7A] focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isLoading || !questionInput.trim() || questionsRemaining <= 0}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#EE7B85] to-[#E25A67] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-opacity hover:opacity-95 disabled:opacity-50 cursor-pointer"
                >
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      <span>Gửi câu hỏi</span>
                      <Send className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Tailored 3-Step Routine Card */}
            <div className="rounded-2xl border border-[#E5DEC9] bg-white p-4">
              <div className="text-xs font-bold text-[#5B6E54]">Gợi ý routine từ Bác Học Sen</div>
              <div className="mt-1 flex items-center gap-1.5 text-xs font-extrabold text-[#2E4228]">
                <Sparkles className="h-3.5 w-3.5 text-[#D9A14A]" />
                <span>{displayedRoutine.title}</span>
              </div>

              <ol className="mt-3 space-y-2.5">
                {displayedRoutine.steps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EAF2E5] text-xs font-bold text-[#2E4228] tabular-nums">
                      {idx + 1}
                    </span>
                    <div>
                      <div className="text-xs font-bold text-[#2E4228] sm:text-sm">
                        {step.stepName}
                      </div>
                      <div className="text-xs text-[#5B6E54]">{step.benefit}</div>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-3.5 rounded-xl border border-[#EEE7D8] bg-[#FCF9F2] p-3">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#8E7349]">
                  <Lightbulb className="h-3.5 w-3.5 text-[#D9A14A]" />
                  <span>Lời khuyên từ Bác Học Sen:</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#3E5535]">
                  {displayedRoutine.adviceTip}
                </p>
              </div>
            </div>
          </div>

          {/* Download & Shop Handoff CTAs */}
          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              onClick={handleDownloadRoutine}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#EE7B85] to-[#E25A67] px-6 py-3.5 text-sm font-extrabold tracking-wide text-white shadow-md ring-2 ring-[#E6C486] transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 cursor-pointer"
            >
              <Download className="h-4 w-4" />
              <span>
                {downloadedNotice ? 'ĐÃ TẢI ROUTINE VỀ MÁY!' : 'TẢI ROUTINE VỀ MÁY'}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenShop}
              className="inline-flex w-full items-center justify-center gap-1.5 text-xs font-bold text-[#2E4228] hover:text-[#EC6F7A] transition-colors cursor-pointer"
            >
              <span>Mua Sữa Rửa Mặt Sen Hậu Giang (Áp dụng Voucher 30%)</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
