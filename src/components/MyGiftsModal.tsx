import { useState } from 'react';
import { Calendar, Check, Copy, Gift, Percent, ShoppingBag, Stethoscope, X } from 'lucide-react';
import type { RewardItem } from '../types';

interface MyGiftsModalProps {
  isOpen: boolean;
  rewards: RewardItem[];
  onClose: () => void;
  onUseVoucherInShop: () => void;
  onBookExpert: (rewardId: string, contactInfo: string) => void;
  onGoToWheel: () => void;
}

export function MyGiftsModal({
  isOpen,
  rewards,
  onClose,
  onUseVoucherInShop,
  onBookExpert,
  onGoToWheel,
}: MyGiftsModalProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [bookingId, setBookingId] = useState<string | null>(null);
  const [contactInput, setContactInput] = useState('');

  if (!isOpen) return null;

  const handleCopy = (id: string, code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="gifts-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E4228]/45 p-4 backdrop-blur-sm"
    >
      <div className="relative flex max-h-[88vh] w-full max-w-[600px] flex-col rounded-3xl border border-[#E5D7C6] bg-[#FFF8F2] p-6 shadow-2xl sm:p-7">
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng Quà Của Tôi"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#E5D7C6] bg-white text-[#5B6E54] hover:text-[#2E4228] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-5">
          <div className="flex items-center gap-2 text-xs font-bold text-[#8E7349]">
            <Gift className="h-4 w-4 text-[#EC6F7A]" />
            <span>TÚI QUÀ TRIỂN LÃM</span>
          </div>
          <h2 id="gifts-modal-title" className="mt-1 font-display text-2xl font-extrabold text-[#2E4228]">
            Quà Của Tôi ({rewards.length})
          </h2>
          <p className="mt-1 text-xs text-[#5B6E54]">
            Tất cả Voucher, Quà tặng Merch và Lịch hẹn Tư vấn 1:1 bạn đã săn được tại Đảo Sen Hậu Giang.
          </p>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto pr-1">
          {rewards.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#D8CEBC] bg-white p-8 text-center">
              <Gift className="mx-auto h-9 w-9 text-[#D4A472]" />
              <h3 className="mt-3 font-display text-base font-bold text-[#2E4228]">
                Bạn chưa có phần quà nào
              </h3>
              <p className="mt-1 text-xs text-[#5B6E54]">
                Hãy ghé Trạm Gacha hoặc Vòng Quay May Mắn để săn Voucher 30% và Quà Sen Hậu Giang nhé!
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToWheel();
                }}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#EC6F7A] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#D8515F] cursor-pointer"
              >
                Đến Vòng Quay May Mắn →
              </button>
            </div>
          ) : (
            rewards.map((reward) => (
              <div
                key={reward.id}
                className="rounded-2xl border border-[#E5DEC9] bg-white p-4 shadow-xs"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                        reward.type === 'voucher30'
                          ? 'bg-[#FCE8EA] text-[#D8515F]'
                          : reward.type === 'expert'
                            ? 'bg-[#EAF2E5] text-[#3E5535]'
                            : 'bg-[#FFF2E4] text-[#C27834]'
                      }`}
                    >
                      {reward.type === 'voucher30' ? (
                        <Percent className="h-4 w-4" />
                      ) : reward.type === 'expert' ? (
                        <Stethoscope className="h-4 w-4" />
                      ) : (
                        <Gift className="h-4 w-4" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-bold text-[#2E4228]">
                        {reward.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#5B6E54]">{reward.detail}</p>
                      <div className="mt-1 text-[11px] text-[#8E9683]">
                        Nhận lúc {reward.claimedAt} · Hiệu lực 7 ngày
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action footer by reward type */}
                {reward.type === 'voucher30' && reward.code && (
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#F0EAE0] pt-3">
                    <div className="flex items-center gap-2">
                      <code className="rounded-lg bg-[#F5F2EA] px-2.5 py-1 font-mono text-xs font-bold text-[#2E4228]">
                        {reward.code}
                      </code>
                      <button
                        type="button"
                        onClick={() => handleCopy(reward.id, reward.code!)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#8E7349] hover:text-[#2E4228] cursor-pointer"
                      >
                        {copiedId === reward.id ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#4C7A3D]" />
                            <span className="text-[#4C7A3D]">Đã sao chép</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Sao chép</span>
                          </>
                        )}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onUseVoucherInShop();
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#EC6F7A] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#D8515F] cursor-pointer"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <span>Dùng ngay</span>
                    </button>
                  </div>
                )}

                {(reward.type === 'expert' || reward.type === 'giftbox' || reward.type === 'merch') && (
                  <div className="mt-3 border-t border-[#F0EAE0] pt-3">
                    {reward.bookingInfo ? (
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-[#3E5535]">
                        <Check className="h-4 w-4 text-[#4C7A3D]" />
                        <span>Đã đăng ký nhận/đặt lịch: {reward.bookingInfo}</span>
                      </div>
                    ) : bookingId === reward.id ? (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (!contactInput.trim()) return;
                          onBookExpert(reward.id, contactInput.trim());
                          setBookingId(null);
                          setContactInput('');
                        }}
                        className="flex flex-wrap items-center gap-2"
                      >
                        <input
                          type="text"
                          required
                          value={contactInput}
                          onChange={(e) => setContactInput(e.target.value)}
                          placeholder={
                            reward.type === 'expert'
                              ? 'Nhập SĐT hoặc Zalo để đặt lịch 15 phút...'
                              : 'Nhập SĐT & địa chỉ nhận quà...'
                          }
                          className="flex-1 min-w-[200px] rounded-xl border border-[#DDD6C7] bg-[#FBF9F2] px-3 py-1.5 text-xs text-[#2E4228] focus:border-[#EC6F7A] focus:outline-none"
                        />
                        <button
                          type="submit"
                          className="rounded-xl bg-[#2E4228] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#3E5535] cursor-pointer"
                        >
                          Xác nhận
                        </button>
                      </form>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setBookingId(reward.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8E7349] hover:text-[#EC6F7A] cursor-pointer"
                      >
                        <Calendar className="h-3.5 w-3.5" />
                        <span>
                          {reward.type === 'expert'
                            ? 'Đặt lịch tư vấn 1:1 cùng chuyên gia →'
                            : 'Điền thông tin nhận quà →'}
                        </span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
