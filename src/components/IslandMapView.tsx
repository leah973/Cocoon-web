import {
  ArrowRight,
  CalendarCheck,
  Check,
  Gift,
  HelpCircle,
  Sparkles,
  UserCheck,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { SKIN_PROFILES } from '../data/exhibitionData';
import type { SkinTypeId, StationId } from '../types';

interface IslandMapViewProps {
  selectedSkin: SkinTypeId | null;
  checkedInDays: number;
  checkedInToday: boolean;
  spinsLeft: number;
  unlockedFactsCount: number;
  rewardsCount: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onCheckIn: () => void;
  onOpenSkinModal: () => void;
  onSelectStation: (station: StationId) => void;
  onStartExperience: () => void;
  onOpenGifts: () => void;
  onOpenHelp: () => void;
}

export function IslandMapView({
  selectedSkin,
  checkedInDays,
  checkedInToday,
  spinsLeft,
  unlockedFactsCount,
  rewardsCount,
  soundEnabled,
  onToggleSound,
  onCheckIn,
  onOpenSkinModal,
  onSelectStation,
  onStartExperience,
  onOpenGifts,
  onOpenHelp,
}: IslandMapViewProps) {
  const activeSkinObj = SKIN_PROFILES.find((s) => s.id === selectedSkin);

  return (
    <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-4 pb-6 pt-3 sm:px-6 lg:px-8">
      {/* Sub-toolbar: Skin Profile status + Check-in + Sound */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onOpenSkinModal}
            className="inline-flex items-center gap-2 rounded-xl border border-[#DDD6C7] bg-[#FBF9F2] px-4 py-2 text-xs font-semibold text-[#2E4228] transition-colors hover:border-[#EC6F7A] hover:bg-white cursor-pointer"
          >
            <UserCheck className="h-4 w-4 text-[#EC6F7A]" />
            <span>
              {activeSkinObj
                ? `Làn da của bạn: ${activeSkinObj.label}`
                : 'Chọn làn da của bạn'}
            </span>
            <span className="text-[#8E7349] underline underline-offset-2">
              {activeSkinObj ? 'Thay đổi' : 'Cá nhân hóa'}
            </span>
          </button>

          <span className="hidden sm:inline text-xs text-[#5B6E54]">
            Lượt quay hiện có: <strong className="tabular-nums text-[#2E4228]">{spinsLeft}</strong> · Sự thật đã mở:{' '}
            <strong className="tabular-nums text-[#2E4228]">{unlockedFactsCount}/7</strong>
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onCheckIn}
            disabled={checkedInToday}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
              checkedInToday
                ? 'border-[#C9D6C2] bg-[#EAF2E5] text-[#3E5535] cursor-default'
                : 'border-[#DDD6C7] bg-[#FBF9F2] text-[#2E4228] hover:border-[#8E7349] hover:bg-white'
            }`}
          >
            <CalendarCheck className="h-4 w-4 text-[#5D7A4C]" />
            <span>
              {checkedInToday
                ? `Đã điểm danh ngày ${checkedInDays}`
                : 'Điểm Danh (+1 Lượt Quay)'}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
            title={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#DDD6C7] bg-[#FBF9F2] text-[#3E5535] transition-colors hover:bg-white cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4 text-[#8E9683]" />}
          </button>
        </div>
      </div>

      {/* Main 2.5D Island Map Canvas */}
      <section
        aria-label="Bản đồ Đảo Sen Hậu Giang"
        className="relative flex flex-1 items-center justify-center overflow-hidden rounded-3xl border border-[#DDD6C7] bg-gradient-to-b from-[#DDE8DA] via-[#E5EDE2] to-[#C6DAD1] shadow-sm"
      >
        {/* Left Floating Daily Check-in Progress Card */}
        <aside className="hidden lg:flex flex-col items-center gap-2.5 rounded-2xl border border-[#DDD6C7] bg-[#FBF9F2]/92 px-3 py-3.5 shadow-sm backdrop-blur-sm absolute left-4 top-1/2 -translate-y-1/2 z-10">
          <CalendarCheck className="h-4 w-4 text-[#8E7349]" />
          <div className="text-center text-[11px] font-bold leading-tight text-[#2E4228]">
            Điểm Danh
            <br />
            Ngày
          </div>
          <div className="flex flex-col gap-2">
            {[1, 2, 3, 4, 5, 6].map((day) => {
              const done = day <= checkedInDays;
              const isNext = day === checkedInDays + 1 && !checkedInToday;
              return (
                <button
                  key={day}
                  type="button"
                  onClick={isNext ? onCheckIn : undefined}
                  disabled={!isNext}
                  title={done ? `Ngày ${day}: Đã điểm danh` : isNext ? 'Nhấn để điểm danh hôm nay (+1 lượt quay)' : `Ngày ${day}`}
                  className={`flex items-center gap-1.5 text-xs tabular-nums transition-transform ${
                    isNext ? 'cursor-pointer hover:scale-105' : 'cursor-default'
                  }`}
                >
                  <span className="w-2.5 text-right font-medium text-[#5B6E54]">{day}</span>
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full border text-[10px] ${
                      done
                        ? 'border-[#8E7349] bg-[#8E7349] text-white'
                        : isNext
                          ? 'border-[#EC6F7A] bg-[#FFF2F3] text-[#EC6F7A] font-bold'
                          : 'border-[#CFC7B5] bg-white/80 text-transparent'
                    }`}
                  >
                    {done ? <Check className="h-3 w-3" /> : isNext ? '+' : ''}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Interactive SVG Island Panorama using the exact 2.5D Island Art */}
        <div className="relative w-full max-w-[1260px] mx-auto select-none">
          <svg
            viewBox="155 200 2410 1015"
            className="w-full h-auto block"
            role="img"
            aria-label="Bản đồ tương tác 3 trạm trên Đảo Sen Hậu Giang"
          >
            <defs>
              <linearGradient id="skyMistPatch" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#DDE8DA" />
                <stop offset="100%" stopColor="#E5EDE1" />
              </linearGradient>
            </defs>

            {/* Cropped 2.5D Island Art (excludes baked top navbar & baked bottom CTA) */}
            <image
              href="/assets/aistudio/Landing_page_s_a_l_i_fa7cc7e6.png"
              x="0"
              y="0"
              width="2688"
              height="1512"
            />

            {/* Softly blend out the top-right baked button inside the crop */}
            <rect x="2135" y="195" width="440" height="78" fill="url(#skyMistPatch)" rx="12" />

            {/* Interactive Clickable Hotspot 1: Trạm Gacha */}
            <g
              onClick={() => onSelectStation('gacha')}
              className="cursor-pointer group"
              role="button"
              tabIndex={0}
              aria-label="Vào Trạm 01: Trạm Gacha Sự Thật Cánh Sen"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') onSelectStation('gacha');
              }}
            >
              <rect
                x="185"
                y="290"
                width="760"
                height="690"
                rx="40"
                fill="transparent"
                className="transition-all duration-200 group-hover:fill-white/10 group-hover:stroke-[#EC6F7A]/60"
                strokeWidth="4"
                stroke="transparent"
              />
              <g transform="translate(655, 860)">
                <rect
                  x="-110"
                  y="-22"
                  width="220"
                  height="44"
                  rx="22"
                  fill="#FBF9F2"
                  stroke="#E2B97D"
                  strokeWidth="2.5"
                />
                <text
                  x="0"
                  y="6"
                  textAnchor="middle"
                  fill="#2E4228"
                  fontSize="24"
                  fontWeight="700"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Vào Trạm 01 →
                </text>
              </g>
            </g>

            {/* Interactive Clickable Hotspot 2: Vòng Quay May Mắn */}
            <g
              onClick={() => onSelectStation('wheel')}
              className="cursor-pointer group"
              role="button"
              tabIndex={0}
              aria-label="Vào Trạm 02: Vòng Quay May Mắn"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') onSelectStation('wheel');
              }}
            >
              <rect
                x="965"
                y="225"
                width="640"
                height="660"
                rx="40"
                fill="transparent"
                className="transition-all duration-200 group-hover:fill-white/10 group-hover:stroke-[#EC6F7A]/60"
                strokeWidth="4"
                stroke="transparent"
              />
              <g transform="translate(1320, 745)">
                <rect
                  x="-115"
                  y="-22"
                  width="230"
                  height="44"
                  rx="22"
                  fill="#EC6F7A"
                  stroke="#F7D89E"
                  strokeWidth="2.5"
                />
                <text
                  x="0"
                  y="6"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="24"
                  fontWeight="700"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Quay Ngay ({spinsLeft}) →
                </text>
              </g>
            </g>

            {/* Interactive Clickable Hotspot 3: Bác Học Sen */}
            <g
              onClick={() => onSelectStation('scholar')}
              className="cursor-pointer group"
              role="button"
              tabIndex={0}
              aria-label="Vào Trạm 03: Bác Học Sen Hỏi Đáp AI"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') onSelectStation('scholar');
              }}
            >
              <rect
                x="1645"
                y="260"
                width="895"
                height="700"
                rx="40"
                fill="transparent"
                className="transition-all duration-200 group-hover:fill-white/10 group-hover:stroke-[#EC6F7A]/60"
                strokeWidth="4"
                stroke="transparent"
              />
              <g transform="translate(2035, 845)">
                <rect
                  x="-115"
                  y="-22"
                  width="230"
                  height="44"
                  rx="22"
                  fill="#FBF9F2"
                  stroke="#E2B97D"
                  strokeWidth="2.5"
                />
                <text
                  x="0"
                  y="6"
                  textAnchor="middle"
                  fill="#2E4228"
                  fontSize="24"
                  fontWeight="700"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Hỏi Bác Học Sen →
                </text>
              </g>
            </g>
          </svg>

          {/* Subtle floating petals accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[24%] top-[18%] h-3 w-5 rounded-full bg-[#F7B6C0]/70 blur-[0.3px] animate-float-petal"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[26%] top-[24%] h-2.5 w-4 rounded-full bg-[#F7B6C0]/70 blur-[0.3px] animate-float-petal"
          />
        </div>

        {/* Mobile/Tablet Quick Station Cards (visible below lg where SVG hotspots might be small) */}
        <div className="grid w-full grid-cols-1 gap-2.5 border-t border-[#C4D3C2] bg-[#FBF9F2]/90 p-3 sm:grid-cols-3 lg:hidden">
          <button
            type="button"
            onClick={() => onSelectStation('gacha')}
            className="flex items-center justify-between rounded-xl border border-[#DDD6C7] bg-white px-3.5 py-2.5 text-left transition-colors hover:border-[#EC6F7A] cursor-pointer"
          >
            <div>
              <div className="text-xs font-bold text-[#8E7349]">01 · Trạm Gacha</div>
              <div className="text-sm font-semibold text-[#2E4228]">Sự Thật Cánh Sen</div>
            </div>
            <ArrowRight className="h-4 w-4 text-[#EC6F7A]" />
          </button>

          <button
            type="button"
            onClick={() => onSelectStation('wheel')}
            className="flex items-center justify-between rounded-xl border border-[#DDD6C7] bg-white px-3.5 py-2.5 text-left transition-colors hover:border-[#EC6F7A] cursor-pointer"
          >
            <div>
              <div className="text-xs font-bold text-[#8E7349]">02 · Vòng Quay ({spinsLeft} lượt)</div>
              <div className="text-sm font-semibold text-[#2E4228]">Săn Quà & Tư Vấn 1:1</div>
            </div>
            <ArrowRight className="h-4 w-4 text-[#EC6F7A]" />
          </button>

          <button
            type="button"
            onClick={() => onSelectStation('scholar')}
            className="flex items-center justify-between rounded-xl border border-[#DDD6C7] bg-white px-3.5 py-2.5 text-left transition-colors hover:border-[#EC6F7A] cursor-pointer"
          >
            <div>
              <div className="text-xs font-bold text-[#8E7349]">03 · Bác Học Sen</div>
              <div className="text-sm font-semibold text-[#2E4228]">Hỏi Đáp Routine AI</div>
            </div>
            <ArrowRight className="h-4 w-4 text-[#EC6F7A]" />
          </button>
        </div>
      </section>

      {/* Bottom Action Bar matching the Landing Page Scene */}
      <div className="mt-4 flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="hidden sm:flex items-center gap-2 text-xs text-[#5B6E54]">
          <Sparkles className="h-4 w-4 text-[#8E7349]" />
          <span>Khám phá đủ 3 trạm để nhận Voucher 30% đơn đầu tiên</span>
        </div>

        {/* Central Dominant Primary CTA */}
        <div className="flex flex-col items-center gap-1.5">
          <button
            type="button"
            onClick={onStartExperience}
            className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#EE7B85] to-[#E25A67] px-8 py-3.5 text-base font-extrabold tracking-wide text-white shadow-md ring-2 ring-[#E6C486] transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E4228]"
          >
            <span>{selectedSkin ? 'TRẢI NGHIỆM NGAY' : 'BẮT ĐẦU TRẢI NGHIỆM'}</span>
            <ArrowRight className="h-5 w-5" />
          </button>
          <p className="text-xs font-medium text-[#3E5535]">
            Khám phá &amp; Nhận Voucher 30% Đơn Đầu Tiên
          </p>
        </div>

        {/* Bottom-right Utility Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenGifts}
            className="inline-flex items-center gap-2 rounded-xl border border-[#DDD6C7] bg-[#FBF9F2] px-4 py-2.5 text-xs font-semibold text-[#2E4228] transition-colors hover:border-[#EC6F7A] hover:bg-white cursor-pointer"
          >
            <Gift className="h-4 w-4 text-[#EC6F7A]" />
            <span>Quà Của Tôi</span>
            <span className="tabular-nums font-bold text-[#8E7349]">({rewardsCount})</span>
          </button>

          <button
            type="button"
            onClick={onOpenHelp}
            className="inline-flex items-center gap-2 rounded-xl border border-[#DDD6C7] bg-[#FBF9F2] px-4 py-2.5 text-xs font-semibold text-[#2E4228] transition-colors hover:border-[#8E7349] hover:bg-white cursor-pointer"
          >
            <HelpCircle className="h-4 w-4 text-[#5B6E54]" />
            <span>Hành Trình</span>
          </button>
        </div>
      </div>
    </main>
  );
}
