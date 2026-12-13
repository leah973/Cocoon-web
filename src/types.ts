export type SkinTypeId = 'kho' | 'dau' | 'hon_hop' | 'nhay_cam';

export type StationId = 'map' | 'gacha' | 'wheel' | 'scholar';

export interface SkinProfileOption {
  id: SkinTypeId;
  label: string;
  shortDesc: string;
  concernSummary: string;
}

export interface GachaFact {
  id: number;
  code: string;
  title: string;
  badges: string[];
  description: string;
  reviewsBySkin: Record<
    SkinTypeId,
    {
      author: string;
      skinTag: string;
      quote: string;
      rating: number;
    }
  >;
}

export interface WheelSegment {
  id: string;
  label: string;
  shortLines: [string, string];
  iconType: 'expert' | 'voucher' | 'clover' | 'giftbox' | 'tote';
  color: string;
  textColor: string;
  prizeType: 'expert' | 'voucher30' | 'luck' | 'giftbox' | 'merch';
  prizeTitle: string;
  prizeDetail: string;
  voucherCode?: string;
}

export interface RewardItem {
  id: string;
  type: 'expert' | 'voucher30' | 'giftbox' | 'merch';
  title: string;
  detail: string;
  code?: string;
  claimedAt: string;
  redeemed?: boolean;
  bookingInfo?: string;
}

export interface RoutineStep {
  stepName: string;
  benefit: string;
}

export interface ConsultMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  adviceTip?: string;
  routine?: RoutineStep[];
}

export interface LotusProduct {
  id: string;
  name: string;
  volume: string;
  originalPrice: number;
  subtitle: string;
  bestFor: SkinTypeId[];
  highlights: string[];
  tiktokUrl: string;
}
