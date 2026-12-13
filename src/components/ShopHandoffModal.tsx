import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Percent,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import { formatVnd, LOTUS_PRODUCTS, SKIN_PROFILES } from '../data/exhibitionData';
import type { SkinTypeId } from '../types';

interface ShopHandoffModalProps {
  isOpen: boolean;
  selectedSkin: SkinTypeId;
  hasVoucher30: boolean;
  onClaimWelcomeVoucher: () => void;
  onClose: () => void;
}

export function ShopHandoffModal({
  isOpen,
  selectedSkin,
  hasVoucher30,
  onClaimWelcomeVoucher,
  onClose,
}: ShopHandoffModalProps) {
  const [selectedProductId, setSelectedProductId] = useState(LOTUS_PRODUCTS[0].id);
  const [copiedCode, setCopiedCode] = useState(false);
  const [orderedProduct, setOrderedProduct] = useState<string | null>(null);

  if (!isOpen) return null;

  const skinProfile = SKIN_PROFILES.find((s) => s.id === selectedSkin) ?? SKIN_PROFILES[3];
  const activeProduct =
    LOTUS_PRODUCTS.find((p) => p.id === selectedProductId) ?? LOTUS_PRODUCTS[0];
  const discountRate = hasVoucher30 ? 0.3 : 0;
  const finalPrice = Math.round(activeProduct.originalPrice * (1 - discountRate));

  const handleCopyCode = () => {
    navigator.clipboard?.writeText('CHAMSEN30').catch(() => {});
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="shop-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E4228]/45 p-4 backdrop-blur-sm"
    >
      <div className="relative flex max-h-[90vh] w-full max-w-[780px] flex-col overflow-hidden rounded-3xl border border-[#E5D7C6] bg-[#FFF8F2] shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng cửa hàng"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#E5D7C6] bg-white text-[#5B6E54] hover:text-[#2E4228] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className="border-b border-[#EAE0D0] bg-[#FBF9F2] px-6 py-5">
          <div className="flex items-center gap-2 text-xs font-bold text-[#8E7349]">
            <ShoppingBag className="h-4 w-4 text-[#EC6F7A]" />
            <span>BƯỚC 04 · CHỐT ĐƠN DỊU LÀNH TRÊN TIKTOK SHOP / COCOON OFFICIAL</span>
          </div>
          <h2 id="shop-modal-title" className="mt-1 font-display text-xl font-extrabold text-[#2E4228] sm:text-2xl">
            Bộ Sản Phẩm Sen Hậu Giang
          </h2>
          <p className="mt-1 text-xs text-[#5B6E54]">
            Phù hợp cho hồ sơ làn da của bạn: <strong className="text-[#2E4228]">{skinProfile.label}</strong> ·{' '}
            {skinProfile.concernSummary}
          </p>
        </div>

        {/* Content */}
        <div className="flex-1 space-y-5 overflow-y-auto p-6">
          {/* Voucher 30% Banner */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#ECC5C9] bg-gradient-to-r from-[#FFF0F2] to-[#FFF9EE] p-4">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EC6F7A] text-white">
                <Percent className="h-5 w-5" />
              </div>
              <div>
                <div className="font-display text-sm font-extrabold text-[#2E4228]">
                  {hasVoucher30
                    ? 'Đã áp dụng Voucher 30% Đơn Đầu Tiên!'
                    : 'Nhận ngay Voucher 30% Đơn Đầu Tiên (Hiệu lực 7 ngày)'}
                </div>
                <p className="mt-0.5 text-xs text-[#5B6E54]">
                  {hasVoucher30
                    ? 'Mã giảm giá CHAMSEN30 đã được kích hoạt tự động cho sản phẩm bên dưới.'
                    : 'Bấm nhận mã ưu đãi trải nghiệm Sữa Rửa Mặt Sen Hậu Giang 140ml ngay bây giờ.'}
                </p>
              </div>
            </div>

            {hasVoucher30 ? (
              <div className="flex items-center gap-2">
                <code className="rounded-lg border border-[#ECC5C9] bg-white px-3 py-1.5 font-mono text-xs font-bold text-[#D8515F]">
                  CHAMSEN30
                </code>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-[#2E4228] border border-[#DDD6C7] hover:border-[#EC6F7A] cursor-pointer"
                >
                  {copiedCode ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#4C7A3D]" />
                      <span>Đã chép</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Chép mã</span>
                    </>
                  )}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={onClaimWelcomeVoucher}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#EC6F7A] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#D8515F] cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Nhận Voucher 30%</span>
              </button>
            )}
          </div>

          {/* Product Selector Cards */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {LOTUS_PRODUCTS.map((prod) => {
              const isSelected = prod.id === activeProduct.id;
              const discounted = Math.round(prod.originalPrice * (1 - discountRate));
              return (
                <button
                  key={prod.id}
                  type="button"
                  onClick={() => {
                    setSelectedProductId(prod.id);
                    setOrderedProduct(null);
                  }}
                  className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#EC6F7A] bg-white shadow-sm ring-1 ring-[#EC6F7A]/40'
                      : 'border-[#E5DEC9] bg-[#FCF9F2] hover:border-[#CBBCA2] hover:bg-white'
                  }`}
                >
                  <div>
                    <div className="text-[11px] font-bold text-[#8E7349]">{prod.volume}</div>
                    <h3 className="mt-1 font-display text-sm font-extrabold text-[#2E4228]">
                      {prod.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#5B6E54]">{prod.subtitle}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#F0EAE0]">
                    {hasVoucher30 ? (
                      <div className="flex items-baseline gap-2">
                        <span className="font-display text-base font-extrabold text-[#D8515F] tabular-nums">
                          {formatVnd(discounted)}
                        </span>
                        <span className="text-xs text-[#8E9683] line-through tabular-nums">
                          {formatVnd(prod.originalPrice)}
                        </span>
                      </div>
                    ) : (
                      <span className="font-display text-base font-extrabold text-[#2E4228] tabular-nums">
                        {formatVnd(prod.originalPrice)}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Product Handoff Box */}
          <div className="rounded-2xl border border-[#E5DEC9] bg-white p-5">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-[#4C7A3D]">
                  <ShieldCheck className="h-4 w-4" />
                  <span>An toàn kiểm nghiệm cho {skinProfile.label} · 100% Thuần chay</span>
                </div>
                <h3 className="mt-1 font-display text-lg font-extrabold text-[#2E4228]">
                  {activeProduct.name} — {activeProduct.volume}
                </h3>
                <div className="mt-1.5 flex flex-wrap gap-x-2 text-xs text-[#5B6E54]">
                  {activeProduct.highlights.map((hl, i) => (
                    <span key={hl}>
                      {i > 0 && '· '}
                      {hl}
                    </span>
                  ))}
                </div>
              </div>

              <div className="shrink-0 text-left sm:text-right">
                <div className="text-xs text-[#5B6E54]">Giá sau ưu đãi</div>
                <div className="font-display text-2xl font-extrabold text-[#D8515F] tabular-nums">
                  {formatVnd(finalPrice)}
                </div>
              </div>
            </div>

            {orderedProduct === activeProduct.id ? (
              <div className="mt-4 rounded-xl border border-[#C9D6C2] bg-[#EAF2E5] p-3.5 text-xs font-semibold text-[#2E4228]">
                ✓ Đã lưu đơn trải nghiệm {activeProduct.name} ({activeProduct.volume}) với giá{' '}
                <span className="tabular-nums">{formatVnd(finalPrice)}</span>! Mã{' '}
                <code className="font-mono font-bold">CHAMSEN30</code> đã sẵn sàng khi thanh toán trên TikTok Shop.
              </div>
            ) : (
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setOrderedProduct(activeProduct.id)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#EE7B85] to-[#E25A67] px-6 py-3 text-sm font-extrabold text-white shadow-sm ring-1 ring-[#E6C486] hover:opacity-95 cursor-pointer sm:flex-none"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>Đặt Mua Ngay ({formatVnd(finalPrice)})</span>
                </button>

                <a
                  href={activeProduct.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD6C7] bg-[#FBF9F2] px-5 py-3 text-xs font-bold text-[#2E4228] hover:border-[#8E7349]"
                >
                  <span>Mở TikTok Shop Cocoon</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
