import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import type { Request, Response } from 'express';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const SKIN_LABEL_MAP: Record<string, string> = {
  kho: 'Da khô',
  dau: 'Da dầu',
  hon_hop: 'Da hỗn hợp',
  nhay_cam: 'Da nhạy cảm',
};

interface ConsultHistoryItem {
  role: 'user' | 'assistant';
  text: string;
}

interface ConsultRequestBody {
  question?: string;
  skinType?: string;
  history?: ConsultHistoryItem[];
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/consult', async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as ConsultRequestBody;
    const question = typeof body.question === 'string' ? body.question.trim() : '';
    const skinTypeKey = typeof body.skinType === 'string' ? body.skinType : 'nhay_cam';
    const skinLabel = SKIN_LABEL_MAP[skinTypeKey] ?? 'Da nhạy cảm';
    const history = Array.isArray(body.history) ? body.history.slice(-6) : [];

    if (!question) {
      res.status(400).json({ error: 'Vui lòng nhập câu hỏi về làn da để Bác Học Sen tư vấn.' });
      return;
    }

    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: 'Chưa cấu hình GEMINI_API_KEY trong Settings > Secrets để kết nối Bác Học Sen AI.',
      });
      return;
    }

    const historySummary =
      history.length > 0
        ? `\nLịch sử trao đổi gần đây:\n${history
            .map((h) => `${h.role === 'user' ? 'Người dùng' : 'Bác Học Sen'}: ${h.text}`)
            .join('\n')}`
        : '';

    const systemInstruction = `Bạn là "Bác Học Sen" — chuyên gia da liễu thân thiện và am hiểu mỹ phẩm thuần chay Việt Nam tại triển lãm trực tuyến "Chạm Sen Hậu Giang" của The Cocoon Original Vietnam.
Hồ sơ làn da hiện tại của khách hàng: ${skinLabel}.

Thông tin khoa học chuẩn xác về dòng sản phẩm Sen Hậu Giang (Cocoon):
- Sữa Rửa Mặt Sen Hậu Giang (140ml & 310ml): Chiết xuất từ ngó/cánh Sen Hậu Giang giàu Flavonoid, Madecassoside (rau má tinh khiết), Vitamin B5 (Panthenol), Beta-Glucan và Betaine. Độ pH 5.5 lý tưởng, 0% cồn, 0% sulfate, 0% paraben, không dầu khoáng, 100% thuần chay. Làm sạch dịu nhẹ, bảo vệ hàng rào ẩm tự nhiên, phù hợp đặc biệt cho da nhạy cảm và da sau treatment.
- Nước Sen Hậu Giang (Soothing Toner): Cấp ẩm tức thì, cân bằng pH, làm dịu vết ửng đỏ.
- Serum B5 / Kem dưỡng phục hồi mỏng nhẹ: Khóa ẩm, hỗ trợ phục hồi màng bảo vệ da.

Yêu cầu trả lời:
1. Dùng tiếng Việt ấm áp, gần gũi, dễ hiểu, giàu tính chuyên môn da liễu nhưng không khô khan.
2. Tư vấn cá nhân hóa đúng với loại da "${skinLabel}" và câu hỏi cụ thể của khách.
3. Trả về đúng cấu trúc JSON theo schema với:
   - reply: Lời giải đáp chi tiết (3–5 câu ngắn gọn, súc tích).
   - adviceTip: 1 lời khuyên ngắn gọn thực tế khi chăm sóc da hàng ngày.
   - routine: Đúng 3 bước routine tối giản (Bước 1 làm sạch, Bước 2 cân bằng/tinh chất, Bước 3 khóa ẩm/bảo vệ), luôn ưu tiên Sữa Rửa Mặt Sen Hậu Giang pH 5.5 ở bước 1.`;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Loại da: ${skinLabel}.${historySummary}\nCâu hỏi của khách hàng: "${question}"`,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              reply: {
                type: Type.STRING,
                description: 'Lời giải đáp chuyên môn dịu nhẹ của Bác Học Sen bằng tiếng Việt.',
              },
              adviceTip: {
                type: Type.STRING,
                description: 'Một lời khuyên ngắn thực tế về thói quen chăm sóc da.',
              },
              routine: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    stepName: { type: Type.STRING, description: 'Tên sản phẩm hoặc bước routine.' },
                    benefit: { type: Type.STRING, description: 'Công dụng ngắn gọn 4-8 từ.' },
                  },
                  required: ['stepName', 'benefit'],
                },
              },
            },
            required: ['reply', 'adviceTip', 'routine'],
          },
        },
      });

      const rawText = (response.text ?? '').trim();
      const parsed = JSON.parse(rawText);
      res.json({
        reply: parsed.reply,
        adviceTip: parsed.adviceTip,
        routine: Array.isArray(parsed.routine) ? parsed.routine.slice(0, 3) : [],
      });
    } catch (error: unknown) {
      console.error('Gemini API error:', error);
      const message = error instanceof Error ? error.message : String(error);
      if (message.includes('403') || message.includes('PERMISSION_DENIED') || message.includes('API_KEY_INVALID')) {
        res.status(403).json({
          error: 'API Key chưa hợp lệ hoặc chưa đủ quyền. Vui lòng kiểm tra Settings > Secrets.',
        });
        return;
      }
      if (message.includes('429') || message.includes('RESOURCE_EXHAUSTED')) {
        res.status(429).json({
          error: 'Hệ thống tư vấn AI đang quá tải tạm thời. Bạn vui lòng thử lại sau ít giây nhé.',
        });
        return;
      }
      res.status(500).json({
        error: 'Không thể kết nối tới Bác Học Sen AI lúc này. Vui lòng thử lại.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Cham Sen Hau Giang server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
