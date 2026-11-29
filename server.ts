import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
]);

interface CropFieldContext {
  fieldName?: string;
  seasonLabel?: string;
  varietyName?: string;
  daysAfterPlanting?: number;
  totalDays?: number;
  growthStageName?: string;
  areaHectares?: number;
  plantingMethod?: string;
  soilTypeLabel?: string;
}

interface AnalyzeCropBody {
  imageBase64?: string;
  mimeType?: string;
  farmerNotes?: string;
  fieldContext?: CropFieldContext;
}

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY_MISSING');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function generateWithRetry<T>(fn: () => Promise<T>, maxRetries = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (err: unknown) {
      lastError = err;
      const msg = err instanceof Error ? err.message : String(err);
      const isTransient =
        msg.includes('503') ||
        msg.includes('500') ||
        msg.includes('UNAVAILABLE') ||
        msg.includes('DEADLINE_EXCEEDED');
      if (!isTransient || attempt === maxRetries) {
        throw err;
      }
      await new Promise((resolve) => setTimeout(resolve, 600 * Math.pow(2, attempt)));
    }
  }
  throw lastError;
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT || 3000);

  app.use(express.json({ limit: '14mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/analyze-crop', async (req, res) => {
    try {
      const body = req.body as AnalyzeCropBody;
      const rawBase64 = typeof body.imageBase64 === 'string' ? body.imageBase64.trim() : '';
      const rawMime = typeof body.mimeType === 'string' ? body.mimeType.trim().toLowerCase() : 'image/jpeg';
      const normalizedMime = rawMime === 'image/jpg' ? 'image/jpeg' : rawMime;
      const farmerNotes = typeof body.farmerNotes === 'string' ? body.farmerNotes.trim().slice(0, 600) : '';
      const ctx = body.fieldContext;

      if (!rawBase64) {
        return res.status(400).json({
          error: 'សូមថតរូប ឬជ្រើសរើសរូបភាពដំណាំស្រូវជាមុនសិន។',
        });
      }

      if (!ALLOWED_MIME_TYPES.has(normalizedMime)) {
        return res.status(400).json({
          error: 'ប្រភេទឯកសាររូបភាពមិនត្រឹមត្រូវទេ។ សូមប្រើរូបភាព JPG, PNG ឬ WebP។',
        });
      }

      // Strip data URL prefix if present
      const cleanBase64 = rawBase64.includes(',') ? rawBase64.split(',')[1] : rawBase64;
      if (cleanBase64.length > 14_000_000) {
        return res.status(400).json({
          error: 'ទំហំរូបភាពធំពេក។ សូមជ្រើសរើសរូបភាពដែលមានទំហំតូចជាង 10MB។',
        });
      }

      const ai = getGeminiClient();

      const contextLines: string[] = [];
      if (ctx) {
        if (ctx.fieldName) contextLines.push(`- ឈ្មោះស្រែ៖ ${ctx.fieldName}`);
        if (ctx.seasonLabel) contextLines.push(`- រដូវកាល៖ ${ctx.seasonLabel}`);
        if (ctx.varietyName) contextLines.push(`- ពូជស្រូវ៖ ${ctx.varietyName}`);
        if (typeof ctx.daysAfterPlanting === 'number' && typeof ctx.totalDays === 'number') {
          contextLines.push(`- អាយុស្រូវ៖ ថ្ងៃទី ${ctx.daysAfterPlanting} ក្នុងចំណោម ${ctx.totalDays} ថ្ងៃ`);
        }
        if (ctx.growthStageName) contextLines.push(`- ដំណាក់កាលលូតលាស់៖ ${ctx.growthStageName}`);
        if (typeof ctx.areaHectares === 'number') contextLines.push(`- ផ្ទៃដី៖ ${ctx.areaHectares} ហិកតា`);
        if (ctx.plantingMethod) contextLines.push(`- វិធីដាំ៖ ${ctx.plantingMethod}`);
        if (ctx.soilTypeLabel) contextLines.push(`- ប្រភេទដី៖ ${ctx.soilTypeLabel}`);
      }

      const promptText = [
        'សូមពិនិត្យរូបភាពដំណាំស្រូវនេះយ៉ាងលម្អិត ក្នុងនាមជាអ្នកជំនាញក្សេត្រសាស្ត្រស្រូវនៅកម្ពុជា (ស្តង់ដារ CARDI / ក្រសួងកសិកម្ម)។',
        contextLines.length > 0 ? `ព័ត៌មានស្រែរបស់កសិករ៖\n${contextLines.join('\n')}` : '',
        farmerNotes ? `កំណត់សម្គាល់បន្ថែមពីកសិករ៖ "${farmerNotes}"` : '',
        'ប្រសិនបើរូបភាពមិនមែនជាដំណាំស្រូវ ឬព្រាលពេកពិបាកពិនិត្យ សូមបញ្ជាក់ដោយស្មោះត្រង់នៅក្នុងលទ្ធផល និងណែនាំវិធីថតរូបស្លឹក ឬដើមស្រូវឱ្យច្បាស់ឡើងវិញ។',
        'សូមឆ្លើយជាភាសាខ្មែរធម្មជាតិ ងាយយល់សម្រាប់កសិករ ដោយបញ្ជាក់ច្បាស់ពីស្ថានភាពសុខភាព រោគសញ្ញាដែលឃើញ តម្រូវការដំណាំភ្លាមៗ ការកែសម្រួលជី វិធីព្យាបាលជាជំហានៗ និងវិធីការពារ។',
      ]
        .filter(Boolean)
        .join('\n\n');

      const response = await generateWithRetry(() =>
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: {
            parts: [
              {
                inlineData: {
                  mimeType: normalizedMime,
                  data: cleanBase64,
                },
              },
              {
                text: promptText,
              },
            ],
          },
          config: {
            systemInstruction:
              'You are a senior Cambodian rice agronomy and plant pathology specialist helping smallholder farmers care for dry-season (ស្រូវប្រាំង) and wet-season (ស្រូវវស្សា) rice. Always respond strictly in clear, practical, respectful Khmer language matching the JSON schema. Be honest if an image is unclear or not a rice plant. Provide actionable water management, NPK/Urea/Potassium fertilizer guidance, cultural practices, and safe responsible treatment advice.',
            thinkingConfig: {
              thinkingLevel: ThinkingLevel.LOW,
            },
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                isRicePlant: {
                  type: Type.BOOLEAN,
                  description: 'True if the photo shows a rice plant, paddy field, or rice leaf/panicle/pest.',
                },
                healthStatus: {
                  type: Type.STRING,
                  description: 'Must be one of: healthy, warning, critical',
                },
                statusLabelKh: {
                  type: Type.STRING,
                  description: 'Short Khmer status label, e.g. ដំណាំមានសុខភាពល្អ or ត្រូវយកចិត្តទុកដាក់ or ត្រូវព្យាបាលបន្ទាន់',
                },
                detectedIssue: {
                  type: Type.STRING,
                  description: 'Main diagnosis in Khmer (disease, pest, nutrient deficiency, or healthy rice).',
                },
                scientificName: {
                  type: Type.STRING,
                  description: 'Optional scientific or English agronomic name, or empty string.',
                },
                confidence: {
                  type: Type.STRING,
                  description: 'Confidence level in Khmer: ខ្ពស់, មធ្យម, or ទាប',
                },
                summary: {
                  type: Type.STRING,
                  description: '2-3 concise sentences explaining the diagnosis clearly in Khmer.',
                },
                symptomsObserved: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: '3-5 visual observations seen in the photo in Khmer.',
                },
                cropNeedsNow: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: 'Immediate water, drainage, light, or care needs for the crop right now in Khmer.',
                },
                fertilizerAdvice: {
                  type: Type.STRING,
                  description: 'Specific fertilizer recommendation or adjustment in Khmer (e.g. NPK formula, Urea pause/dose, Potassium).',
                },
                treatmentSteps: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: '3-5 step-by-step practical treatment and field management actions in Khmer.',
                },
                preventionTips: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: '2-4 practical prevention tips for the rest of the season in Khmer.',
                },
              },
              required: [
                'isRicePlant',
                'healthStatus',
                'statusLabelKh',
                'detectedIssue',
                'scientificName',
                'confidence',
                'summary',
                'symptomsObserved',
                'cropNeedsNow',
                'fertilizerAdvice',
                'treatmentSteps',
                'preventionTips',
              ],
            },
          },
        }),
      );

      const text = (response.text ?? '').trim();
      if (!text) {
        return res.status(502).json({
          error: 'ប្រព័ន្ធ AI មិនបានផ្ដល់ចម្លើយទេ។ សូមព្យាយាមម្ដងទៀត។',
        });
      }

      const parsed = JSON.parse(text);
      const validStatuses = new Set(['healthy', 'warning', 'critical']);
      if (!validStatuses.has(parsed.healthStatus)) {
        parsed.healthStatus = 'warning';
      }

      return res.json({ result: parsed });
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : String(error);
      console.error('Error in /api/analyze-crop:', msg);

      if (msg === 'GEMINI_API_KEY_MISSING' || msg.includes('API_KEY_INVALID') || msg.includes('PERMISSION_DENIED')) {
        return res.status(500).json({
          error: 'មិនទាន់មាន ឬកូនសោ Gemini API មិនត្រឹមត្រូវទេ។ សូមពិនិត្យការកំណត់នៅក្នុង Settings > Secrets។',
        });
      }
      if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429')) {
        return res.status(429).json({
          error: 'ការស្នើសុំពិនិត្យ AI លើសកម្រិតកំណត់បណ្ដោះអាសន្ន។ សូមរង់ចាំមួយភ្លែត ហើយព្យាយាមម្ដងទៀត។',
        });
      }
      return res.status(500).json({
        error: 'មានបញ្ហាបច្ចេកទេសពេលវិភាគរូបភាព។ សូមព្យាយាមថត ឬបង្ហោះរូបភាពម្ដងទៀត។',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
