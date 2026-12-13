import { CheckCircle2, Circle, HelpCircle, X } from 'lucide-react';
import { SKIN_PROFILES } from '../data/exhibitionData';
import type { SkinTypeId, StationId } from '../types';

interface JourneyHelpModalProps {
  isOpen: boolean;
  selectedSkin: SkinTypeId | null;
  unlockedFactsCount: number;
  hasSpunWheel: boolean;
  hasVoucher30: boolean;
  onNavigateStation: (station: StationId) => void;
  onOpenSkinModal: () => void;
  onOpenShop: () => void;
  onClose: () => void;
}

export function JourneyHelpModal({
  isOpen,
  selectedSkin,
  unlockedFactsCount,
  hasSpunWheel,
  hasVoucher30,
  onNavigateStation,
  onOpenSkinModal,
  onOpenShop,
  onClose,
}: JourneyHelpModalProps) {
  if (!isOpen) return null;

  const skinLabel = SKIN_PROFILES.find((s) => s.id === selectedSkin)?.label;

  const steps = [
    {
      step: 'Bước 01',
      title: 'Chọn Hồ Sơ Làn Da',
      desc: skinLabel
        ? `Bạn đã chọn ${skinLabel} — hệ thống đang cá nhân hóa nội dung theo làn da này.`
        : 'Chọn Da khô, Da dầu, Da hỗn hợp hoặc Da nhạy cảm để cá nhân hóa hành trình.',
      done: Boolean(selectedSkin),
      actionLabel: selectedSkin ? 'Đổi loại da' : 'Chọn làn da ngay',
      onAction: () => {
        onClose();
        onOpenSkinModal();
      },
    },
    {
      step: 'Bước 02',
      title: 'Khám Phá Đảo Sen 2.5D & Điểm Danh',
      desc: 'Ghé thăm 3 trạm trên Đảo Sen Hậu Giang và điểm danh hàng ngày để tích lượt quay thưởng.',
      done: unlockedFactsCount > 0,
      actionLabel: 'Đến Trạm 01 Gacha',
      onAction: () => {
        onClose();
        onNavigateStation('gacha');
      },
    },
    {
      step: 'Bước 03',
      title: 'Gacha Sự Thật, Vòng Quay & Bác Học Sen AI',
      desc: `Đã mở ${unlockedFactsCount}/7 sự thật thành phần · ${hasSpunWheel ? 'Đã thử vận may Vòng Quay' : 'Sẵn sàng quay thưởng & hỏi Bác Học Sen'}.`,
      done: unlockedFactsCount > 0 && hasSpunWheel,
      actionLabel: 'Mở Bác Học Sen AI',
      onAction: () => {
        onClose();
        onNavigateStation('scholar');
      },
    },
    {
      step: 'Bước 04',
      title: 'Nhận Voucher 30% & Mua Sắm Dịu Lành',
      desc: hasVoucher30
        ? 'Bạn đã có mã giảm 30% CHAMSEN30 — áp dụng ngay cho bản 140ml!'
        : 'Hoàn tất trải nghiệm để nhận mã giảm 30% đơn đầu tiên trên TikTok Shop.',
      done: hasVoucher30,
      actionLabel: 'Xem ưu đãi sản phẩm',
      onAction: () => {
        onClose();
        onOpenShop();
      },
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="journey-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E4228]/45 p-4 backdrop-blur-sm"
    >
      <div className="relative flex max-h-[88vh] w-full max-w-[700px] flex-col rounded-3xl border border-[#E5D7C6] bg-[#FFF8F2] p-6 shadow-2xl sm:p-7">
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng hướng dẫn hành trình"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#E5D7C6] bg-white text-[#5B6E54] hover:text-[#2E4228] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-5">
          <div className="flex items-center gap-2 text-xs font-bold text-[#8E7349]">
            <HelpCircle className="h-4 w-4 text-[#EC6F7A]" />
            <span>HÀNH TRÌNH TRẢI NGHIỆM KHÁCH HÀNG</span>
          </div>
          <h2 id="journey-modal-title" className="mt-1 font-display text-2xl font-extrabold text-[#2E4228]">
            4 Bước Chạm Sen Hậu Giang
          </h2>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto pr-1">
          {steps.map((item) => (
            <div
              key={item.step}
              className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E5DEC9] bg-white p-4 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-3">
                {item.done ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#4C7A3D]" />
                ) : (
                  <Circle className="mt-0.5 h-5 w-5 shrink-0 text-[#CFC7B5]" />
                )}
                <div>
                  <div className="text-[11px] font-bold text-[#EC6F7A]">{item.step}</div>
                  <h3 className="font-display text-sm font-bold text-[#2E4228]">{item.title}</h3>
                  <p className="mt-0.5 text-xs text-[#5B6E54]">{item.desc}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={item.onAction}
                className="shrink-0 rounded-full border border-[#DDD6C7] bg-[#FBF9F2] px-4 py-2 text-xs font-bold text-[#2E4228] transition-colors hover:border-[#EC6F7A] hover:bg-white cursor-pointer"
              >
                {item.actionLabel}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
