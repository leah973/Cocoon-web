import { useState } from 'react';
import { ArrowRight, Check, Droplet, Droplets, HeartHandshake, Sparkles, X } from 'lucide-react';
import { SKIN_PROFILES } from '../data/exhibitionData';
import type { SkinTypeId } from '../types';

interface SkinProfileModalProps {
  isOpen: boolean;
  currentSkin: SkinTypeId | null;
  onConfirm: (skin: SkinTypeId) => void;
  onClose: () => void;
}

const SKIN_ICONS: Record<SkinTypeId, typeof Droplet> = {
  kho: Droplet,
  dau: Droplets,
  hon_hop: Sparkles,
  nhay_cam: HeartHandshake,
};

export function SkinProfileModal({
  isOpen,
  currentSkin,
  onConfirm,
  onClose,
}: SkinProfileModalProps) {
  const [draftSkin, setDraftSkin] = useState<SkinTypeId>(currentSkin ?? 'nhay_cam');

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="skin-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E4228]/45 p-4 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-[540px] rounded-3xl border border-[#E5D7C6] bg-[#FFF8F2] p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng chọn làn da"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#E5D7C6] bg-white/80 text-[#5B6E54] transition-colors hover:bg-white hover:text-[#2E4228] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="text-center mb-6">
          <p className="text-xs font-semibold text-[#8E7349] mb-1.5">
            Bước 01 · Cá nhân hóa hành trình Chạm Sen
          </p>
          <h2
            id="skin-modal-title"
            className="font-display text-2xl font-extrabold text-[#2E4228] sm:text-3xl"
          >
            Chọn làn da của bạn
          </h2>
          <p className="mt-1.5 text-sm text-[#5B6E54]">
            Hệ thống sẽ điều chỉnh sự thật thành phần, review thực tế và routine Bác Học Sen theo đúng loại da của bạn.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {SKIN_PROFILES.map((profile) => {
            const Icon = SKIN_ICONS[profile.id];
            const isSelected = draftSkin === profile.id;
            return (
              <button
                key={profile.id}
                type="button"
                onClick={() => setDraftSkin(profile.id)}
                className={`flex items-start justify-between gap-3 rounded-2xl border p-4 text-left transition-all duration-150 cursor-pointer ${
                  isSelected
                    ? 'border-[#EC6F7A] bg-gradient-to-br from-[#FFF0F2] to-[#FFFFFF] shadow-sm ring-1 ring-[#EC6F7A]/40'
                    : 'border-[#E6DEC8] bg-[#FCF9F2] hover:border-[#CBBCA2] hover:bg-white'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      isSelected ? 'bg-[#FCE0E4] text-[#D8515F]' : 'bg-[#EFE8D8] text-[#8E7349]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-display text-base font-bold text-[#2E4228]">
                      {profile.label}
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#5B6E54]">
                      {profile.shortDesc}
                    </p>
                  </div>
                </div>

                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                    isSelected
                      ? 'border-[#EC6F7A] bg-[#EC6F7A] text-white'
                      : 'border-[#D5CCB9] bg-white text-transparent'
                  }`}
                >
                  <Check className="h-3 w-3" />
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={() => onConfirm(draftSkin)}
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#EE7B85] to-[#E25A67] px-6 py-3.5 text-base font-bold text-white shadow-md ring-2 ring-[#E6C486] transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 cursor-pointer sm:w-auto sm:min-w-[260px]"
          >
            <span>Bắt đầu khám phá</span>
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
