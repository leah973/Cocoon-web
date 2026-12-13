import type { RoutineStep } from '../types';

export function downloadRoutineCard(params: {
  skinLabel: string;
  routineTitle: string;
  steps: RoutineStep[];
  adviceTip: string;
}): void {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Soft botanical cream background
  const bg = ctx.createLinearGradient(0, 0, 0, canvas.height);
  bg.addColorStop(0, '#F6F4EC');
  bg.addColorStop(1, '#E7F0E6');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle decorative border
  ctx.strokeStyle = '#D7CFBE';
  ctx.lineWidth = 4;
  ctx.strokeRect(48, 48, canvas.width - 96, canvas.height - 96);

  // Header brand
  ctx.fillStyle = '#8F7347';
  ctx.font = '700 28px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('THE COCOON ORIGINAL VIETNAM · CHẠM SEN HẬU GIANG', 96, 130);

  // Title
  ctx.fillStyle = '#2E4228';
  ctx.font = '800 46px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('ROUTINE DỊU LÀNH TỪ BÁC HỌC SEN', 96, 210);

  // Skin badge text
  ctx.fillStyle = '#EC6F7A';
  ctx.font = '700 28px "Be Vietnam Pro", sans-serif';
  ctx.fillText(`Thiết kế riêng cho: ${params.skinLabel}`, 96, 265);

  ctx.fillStyle = '#3E5535';
  ctx.font = '600 24px "Be Vietnam Pro", sans-serif';
  ctx.fillText(params.routineTitle, 96, 325);

  // Divider
  ctx.strokeStyle = '#D7CFBE';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(96, 360);
  ctx.lineTo(984, 360);
  ctx.stroke();

  // Steps
  let y = 430;
  params.steps.slice(0, 3).forEach((step, index) => {
    // Card background
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.roundRect(96, y, 888, 170, 24);
    ctx.fill();
    ctx.strokeStyle = '#E5DFD2';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Number circle
    ctx.fillStyle = '#E6EFE3';
    ctx.beginPath();
    ctx.arc(166, y + 85, 34, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#2E4228';
    ctx.font = '700 30px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(String(index + 1), 166, y + 96);
    ctx.textAlign = 'left';

    ctx.fillStyle = '#2E4228';
    ctx.font = '700 28px "Plus Jakarta Sans", sans-serif';
    wrapText(ctx, step.stepName, 228, y + 72, 720, 36);

    ctx.fillStyle = '#5B6E54';
    ctx.font = '500 24px "Be Vietnam Pro", sans-serif';
    wrapText(ctx, step.benefit, 228, y + 122, 720, 32);

    y += 205;
  });

  // Advice box
  ctx.fillStyle = '#FFF9F4';
  ctx.beginPath();
  ctx.roundRect(96, y + 15, 888, 175, 24);
  ctx.fill();
  ctx.strokeStyle = '#ECC5C9';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#8F7347';
  ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Lời khuyên từ Bác Học Sen:', 132, y + 68);

  ctx.fillStyle = '#3E5535';
  ctx.font = '500 23px "Be Vietnam Pro", sans-serif';
  wrapText(ctx, params.adviceTip, 132, y + 110, 816, 34);

  // Footer voucher hint
  ctx.fillStyle = '#2E4228';
  ctx.font = '600 22px "Be Vietnam Pro", sans-serif';
  ctx.fillText('Ưu đãi trải nghiệm 30% đơn đầu tiên: Mã CHAMSEN30 · Sữa Rửa Mặt Sen Hậu Giang 140ml', 96, 1265);

  const link = document.createElement('a');
  link.download = `routine-sen-hau-giang-${Date.now()}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): void {
  const words = text.split(' ');
  let line = '';
  let currentY = y;
  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + ' ';
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), x, currentY);
      line = words[i] + ' ';
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line.trim()) {
    ctx.fillText(line.trim(), x, currentY);
  }
}
