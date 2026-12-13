import { ShoppingCart } from 'lucide-react';
import type { StationId } from '../types';

interface TopNavProps {
  activeStation: StationId;
  onNavigate: (station: StationId) => void;
  onOpenShop: () => void;
}

const NAV_ITEMS: { id: StationId; label: string }[] = [
  { id: 'map', label: 'Trang chủ' },
  { id: 'gacha', label: 'Trạm Gacha' },
  { id: 'wheel', label: 'Vòng Quay' },
  { id: 'scholar', label: 'Hỏi Đáp AI' },
];

export function TopNav({ activeStation, onNavigate, onOpenShop }: TopNavProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#DDD6C7] bg-[#FBF9F2]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-4 py-3 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Title */}
        <button
          type="button"
          onClick={() => onNavigate('map')}
          className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EC6F7A] rounded-lg px-1 py-0.5 cursor-pointer"
        >
          <span className="font-display text-lg font-extrabold tracking-tight text-[#8E7349]">
            the cocoon
          </span>
          <span className="text-[#C8BEA8]" aria-hidden="true">
            |
          </span>
          <span className="font-display text-sm font-bold tracking-wide text-[#2E4228]">
            CHẠM SEN HẬU GIANG
          </span>
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Điều hướng triển lãm" className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeStation === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`whitespace-nowrap shrink-0 text-sm font-medium transition-colors cursor-pointer pb-0.5 border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EC6F7A] rounded-sm ${
                  isActive
                    ? 'border-[#EC6F7A] text-[#2E4228] font-semibold'
                    : 'border-transparent text-[#5B6E54] hover:text-[#2E4228] hover:border-[#C8BEA8]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenShop}
            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-full bg-gradient-to-r from-[#EE7B85] to-[#E25A67] px-5 py-2.5 text-xs font-bold tracking-wide text-white shadow-sm ring-1 ring-[#E6C486] transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E4228]"
          >
            <ShoppingCart className="h-4 w-4 shrink-0" />
            <span>MUA SẢN PHẨM</span>
          </button>
        </div>
      </div>

      {/* Compact mobile nav bar */}
      <nav
        aria-label="Điều hướng di động"
        className="flex md:hidden items-center justify-around border-t border-[#E8E2D4] bg-[#FBF9F2] px-2 py-2"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeStation === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#EAE4D4] text-[#2E4228] font-semibold'
                  : 'text-[#5B6E54] hover:text-[#2E4228]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
