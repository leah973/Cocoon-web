import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  CalendarCheck,
  Clover,
  Gift,
  Percent,
  RotateCw,
  Stethoscope,
} from 'lucide-react';
import { WHEEL_SEGMENTS } from '../data/exhibitionData';
import { soundFx } from '../utils/soundFx';
import type { WheelSegment } from '../types';

interface WheelStationProps {
  spinsLeft: number;
  checkedInToday: boolean;
  gachaRewardClaimed: boolean;
  onBackToMap: () => void;
  onCheckIn: () => void;
  onGoToGacha: () => void;
  onSpinComplete: (segment: WheelSegment) => void;
  onOpenGifts: () => void;
  onOpenShop: () => void;
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeSector(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number
): string {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y} Z`;
}

export function WheelStation({
  spinsLeft,
  checkedInToday,
  gachaRewardClaimed,
  onBackToMap,
  onCheckIn,
  onGoToGacha,
  onSpinComplete,
  onOpenGifts,
  onOpenShop,
}: WheelStationProps) {
  const [displayRotation, setDisplayRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [wonSegment, setWonSegment] = useState<WheelSegment | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const lastTickSliceRef = useRef<number>(-1);

  useEffect(() => {
    return () => {
      if (animFrameRef.current) {
        window.cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, []);

  const handleSpin = () => {
    if (isSpinning || spinsLeft <= 0) return;

    setIsSpinning(true);
    setWonSegment(null);

    const weights = [16, 22, 10, 16, 20, 8, 4, 4];
    const total = weights.reduce((a, b) => a + b, 0);
    let roll = Math.random() * total;
    let winIdx = 1;
    for (let i = 0; i < weights.length; i++) {
      roll -= weights[i];
      if (roll <= 0) {
        winIdx = i;
        break;
      }
    }

    const segmentAngle = 360 / WHEEL_SEGMENTS.length;
    const targetMod = (360 - winIdx * segmentAngle) % 360;
    const startRotation = displayRotation;
    const currentMod = ((startRotation % 360) + 360) % 360;
    let delta = targetMod - currentMod;
    if (delta <= 0) delta += 360;

    const jitter = (Math.random() - 0.5) * 16;
    const targetRotation = startRotation + 5 * 360 + delta + jitter;
    const durationMs = 4200;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      // Cubic/Quartic ease-out
      const eased = 1 - Math.pow(1 - t, 3.4);
      const currentDeg = startRotation + (targetRotation - startRotation) * eased;
      setDisplayRotation(currentDeg);

      const sliceIdx = Math.floor(currentDeg / 45);
      if (sliceIdx !== lastTickSliceRef.current) {
        lastTickSliceRef.current = sliceIdx;
        soundFx.playTick();
      }

      if (t < 1) {
        animFrameRef.current = window.requestAnimationFrame(step);
      } else {
        const winner = WHEEL_SEGMENTS[winIdx];
        setIsSpinning(false);
        setWonSegment(winner);
        onSpinComplete(winner);
      }
    };

    animFrameRef.current = window.requestAnimationFrame(step);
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
              02 · Trạm 2
            </div>
            <h1 className="font-display text-sm font-extrabold text-[#2E4228] sm:text-base">
              Vòng Quay May Mắn
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-xl border border-[#DDD6C7] bg-white px-3 py-1.5 text-xs font-semibold text-[#2E4228] tabular-nums">
            Lượt quay hôm nay: {spinsLeft}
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
        {/* Left Interactive Pavilion + Pixel-Aligned Rotating Wheel */}
        <section className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#DDD6C7] bg-[#E7EFE6] shadow-sm lg:col-span-6">
          <div className="relative flex flex-1 items-center justify-center">
            <svg
              viewBox="60 185 1380 1280"
              className="h-full w-full max-h-[640px] object-contain select-none"
              role="img"
              aria-label="Vòng Quay May Mắn Đảo Sen Hậu Giang"
            >
              <image
                href="/assets/aistudio/tr_m_2_v_ng_quay_may_m_n_6c997f9d.png"
                x="0"
                y="0"
                width="2688"
                height="1512"
              />

              {/* Rotating Wheel Layer aligned precisely to pavilion wheel center (748, 808) */}
              <g transform={`rotate(${displayRotation} 748 808)`}>
                <circle cx="748" cy="808" r="270" fill="#F9F4E8" stroke="#D5A760" strokeWidth="10" />

                {WHEEL_SEGMENTS.map((seg, idx) => {
                  const startAngle = idx * 45 - 22.5;
                  const endAngle = startAngle + 45;
                  const midAngle = idx * 45;
                  return (
                    <g key={seg.id}>
                      <path
                        d={describeSector(748, 808, 265, startAngle, endAngle)}
                        fill={seg.color}
                        stroke="#D8B372"
                        strokeWidth="2.5"
                      />
                      <g transform={`rotate(${midAngle} 748 808)`}>
                        <text
                          x="748"
                          y="596"
                          textAnchor="middle"
                          fill={seg.textColor}
                          fontSize="16"
                          fontWeight="800"
                          fontFamily="Plus Jakarta Sans, sans-serif"
                        >
                          {seg.shortLines[0]}
                        </text>
                        <text
                          x="748"
                          y="618"
                          textAnchor="middle"
                          fill={seg.textColor}
                          fontSize="16"
                          fontWeight="800"
                          fontFamily="Plus Jakarta Sans, sans-serif"
                        >
                          {seg.shortLines[1]}
                        </text>
                        <circle cx="748" cy="656" r="14" fill="#FFFFFF" opacity="0.7" />
                        <text
                          x="748"
                          y="662"
                          textAnchor="middle"
                          fill={seg.textColor}
                          fontSize="16"
                          fontWeight="700"
                        >
                          {seg.iconType === 'voucher'
                            ? '%'
                            : seg.iconType === 'expert'
                              ? '+'
                              : seg.iconType === 'clover'
                                ? '♣'
                                : '★'}
                        </text>
                      </g>
                    </g>
                  );
                })}
              </g>

              {/* Fixed Center Brass Hub & Top Pointer */}
              <circle cx="748" cy="808" r="42" fill="#E0B66B" stroke="#8C6226" strokeWidth="4" />
              <circle cx="748" cy="808" r="26" fill="#F6DC9D" />
              <polygon
                points="748,548 730,508 766,508"
                fill="#EC6F7A"
                stroke="#FFF5DC"
                strokeWidth="3"
              />
            </svg>
          </div>
        </section>

        {/* Right Controls, Result Banner & Prize List */}
        <section className="flex flex-col justify-between gap-4 rounded-3xl border border-[#DDD6C7] bg-[#FBF9F2] p-5 shadow-sm sm:p-7 lg:col-span-6">
          <div className="space-y-4">
            <div className="text-center">
              <h2 className="font-display text-xl font-extrabold text-[#2E4228] sm:text-2xl">
                VÒNG QUAY MAY MẮN
              </h2>
              <p className="mt-1 text-xs font-medium text-[#5B6E54] sm:text-sm">
                Thử vận may - Nhận quà &amp; Tư vấn 1:1 cùng Chuyên gia Da liễu
              </p>
            </div>

            {/* Spin CTA */}
            <div className="flex flex-col items-center gap-2">
              <button
                type="button"
                onClick={handleSpin}
                disabled={isSpinning || spinsLeft <= 0}
                className="inline-flex w-full max-w-[340px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#EE7B85] to-[#E25A67] px-6 py-3.5 text-base font-extrabold text-white shadow-md ring-2 ring-[#E6C486] transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 disabled:opacity-55 disabled:cursor-not-allowed cursor-pointer"
              >
                <RotateCw className={`h-5 w-5 ${isSpinning ? 'animate-spin' : ''}`} />
                <span>
                  {isSpinning
                    ? 'ĐANG QUAY VÒNG...'
                    : spinsLeft > 0
                      ? `QUAY NGAY! (${spinsLeft} lượt miễn phí)`
                      : 'HẾT LƯỢT QUAY HÔM NAY'}
                </span>
              </button>
              <p className="text-xs text-[#3E5535]">
                Lượt quay hôm nay: <strong className="tabular-nums">{spinsLeft} lượt miễn phí</strong>
              </p>
            </div>

            {/* Won Prize Banner */}
            {wonSegment && (
              <div className="rounded-2xl border border-[#EC6F7A] bg-gradient-to-r from-[#FFF1F3] to-[#FFF9EE] p-4 shadow-sm">
                <div className="text-xs font-bold uppercase tracking-wider text-[#D8515F]">
                  {wonSegment.prizeType === 'luck' ? 'Kết quả lượt quay' : 'Chúc mừng bạn trúng thưởng'}
                </div>
                <div className="mt-1 font-display text-base font-extrabold text-[#2E4228]">
                  {wonSegment.prizeTitle}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#3E5535]">
                  {wonSegment.prizeDetail}
                </p>
                {wonSegment.prizeType !== 'luck' && (
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={onOpenGifts}
                      className="rounded-full bg-[#2E4228] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#3E5535] cursor-pointer"
                    >
                      Mở Quà Của Tôi
                    </button>
                    {wonSegment.prizeType === 'voucher30' && (
                      <button
                        type="button"
                        onClick={onOpenShop}
                        className="rounded-full bg-[#EC6F7A] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#D8515F] cursor-pointer"
                      >
                        Dùng Voucher 30% Ngay →
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Prize Directory */}
            <div className="rounded-2xl border border-[#E5DEC9] bg-white p-4 sm:p-5">
              <h3 className="font-display text-sm font-bold text-[#2E4228]">Danh sách giải thưởng</h3>
              <ul className="mt-3 space-y-3">
                <li className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EAF2E5] text-[#3E5535]">
                    <Stethoscope className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#2E4228]">
                      Tư vấn 1-1 cùng Chuyên gia Da liễu
                    </div>
                    <p className="text-xs text-[#5B6E54]">
                      Tư vấn routine chăm sóc da chuyên sâu 15 phút, giải đáp thắc mắc riêng tư
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FCE8EA] text-[#D8515F]">
                    <Percent className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#2E4228]">Voucher 30% Đơn Đầu Tiên</div>
                    <p className="text-xs text-[#5B6E54]">
                      Ưu đãi độc quyền mua Sữa rửa mặt Sen Hậu Giang 140ml
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EDF4E8] text-[#5D7A4C]">
                    <Clover className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#2E4228]">Chúc Bạn May Mắn Lần Sau</div>
                    <p className="text-xs text-[#5B6E54]">Đừng buồn, quay lại ngày mai nhận thêm lượt!</p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFF2E4] text-[#C27834]">
                    <Gift className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#2E4228]">Quà tặng Merch Sen Hậu Giang</div>
                    <p className="text-xs text-[#5B6E54]">
                      Túi tote, băng đô &amp; Hộp quà Sen Hậu Giang tiện lợi
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Earn More Spins */}
            <div className="rounded-2xl border border-[#E5DEC9] bg-white p-4">
              <div className="text-sm font-bold text-[#2E4228]">Nhận thêm lượt quay</div>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#3E5535]">
                <button
                  type="button"
                  onClick={onCheckIn}
                  disabled={checkedInToday}
                  className={`underline underline-offset-2 ${
                    checkedInToday ? 'text-[#8E9683] no-underline cursor-default' : 'text-[#2E4228] font-semibold hover:text-[#EC6F7A] cursor-pointer'
                  }`}
                >
                  {checkedInToday ? '✓ Đã điểm danh (+1 lượt)' : 'Điểm danh hàng ngày (+1 lượt)'}
                </button>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={onGoToGacha}
                  className={`underline underline-offset-2 ${
                    gachaRewardClaimed ? 'text-[#8E9683] no-underline cursor-default' : 'text-[#2E4228] font-semibold hover:text-[#EC6F7A] cursor-pointer'
                  }`}
                >
                  {gachaRewardClaimed
                    ? '✓ Đã khám phá Trạm Gacha (+1 lượt)'
                    : 'Khám phá Trạm Gacha (+1 lượt)'}
                </button>
              </div>
            </div>
          </div>

          <p className="text-center text-xs text-[#5B6E54]">
            Mỗi tài khoản có tối đa 2 lượt quay thưởng mỗi ngày · Quà tặng được lưu tại Quà Của Tôi
          </p>
        </section>
      </div>
    </main>
  );
}
