import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Compass, 
  Calendar, 
  Wallet, 
  Compass as InterestsIcon, 
  Users, 
  Sparkles, 
  Wand2, 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  Send, 
  Copy, 
  Plus, 
  Minus,
  Type
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import { TRANSLATIONS } from "../translations";

interface CustomItineraryPlannerProps {
  onOpenBooking: (prefillData: { tourName: string; notes: string; totalCost: number }) => void;
  lang: "uz" | "ru";
  darkMode: boolean;
}

export default function CustomItineraryPlanner({ onOpenBooking, lang, darkMode }: CustomItineraryPlannerProps) {
  const t = TRANSLATIONS[lang];
  const [step, setStep] = useState(1);
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState(4);
  const [budget, setBudget] = useState(lang === "ru" ? "Средний" : "O'rtacha");
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [travelers, setTravelers] = useState(lang === "ru" ? "С семьей (с детьми)" : "Oila bilan (bolalar hamrohligida)");
  
  const [loading, setLoading] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [generatedPlan, setGeneratedPlan] = useState<string | null>(null);

  // Text options and tools for customizer
  const [fontSize, setFontSize] = useState<number>(15); // Default 15px text height
  const [copiedState, setCopiedState] = useState<boolean>(false);

  const INTERESTS_OPTIONS = [
    { id: "history", label: t.interestHistory, color: "from-amber-500 to-orange-600" },
    { id: "nature", label: t.interestNature, color: "from-emerald-500 to-teal-600" },
    { id: "culinary", label: t.interestCulinary, color: "from-rose-500 to-red-600" },
    { id: "beach", label: t.interestBeach, color: "from-blue-500 to-indigo-600" },
    { id: "adventure", label: t.interestAdventure, color: "from-purple-500 to-violet-600" }
  ];

  const BUDGET_OPTIONS = lang === "ru" 
    ? ["Бюджетный (недорогой)", "Средний", "Бизнес класс", "VIP / Люкс"]
    : ["Hamyonbop (Arzon)", "O'rtacha", "Biznes klas", "VIP / Lyuks"];

  const TRAVELER_OPTIONS = lang === "ru"
    ? ["В одиночку", "С супругом(ой) (частный)", "С семьей (с детьми)", "В кругу друзей (команда)"]
    : ["Yolg'iz sayohat", "Turmush o'rtog'im bilan (shaxsiy)", "Oila bilan (bolalar hamrohligida)", "Do'stlar davrasida (jamoa)"];

  const toggleInterest = (id: string) => {
    setSelectedInterests((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopyText = async () => {
    if (!generatedPlan) return;
    try {
      await navigator.clipboard.writeText(generatedPlan);
      setCopiedState(true);
      setTimeout(() => setCopiedState(false), 2000);
    } catch (err) {
      console.error("Copy failed", err);
    }
  };

  const handleGenerate = async () => {
    if (!destination.trim()) return;
    setLoading(true);
    setGeneratedPlan(null);

    // Simulated loading animation phase
    const interval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 95) {
          clearInterval(interval);
          return 95;
        }
        return prev + Math.floor(Math.random() * 15) + 3;
      });
    }, 300);

    try {
      const selectedLabels = INTERESTS_OPTIONS.filter((o) => selectedInterests.includes(o.id)).map((o) => o.label);
      
      const response = await fetch("/api/gemini/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          destination,
          days,
          budget,
          interests: selectedLabels.length ? selectedLabels : [t.interestHistory, t.interestNature],
          travelers,
          lang
        })
      });

      clearInterval(interval);
      setLoadingProgress(100);

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Xatolik yuz berdi");
      }

      setGeneratedPlan(data.plan);
      setStep(4); // Move directly to results screen
    } catch (err) {
      console.error(err);
      setGeneratedPlan(
        lang === "ru"
          ? "Извините, при генерации программы путешествия с помощью искусственного интеллекта произошла непредвиденная ошибка. Пожалуйста, проверьте подключение к сети или настройки API, либо обратитесь к нашим менеджерам для оформления индивидуального заказа."
          : "Kechirasiz, sun'iy intellekt tomonidan tur rejasini generatsiya qilishda kutilmagan xatolik yuz berdi. Iltimos, aloqa sifati yoki API sozlamalarini tekshiring, yoki bizning mavjud tayyor turlarimizni tanlab bevosita buyurtma bering."
      );
      setStep(4);
    } finally {
      setLoading(false);
      setLoadingProgress(0);
    }
  };

  const handleReset = () => {
    setDestination("");
    setDays(4);
    setBudget(lang === "ru" ? "Средний" : "O'rtacha");
    setSelectedInterests([]);
    setTravelers(lang === "ru" ? "С семьей (с детьми)" : "Oila bilan (bolalar hamrohligida)");
    setGeneratedPlan(null);
    setStep(1);
  };

  const handleBookGeneratedPlan = () => {
    // Generate approximate cost based on destination, days and budget type
    let basePricePerDay = 45;
    const isVip = budget.includes("VIP") || budget.includes("Lyuks") || budget.includes("Люкс");
    const isBiz = budget.includes("Biznes") || budget.includes("Бизнес");
    const isBudget = budget.includes("Hamyonbop") || budget.includes("Arzon") || budget.includes("Бюджетный");
    
    if (isVip) basePricePerDay = 180;
    else if (isBiz) basePricePerDay = 90;
    else if (isBudget) basePricePerDay = 30;

    const estimatedTotal = basePricePerDay * days;

    onOpenBooking({
      tourName: lang === "ru"
        ? `Эксклюзивная программа: ${destination} (${days} дн., ${travelers})`
        : `Shaxsiy tur: ${destination} (${days} Kun, ${travelers})`,
      notes: lang === "ru"
        ? `Программа создана ИИ. Бюджет: ${budget}. Интересы: ${selectedInterests.join(", ")}`
        : `Sun'iy intellekt tomonidan tuzilgan sayohat loyihasi. Rejalashtirilgan byudjet turi: ${budget}. Qiziqishlar: ${selectedInterests.join(", ")}`,
      totalCost: estimatedTotal
    });
  };

  const currentLoadingMessage = () => {
    if (lang === "ru") {
      if (loadingProgress < 30) return "Изучаю тропы Тянь-Шаня и карты древних цитаделей...";
      if (loadingProgress < 60) return "Подбираю лучшие национальные рестораны и отели в восточном стиле...";
      if (loadingProgress < 85) return "Оптимизирую маршрут и логистические расходы...";
      return "Наношу финальные штрихи на вашу путеводную карту...";
    } else {
      if (loadingProgress < 30) return "Tyan-Shan tog'lari hamda mardona qal'alar xaritasini o'rganyapman...";
      if (loadingProgress < 60) return "Eng yaxshi milliy restoranlar va dam olish maskanlarini tanlayapman...";
      if (loadingProgress < 85) return "Byudjet va transport sarflarini optimallashtiryapman...";
      return "Siz uchun maxsus sayohat qo'llanmasiga yakuniy sayqal beryapman...";
    }
  };

  // Class strings for dark/light container
  const containerBg = darkMode 
    ? "bg-slate-900 border-slate-800 text-slate-100" 
    : "bg-slate-50 border-slate-200 text-slate-850";

  const cardBg = darkMode
    ? "bg-slate-950 border-slate-800"
    : "bg-white border-slate-150 shadow-sm";

  return (
    <div className={`rounded-3xl p-6 md:p-8 border transition-all duration-300 ${containerBg}`} id="smart-itinerary-builder">
      <div className="max-w-4xl mx-auto">
        
        {/* Progress Bar (Only during creation mode) */}
        {step < 4 && !loading && (
          <div className="mb-8">
            <div className="flex justify-between items-center text-xs opacity-60 font-mono mb-2">
              <span>{t.plannerWizardStep} {step} / 3</span>
              <span>{Math.round((step / 3) * 100)}% {t.plannerWizardDone}</span>
            </div>
            <div className={`w-full h-1 rounded-full overflow-hidden ${darkMode ? "bg-slate-800" : "bg-slate-200"}`}>
              <div 
                className="bg-emerald-600 h-1 transition-all duration-300"
                style={{ width: `${(step / 3) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Wizard Main Steps */}
        <AnimatePresence mode="wait">
          
          {/* Step 1: Destination and Days */}
          {step === 1 && !loading && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-emerald-600">
                  <Compass className="w-6 h-6 shrink-0" />
                  <h3 className="text-xl md:text-2xl font-bold font-sans">{t.plannerWizardQ1}</h3>
                </div>
                <p className="text-xs md:text-sm text-slate-400 font-sans leading-relaxed">{t.plannerWizardQ1Sub}</p>
              </div>

              <div className={`rounded-2xl p-5 border text-left ${cardBg} space-y-5`}>
                <div>
                  <label htmlFor="planner-destination-input" className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2 font-mono">{t.plannerWizardDestLabel}</label>
                  <input
                    id="planner-destination-input"
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder={t.plannerWizardDestPlaceholder}
                    className={`w-full py-3 px-4 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all font-sans ${
                      darkMode 
                        ? "bg-slate-800 text-slate-100 border-slate-700 focus:bg-slate-800" 
                        : "bg-slate-50 text-slate-800 border-slate-200 focus:bg-white"
                    }`}
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider font-mono">
                      {t.plannerWizardDurationLabel} <span className="text-emerald-500 text-sm font-bold font-sans">{days} {t.plannerWizardDurationSuffix}</span>
                    </label>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="14"
                    value={days}
                    onChange={(e) => setDays(Number(e.target.value))}
                    className="w-full h-2 rounded-lg cursor-pointer accent-emerald-600 bg-emerald-500/10"
                  />
                  <div className="flex justify-between text-[11px] text-slate-400 font-mono mt-1">
                    <span>1 {t.plannerWizardDurationSuffix}</span>
                    <span>5 {t.plannerWizardDurationSuffix}</span>
                    <span>10 {t.plannerWizardDurationSuffix}</span>
                    <span>14 {t.plannerWizardDurationSuffix}</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  disabled={!destination.trim()}
                  onClick={() => setStep(2)}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white py-3 px-6 rounded-xl flex items-center gap-2 font-medium font-sans cursor-pointer transition shadow-md disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {t.plannerWizardNext} <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 2: Budget and Travelers */}
          {step === 2 && !loading && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-emerald-600">
                  <Wallet className="w-6 h-6 shrink-0" />
                  <h3 className="text-xl md:text-2xl font-bold font-sans">{t.plannerWizardQ2}</h3>
                </div>
                <p className="text-xs md:text-sm text-slate-400 font-sans">{t.plannerWizardQ2Sub}</p>
              </div>

              <div className={`rounded-2xl p-5 border text-left grid grid-cols-1 md:grid-cols-2 gap-6 ${cardBg}`}>
                <div className="space-y-3">
                  <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider font-mono">{t.plannerWizardBudgetLabel}</label>
                  <div className="grid grid-cols-1 gap-2.5">
                    {BUDGET_OPTIONS.map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setBudget(lvl)}
                        className={`w-full text-left py-3 px-4 rounded-xl border text-sm transition font-sans flex items-center justify-between ${
                          budget === lvl
                            ? "border-emerald-600 bg-emerald-500/10 text-emerald-500 font-medium font-bold"
                            : darkMode
                              ? "border-slate-800 text-slate-300 hover:bg-slate-800/50"
                              : "border-slate-200 text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        {lvl}
                        {budget === lvl && <Check className="w-4 h-4 text-emerald-500" />}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider font-mono">{t.plannerWizardTravelersLabel}</label>
                  <div className="grid grid-cols-1 gap-2.5">
                    {TRAVELER_OPTIONS.map((trv) => (
                      <button
                        key={trv}
                        type="button"
                        onClick={() => setTravelers(trv)}
                        className={`w-full text-left py-3 px-4 rounded-xl border text-sm transition font-sans flex items-center justify-between ${
                          travelers === trv
                            ? "border-emerald-600 bg-emerald-500/10 text-emerald-500 font-medium font-bold"
                            : darkMode
                              ? "border-slate-800 text-slate-300 hover:bg-slate-800/50"
                              : "border-slate-200 text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        {trv}
                        {travelers === trv && <Check className="w-4 h-4 text-emerald-500" />}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className={`py-3 px-6 rounded-xl flex items-center gap-2 font-medium font-sans cursor-pointer transition border ${
                    darkMode 
                      ? "border-slate-700 text-slate-300 hover:bg-slate-800" 
                      : "border-slate-300 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <ArrowLeft className="w-4 h-4" /> {t.plannerWizardBack}
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white py-3 px-6 rounded-xl flex items-center gap-2 font-medium font-sans cursor-pointer transition shadow-md"
                >
                  {t.plannerWizardNext} <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Interests Selection & Generation trigger */}
          {step === 3 && !loading && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-emerald-600">
                  <InterestsIcon className="w-6 h-6 shrink-0" />
                  <h3 className="text-xl md:text-2xl font-bold font-sans">{t.plannerWizardQ3}</h3>
                </div>
                <p className="text-xs md:text-sm text-slate-400 font-sans">{t.plannerWizardQ3Sub}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {INTERESTS_OPTIONS.map((opt) => {
                  const isSelected = selectedInterests.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => toggleInterest(opt.id)}
                      className={`relative overflow-hidden p-4 rounded-2xl border text-left cursor-pointer transition-all ${
                        isSelected
                          ? darkMode 
                            ? "border-emerald-600 bg-slate-900 shadow-md text-emerald-400" 
                            : "border-emerald-600 bg-white shadow-md text-emerald-950"
                          : darkMode
                            ? "border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700"
                            : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className={`text-[13px] font-semibold font-sans ${isSelected ? "text-emerald-500" : ""}`}>
                          {opt.label}
                        </span>
                        <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                          isSelected ? "bg-emerald-600 border-emerald-600 text-white" : "border-slate-600 bg-slate-500/10"
                        }`}>
                          {isSelected && <Check className="w-3.5 h-3.5" />}
                        </div>
                      </div>
                      
                      {/* Decorative active border accent */}
                      {isSelected && (
                        <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${opt.color}`} />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className={`py-3 px-6 rounded-xl flex items-center gap-2 font-medium font-sans cursor-pointer transition border ${
                    darkMode 
                      ? "border-slate-700 text-slate-300 hover:bg-slate-800" 
                      : "border-slate-300 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <ArrowLeft className="w-4 h-4" /> {t.plannerWizardBack}
                </button>
                <button
                  type="button"
                  onClick={handleGenerate}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 px-8 rounded-xl flex items-center gap-2 font-semibold font-sans cursor-pointer transition shadow-lg bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800"
                >
                  <Wand2 className="w-5 h-5 text-emerald-300 animate-pulse" /> {t.plannerWizardSubmit}
                </button>
              </div>
            </motion.div>
          )}

          {/* Loading Screen */}
          {loading && (
            <motion.div
              key="loading-screen"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-12 flex flex-col items-center justify-center space-y-6 text-center"
            >
              <div className="relative">
                <div className="w-20 h-20 rounded-full border-4 border-slate-700 border-t-emerald-600 animate-spin" />
                <Sparkles className="w-8 h-8 text-emerald-500 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse" />
              </div>

              <div className="space-y-2 max-w-sm">
                <p className="text-emerald-500 font-bold tracking-wider uppercase text-xs font-mono">{t.plannerLoadingSystem}</p>
                <h4 className="font-bold text-lg font-sans">{t.plannerLoadingTitle}</h4>
                <p className="text-xs text-slate-400 font-sans h-8 transition-all duration-300 leading-relaxed">{currentLoadingMessage()}</p>
              </div>

              {/* Loader percentage */}
              <div className={`w-64 h-1.5 rounded-full overflow-hidden ${darkMode ? "bg-slate-800" : "bg-slate-200"}`}>
                <div 
                  className="bg-emerald-600 h-1.5 transition-all duration-300"
                  style={{ width: `${loadingProgress}%` }}
                />
              </div>
              <p className="text-xs font-mono opacity-65">{loadingProgress}%</p>
            </motion.div>
          )}

          {/* Step 4: Results Display */}
          {step === 4 && generatedPlan && (
            <motion.div
              key="plan-results"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-6 text-left"
            >
              <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-5 ${darkMode ? "border-slate-800" : "border-slate-200"}`}>
                <div>
                  <h3 className="text-2xl font-extrabold leading-tight font-sans text-teal-600">{t.plannerResultTitle}</h3>
                  <p className="text-xs text-slate-400 font-sans flex items-center gap-1.5 mt-1 font-semibold">
                    <Sparkles className="w-4 h-4 text-emerald-500" /> {t.plannerResultSub}
                  </p>
                </div>
                
                <div className="flex gap-2 self-start sm:self-center">
                  <button
                    type="button"
                    onClick={handleReset}
                    className={`border py-2 px-4 rounded-xl text-xs font-medium font-sans cursor-pointer transition ${
                      darkMode 
                        ? "border-slate-700 text-slate-300 hover:bg-slate-800" 
                        : "border-slate-300 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {t.plannerResultReset}
                  </button>
                </div>
              </div>

              {/* Text Control tools to work with texts easily ("Matin lar bilan ishla") */}
              <div className={`p-4 rounded-2xl flex flex-wrap items-center justify-between gap-4 ${
                darkMode ? "bg-slate-950/60 border border-slate-800" : "bg-white border border-slate-150"
              }`}>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Type className="w-4 h-4 text-emerald-500" />
                  <span>{t.plannerResultTextSize}: <strong className="font-mono text-emerald-500">{fontSize}px</strong></span>
                  <div className="flex items-center gap-1 ml-2">
                    <button
                      type="button"
                      onClick={() => setFontSize(prev => Math.max(12, prev - 2))}
                      className={`w-7 h-7 rounded-md flex items-center justify-center transition border ${
                        darkMode ? "bg-slate-850 hover:bg-slate-800 border-slate-700" : "bg-slate-100 hover:bg-slate-200 border-slate-200"
                      }`}
                      title="Shriftni kichraytirish"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setFontSize(prev => Math.min(24, prev + 2))}
                      className={`w-7 h-7 rounded-md flex items-center justify-center transition border ${
                        darkMode ? "bg-slate-850 hover:bg-slate-800 border-slate-700" : "bg-slate-100 hover:bg-slate-200 border-slate-200"
                      }`}
                      title="Shriftni kattalashtirish"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                {/* Instant copy button */}
                <button
                  type="button"
                  onClick={handleCopyText}
                  className={`flex items-center gap-1.5 py-2 px-4 rounded-xl font-bold text-xs transition cursor-pointer border ${
                    copiedState 
                      ? "border-emerald-500 bg-emerald-500/10 text-emerald-500" 
                      : darkMode 
                        ? "border-slate-800 bg-slate-950 hover:border-slate-700 text-slate-200" 
                        : "border-slate-200 bg-white hover:border-slate-350 text-slate-700 shadow-xs"
                  }`}
                >
                  {copiedState ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>{t.plannerResultCopySuccess}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-emerald-500" />
                      <span>{t.plannerResultCopy}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Generated Markdown Document Wrapper with Custom Font-Size */}
              <div 
                className={`rounded-3xl p-6 md:p-8 border shadow-md max-w-none ${
                  darkMode ? "bg-slate-950 border-slate-800 text-slate-300" : "bg-white border-slate-150 text-slate-700"
                }`}
              >
                <div 
                  className="markdown-body transition-all duration-150 prose prose-slate dark:prose-invert max-w-none leading-relaxed"
                  style={{ fontSize: `${fontSize}px` }}
                >
                  <ReactMarkdown>{generatedPlan}</ReactMarkdown>
                </div>
              </div>

              {/* Call to action panel */}
              <div className="bg-gradient-to-r from-emerald-600 to-teal-800 rounded-3xl p-6 text-white text-center space-y-4 shadow-xl">
                <div className="max-w-lg mx-auto space-y-2">
                  <h4 className="text-lg md:text-xl font-bold font-sans">{t.plannerResultCtaHeader}</h4>
                  <p className="text-xs md:text-sm text-emerald-100 font-sans leading-relaxed">{t.plannerResultCtaDesc}</p>
                </div>

                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={handleBookGeneratedPlan}
                    className="bg-white text-emerald-800 hover:bg-emerald-50 py-3.5 px-8 rounded-xl font-bold text-sm tracking-wide shadow-md transition transform hover:-translate-y-0.5 cursor-pointer flex items-center gap-2 font-sans"
                  >
                    <Send className="w-4 h-4 text-emerald-700" /> {t.plannerResultCtaBtn}
                  </button>
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>

      </div>
    </div>
  );
}
