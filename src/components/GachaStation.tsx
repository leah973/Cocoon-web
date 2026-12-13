import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  Gift,
  Lightbulb,
  MessageSquareHeart,
  RotateCw,
  Star,
} from 'lucide-react';
import { GACHA_FACTS, SKIN_PROFILES } from '../data/exhibitionData';
import type { SkinTypeId } from '../types';

interface GachaStationProps {
  selectedSkin: SkinTypeId;
  unlockedFactIds: number[];
  activeFactId: number;
  gachaRewardClaimed: boolean;
  checkedInToday: boolean;
  onBackToMap: () => void;
  onChangeSkin: () => void;
  onCheckIn: () => void;
  onSpinGacha: () => number;
  onSelectFactId: (id: number) => void;
  onGoToWheel: () => void;
}

export function GachaStation({
  selectedSkin,
  unlockedFactIds,
  activeFactId,
  gachaRewardClaimed,
  checkedInToday,
  onBackToMap,
  onChangeSkin,
  onCheckIn,
  onSpinGacha,
  onSelectFactId,
  onGoToWheel,
}: GachaStationProps) {
  const [isSpinning, setIsSpinning] = useState(false);

  const skinProfile = SKIN_PROFILES.find((s) => s.id === selectedSkin) ?? SKIN_PROFILES[3];
  const currentFact = GACHA_FACTS.find((f) => f.id === activeFactId) ?? GACHA_FACTS[2];
  const review = currentFact.reviewsBySkin[selectedSkin];

  const handleSpinClick = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setTimeout(() => {
      const nextId = onSpinGacha();
      onSelectFactId(nextId);
      setIsSpinning(false);
    }, 650);
  };

  return (
    <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-4 pb-8 pt-4 sm:px-6 lg:px-8">
      {/* Station Sub-header */}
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
              01 · Trạm Gacha
            </div>
            <h1 className="font-display text-sm font-extrabold text-[#2E4228] sm:text-base">
              Sự Thật Cánh Sen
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

      {/* Main Split View: Left 3D Gacha Scene / Right Personalized Fact Card */}
      <div className="grid flex-1 grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        {/* Left Scene Showcase */}
        <section className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#DDD6C7] bg-[#E7EFE6] shadow-sm lg:col-span-6">
          <div className="relative flex-1 flex items-center justify-center">
            <svg
              viewBox="65 185 1235 1280"
              className={`h-full w-full max-h-[640px] object-contain transition-transform duration-300 ${
                isSpinning ? 'scale-[1.02]' : 'scale-100'
              }`}
              role="img"
              aria-label="Máy Gacha Hoa Sen Hậu Giang và linh vật Sen"
            >
              <image
                href="/assets/aistudio/tr_m_1_s__th_t_c_nh_sen_b__sung_f8ccfb7c.png"
                x="0"
                y="0"
                width="2688"
                height="1512"
              />
            </svg>
          </div>

          {/* Interactive Gacha Spin Trigger Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#D3DFD1] bg-[#FBF9F2]/95 px-5 py-3.5">
            <div className="text-xs text-[#5B6E54]">
              Đã sưu tầm{' '}
              <strong className="tabular-nums text-[#2E4228]">
                {unlockedFactIds.length}/7
              </strong>{' '}
              viên nang sự thật Sen Hậu Giang
            </div>

            <button
              type="button"
              onClick={handleSpinClick}
              disabled={isSpinning}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#EE7B85] to-[#E25A67] px-5 py-2.5 text-xs font-bold text-white shadow-sm ring-1 ring-[#E6C486] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 cursor-pointer"
            >
              <RotateCw className={`h-4 w-4 ${isSpinning ? 'animate-spin' : ''}`} />
              <span>{isSpinning ? 'Đang mở viên nang...' : 'Quay mở sự thật mới'}</span>
            </button>
          </div>
        </section>

        {/* Right Interactive Result Panel */}
        <section className="flex flex-col justify-between gap-4 rounded-3xl border border-[#DDD6C7] bg-[#FBF9F2] p-5 shadow-sm sm:p-7 lg:col-span-6">
          <div className="space-y-4">
            {/* Header & Collected Pills */}
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-extrabold text-[#2E4228] sm:text-xl">
                  KẾT QUẢ QUAY GACHA HÔM NAY
                </h2>
                <p className="text-xs font-medium text-[#5B6E54]">
                  Đã mở: <strong className="tabular-nums text-[#2E4228]">Sự thật {currentFact.code}</strong>
                </p>
              </div>

              {/* Fact selector tabs for unlocked facts */}
              <div className="flex flex-wrap items-center gap-1.5">
                {GACHA_FACTS.map((fact) => {
                  const unlocked = unlockedFactIds.includes(fact.id);
                  const active = fact.id === currentFact.id;
                  return (
                    <button
                      key={fact.id}
                      type="button"
                      disabled={!unlocked}
                      onClick={() => onSelectFactId(fact.id)}
                      title={unlocked ? fact.title : 'Quay thêm để mở khóa'}
                      className={`h-7 w-7 rounded-lg text-xs font-bold tabular-nums transition-colors ${
                        active
                          ? 'bg-[#EC6F7A] text-white'
                          : unlocked
                            ? 'border border-[#DDD6C7] bg-white text-[#2E4228] hover:border-[#EC6F7A] cursor-pointer'
                            : 'border border-[#E8E2D4] bg-[#F2EFE5] text-[#B3AA97] cursor-not-allowed'
                      }`}
                    >
                      {fact.id}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Ingredient Fact Card */}
            <div className="rounded-2xl border border-[#E5DEC9] bg-white p-4 sm:p-5">
              <div className="flex items-center gap-2 text-xs font-bold text-[#6B7E5E]">
                <Lightbulb className="h-4 w-4 text-[#D9A14A]" />
                <span>FACT THÀNH PHẦN &amp; SẢN PHẨM</span>
              </div>

              <h3 className="mt-2 font-display text-base font-extrabold text-[#2E4228] sm:text-lg">
                {currentFact.title}
              </h3>

              <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-[#6F5C3D]">
                {currentFact.badges.map((b, idx) => (
                  <span key={b} className="inline-flex items-center gap-2">
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    <span>{b}</span>
                  </span>
                ))}
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#3E5535]">
                <strong className="font-semibold text-[#2E4228]">Sự thật sản phẩm:</strong>{' '}
                {currentFact.description}
              </p>
            </div>

            {/* Real User Review matched to selected Skin Profile */}
            <div className="rounded-2xl border border-[#E5DEC9] bg-white p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#6B7E5E]">
                  <MessageSquareHeart className="h-4 w-4 text-[#EC6F7A]" />
                  <span>REVIEW THỰC TẾ (Người cùng loại da)</span>
                </div>
                <span className="text-xs font-semibold text-[#8E7349]">{review.skinTag}</span>
              </div>

              <div className="mt-3">
                <div className="text-sm font-bold text-[#2E4228]">{review.author}</div>
                <p className="mt-1 text-sm italic leading-relaxed text-[#3E5535]">
                  “{review.quote}”
                </p>
                <div className="mt-2 flex items-center gap-1" aria-label={`Đánh giá ${review.rating} trên 5 sao`}>
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-[#F3A83B] text-[#F3A83B]" />
                  ))}
                </div>
              </div>
            </div>

            {/* Wheel Spin Reward Card */}
            <div className="rounded-2xl border border-[#ECC5C9] bg-gradient-to-r from-[#FFF6F6] to-[#FFF9EE] p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#8E5647]">
                <Gift className="h-4 w-4 text-[#EC6F7A]" />
                <span>LƯỢT QUAY TRÚNG THƯỞNG</span>
              </div>
              <p className="mt-1 text-sm font-semibold text-[#2E4228]">
                {gachaRewardClaimed
                  ? 'Bạn đã nhận +1 Lượt Quay Vòng Quay May Mắn từ Trạm Gacha!'
                  : 'Quay viên Gacha đầu tiên để nhận ngay +1 Lượt Quay Vòng Quay May Mắn!'}
              </p>
            </div>
          </div>

          {/* Primary CTA to Station 2 */}
          <div className="pt-2">
            <button
              type="button"
              onClick={onGoToWheel}
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#EE7B85] to-[#E25A67] px-6 py-3.5 text-sm font-extrabold tracking-wide text-white shadow-md ring-2 ring-[#E6C486] transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 cursor-pointer sm:text-base"
            >
              <span>QUAY TRÚNG THƯỞNG NGAY</span>
              <ArrowRight className="h-5 w-5" />
            </button>
            <p className="mt-2 text-center text-xs text-[#5B6E54]">
              Cơ hội trúng Hộp quà Sen Hậu Giang, Túi Tote &amp; Voucher 30%
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
