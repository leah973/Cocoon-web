import { useEffect, useState } from 'react';
import { GachaStation } from './components/GachaStation';
import { IslandMapView } from './components/IslandMapView';
import { JourneyHelpModal } from './components/JourneyHelpModal';
import { MyGiftsModal } from './components/MyGiftsModal';
import { ScholarStation } from './components/ScholarStation';
import { ShopHandoffModal } from './components/ShopHandoffModal';
import { SkinProfileModal } from './components/SkinProfileModal';
import { TopNav } from './components/TopNav';
import { WheelStation } from './components/WheelStation';
import { GACHA_FACTS } from './data/exhibitionData';
import type { RewardItem, SkinTypeId, StationId, WheelSegment } from './types';
import { soundFx } from './utils/soundFx';

interface PersistedExhibitionState {
  selectedSkin: SkinTypeId | null;
  checkedInDays: number;
  lastCheckInDate: string | null;
  spinsLeft: number;
  unlockedFactIds: number[];
  activeFactId: number;
  gachaRewardClaimed: boolean;
  hasSpunWheel: boolean;
  rewards: RewardItem[];
}

const STORAGE_KEY = 'cocoon_cham_sen_hau_giang_v1';

const DEFAULT_STATE: PersistedExhibitionState = {
  selectedSkin: null,
  checkedInDays: 3,
  lastCheckInDate: null,
  spinsLeft: 1,
  unlockedFactIds: [3],
  activeFactId: 3,
  gachaRewardClaimed: false,
  hasSpunWheel: false,
  rewards: [],
};

function getTodayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function loadState(): PersistedExhibitionState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedExhibitionState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      unlockedFactIds:
        Array.isArray(parsed.unlockedFactIds) && parsed.unlockedFactIds.length > 0
          ? parsed.unlockedFactIds
          : DEFAULT_STATE.unlockedFactIds,
      rewards: Array.isArray(parsed.rewards) ? parsed.rewards : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export default function App() {
  const [state, setState] = useState<PersistedExhibitionState>(() => loadState());
  const [activeStation, setActiveStation] = useState<StationId>('map');
  const [pendingStation, setPendingStation] = useState<StationId | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const [isSkinModalOpen, setIsSkinModalOpen] = useState(false);
  const [isGiftsModalOpen, setIsGiftsModalOpen] = useState(false);
  const [isShopModalOpen, setIsShopModalOpen] = useState(false);
  const [isHelpModalOpen, setIsHelpModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota issues
    }
  }, [state]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const todayKey = getTodayKey();
  const checkedInToday = state.lastCheckInDate === todayKey;

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundFx.setEnabled(next);
    if (next) soundFx.playChime(660, 0.14);
  };

  const handleCheckIn = () => {
    if (checkedInToday) return;
    soundFx.playCelebrate();
    setState((prev) => ({
      ...prev,
      checkedInDays: Math.min(6, prev.checkedInDays + 1),
      lastCheckInDate: todayKey,
      spinsLeft: Math.min(2, prev.spinsLeft + 1),
    }));
    showToast('Điểm danh thành công! Bạn nhận được +1 Lượt Quay May Mắn.');
  };

  const handleNavigateStation = (station: StationId) => {
    soundFx.playChime(540, 0.12);
    if (station !== 'map' && !state.selectedSkin) {
      setPendingStation(station);
      setIsSkinModalOpen(true);
      return;
    }
    setActiveStation(station);
  };

  const handleStartExperience = () => {
    soundFx.playChime(600, 0.14);
    if (!state.selectedSkin) {
      setPendingStation('gacha');
      setIsSkinModalOpen(true);
    } else {
      setActiveStation('gacha');
    }
  };

  const handleConfirmSkin = (skin: SkinTypeId) => {
    soundFx.playCelebrate();
    setState((prev) => ({
      ...prev,
      selectedSkin: skin,
    }));
    setIsSkinModalOpen(false);
    if (pendingStation) {
      setActiveStation(pendingStation);
      setPendingStation(null);
    }
    showToast('Đã cập nhật hồ sơ làn da! Nội dung đã được cá nhân hóa cho bạn.');
  };

  const handleSpinGacha = (): number => {
    const locked = GACHA_FACTS.filter((f) => !state.unlockedFactIds.includes(f.id));
    const pool = locked.length > 0 ? locked : GACHA_FACTS.filter((f) => f.id !== state.activeFactId);
    const chosen = pool[Math.floor(Math.random() * pool.length)] ?? GACHA_FACTS[0];

    soundFx.playCelebrate();
    setState((prev) => {
      const nextUnlocked = prev.unlockedFactIds.includes(chosen.id)
        ? prev.unlockedFactIds
        : [...prev.unlockedFactIds, chosen.id];
      const shouldGrantSpin = !prev.gachaRewardClaimed;
      return {
        ...prev,
        unlockedFactIds: nextUnlocked,
        activeFactId: chosen.id,
        gachaRewardClaimed: true,
        spinsLeft: shouldGrantSpin ? Math.min(2, prev.spinsLeft + 1) : prev.spinsLeft,
      };
    });

    if (!state.gachaRewardClaimed) {
      showToast('Đã mở sự thật mới & nhận +1 Lượt Quay Vòng Quay May Mắn!');
    }
    return chosen.id;
  };

  const handleWheelSpinComplete = (segment: WheelSegment) => {
    if (segment.prizeType !== 'luck') {
      soundFx.playCelebrate();
    } else {
      soundFx.playChime(440, 0.2);
    }

    const nowTime = new Date().toLocaleTimeString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
    });

    setState((prev) => {
      const nextRewards =
        segment.prizeType === 'luck'
          ? prev.rewards
          : [
              {
                id: `rew-${Date.now()}`,
                type: segment.prizeType,
                title: segment.prizeTitle,
                detail: segment.prizeDetail,
                code: segment.voucherCode,
                claimedAt: nowTime,
              },
              ...prev.rewards,
            ];

      return {
        ...prev,
        spinsLeft: Math.max(0, prev.spinsLeft - 1),
        hasSpunWheel: true,
        rewards: nextRewards,
      };
    });
  };

  const handleClaimWelcomeVoucher = () => {
    const alreadyHas = state.rewards.some((r) => r.type === 'voucher30');
    if (alreadyHas) return;
    soundFx.playCelebrate();
    const nowTime = new Date().toLocaleTimeString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
    });
    setState((prev) => ({
      ...prev,
      rewards: [
        {
          id: `rew-welcome-${Date.now()}`,
          type: 'voucher30',
          title: 'Voucher 30% Đơn Đầu Tiên',
          detail: 'Ưu đãi độc quyền mua Sữa Rửa Mặt Sen Hậu Giang 140ml (Hiệu lực 7 ngày).',
          code: 'CHAMSEN30',
          claimedAt: nowTime,
        },
        ...prev.rewards,
      ],
    }));
    showToast('Đã lưu Voucher 30% (CHAMSEN30) vào Quà Của Tôi!');
  };

  const handleBookExpert = (rewardId: string, contactInfo: string) => {
    soundFx.playChime(660, 0.16);
    setState((prev) => ({
      ...prev,
      rewards: prev.rewards.map((r) =>
        r.id === rewardId ? { ...r, bookingInfo: contactInfo } : r
      ),
    }));
    showToast('Đã ghi nhận thông tin nhận quà / lịch tư vấn của bạn!');
  };

  const effectiveSkin: SkinTypeId = state.selectedSkin ?? 'nhay_cam';
  const hasVoucher30 = state.rewards.some((r) => r.type === 'voucher30');

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-[#F5F3EA] via-[#EEF3EC] to-[#E3ECE3] text-[#2E4228]">
      <TopNav
        activeStation={activeStation}
        onNavigate={handleNavigateStation}
        onOpenShop={() => setIsShopModalOpen(true)}
      />

      {activeStation === 'map' && (
        <IslandMapView
          selectedSkin={state.selectedSkin}
          checkedInDays={state.checkedInDays}
          checkedInToday={checkedInToday}
          spinsLeft={state.spinsLeft}
          unlockedFactsCount={state.unlockedFactIds.length}
          rewardsCount={state.rewards.length}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          onCheckIn={handleCheckIn}
          onOpenSkinModal={() => {
            setPendingStation(null);
            setIsSkinModalOpen(true);
          }}
          onSelectStation={handleNavigateStation}
          onStartExperience={handleStartExperience}
          onOpenGifts={() => setIsGiftsModalOpen(true)}
          onOpenHelp={() => setIsHelpModalOpen(true)}
        />
      )}

      {activeStation === 'gacha' && (
        <GachaStation
          selectedSkin={effectiveSkin}
          unlockedFactIds={state.unlockedFactIds}
          activeFactId={state.activeFactId}
          gachaRewardClaimed={state.gachaRewardClaimed}
          checkedInToday={checkedInToday}
          onBackToMap={() => setActiveStation('map')}
          onChangeSkin={() => {
            setPendingStation(null);
            setIsSkinModalOpen(true);
          }}
          onCheckIn={handleCheckIn}
          onSpinGacha={handleSpinGacha}
          onSelectFactId={(id) => setState((prev) => ({ ...prev, activeFactId: id }))}
          onGoToWheel={() => setActiveStation('wheel')}
        />
      )}

      {activeStation === 'wheel' && (
        <WheelStation
          spinsLeft={state.spinsLeft}
          checkedInToday={checkedInToday}
          gachaRewardClaimed={state.gachaRewardClaimed}
          onBackToMap={() => setActiveStation('map')}
          onCheckIn={handleCheckIn}
          onGoToGacha={() => setActiveStation('gacha')}
          onSpinComplete={handleWheelSpinComplete}
          onOpenGifts={() => setIsGiftsModalOpen(true)}
          onOpenShop={() => setIsShopModalOpen(true)}
        />
      )}

      {activeStation === 'scholar' && (
        <ScholarStation
          selectedSkin={effectiveSkin}
          checkedInToday={checkedInToday}
          onBackToMap={() => setActiveStation('map')}
          onChangeSkin={() => {
            setPendingStation(null);
            setIsSkinModalOpen(true);
          }}
          onCheckIn={handleCheckIn}
          onOpenShop={() => setIsShopModalOpen(true)}
        />
      )}

      {/* Interactive Modals */}
      <SkinProfileModal
        isOpen={isSkinModalOpen}
        currentSkin={state.selectedSkin}
        onConfirm={handleConfirmSkin}
        onClose={() => {
          setIsSkinModalOpen(false);
          setPendingStation(null);
        }}
      />

      <MyGiftsModal
        isOpen={isGiftsModalOpen}
        rewards={state.rewards}
        onClose={() => setIsGiftsModalOpen(false)}
        onUseVoucherInShop={() => setIsShopModalOpen(true)}
        onBookExpert={handleBookExpert}
        onGoToWheel={() => handleNavigateStation('wheel')}
      />

      <ShopHandoffModal
        isOpen={isShopModalOpen}
        selectedSkin={effectiveSkin}
        hasVoucher30={hasVoucher30}
        onClaimWelcomeVoucher={handleClaimWelcomeVoucher}
        onClose={() => setIsShopModalOpen(false)}
      />

      <JourneyHelpModal
        isOpen={isHelpModalOpen}
        selectedSkin={state.selectedSkin}
        unlockedFactsCount={state.unlockedFactIds.length}
        hasSpunWheel={state.hasSpunWheel}
        hasVoucher30={hasVoucher30}
        onNavigateStation={handleNavigateStation}
        onOpenSkinModal={() => setIsSkinModalOpen(true)}
        onOpenShop={() => setIsShopModalOpen(true)}
        onClose={() => setIsHelpModalOpen(false)}
      />

      {/* Live Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full border border-[#E6C486] bg-[#2E4228] px-5 py-2.5 text-xs font-semibold text-white shadow-lg"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
