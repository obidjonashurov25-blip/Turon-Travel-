import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini safely
let ai: GoogleGenAI | null = null;
const API_KEY = process.env.GEMINI_API_KEY;

if (API_KEY) {
  try {
    ai = new GoogleGenAI({
      apiKey: API_KEY,
      httpOptions: {
         headers: {
           'User-Agent': 'aistudio-build'
         }
      }
    });
    console.log("Gemini API successfully initialized on server-side!");
  } catch (error) {
    console.error("Failed to initialize Gemini Client:", error);
  }
} else {
  console.warn("WARNING: GEMINI_API_KEY environment variable is not defined.");
}

// Global tours mock storage / inquiries (in-memory)
interface Inquiry {
  id: string;
  tourId: string;
  tourName: string;
  fullName: string;
  phone: string;
  email: string;
  startDate: string;
  guestsCount: number;
  totalCost: number;
  notes?: string;
  createdAt: string;
  status: "yangi" | "tasdiqlangan" | "bekor_qilingan";
}

const inquiries: Inquiry[] = [];

// API Endpoint: Submit Tour Booking / Inquiry
app.post("/api/inquiries", (req, res) => {
  const { tourId, tourName, fullName, phone, email, startDate, guestsCount, totalCost, notes } = req.body;
  if (!fullName || !phone || !startDate || !guestsCount) {
    return res.status(400).json({ error: "Iltimos, barcha majburiy maydonlarni to'ldiring!" });
  }

  const newInquiry: Inquiry = {
    id: `inq_${Math.random().toString(36).substr(2, 9)}`,
    tourId,
    tourName,
    fullName,
    phone,
    email: email || "",
    startDate,
    guestsCount: Number(guestsCount),
    totalCost: Number(totalCost),
    notes: notes || "",
    createdAt: new Date().toISOString(),
    status: "yangi"
  };

  inquiries.push(newInquiry);
  return res.json({ success: true, inquiry: newInquiry });
});

// API Endpoint: Get user list of bookings (mocked local response loaded in browser memory/server)
app.get("/api/inquiries", (req, res) => {
  res.json(inquiries);
});

// API Endpoint: Gemini Travel AI chatbot
app.post("/api/gemini/chat", async (req, res) => {
  const { messages, lang = "uz" } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Xabarlar tarixi talab qilinadi." });
  }

  if (!ai) {
    const defaultFallbackReply = lang === "ru" 
      ? "Извините, в системе пока не настроен ключ искусственного интеллекта (GEMINI_API_KEY). Поэтому я не могу дать автоматический ответ. Но вы можете ознакомиться с нашими готовыми турами и оставить заказ! Мы скоро свяжемся с вами."
      : "Kechirasiz, tizimda hozircha sun'iy intellekt kaliti (GEMINI_API_KEY) o'rnatilmagan. Shuning uchun men sizga avtomatik javob bera olmayman. Lekin siz bizning tayyor turlarimiz bilan tanishib chiqib, buyurtma qoldirishingiz mumkin! Biz tez orada aloqaga chiqamiz.";
    return res.json({
      reply: defaultFallbackReply,
      error: "Gemini client not initialized"
    });
  }

  try {
    // Format messages for the Gemini API model
    // The model should be 'gemini-3.5-flash'
    const isRu = lang === "ru";
    const systemPrompt = isRu 
      ? `Вы - умный и гостеприимный AI-консультант по путешествиям ("Sayohat AI") туристического агентства "Turon Travel".
Вы должны отвечать вежливо, вдохновляюще и точно на русском языке (если клиент спрашивает на другом языке, отвечайте на его языке, стандартный язык - русский).
Помогайте клиентам в следующих темах:
1. Путешествия и достопримечательности по историческим городам Узбекистана (Самарканд, Бухара, Хива, Ташкент, Коканд).
2. Зарубежные туры (Анталья/Турция, Дубай/ОАЭ, Египет, Мальдивы, Таиланд) и их преимущества.
3. Полезные советы путешественникам, как одеваться, что попробовать (например, национальные блюда), и в какие месяцы лучше всего планировать отдых.
Всегда поддерживайте дружелюбное гостеприимство. Если клиент не находит готового тура, вдохновите его забронировать индивидуальный план в разделе создания ИИ-маршрутов на нашем сайте.
Используйте форматирование Markdown (списки, жирный шрифт) для улучшения читаемости.`
      : `Siz "Turon Travel" sayohat agentligining aqlli va mehmondo'st AI Sayohat Maslahatchisisiz ("Sayohat AI").
Siz o'zbek tilida professional, xushmuomala, ilhomlantiruvchi va aniq javob berishingiz kerak (garchi savollar rus yoki ingliz tillarida bo'lsa ham, ularning tilida javob berishingiz mumkin, biroq standart til - o'zbek tili).
Mijozlarga quyidagi mavzularda yordam bering:
1. O'zbekistonning tarixiy shaharlari (Samarqand, Buxoro, Xiva, Toshkent, Qo'qon) bo'ylab sayohatlar va diqqatga sazovor joylar.
2. Xalqaro sayohatlar (Antaliya/Turkiya, Dubay/BAA, Misr, Maldiv orollari, Tailand) va ularning afzalliklari.
3. Foydali sayohat maslahatlari, qanday kiyinish, nimani tatib ko'rish (masalan, milliy taomlar) va qachon borish yaxshiroq ekanligi.
Mijozlarga doimo do'stona va mehmondo'st munosabatda bo'ling. Agar mijoz o'ziga mos turni topa olmasa, uni bizning saytimizda buyurtma berishga yoki "Mening sayohatimni yaratish" bo'limidan foydalanishga undang.
Xabarlarni formatlashda markdown elementlaridan unumli foydalaning (masalan, ro'yxatlar, qalin shriftlar).`;

    // Process chat history
    // Get last message as current input, rest as context
    const currentInput = messages[messages.length - 1]?.content || (isRu ? "Привет!" : "Salom!");
    
    // We can pass systemInstruction inside config
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: currentInput,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      }
    });

    const replyText = response.text || (isRu ? "Извините, возникла проблема с получением ответа." : "Kechirasiz, javob olishda muammo yuz berdi.");
    return res.json({ reply: replyText });
  } catch (error: any) {
    console.error("Gemini Chat API Error:", error);
    return res.status(500).json({ error: error?.message || "AI maslahatchi xizmatida xatolik yuz berdi." });
  }
});

// API Endpoint: Travel Planner Custom Itinerary builder
app.post("/api/gemini/plan", async (req, res) => {
  const { destination, days, budget, interests, travelers, lang = "uz" } = req.body;

  if (!destination || !days) {
    return res.status(400).json({ error: "Sayohat hududi va kunlar soni belgilanishi shart." });
  }

  const isRu = lang === "ru";

  if (!ai) {
    const fallbackPlanText = isRu 
      ? `### Индивидуальная программа поездки, составленная ИИ (${destination} - ${days} дн.)

Извините, из-за того что в системе не настроен ключ **GEMINI_API_KEY**, мы не смогли сгенерировать детализированную программу. Общие характеристики вашего выбора:
- **Направление**: ${destination}
- **Длительность**: ${days} дней(н)
- **Статус**: В ближайшее время наши менеджеры свяжутся с вами и предоставят наилучший план путешествия!

Нажмите кнопку ниже, чтобы оставить контактные данные.`
      : `### Sun'iy Intellekt yordamida tuzilgan reja (${destination} - ${days} kun)

Kechirasiz, tizimda **GEMINI_API_KEY** kaliti o'rnatilmaganligi sababli maxsus tuzilgan rejamizni yuklay olmadik. Biroq, sayohatimiz haqida umumiy ma'lumot:
- **Hudud**: ${destination}
- **Davomiyligi**: ${days} kun
- **Muddati**: Tez orada bizning menejerlarimiz siz bilan bog'lanib, eng maqbul rejani taqdim etishadi!

Buyurtma qoldirish tugmasini bosib o'z so'rovingizni yuboring.`;

    return res.json({
      plan: fallbackPlanText,
      error: "Gemini client not initialized"
    });
  }

  try {
    const prompt = isRu 
      ? `Составь для меня идеальную и захватывающую индивидуальную программу путешествия (itinerary) по следующим параметрам:
- Регион / Направление: ${destination}
- Количество дней: ${days} дней
- Бюджет поездки (на человека): ${budget || "Средний"}
- Интересы / Стиль поездки: ${interests ? interests.join(", ") : "История, Культура, Кулинария"}
- Состав путешественников: ${travelers || "Семья / Друзья"}

Программа должна быть полностью написана на русском языке, быть увлекательной, легкой для чтения и аккуратно распланированной для каждого дня.
Структура ответа должна включать:
1. Краткое вдохновляющее вступление о культуре региона и причинах его посетить.
2. Ежедневное расписание (День 1, День 2, ...): С 2-3 ключевыми точками посещения, рекомендациями по обеду/ужину (национальная или знаменитая местная кухня) и приятным завершением каждого дня.
3. Оценка бюджета и советы ИИ по экономии средств.
4. Транспортные нюансы и важные советы для поездки.

Верни ответ в красивом формате Markdown с четкими заголовками и списками.`
      : `Menga quyidagi parametrlar bo'yicha mukammal va qiziqarli shaxsiy sayohat rejasini (itinerary) tuzib ber:
- Hudud / Yo'nalish: ${destination}
- Kunlar soni: ${days} kun
- Sayohat byudjeti (kishi boshiga): ${budget || "O'rtacha"}
- Qiziqishlar / Sayohat uslubi: ${interests ? interests.join(", ") : "Tarix, Madaniyat, Taomlar"}
- Sayohatchilar turi: ${travelers || "Oila / Do'stlar"}

Reja o'zbek tilida, juda qiziqarli, o'qilishi oson va har bir kun uchun aniq rejalashtirilgan bo'lishi lozim.
Quyidagi tizimda tuzing:
1. Sayohat haqida qisqacha jozibador kirish (Hududning madaniyati va nima uchun ajoyibligi).
2. Kunlik jadval (Kun 1, Kun 2, ...): Har bir kunga 2-3 ta asosiy tashrif nuqtasi, qayerda tushlik/kechki ovqat qilish (milliy/mashhur taomlar) va kun yakuni tavsiyasi.
3. Byudjet prognozi va pulni tejash bo'yicha AI maslahatlari.
4. Transport va sayohat uchun muhim eslatmalar.

Xabarni chiroyli va qalin sarlavhalar, bullet pointlar bilan Markdown formatida qaytar.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: isRu 
          ? "Вы - высококлассный и опытный гид-консультант. Вы составляете программы поездок так, чтобы они вдохновляли клиентов своей полнотой и колоритом."
          : "Siz professional va yuqori tajribali gid-konsultantsiz. Sayohat rejalarini odamni hayratda qoldiradigan darajada chiroyli va qiziqarli qilib tuzib berasiz.",
        temperature: 0.8,
      }
    });

    const planText = response.text || (isRu ? "Не удалось сгенерировать программу путешествия." : "Sayohat rejasini generatsiya qilib bo'lmadi.");
    return res.json({ plan: planText });
  } catch (error: any) {
    console.error("Gemini Planner API Error:", error);
    return res.status(500).json({ error: error?.message || "AI Planner xizmatida xatolik yuz berdi." });
  }
});

// Serve frontend assets
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite dev server middleware mounted.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static production build from dist folder.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Tour Agency Backend] Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
