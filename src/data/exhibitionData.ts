import type {
  GachaFact,
  LotusProduct,
  RoutineStep,
  SkinProfileOption,
  SkinTypeId,
  WheelSegment,
} from '../types';

export const SKIN_PROFILES: SkinProfileOption[] = [
  {
    id: 'kho',
    label: 'Da khô',
    shortDesc: 'Thiếu ẩm, dễ căng rát sau khi rửa mặt',
    concernSummary: 'Ưu tiên giữ màng ẩm tự nhiên, độ pH 5.5 dịu nhẹ',
  },
  {
    id: 'dau',
    label: 'Da dầu',
    shortDesc: 'Tiết dầu vùng chữ T, dễ bít tắc lỗ chân lông',
    concernSummary: 'Làm sạch sâu dịu êm không gây khô căng phản ứng',
  },
  {
    id: 'hon_hop',
    label: 'Da hỗn hợp',
    shortDesc: 'Vùng chữ T nhiều dầu, hai bên má dễ khô',
    concernSummary: 'Cân bằng độ ẩm đa vùng, làm sạch không sulfate',
  },
  {
    id: 'nhay_cam',
    label: 'Da nhạy cảm',
    shortDesc: 'Mỏng yếu, dễ mẩn đỏ hoặc châm chích',
    concernSummary: 'Làm dịu tức thì với Sen Hậu Giang & Madecassoside',
  },
];

export const GACHA_FACTS: GachaFact[] = [
  {
    id: 1,
    code: '#01 / 07',
    title: 'Chiết xuất Sen Hậu Giang • Thuần khiết vùng đất chín rồng',
    badges: ['Giàu Flavonoid', 'Chống oxy hóa', 'Làm dịu da'],
    description:
      'Những búp sen hồng tuyển chọn từ vùng trồng sinh thái Hậu Giang chứa hàm lượng Flavonoid và Polyphenol tự nhiên cao, giúp làm dịu làn da đang kích ứng và bảo vệ da trước tác nhân môi trường.',
    reviewsBySkin: {
      nhay_cam: {
        author: 'Bạn Thảo Vy (22 tuổi · Thiết kế)',
        skinTag: 'Da nhạy cảm · Dễ mẩn đỏ',
        quote:
          'Da mình vừa treatment xong rất dễ đỏ rát, dùng Sữa Rửa Mặt Sen Hậu Giang rửa xong da mát dịu hẳn, không hề châm chích.',
        rating: 5,
      },
      kho: {
        author: 'Bạn Minh Anh (24 tuổi · Nhân viên văn phòng)',
        skinTag: 'Da khô · Ngồi điều hòa nhiều',
        quote:
          'Rửa xong da vẫn giữ được độ ẩm mềm mịn chứ không bị căng kít như mấy loại tạo bọt mạnh trước đây.',
        rating: 5,
      },
      dau: {
        author: 'Bạn Gia Huy (21 tuổi · Sinh viên)',
        skinTag: 'Da dầu · Dễ lên mụn ẩn',
        quote:
          'Bọt mịn dễ chịu, rửa sạch dầu thừa vùng mũi mà da không bị khô nên buổi trưa cũng đỡ đổ dầu hơn hẳn.',
        rating: 5,
      },
      hon_hop: {
        author: 'Bạn Ngọc Hân (23 tuổi · Marketing)',
        skinTag: 'Da hỗn hợp thiên dầu',
        quote:
          'Vùng chữ T sạch thoáng nhưng hai bên má vẫn êm ái, cân bằng rất ổn cho routine sáng và tối.',
        rating: 5,
      },
    },
  },
  {
    id: 2,
    code: '#02 / 07',
    title: 'Độ pH 5.5 lý tưởng • Bảo toàn màng axit tự nhiên',
    badges: ['Độ pH 5.5', 'Không khô căng', 'Êm dịu hàng ngày'],
    description:
      'Độ pH 5.5 tương thích hoàn hảo với màng ẩm sinh lý của làn da khỏe mạnh, giúp làm sạch bụi mịn và dầu thừa nhưng vẫn giữ nguyên lớp lipid bảo vệ tự nhiên.',
    reviewsBySkin: {
      nhay_cam: {
        author: 'Bạn Lan Phương (20 tuổi · Sinh viên)',
        skinTag: 'Da nhạy cảm · Mỏng yếu',
        quote:
          'Từ ngày đổi qua sữa rửa mặt pH 5.5 của Cocoon, hai bên cánh mũi mình hết hẳn tình trạng bong tróc và đỏ ửng.',
        rating: 5,
      },
      kho: {
        author: 'Bạn Bảo Trâm (26 tuổi · Giáo viên)',
        skinTag: 'Da khô · Nhạy cảm thời tiết',
        quote:
          'Sáng dậy rửa mặt bằng Sen Hậu Giang thấy da ẩm mượt tức thì, thoa toner lên thấm rất nhanh.',
        rating: 5,
      },
      dau: {
        author: 'Bạn Quốc Khánh (22 tuổi · IT)',
        skinTag: 'Da dầu · Thiếu nước',
        quote:
          'Trước mình hay dùng sữa rửa mặt pH cao nên càng rửa càng đổ dầu. Dùng em pH 5.5 này da dịu và ít bóng nhờn hẳn.',
        rating: 5,
      },
      hon_hop: {
        author: 'Bạn Thanh Trúc (25 tuổi · Kế toán)',
        skinTag: 'Da hỗn hợp · Dễ kích ứng',
        quote:
          'Độ pH chuẩn nên vùng má khô không bị rát mà vùng trán vẫn sạch nhẹ tênh.',
        rating: 5,
      },
    },
  },
  {
    id: 3,
    code: '#03 / 07',
    title: 'Chiết xuất Sen Hậu Giang • Madecassoside & Vitamin B5',
    badges: ['Làm dịu tức thì', 'Độ pH 5.5 lý tưởng', '0% Cồn · 0% Sulfate'],
    description:
      'Chiết xuất từ ngó sen Hậu Giang kết hợp Vitamin B5 và Madecassoside giúp làm sạch dịu nhẹ, bảo vệ hàng rào tự nhiên, không gây khô căng cho da nhạy cảm và da sau treatment.',
    reviewsBySkin: {
      nhay_cam: {
        author: 'Bạn Linh (20 tuổi - Sinh viên)',
        skinTag: 'Da nhạy cảm · Da mỏng yếu',
        quote:
          'Da mình siêu nhạy cảm dễ đỏ, dùng em này bọt mịn rửa xong êm dịu cực kỳ, không hề khô căng, giá học sinh 140ml dùng siêu hời!',
        rating: 5,
      },
      kho: {
        author: 'Bạn Quỳnh Như (23 tuổi · Biên tập viên)',
        skinTag: 'Da khô · Thiếu ẩm',
        quote:
          'Vitamin B5 kết hợp sen làm da ẩm mượt rõ rệt sau khi rửa, không còn cảm giác căng rát khó chịu.',
        rating: 5,
      },
      dau: {
        author: 'Bạn Hoàng Nam (21 tuổi · Sinh viên)',
        skinTag: 'Da dầu mụn · Nhạy cảm',
        quote:
          'Mình đang dùng BHA nên cần sữa rửa mặt cực lành. Bộ đôi B5 và Madecassoside làm dịu mấy nốt mụn đỏ rất tốt.',
        rating: 5,
      },
      hon_hop: {
        author: 'Bạn Thùy Dương (24 tuổi · Thiết kế)',
        skinTag: 'Da hỗn hợp · Sau peel nhẹ',
        quote:
          'Chất gel trong tạo bọt êm, không mùi nồng hóa học, rửa xong da mềm mịn và dịu hẳn vết đỏ.',
        rating: 5,
      },
    },
  },
  {
    id: 4,
    code: '#04 / 07',
    title: 'Công thức 5 KHÔNG • An toàn chuẩn thuần chay',
    badges: ['0% Sulfate', '0% Cồn', '0% Paraben', 'Thuần chay 100%'],
    description:
      'Loại bỏ hoàn toàn chất tẩy rửa gốc Sulfate mạnh, cồn khô, paraben, dầu khoáng và hương liệu tổng hợp gây kích ứng — chỉ giữ lại những hoạt chất thực vật dịu lành nhất.',
    reviewsBySkin: {
      nhay_cam: {
        author: 'Bạn Mai Chi (27 tuổi · Dược sĩ)',
        skinTag: 'Da nhạy cảm · Kén bảng thành phần',
        quote:
          'Mình soi kỹ bảng thành phần không sulfate, không cồn mới dám mua. Dùng hết 1 chai 140ml cực kỳ ưng ý.',
        rating: 5,
      },
      kho: {
        author: 'Bạn Yến Nhi (25 tuổi · HR)',
        skinTag: 'Da khô · Dễ dị ứng hương liệu',
        quote:
          'Mùi sen nhẹ tự nhiên rất thư giãn, không bị hắc, rửa xong da mềm và dễ chịu suốt cả ngày.',
        rating: 5,
      },
      dau: {
        author: 'Bạn Tuấn Kiệt (23 tuổi · Designer)',
        skinTag: 'Da dầu · Mụn viêm',
        quote:
          'Không sulfate giúp nốt mụn viêm không bị xót khi rửa mặt, da vẫn sạch thoáng tự nhiên.',
        rating: 5,
      },
      hon_hop: {
        author: 'Bạn Khánh Linh (21 tuổi · Sinh viên)',
        skinTag: 'Da hỗn hợp · Yêu thích mỹ phẩm xanh',
        quote:
          'Sản phẩm thuần chay Việt Nam mà chất lượng êm dịu không thua hàng ngoại, chai 140ml mang đi học hay du lịch đều tiện.',
        rating: 5,
      },
    },
  },
  {
    id: 5,
    code: '#05 / 07',
    title: 'Beta-Glucan & Betaine • Cấp ẩm kép ngay khi rửa mặt',
    badges: ['Beta-Glucan', 'Betaine từ củ cải', 'Giữ nước biểu bì'],
    description:
      'Hoạt chất dưỡng ẩm sinh học Beta-Glucan kết hợp Betaine giúp giữ lại phân tử nước trên bề mặt biểu bì, ngăn ngừa hiện tượng mất nước qua da (TEWL) trong lúc làm sạch.',
    reviewsBySkin: {
      nhay_cam: {
        author: 'Bạn Mỹ Duyên (22 tuổi · Sinh viên)',
        skinTag: 'Da nhạy cảm · Mất nước',
        quote:
          'Rửa xong sờ lên má thấy mịn màng và có độ đàn hồi tự nhiên, giảm cảm giác châm chích khi trời hanh khô.',
        rating: 5,
      },
      kho: {
        author: 'Bạn Hồng Ngọc (28 tuổi · Kiến trúc sư)',
        skinTag: 'Da khô · Thiếu nước trầm trọng',
        quote:
          'Mùa lạnh rửa mặt thường hay bị mốc phấn khi trang điểm, từ khi dùng Sen Hậu Giang lớp nền mịn hơn hẳn.',
        rating: 5,
      },
      dau: {
        author: 'Bạn Đức Anh (20 tuổi · Sinh viên)',
        skinTag: 'Da dầu thiếu nước',
        quote:
          'Da dầu nhưng thiếu ẩm bên trong, dùng loại này vừa sạch dầu thừa vừa giữ ẩm vừa đủ nên mặt không bị sạm.',
        rating: 5,
      },
      hon_hop: {
        author: 'Bạn Phương Anh (24 tuổi · Truyền thông)',
        skinTag: 'Da hỗn hợp thiên khô',
        quote:
          'Không cần vội vàng chạy đi bôi kem ngay sau khi lau mặt vì da vẫn rất ẩm êm.',
        rating: 5,
      },
    },
  },
  {
    id: 6,
    code: '#06 / 07',
    title: 'Sodium Cocoyl Glycinate • Hệ làm sạch từ axit amin',
    badges: ['Amino Acid', 'Bọt mịn như mây', 'Giảm ma sát da'],
    description:
      'Sử dụng chất hoạt động bề mặt dịu nhẹ có nguồn gốc từ axit amin và dừa, tạo lớp bọt tơi mịn giúp ngón tay lướt êm trên da mà không tạo ma sát cơ học gây tổn thương hàng rào da.',
    reviewsBySkin: {
      nhay_cam: {
        author: 'Bạn Thu Hà (25 tuổi · Content Creator)',
        skinTag: 'Da nhạy cảm · Dễ ửng đỏ khi rửa',
        quote:
          'Bọt mịn tơi nên chỉ cần massage nhẹ 30 giây là sạch kem chống nắng dịu nhẹ rồi, không cần chà xát mạnh.',
        rating: 5,
      },
      kho: {
        author: 'Bạn Kim Ngân (23 tuổi · Sinh viên)',
        skinTag: 'Da khô · Dễ xước da',
        quote:
          'Bọt mềm như bông, rửa xong da sạch mà vẫn mọng nước, rất thích cảm giác thư giãn buổi tối.',
        rating: 5,
      },
      dau: {
        author: 'Bạn Minh Quân (24 tuổi · Sale)',
        skinTag: 'Da dầu · Làm việc ngoài trời',
        quote:
          'Đi đường bụi bẩn về rửa bằng gel sen này thấy sạch nhanh, mát dịu, không bị rít nhờn.',
        rating: 5,
      },
      hon_hop: {
        author: 'Bạn Hải Yến (22 tuổi · Sinh viên)',
        skinTag: 'Da hỗn hợp · Dùng hàng ngày',
        quote:
          'Một lần nhấn nhẹ là đủ bọt mịn cho cả mặt, chai 140ml dùng gần 3 tháng mới hết.',
        rating: 5,
      },
    },
  },
  {
    id: 7,
    code: '#07 / 07',
    title: 'An toàn cho làn da sau Treatment & Mẹ bầu',
    badges: ['Phục hồi sau peel', 'Không kích ứng', 'Được kiểm nghiệm da liễu'],
    description:
      'Được kiểm nghiệm độ êm dịu trên làn da nhạy cảm, Sữa Rửa Mặt Sen Hậu Giang là bước làm sạch nền tảng lý tưởng cho da đang sử dụng Retinol, AHA/BHA hoặc cần phục hồi dịu lành.',
    reviewsBySkin: {
      nhay_cam: {
        author: 'Bạn Thanh Thảo (26 tuổi · Chuyên viên)',
        skinTag: 'Da nhạy cảm · Đang dùng Retinol',
        quote:
          'Trong giai đoạn mới tập dùng Retinol da hay rát nhẹ, chỉ có em Sen Hậu Giang này giúp mình rửa mặt mà không bị xót.',
        rating: 5,
      },
      kho: {
        author: 'Bạn Ngọc Bích (29 tuổi · Mẹ bỉm)',
        skinTag: 'Da khô · Ưu tiên lành tính',
        quote:
          'Bảng thành phần thuần chay rõ ràng nguồn gốc Hậu Giang nên mình yên tâm dùng suốt thời kỳ mang thai.',
        rating: 5,
      },
      dau: {
        author: 'Bạn Nhật Minh (21 tuổi · Sinh viên)',
        skinTag: 'Da dầu · Đang treatment BHA',
        quote:
          'Kết hợp với routine trị mụn bác sĩ kê rất hợp, giúp da đỡ bong tróc và nhanh phục hồi hơn.',
        rating: 5,
      },
      hon_hop: {
        author: 'Bạn Bảo Ngọc (25 tuổi · Dược mỹ phẩm)',
        skinTag: 'Da hỗn hợp · Sau peel da',
        quote:
          'Sau khi peel 3 ngày đầu mình chỉ dùng nước muối và Sữa Rửa Mặt Sen Hậu Giang, da hồi cực nhanh và êm.',
        rating: 5,
      },
    },
  },
];

export const WHEEL_SEGMENTS: WheelSegment[] = [
  {
    id: 'expert-1',
    label: 'Tư vấn 1-1 Chuyên gia',
    shortLines: ['TƯ VẤN 1-1', 'CHUYÊN GIA'],
    iconType: 'expert',
    color: '#F5E7DB',
    textColor: '#5B3E2B',
    prizeType: 'expert',
    prizeTitle: 'Tư vấn 1-1 cùng Chuyên gia Da liễu',
    prizeDetail: 'Tư vấn routine chăm sóc da chuyên sâu 15 phút, giải đáp thắc mắc riêng tư.',
  },
  {
    id: 'voucher-1',
    label: 'Voucher 30%',
    shortLines: ['VOUCHER', '30%'],
    iconType: 'voucher',
    color: '#D5DEC2',
    textColor: '#2E4228',
    prizeType: 'voucher30',
    prizeTitle: 'Voucher 30% Đơn Đầu Tiên',
    prizeDetail: 'Ưu đãi độc quyền 30% khi mua Sữa Rửa Mặt Sen Hậu Giang 140ml.',
    voucherCode: 'CHAMSEN30',
  },
  {
    id: 'luck-1',
    label: 'Chúc May Mắn Lần Sau',
    shortLines: ['CHÚC MAY MẮN', 'LẦN SAU'],
    iconType: 'clover',
    color: '#F8F4EA',
    textColor: '#3E5535',
    prizeType: 'luck',
    prizeTitle: 'Chúc Bạn May Mắn Lần Sau',
    prizeDetail: 'Đừng buồn nhé! Khám phá Trạm Gacha hoặc Điểm danh ngày mai để nhận thêm lượt quay.',
  },
  {
    id: 'expert-2',
    label: 'Tư vấn 1-1 Chuyên gia',
    shortLines: ['TƯ VẤN 1-1', 'CHUYÊN GIA'],
    iconType: 'expert',
    color: '#F5D5D7',
    textColor: '#6D2C35',
    prizeType: 'expert',
    prizeTitle: 'Tư vấn 1-1 cùng Chuyên gia Da liễu',
    prizeDetail: 'Tư vấn routine chăm sóc da chuyên sâu 15 phút, giải đáp thắc mắc riêng tư.',
  },
  {
    id: 'voucher-2',
    label: '30% Voucher',
    shortLines: ['30%', 'VOUCHER'],
    iconType: 'voucher',
    color: '#EBD9B7',
    textColor: '#5A411B',
    prizeType: 'voucher30',
    prizeTitle: 'Voucher 30% Đơn Đầu Tiên',
    prizeDetail: 'Ưu đãi độc quyền 30% khi mua Sữa Rửa Mặt Sen Hậu Giang 140ml.',
    voucherCode: 'CHAMSEN30',
  },
  {
    id: 'luck-2',
    label: 'Chúc May Mắn Lần Sau',
    shortLines: ['CHÚC MAY MẮN', 'LẦN SAU'],
    iconType: 'clover',
    color: '#F8F4EA',
    textColor: '#3E5535',
    prizeType: 'luck',
    prizeTitle: 'Chúc Bạn May Mắn Lần Sau',
    prizeDetail: 'Đừng buồn nhé! Khám phá Trạm Gacha hoặc Điểm danh ngày mai để nhận thêm lượt quay.',
  },
  {
    id: 'giftbox',
    label: 'Hộp quà Sen Hậu Giang',
    shortLines: ['HỘP QUÀ', 'SEN HẬU GIANG'],
    iconType: 'giftbox',
    color: '#F4C6C8',
    textColor: '#6D2C35',
    prizeType: 'giftbox',
    prizeTitle: 'Hộp Quà Sen Hậu Giang Phiên Bản Triển Lãm',
    prizeDetail: 'Bộ quà tặng độc quyền gồm Sữa rửa mặt 140ml, Băng đô sen & Thiệp thực vật.',
  },
  {
    id: 'tote',
    label: 'Túi Tote / Băng đô',
    shortLines: ['TÚI TOTE /', 'BĂNG ĐÔ'],
    iconType: 'tote',
    color: '#F7EFE1',
    textColor: '#5B3E2B',
    prizeType: 'merch',
    prizeTitle: 'Quà tặng Merch Sen Hậu Giang',
    prizeDetail: 'Túi Tote canvas hoặc Băng đô rửa mặt Sen Hậu Giang xinh xắn.',
  },
];

export const QUICK_PROMPTS_BY_SKIN: Record<SkinTypeId, string[]> = {
  nhay_cam: [
    'Da mẩn đỏ, dễ kích ứng',
    'Da khô ráp, thiếu ẩm',
    'Da sau treatment dùng được không?',
    'Tối giản routine phục hồi',
  ],
  kho: [
    'Rửa mặt xong bị căng rát',
    'Da khô bong tróc vùng má',
    'Cách giữ ẩm khi ngồi điều hòa',
    'Routine cấp ẩm tối giản 3 bước',
  ],
  dau: [
    'Da dầu mụn, nhạy cảm',
    'Cách làm sạch lỗ chân lông dịu nhẹ',
    'Vì sao càng rửa mặt càng đổ dầu?',
    'Routine kiềm dầu không gây khô',
  ],
  hon_hop: [
    'Chữ T dầu nhưng hai má khô',
    'Sữa rửa mặt cân bằng đa vùng',
    'Chăm sóc da hỗn hợp buổi sáng',
    'Tối giản routine phục hồi',
  ],
};

export const DEFAULT_ROUTINE_BY_SKIN: Record<
  SkinTypeId,
  {
    title: string;
    steps: RoutineStep[];
    adviceTip: string;
  }
> = {
  nhay_cam: {
    title: 'ROUTINE DỊU LÀNH CHO DA NHẠY CẢM',
    steps: [
      {
        stepName: 'Sữa Rửa Mặt Sen Hậu Giang (pH 5.5, 0% sulfate)',
        benefit: 'Làm sạch dịu nhẹ, giữ màng ẩm',
      },
      {
        stepName: 'Nước Sen Cấp Ẩm / Serum B5',
        benefit: 'Làm dịu tức thì, giảm đỏ',
      },
      {
        stepName: 'Kem dưỡng phục hồi mỏng nhẹ',
        benefit: 'Khóa ẩm dịu nhẹ, bảo vệ hàng rào da',
      },
    ],
    adviceTip:
      'Da nhạy cảm nên ưu tiên chiết xuất Hoa Sen, Vitamin B5 & Madecassoside. Tránh cọ xát mạnh khi rửa mặt và dùng nước quá nóng.',
  },
  kho: {
    title: 'ROUTINE CẤP ẨM SÂU CHO DA KHÔ',
    steps: [
      {
        stepName: 'Sữa Rửa Mặt Sen Hậu Giang (Beta-Glucan & B5)',
        benefit: 'Làm sạch êm ái, giữ nước biểu bì',
      },
      {
        stepName: 'Nước Sen Hậu Giang Cấp Ẩm',
        benefit: 'Bổ sung độ ẩm kép ngay sau rửa mặt',
      },
      {
        stepName: 'Kem dưỡng ẩm phục hồi hàng rào da',
        benefit: 'Ngăn mất nước suốt 8 giờ',
      },
    ],
    adviceTip:
      'Với da khô, hãy thoa Nước Sen Cấp Ẩm trong vòng 60 giây sau khi thấm khô mặt để khóa trọn phân tử nước trên da.',
  },
  dau: {
    title: 'ROUTINE CÂN BẰNG DẦU ẨM CHO DA DẦU',
    steps: [
      {
        stepName: 'Sữa Rửa Mặt Sen Hậu Giang (Amino Acid dịu nhẹ)',
        benefit: 'Sạch bã nhờn, không khô căng phản ứng',
      },
      {
        stepName: 'Nước Sen Cân Bằng pH 5.5',
        benefit: 'Cấp nước nhẹ, giảm tiết dầu bù trừ',
      },
      {
        stepName: 'Gel dưỡng ẩm thấm nhanh không bí tắc',
        benefit: 'Cân bằng ẩm, giữ lỗ chân lông thông thoáng',
      },
    ],
    adviceTip:
      'Đừng dùng sữa rửa mặt tẩy quá mạnh gây mất cân bằng pH — làm sạch dịu nhẹ ở pH 5.5 sẽ giúp tuyến dầu ổn định tự nhiên hơn.',
  },
  hon_hop: {
    title: 'ROUTINE CÂN BẰNG ĐA VÙNG CHO DA HỖN HỢP',
    steps: [
      {
        stepName: 'Sữa Rửa Mặt Sen Hậu Giang (pH 5.5)',
        benefit: 'Làm sạch vùng chữ T, êm dịu hai bên má',
      },
      {
        stepName: 'Nước Sen Hậu Giang + Tinh chất B5',
        benefit: 'Cân bằng ẩm đồng đều toàn mặt',
      },
      {
        stepName: 'Sữa dưỡng mỏng nhẹ thoáng da',
        benefit: 'Bảo vệ hàng rào ẩm, không gây nặng mặt',
      },
    ],
    adviceTip:
      'Khi rửa mặt, hãy tạo bọt kỹ ở lòng bàn tay rồi massage vùng chữ T khoảng 25 giây trước khi lướt nhẹ sang hai bên má.',
  },
};

export const LOTUS_PRODUCTS: LotusProduct[] = [
  {
    id: 'cleanser-140',
    name: 'Sữa Rửa Mặt Sen Hậu Giang',
    volume: '140ml (Bản trải nghiệm)',
    originalPrice: 195000,
    subtitle: 'pH 5.5 · Chiết xuất Sen Hậu Giang, B5 & Madecassoside',
    bestFor: ['nhay_cam', 'kho', 'dau', 'hon_hop'],
    highlights: ['0% Cồn & Sulfate', 'Làm dịu tức thì', 'An toàn sau treatment'],
    tiktokUrl: 'https://www.tiktok.com/@cocoon.vietnam',
  },
  {
    id: 'cleanser-310',
    name: 'Sữa Rửa Mặt Sen Hậu Giang',
    volume: '310ml (Chai tiết kiệm)',
    originalPrice: 345000,
    subtitle: 'Dung tích lớn dùng hàng ngày cho cả gia đình',
    bestFor: ['nhay_cam', 'hon_hop', 'dau'],
    highlights: ['Tiết kiệm hơn 20%', 'Vòi nhấn tiện lợi', 'Thuần chay 100%'],
    tiktokUrl: 'https://www.tiktok.com/@cocoon.vietnam',
  },
  {
    id: 'toner-140',
    name: 'Nước Sen Hậu Giang Cấp Ẩm & Làm Dịu',
    volume: '140ml',
    originalPrice: 195000,
    subtitle: 'Cân bằng độ ẩm, làm dịu mẩn đỏ ngay sau bước rửa mặt',
    bestFor: ['nhay_cam', 'kho', 'hon_hop'],
    highlights: ['Beta-Glucan & B5', 'Không hương liệu', 'Thẩm thấu nhanh'],
    tiktokUrl: 'https://www.tiktok.com/@cocoon.vietnam',
  },
];

export function formatVnd(amount: number): string {
  return `${amount.toLocaleString('vi-VN')}đ`;
}
