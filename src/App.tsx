import React, { useState, useEffect } from "react";
import { 
  Compass, 
  MapPin, 
  Calendar, 
  Star, 
  Calculator, 
  MessageSquare, 
  Bot, 
  ArrowRight, 
  Check, 
  X, 
  Phone, 
  Mail, 
  Award, 
  Building, 
  Users, 
  DollarSign, 
  Heart, 
  Eye, 
  Clock, 
  CheckCircle,
  HelpCircle,
  Sparkles,
  BookmarkCheck,
  ChevronRight,
  Menu,
  Moon,
  Sun,
  Layers,
  PhoneCall
} from "lucide-react";
import { TOURS_DATA, TESTIMONIALS } from "./data";
import { Tour } from "./types";
import { TRANSLATIONS } from "./translations";
import AIAdvisor from "./components/AIAdvisor";
import CustomItineraryPlanner from "./components/CustomItineraryPlanner";
import TuronLogo from "./components/TuronLogo";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  // Locale State
  const [lang, setLang] = useState<"uz" | "ru">(() => {
    const saved = localStorage.getItem("turon_lang");
    return (saved === "ru" || saved === "uz") ? saved : "uz";
  });

  // Dark Mode State
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem("turon_darkMode") === "true";
  });

  // Active Category Filter
  const [selectedCategory, setSelectedCategory] = useState<"barchasi" | "oilaviy" | "korporativ">("barchasi");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null); // For detailed modal
  const [bookingTour, setBookingTour] = useState<any>(null); // For booking modal
  
  // Calculator State
  const [calcTourId, setCalcTourId] = useState<string>(TOURS_DATA[0].id);
  const [calcGuests, setCalcGuests] = useState<number>(4);
  const [calcAddonOsh, setCalcAddonOsh] = useState<boolean>(true);
  const [calcAddonGuide, setCalcAddonGuide] = useState<boolean>(false);
  const [calcAddonSpa, setCalcAddonSpa] = useState<boolean>(false);
  const [calcAddonTransfer, setCalcAddonTransfer] = useState<boolean>(false);
  const [calculatedTotal, setCalculatedTotal] = useState<number>(0);

  // User Inquiries List
  const [userInquiries, setUserInquiries] = useState<any[]>([]);
  const [newInquiryName, setNewInquiryName] = useState("");
  const [newInquiryPhone, setNewInquiryPhone] = useState("");
  const [newInquiryEmail, setNewInquiryEmail] = useState("");
  const [newInquiryDate, setNewInquiryDate] = useState("");
  const [newInquiryNotes, setNewInquiryNotes] = useState("");
  
  // Custom Inline Alerts & Booking Outcome states (replacing restricted window.alert)
  const [bookingSuccess, setBookingSuccess] = useState<boolean>(false);
  const [submittingInquiry, setSubmittingInquiry] = useState<boolean>(false);
  const [formErrorMessage, setFormErrorMessage] = useState("");

  // Active Main Navigation Tab
  const [activeNavTab, setActiveNavTab] = useState<"turlar" | "planner" | "chat" | "benefits">("turlar");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Resolve dictionary active pointer
  const t = TRANSLATIONS[lang];

  // Persist language
  useEffect(() => {
    localStorage.setItem("turon_lang", lang);
  }, [lang]);

  // Persist and apply dark mode class to native document body
  useEffect(() => {
    localStorage.setItem("turon_darkMode", String(darkMode));
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // Fetch inquiries from backend
  const fetchInquiries = async () => {
    try {
      const res = await fetch("/api/inquiries");
      if (res.ok) {
        const data = await res.json();
        setUserInquiries(data);
      }
    } catch (err) {
      console.error("Xabarlarni yuklashda xatolik:", err);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  // Live recalculate pricing
  useEffect(() => {
    const tour = TOURS_DATA.find(t => t.id === calcTourId);
    if (!tour) return;

    let basePrice = tour.price;
    let total = basePrice * calcGuests;

    // Apply corporate/family discount based on guest count
    let discountPercent = 0;
    if (calcGuests >= 10) {
      discountPercent = 12;
    } else if (calcGuests >= 5) {
      discountPercent = 7;
    }

    if (discountPercent > 0) {
      total = total * (1 - discountPercent / 100);
    }

    // Addons
    if (calcAddonOsh) total += 15 * calcGuests; // $15 per person
    if (calcAddonGuide) total += 50; // $50 flat fee
    if (calcAddonSpa) total += 25 * calcGuests; // $25 per person
    if (calcAddonTransfer) total += 40; // $40 flat fee

    setCalculatedTotal(Math.round(total));
  }, [calcTourId, calcGuests, calcAddonOsh, calcAddonGuide, calcAddonSpa, calcAddonTransfer]);

  // Book from calculator or quick actions
  const handleOpenBooking = (tour: any, prefillNotes: string = "", prefillCost: number = 0) => {
    setBookingTour({
      ...tour,
      estimatedCost: prefillCost || tour.price
    });
    setNewInquiryNotes(prefillNotes);
    // prefill 10 days out
    setNewInquiryDate(new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]); 
    setBookingSuccess(false);
    setFormErrorMessage("");
  };

  const handleOpenBookingPrefilled = (prefillData: { tourName: string; notes: string; totalCost: number }) => {
    const virtualTour = {
      id: "custom-ai-itinerary",
      name: prefillData.tourName,
      destination: lang === "ru" ? "Центральная Азия" : "Markaziy Osiyo",
      price: prefillData.totalCost,
    };
    handleOpenBooking(virtualTour, prefillData.notes, prefillData.totalCost);
  };

  // Submit booking to backend
  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormErrorMessage("");

    if (!newInquiryName.trim() || !newInquiryPhone.trim() || !newInquiryDate) {
      setFormErrorMessage(
        lang === "ru"
          ? "Пожалуйста, заполните обязательные поля: ФИО, телефон и дату начала."
          : "Iltimos, ismingiz, telefon raqamingiz va sanani to'liq kiriting!"
      );
      return;
    }

    setSubmittingInquiry(true);
    try {
      const bodyPayload = {
        tourId: bookingTour?.id,
        tourName: lang === "ru" && bookingTour?.name_ru ? bookingTour.name_ru : bookingTour?.name,
        fullName: newInquiryName,
        phone: newInquiryPhone,
        email: newInquiryEmail,
        startDate: newInquiryDate,
        guestsCount: calcGuests,
        totalCost: bookingTour?.estimatedCost || (bookingTour?.price * calcGuests),
        notes: newInquiryNotes
      };

      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bodyPayload)
      });

      if (res.ok) {
        setBookingSuccess(true);
        setNewInquiryName("");
        setNewInquiryPhone("");
        setNewInquiryEmail("");
        setNewInquiryNotes("");
        fetchInquiries(); // reload bookings
      } else {
        const errorData = await res.json();
        setFormErrorMessage(errorData.error || "Server processing error");
      }
    } catch (err) {
      console.error(err);
      setFormErrorMessage(
        lang === "ru"
          ? "Ошибка связи с сервером. Пожалуйста, попробуйте позже."
          : "Aloqada muammo yuz berdi. Iltimos, qaytadan urinib ko'ring."
      );
    } finally {
      setSubmittingInquiry(false);
    }
  };

  // Filtered tours with search support across bilingual fields
  const filteredTours = TOURS_DATA.filter((tour) => {
    const tourName = lang === "ru" && tour.name_ru ? tour.name_ru : tour.name;
    const tourDest = lang === "ru" && tour.destination_ru ? tour.destination_ru : tour.destination;
    const tourDesc = lang === "ru" && tour.description_ru ? tour.description_ru : tour.description;

    const matchesSearch = 
      tourName.toLowerCase().includes(searchTerm.toLowerCase()) || 
      tourDest.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tourDesc.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (selectedCategory === "barchasi") return matchesSearch;
    return matchesSearch && tour.tourType === selectedCategory;
  });

  // Theme support classes
  const rootBg = darkMode ? "bg-slate-950 text-slate-100" : "bg-stone-50 text-slate-800";
  const navBg = darkMode ? "bg-slate-900/95 border-slate-800" : "bg-white/95 border-stone-200";
  const logoText = darkMode ? "text-slate-100" : "text-teal-900";
  const selectTabBg = darkMode ? "bg-slate-950 border-slate-850" : "bg-stone-100 border-stone-200";
  const activeTabClass = "bg-gradient-to-r from-emerald-600 via-teal-700 to-teal-800 text-white shadow-md";
  const inactiveTabClass = darkMode ? "text-slate-400 hover:text-white" : "text-slate-650 hover:text-teal-900";
  const inputBgClass = darkMode ? "bg-slate-900 text-slate-100 border-slate-850" : "bg-white text-slate-800 border-stone-350";
  const blockCardBg = darkMode ? "bg-slate-900 border-slate-850" : "bg-white border-stone-200 shadow-md";

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${rootBg}`} id="turon-travel-root">
      
      {/* Beautiful Arabesque Gradient Top Margin Bar */}
      <div className="h-2 bg-gradient-to-r from-amber-500 via-emerald-600 to-indigo-950 w-full" />

      {/* HEADER NAVBAR */}
      <header className={`sticky top-0 z-40 backdrop-blur-md shadow-xs border-b ${navBg}`} id="main-navigation-menu">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          
          {/* Rebranded Turon Logo Component */}
          <div className="cursor-pointer" onClick={() => setActiveNavTab("turlar")}>
            <TuronLogo size="sm" withText={true} darkMode={darkMode} />
          </div>

          {/* Nav Tabs container */}
          <nav className={`hidden md:flex items-center gap-1.5 p-1 rounded-2xl border ${selectTabBg}`}>
            <button
              onClick={() => setActiveNavTab("turlar")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeNavTab === "turlar" ? activeTabClass : inactiveTabClass
              }`}
              type="button"
            >
              <Compass className="w-3.5 h-3.5" /> {t.exclusiveTours}
            </button>
            <button
              onClick={() => setActiveNavTab("planner")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeNavTab === "planner" ? activeTabClass : inactiveTabClass
              }`}
              type="button"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" /> {t.aiItinerary}
            </button>
            <button
              onClick={() => setActiveNavTab("chat")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeNavTab === "chat" ? activeTabClass : inactiveTabClass
              }`}
              type="button"
            >
              <Bot className="w-3.5 h-3.5 text-emerald-400" /> {t.aiAdvisor}
            </button>
            <button
              onClick={() => setActiveNavTab("benefits")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeNavTab === "benefits" ? activeTabClass : inactiveTabClass
              }`}
              type="button"
            >
              <Users className="w-3.5 h-3.5" /> {t.familyCorporate}
            </button>
          </nav>

          {/* Right Action Tools: Language selector, Dark Mode Toggle & Quick Calculator link */}
          <div className="hidden lg:flex items-center gap-4">
            
            {/* Language Toggle Selector */}
            <div className={`flex items-center p-0.5 rounded-xl border ${darkMode ? "bg-slate-950 border-slate-800" : "bg-stone-100 border-stone-200"}`}>
              <button
                onClick={() => setLang("uz")}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-black transition ${
                  lang === "uz"
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "text-slate-450 hover:text-slate-900 dark:text-slate-400"
                }`}
                title="O'zbekcha"
              >
                UZ
              </button>
              <button
                onClick={() => setLang("ru")}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-black transition ${
                  lang === "ru"
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "text-slate-455 hover:text-slate-950 dark:text-slate-400"
                }`}
                title="Русский"
              >
                RU
              </button>
            </div>

            {/* Dark & Light Theme toggle toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-xl border transition cursor-pointer ${
                darkMode 
                  ? "border-slate-800 bg-slate-950 text-amber-400 hover:text-amber-300" 
                  : "border-stone-200 bg-stone-100 text-slate-700 hover:bg-stone-200"
              }`}
              title={darkMode ? "Yorug' rejim" : "Tungi rejim"}
              type="button"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Quick Pricing anchor */}
            <a 
              href="#oriental-calculator"
              className="bg-amber-500 hover:bg-amber-600 text-teal-950 font-extrabold text-xs py-2.5 px-4 rounded-xl shadow-md transition-all flex items-center gap-1.5 border border-amber-400"
            >
              <Calculator className="w-4 h-4 animate-bounce" /> {t.calculateCost}
            </a>
          </div>

          {/* Mobile Menu Navigation Trigger */}
          <div className="flex items-center gap-2 md:hidden">
            
            {/* Mobile Mode Theme toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-xl border transition cursor-pointer ${
                darkMode ? "border-slate-800 bg-slate-950 text-amber-400" : "border-stone-250 bg-stone-100 text-slate-700"
              }`}
              type="button"
            >
              {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
              className={`p-2 rounded-lg ${darkMode ? "text-slate-300 hover:bg-slate-800" : "text-slate-700 hover:bg-stone-100"}`}
              type="button"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>

        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className={`md:hidden p-4 space-y-3 animate-fadeIn border-t ${darkMode ? "bg-slate-950 border-slate-850" : "bg-white border-stone-250"}`}>
            
            {/* Language selector in mobile view */}
            <div className="flex items-center justify-between pb-2 border-b border-stone-100 dark:border-slate-800">
              <span className="text-xs font-mono opacity-60">Language / Til:</span>
              <div className="flex gap-1">
                <button
                  onClick={() => { setLang("uz"); setMobileMenuOpen(false); }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold ${lang === "uz" ? "bg-emerald-600 text-white" : "border"}`}
                >
                  O'zbekcha
                </button>
                <button
                  onClick={() => { setLang("ru"); setMobileMenuOpen(false); }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold ${lang === "ru" ? "bg-emerald-600 text-white" : "border"}`}
                >
                  Русский
                </button>
              </div>
            </div>

            <button
              onClick={() => { setActiveNavTab("turlar"); setMobileMenuOpen(false); }}
              className={`w-full text-left px-4 py-3 rounded-lg text-sm font-bold flex items-center gap-2 ${
                activeNavTab === "turlar" ? "bg-emerald-500/10 text-emerald-500 border-l-4 border-emerald-600" : "text-slate-500"
              }`}
            >
              <Compass className="w-4 h-4" /> {t.exclusiveTours}
            </button>
            <button
              onClick={() => { setActiveNavTab("planner"); setMobileMenuOpen(false); }}
              className={`w-full text-left px-4 py-3 rounded-lg text-sm font-bold flex items-center gap-2 ${
                activeNavTab === "planner" ? "bg-emerald-500/10 text-emerald-500 border-l-4 border-emerald-600" : "text-slate-500"
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-500" /> {t.aiItinerary}
            </button>
            <button
              onClick={() => { setActiveNavTab("chat"); setMobileMenuOpen(false); }}
              className={`w-full text-left px-4 py-3 rounded-lg text-sm font-bold flex items-center gap-2 ${
                activeNavTab === "chat" ? "bg-emerald-500/10 text-emerald-500 border-l-4 border-emerald-600" : "text-slate-500"
              }`}
            >
              <Bot className="w-4 h-4 text-emerald-500" /> {t.aiAdvisor}
            </button>
            <button
              onClick={() => { setActiveNavTab("benefits"); setMobileMenuOpen(false); }}
              className={`w-full text-left px-4 py-3 rounded-lg text-sm font-bold flex items-center gap-2 ${
                activeNavTab === "benefits" ? "bg-emerald-500/10 text-emerald-500 border-l-4 border-emerald-600" : "text-slate-500"
              }`}
            >
              <Building className="w-4 h-4" /> {t.familyCorporate}
            </button>

            <div className="pt-3 border-t border-stone-250 dark:border-slate-800 space-y-2">
              <a href="tel:+998712003030" className="w-full text-center block py-2 border border-stone-205 text-slate-500 dark:text-slate-300 text-sm font-bold rounded-xl font-mono">
                📞 +998 (71) 200-30-30
              </a>
              <a href="#oriental-calculator" onClick={() => setMobileMenuOpen(false)} className="w-full text-center block py-2.5 bg-amber-500 text-teal-950 text-sm font-bold rounded-xl shadow">
                🧮 {t.calculateCost}
              </a>
            </div>
          </div>
        )}
      </header>

      {/* HERO BANNER SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-950 via-teal-900 to-indigo-950 text-white min-h-[460px] flex items-center border-b border-amber-500/10" id="oriental-hero-banner">
        
        {/* Oriental Geometric Mandala background overlay */}
        <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(#d97706_1.5px,transparent_1.5px)] [background-size:20px_20px]" />
        
        {/* Elegant colored arch shape mock overlay */}
        <div className="absolute right-0 bottom-0 top-0 w-2/5 hidden lg:block bg-gradient-to-l from-amber-500/10 via-transparent to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Lead Title Badge */}
            <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 font-bold text-[10px] tracking-wider uppercase px-3.5 py-1.5 rounded-full border border-emerald-400/20">
              <Award className="w-3.5 h-3.5 text-amber-400" /> {t.leadOperator}
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-extrabold leading-tight text-stone-100">
              <span className="text-amber-400 block font-sans text-lg tracking-widest uppercase md:mb-1 font-bold">Turon Travel</span>
              {t.heroTitle}
            </h1>

            <p className="text-xs md:text-sm text-stone-300 max-w-xl font-sans leading-relaxed">
              {t.heroSubtitle}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => { setActiveNavTab("turlar"); }}
                className="bg-amber-500 hover:bg-amber-600 text-teal-950 font-extrabold text-sm py-3 px-7 rounded-xl shadow-lg transition transform hover:-translate-y-0.5 cursor-pointer border border-amber-400"
                type="button"
              >
                {t.exploreToursBtn}
              </button>
              <button
                onClick={() => { setActiveNavTab("planner"); }}
                className="bg-transparent border border-emerald-400/40 text-emerald-200 hover:bg-emerald-500/10 font-bold text-sm py-3 px-6 rounded-xl transition flex items-center gap-1.5 cursor-pointer"
                type="button"
              >
                <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" /> {t.generateItineraryBtn}
              </button>
            </div>

            {/* Simple indicators */}
            <div className="grid grid-cols-3 gap-4 border-t border-stone-800 pt-6">
              <div>
                <p className="text-2xl md:text-3xl font-extrabold text-amber-400 font-mono">100%</p>
                <p className="text-[10px] text-stone-400 font-sans uppercase font-semibold">{t.trustIndex}</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-extrabold text-amber-400 font-mono">5,000+</p>
                <p className="text-[10px] text-stone-400 font-sans uppercase font-semibold">{t.happyTravelers}</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-extrabold text-amber-400 font-mono">30+</p>
                <p className="text-[10px] text-stone-400 font-sans uppercase font-semibold">{t.corporatePartners}</p>
              </div>
            </div>

          </div>

          {/* Quick AI Mini Promo Card on right */}
          <div className="lg:col-span-5 bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/15 shadow-2xl relative overflow-hidden text-left">
            <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/20 blur-2xl rounded-full" />
            
            <div className="flex items-center gap-3.5 mb-4 pb-4 border-b border-white/10">
              <div className="w-10 h-10 rounded-full bg-amber-400/20 flex items-center justify-center border border-amber-400/30">
                <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-stone-100">{t.aiPromoHeader}</h4>
                <p className="text-[11px] text-stone-400">{t.aiPromoSub}</p>
              </div>
            </div>

            <p className="text-xs text-stone-300 leading-relaxed mb-4">
              {t.aiPromoDesc}
            </p>

            <button
              onClick={() => setActiveNavTab("chat")}
              className="w-full bg-white text-emerald-950 hover:bg-slate-50 font-bold text-xs py-2.5 px-4 rounded-xl shadow transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-emerald-700" /> {t.aiPromoBtn}
            </button>
          </div>

        </div>
      </section>

      {/* ACTIVE NOTIFICATION FOR OUTSTANDING BOOKINGS */}
      {userInquiries.length > 0 && (
        <div className={`border-b py-3 font-sans transition-colors ${
          darkMode ? "bg-slate-900 border-slate-800 text-emerald-400" : "bg-emerald-50 border-emerald-150 text-emerald-800"
        }`}>
          <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2.5">
            <div className="flex items-center gap-2 text-xs md:text-sm text-left">
              <BookmarkCheck className="w-5 h-5 text-emerald-500 animate-bounce" />
              <span>{t.bookingNotifyPrev} <strong>{userInquiries.length} {t.activeBookingsCount}</strong> {t.bookingNotifyNext}</span>
            </div>
            <a 
              href="#my-bookings-list" 
              className={`text-xs font-bold px-3 py-1 rounded-lg border transition ${
                darkMode ? "bg-slate-950 border-emerald-500/20 text-emerald-400" : "bg-white border-emerald-200 text-emerald-700"
              }`}
            >
              {t.bookingNotifyBtn}
            </a>
          </div>
        </div>
      )}

      {/* CORE COMPONENT SECTIONS */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" id="main-content-layout">
        
        {/* TAB 1: CATALOG OF EXCLUSIVE SHARED TOURS */}
        {activeNavTab === "turlar" && (
          <div className="space-y-12">
            
            {/* Filter controls and descriptive cards */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6" id="tours-filters-section">
              <div className="space-y-2 max-w-xl text-left">
                <h2 className="text-2xl md:text-3xl font-serif font-extrabold text-teal-600 dark:text-teal-400 flex items-center gap-2">
                  <Compass className="w-7 h-7 text-amber-500" />
                  {t.exclusiveTours}
                </h2>
                <p className="text-xs md:text-sm text-stone-500 dark:text-slate-400 leading-relaxed">
                  {lang === "ru" 
                    ? "Укрепляющие корпоративный дух сплоченные приключения или безопасный, уютный и образовательный исторический досуг для всей вашей семьи в самом сердце Центральной Азии."
                    : "Jamoangizning hamjihatligini oshiruvchi korporativ sarguzashtlar yoki oilangiz va farzandlaringiz uchun qulay, shinam va xavfsiz tarixiy, tog'li dam olish sayohatlari."
                  }
                </p>
              </div>

              {/* Filtering Controls Row */}
              <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto">
                
                {/* Search Text field */}
                <input
                  type="text"
                  placeholder={t.searchPlaceholder}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={`w-full sm:w-60 border px-4 py-2.5 text-xs rounded-xl shadow-xs focus:outline-none focus:ring-1 focus:ring-teal-700 ${inputBgClass}`}
                />

                {/* Direct category filter switcher */}
                <div className={`flex items-center gap-1 p-1 rounded-xl w-full sm:w-auto justify-center ${
                  darkMode ? "bg-slate-900 border border-slate-850" : "bg-stone-200"
                }`}>
                  <button
                    onClick={() => setSelectedCategory("barchasi")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                      selectedCategory === "barchasi" 
                        ? darkMode ? "bg-slate-800 text-white" : "bg-white text-teal-950 shadow-xs" 
                        : "text-slate-500 hover:text-slate-900"
                    }`}
                  >
                    {t.filterAll}
                  </button>
                  <button
                    onClick={() => setSelectedCategory("oilaviy")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition flex items-center gap-1 cursor-pointer ${
                      selectedCategory === "oilaviy" 
                        ? "bg-rose-600 text-white shadow-xs" 
                        : "text-slate-500 hover:text-slate-900"
                    }`}
                  >
                    <Heart className="w-3 h-3 fill-rose-500 stroke-rose-500 text-white" /> {t.filterFamily}
                  </button>
                  <button
                    onClick={() => setSelectedCategory("korporativ")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition flex items-center gap-1 cursor-pointer ${
                      selectedCategory === "korporativ" 
                        ? "bg-indigo-600 text-white shadow-xs" 
                        : "text-slate-500 hover:text-slate-900"
                    }`}
                  >
                    <Building className="w-3 h-3 text-white" /> {t.filterCorporate}
                  </button>
                </div>

              </div>
            </div>

            {/* Tours Card Bento style Grid */}
            {filteredTours.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="tours-bento-grid">
                {filteredTours.map((tour) => {
                  const tourName = lang === "ru" && tour.name_ru ? tour.name_ru : tour.name;
                  const tourDest = lang === "ru" && tour.destination_ru ? tour.destination_ru : tour.destination;
                  const tourDur = lang === "ru" && tour.duration_ru ? tour.duration_ru : tour.duration;
                  const tourDesc = lang === "ru" && tour.description_ru ? tour.description_ru : tour.description;
                  const tourFeatures = lang === "ru" && tour.features_ru ? tour.features_ru : tour.features;

                  return (
                    <div 
                      key={tour.id} 
                      className={`rounded-3xl overflow-hidden border flex flex-col group transition-all duration-300 hover:shadow-xl ${blockCardBg}`}
                      id={`tour-card-${tour.id}`}
                    >
                      {/* Brand Thumbnail & badge tags */}
                      <div className="relative h-56 overflow-hidden">
                        <img 
                          src={tour.image} 
                          alt={tourName} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 referrer-hack"
                          referrerPolicy="no-referrer"
                        />
                        
                        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 to-transparent" />

                        {/* Floating badges */}
                        <div className="absolute top-4 left-4 flex gap-1.5 flex-wrap">
                          {tour.tourType === "oilaviy" ? (
                            <span className="bg-rose-600 text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                              <Heart className="w-3 h-3 fill-white" /> {t.filterFamily}
                            </span>
                          ) : tour.tourType === "korporativ" ? (
                            <span className="bg-indigo-600 text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                              <Building className="w-3 h-3" /> {t.filterCorporate}
                            </span>
                          ) : (
                            <span className="bg-teal-700 text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full shadow-md">
                              Universal
                            </span>
                          )}

                          <span className="bg-stone-900/85 backdrop-blur-xs text-amber-400 text-[10px] font-mono font-bold px-3 py-1 rounded-full border border-amber-500/20">
                            {tourDur}
                          </span>
                        </div>

                        {/* Map pins indicating destination */}
                        <div className="absolute bottom-3 left-4 text-white text-xs font-sans tracking-wide flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
                          <strong className="drop-shadow-xs">{tourDest}</strong>
                        </div>
                      </div>

                      {/* Decisive Metadata Content */}
                      <div className="p-6 flex-1 flex flex-col justify-between space-y-4 text-left">
                        <div className="space-y-2">
                          
                          {/* Stars */}
                          <div className="flex items-center gap-1 text-amber-500 text-xs">
                            <Star className="w-3.5 h-3.5 fill-amber-500" />
                            <span className="font-bold text-slate-800 dark:text-slate-200">{tour.rating}</span>
                            <span className="text-slate-400 font-sans">({tour.reviewsCount})</span>
                          </div>

                          <h3 className="font-serif font-extrabold text-lg text-teal-950 dark:text-slate-150 group-hover:text-amber-500 transition line-clamp-1">
                            {tourName}
                          </h3>

                          <p className="text-slate-600 dark:text-slate-400 text-xs line-clamp-3 leading-relaxed font-sans min-h-[50px]">
                            {tourDesc}
                          </p>
                        </div>

                        {/* Top Advantages Box */}
                        <div className={`rounded-xl p-3 space-y-1.5 border ${darkMode ? "bg-slate-950 border-slate-850" : "bg-stone-50 border-stone-150"}`}>
                          <p className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider">{t.advantagesLabel}</p>
                          {tourFeatures.slice(0, 2).map((feat: string, index: number) => (
                            <div key={index} className="flex items-start gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-sans">
                              <span className="shrink-0 font-bold">✓</span>
                              <span className="line-clamp-1">{feat}</span>
                            </div>
                          ))}
                        </div>

                        {/* Price tiering and active booking trigger row */}
                        <div className={`border-t pt-4 flex items-center justify-between ${darkMode ? "border-slate-850" : "border-stone-150"}`}>
                          <div>
                            <p className="text-[10px] text-slate-400 font-sans">{t.startingPrice}</p>
                            <p className="text-xl font-extrabold text-teal-900 dark:text-amber-500 font-mono flex items-baseline">
                              ${tour.price} <span className="text-xs font-mono text-slate-500 ml-1">/ kishi</span>
                            </p>
                          </div>

                          <div className="flex gap-1.5">
                            <button
                              onClick={() => setSelectedTour(tour)}
                              className={`p-2.5 border rounded-lg transition overflow-hidden cursor-pointer ${
                                darkMode 
                                  ? "border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800" 
                                  : "border-stone-300 text-slate-600 hover:text-teal-950 hover:bg-stone-100"
                              }`}
                              title={t.detailsBtn}
                              type="button"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => {
                                setCalcTourId(tour.id);
                                const el = document.getElementById("oriental-calculator");
                                if (el) el.scrollIntoView({ behavior: "smooth" });
                              }}
                              className="bg-teal-900 hover:bg-teal-950 dark:bg-emerald-600 dark:hover:bg-emerald-700 text-white font-bold text-xs py-2 px-3.5 rounded-lg shadow-sm transition cursor-pointer"
                              type="button"
                            >
                              {t.calculateBtn}
                            </button>
                          </div>
                        </div>

                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className={`text-center py-12 rounded-3xl border ${darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-stone-200"}`} id="empty-search-state">
                <p className="text-slate-400 font-mono text-sm">{t.emptySearch}</p>
                <button 
                  onClick={() => { setSearchTerm(""); setSelectedCategory("barchasi"); }} 
                  className="mt-3 text-emerald-500 font-bold hover:underline text-xs cursor-pointer"
                  type="button"
                >
                  {t.clearFilters}
                </button>
              </div>
            )}

            {/* INTERACTIVE ORIENTAL CALCULATOR SECTION */}
            <section className="bg-gradient-to-tr from-teal-900 via-indigo-950 to-emerald-950 rounded-3xl p-6 md:p-10 text-white relative overflow-hidden shadow-2xl space-y-8" id="oriental-calculator">
              
              {/* Islamic/Oriental Mandala Lattice Overlay */}
              <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#f59e0b_1.5px,transparent_1.5px)] [background-size:24px_24px] pointer-events-none" />

              <div className="max-w-4xl mx-auto space-y-6">
                
                <div className="text-center space-y-2">
                  <span className="text-amber-400 font-mono font-bold text-xs tracking-widest uppercase">{t.calcSystemHeader}</span>
                  <h2 className="text-2xl md:text-3xl font-serif font-extrabold tracking-wide flex items-center justify-center gap-2">
                    <Calculator className="w-8 h-8 text-amber-500 animate-pulse" />
                    {t.calcTitle}
                  </h2>
                  <p className="text-xs md:text-sm text-stone-300 max-w-xl mx-auto leading-relaxed">
                    {t.calcDesc}
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start bg-black/20 p-5 md:p-8 rounded-2xl border border-white/10 text-left">
                  
                  {/* Left Parameter Panel Column */}
                  <div className="lg:col-span-7 space-y-5">
                    
                    {/* Tour Dropdown */}
                    <div>
                      <label htmlFor="calculator-tour-dropdown" className="block text-[10px] font-mono text-amber-400 uppercase tracking-widest mb-1.5">{t.calcDestLabel}</label>
                      <select
                        id="calculator-tour-dropdown"
                        value={calcTourId}
                        onChange={(e) => setCalcTourId(e.target.value)}
                        className="w-full bg-slate-900/80 text-stone-100 border border-white/20 py-3 px-4 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 hover:bg-slate-900 transition-all font-sans cursor-pointer"
                      >
                        {TOURS_DATA.map((tItem) => {
                          const nameLabel = lang === "ru" && tItem.name_ru ? tItem.name_ru : tItem.name;
                          return (
                            <option key={tItem.id} value={tItem.id} className="text-slate-800 bg-white">
                              {nameLabel} (1x Boshlang'ich: ${tItem.price})
                            </option>
                          );
                        })}
                      </select>
                    </div>

                    {/* Companion Selector */}
                    <div>
                      <div className="flex justify-between items-center mb-1.5">
                        <label className="block text-[10px] font-mono text-amber-400 uppercase tracking-widest">{t.calcGuestsLabel}</label>
                        <span className="text-xs bg-amber-500/20 text-amber-350 font-mono py-0.5 px-2.5 rounded font-bold">
                          {calcGuests} {t.calcGuestCount}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setCalcGuests(prev => Math.max(1, prev - 1))}
                          className="w-11 h-11 rounded-lg bg-white/10 font-bold hover:bg-white/15 flex items-center justify-center text-sm cursor-pointer"
                        >
                          -
                        </button>
                        <input
                          type="number"
                          min="1"
                          max="80"
                          value={calcGuests}
                          onChange={(e) => setCalcGuests(Math.max(1, Number(e.target.value)))}
                          className="flex-1 bg-white/10 text-stone-100 text-center border border-white/25 py-2 px-3 rounded-lg font-sans font-bold text-sm focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setCalcGuests(prev => Math.min(80, prev + 1))}
                          className="w-11 h-11 rounded-lg bg-white/10 font-bold hover:bg-white/15 flex items-center justify-center text-sm cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                      
                      {/* Active discount code visual badges */}
                      <div className="text-left">
                        {calcGuests >= 10 ? (
                          <p className="text-[11px] text-emerald-400 font-sans mt-2 font-semibold">{t.calcCorporateDiscountTag}</p>
                        ) : calcGuests >= 5 ? (
                          <p className="text-[11px] text-emerald-300 font-sans mt-2 font-semibold">{t.calcFamilyDiscountTag}</p>
                        ) : (
                          <p className="text-[10px] text-stone-400 font-sans mt-2">{t.calcNoDiscountTag}</p>
                        )}
                      </div>
                    </div>

                    {/* Sharqona Premium Custom Choice Addons */}
                    <div className="space-y-3 pt-2">
                      <label className="block text-[10px] font-mono text-amber-400 uppercase tracking-widest">{t.calcAddonsLabel}</label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
                        
                        <label className="flex items-center gap-3 p-3 bg-white/5 hover:bg-white/10 rounded-xl cursor-pointer border border-white/10 transition">
                          <input
                            type="checkbox"
                            checked={calcAddonOsh}
                            onChange={(e) => setCalcAddonOsh(e.target.checked)}
                            className="w-4 h-4 accent-amber-500 text-teal-950 rounded"
                          />
                          <div>
                            <p className="text-xs font-bold text-stone-100">{t.calcAddonOsh}</p>
                            <p className="text-[10px] text-stone-400">{t.calcAddonOshDesc}</p>
                          </div>
                        </label>

                        <label className="flex items-center gap-3 p-3 bg-white/5 hover:bg-white/10 rounded-xl cursor-pointer border border-white/10 transition">
                          <input
                            type="checkbox"
                            checked={calcAddonGuide}
                            onChange={(e) => setCalcAddonGuide(e.target.checked)}
                            className="w-4 h-4 accent-amber-500 text-teal-950 rounded"
                          />
                          <div>
                            <p className="text-xs font-bold text-stone-100">{t.calcAddonGuide}</p>
                            <p className="text-[10px] text-stone-400">{t.calcAddonGuideDesc}</p>
                          </div>
                        </label>

                        <label className="flex items-center gap-3 p-3 bg-white/5 hover:bg-white/10 rounded-xl cursor-pointer border border-white/10 transition">
                          <input
                            type="checkbox"
                            checked={calcAddonSpa}
                            onChange={(e) => setCalcAddonSpa(e.target.checked)}
                            className="w-4 h-4 accent-amber-500 text-teal-950 rounded"
                          />
                          <div>
                            <p className="text-xs font-bold text-stone-100">{t.calcAddonSpa}</p>
                            <p className="text-[10px] text-stone-400">{t.calcAddonSpaDesc}</p>
                          </div>
                        </label>

                        <label className="flex items-center gap-3 p-3 bg-white/5 hover:bg-white/10 rounded-xl cursor-pointer border border-white/10 transition">
                          <input
                            type="checkbox"
                            checked={calcAddonTransfer}
                            onChange={(e) => setCalcAddonTransfer(e.target.checked)}
                            className="w-4 h-4 accent-amber-500 text-teal-950 rounded"
                          />
                          <div>
                            <p className="text-xs font-bold text-stone-100">{t.calcAddonTransfer}</p>
                            <p className="text-[10px] text-stone-400">{t.calcAddonTransferDesc}</p>
                          </div>
                        </label>

                      </div>
                    </div>

                  </div>

                  {/* Pricing Output panel */}
                  <div className="lg:col-span-5 bg-teal-950/80 rounded-2xl p-6 border border-amber-500/20 text-center space-y-5">
                    <p className="text-[10px] font-mono text-amber-400 uppercase tracking-widest">{t.calcBillHeader}</p>
                    
                    <div className="space-y-1">
                      <p className="text-4xl md:text-5xl font-mono font-black text-amber-400">
                        ${calculatedTotal}
                      </p>
                      <p className="text-[11px] text-stone-300 font-sans">{t.calcBillSub}</p>
                      <p className="text-[11px] text-amber-500/80 font-mono">
                        ≃ {Math.round(calculatedTotal * 12800).toLocaleString()} UZS
                      </p>
                    </div>

                    <div className="border-t border-white/10 pt-4 space-y-2 text-left text-xs text-stone-300">
                      <div className="flex justify-between">
                        <span>{t.calcBillGuests}</span>
                        <span>{calcGuests} {t.calcGuestCount}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>{t.calcBillBase}</span>
                        <span>${TOURS_DATA.find(t => t.id === calcTourId)?.price}</span>
                      </div>
                      
                      {calcGuests >= 10 && (
                        <div className="flex justify-between text-emerald-400 font-semibold">
                          <span>{t.calcBillDiscount} (Corporate):</span>
                          <span>-12%</span>
                        </div>
                      )}
                      {calcGuests >= 5 && calcGuests < 10 && (
                        <div className="flex justify-between text-emerald-400 font-semibold">
                          <span>{t.calcBillDiscount} (Family):</span>
                          <span>-7%</span>
                        </div>
                      )}

                      <div className="flex justify-between">
                        <span>{t.calcAddonOsh}:</span>
                        <span>{calcAddonOsh ? "✓" : "—"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>{t.calcAddonGuide}:</span>
                        <span>{calcAddonGuide ? "✓" : "—"}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        const targetTour = TOURS_DATA.find(tm => tm.id === calcTourId);
                        let subnotes = lang === "ru"
                          ? `Рассчитанная группа: ${calcGuests} чел.`
                          : `Hisoblangan guruh soni: ${calcGuests} kishi.`;
                        if (calcAddonOsh) subnotes += lang === "ru" ? " Плов включен." : " Qo'shimcha Milliy osh tayyorlash kiritilgan.";
                        if (calcAddonGuide) subnotes += lang === "ru" ? " Личный гид включен." : " VIP shaxsiy gid biriktirilgan.";
                        if (calcAddonSpa) subnotes += lang === "ru" ? " Хаммам включен." : " Sharqona Hammam kiritilgan.";
                        if (calcAddonTransfer) subnotes += lang === "ru" ? " VIP трансфер включен." : " VIP aeroport transport kiritilgan.";
                        
                        handleOpenBooking(targetTour, subnotes, calculatedTotal);
                      }}
                      className="w-full bg-amber-500 hover:bg-amber-600 text-teal-950 font-black text-xs sm:text-sm py-4 px-6 rounded-xl shadow-lg transition-all transform hover:-translate-y-0.5 cursor-pointer border border-amber-400"
                    >
                      {t.calcBookCTA}
                    </button>
                  </div>

                </div>

              </div>
            </section>

          </div>
        )}

        {/* TAB 2: AI MULTI-DAY ITINERARY PLANNER DETAILED */}
        {activeNavTab === "planner" && (
          <div className="space-y-6">
            <div className="text-center space-y-2 max-w-2xl mx-auto mb-6 text-left sm:text-center">
              <span className="text-emerald-500 dark:text-emerald-400 font-mono font-bold text-xs tracking-widest uppercase">{t.plannerSystemHeader}</span>
              <h2 className="text-2xl md:text-3xl font-serif font-extrabold text-teal-600 dark:text-teal-400">
                {t.plannerTitle}
              </h2>
              <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
                {t.plannerDesc}
              </p>
            </div>

            <CustomItineraryPlanner onOpenBooking={handleOpenBookingPrefilled} lang={lang} darkMode={darkMode} />
          </div>
        )}

        {/* TAB 3: CHAT AGENT PANEL */}
        {activeNavTab === "chat" && (
          <div className="space-y-6">
            <div className="text-center space-y-2 max-w-2xl mx-auto mb-6 text-left sm:text-center">
              <span className="text-emerald-500 dark:text-emerald-400 font-mono font-bold text-xs tracking-widest uppercase">{t.chatSystemHeader}</span>
              <h2 className="text-2xl md:text-3xl font-serif font-extrabold text-teal-600 dark:text-teal-400">
                {t.chatTitle}
              </h2>
              <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
                {t.chatDesc}
              </p>
            </div>

            <div className="max-w-3xl mx-auto">
              <AIAdvisor lang={lang} darkMode={darkMode} />
            </div>
          </div>
        )}

        {/* TAB 4: FAMILY VS CORPORATE ADVANTAGES */}
        {activeNavTab === "benefits" && (
          <div className="space-y-12">
            
            <div className="bg-gradient-to-tr from-teal-900 via-teal-950 to-emerald-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-md text-left">
              <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px] opacity-[0.03]" />
              <div className="max-w-2xl relative z-10 space-y-3">
                <h2 className="text-2xl md:text-3xl font-serif font-extrabold">{t.familyToursHeader} & {t.corporateToursHeader}</h2>
                <p className="text-xs text-stone-200 leading-relaxed font-sans">
                  {lang === "ru" 
                    ? "Мы относимся к каждой поездке не просто как к транспортной перевозке, а как к шедевру восточного гостеприимства и сближения людей. Каждое наше направление усилено профессиональным гидом и круглосуточным сопровождением."
                    : "Biz har bir sayohat turiga shunchaki logistika deb emas, balki odamlarni yaqinlashtiradigan sharqona xotira asari sifatida munosabat bildiramiz. Har ikkala yo'nalishimiz ham shaxsiy gid va g'amxo'r menedjment bilan qurollangan."
                  }
                </p>
              </div>
            </div>

            {/* Side-by-side display cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              
              {/* Family block */}
              <div className={`rounded-3xl p-6 md:p-8 border shadow-md space-y-5 transition-colors ${
                darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-rose-100"
              }`}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center">
                    <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-extrabold text-teal-950 dark:text-white leading-tight">{t.familyToursHeader}</h3>
                    <p className="text-xs text-slate-400 font-sans">{t.familyToursSub}</p>
                  </div>
                </div>

                <p className="text-xs md:text-sm text-slate-600 dark:text-slate-350 leading-relaxed font-sans">
                  {t.familyToursDesc}
                </p>

                <ul className="space-y-3 font-sans text-xs md:text-sm text-slate-600 dark:text-slate-350">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold shrink-0">✓</span>
                    <span>{t.familyToursF1}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold shrink-0">✓</span>
                    <span>{t.familyToursF2}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold shrink-0">✓</span>
                    <span>{t.familyToursF3}</span>
                  </li>
                </ul>

                <button 
                  onClick={() => { setSelectedCategory("oilaviy"); setActiveNavTab("turlar"); }} 
                  className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold py-3.5 px-4 rounded-xl text-xs shadow-xs transition duration-150 cursor-pointer"
                  type="button"
                >
                  {t.familyToursCTA}
                </button>
              </div>

              {/* Corporate block */}
              <div className={`rounded-3xl p-6 md:p-8 border shadow-md space-y-5 transition-colors ${
                darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-indigo-100"
              }`}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                    <Building className="w-6 h-6 text-indigo-500" />
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-extrabold text-teal-950 dark:text-white leading-tight">{t.corporateToursHeader}</h3>
                    <p className="text-xs text-slate-400 font-sans">{t.corporateToursSub}</p>
                  </div>
                </div>

                <p className="text-xs md:text-sm text-slate-600 dark:text-slate-355 leading-relaxed font-sans">
                  {t.corporateToursDesc}
                </p>

                <ul className="space-y-3 font-sans text-xs md:text-sm text-slate-600 dark:text-slate-350">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold shrink-0">✓</span>
                    <span>{t.corporateToursF1}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold shrink-0">✓</span>
                    <span>{t.corporateToursF2}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold shrink-0">✓</span>
                    <span>{t.corporateToursF3}</span>
                  </li>
                </ul>

                <button 
                  onClick={() => { setSelectedCategory("korporativ"); setActiveNavTab("turlar"); }} 
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 px-4 rounded-xl text-xs shadow-xs transition duration-150 cursor-pointer"
                  type="button"
                >
                  {t.corporateToursCTA}
                </button>
              </div>

            </div>

          </div>
        )}

        {/* REVIEWS & TRIPS TESTIMONIALS */}
        <section className="mt-20 space-y-8" id="testimonials-carousel">
          <div className="text-center space-y-2">
            <span className="text-emerald-500 dark:text-emerald-400 font-bold font-mono text-xs tracking-widest uppercase">{t.testimonialsHeader}</span>
            <h2 className="text-2xl md:text-3xl font-serif font-extrabold text-teal-650 dark:text-teal-400">{t.testimonialsTitle}</h2>
            <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 max-w-lg mx-auto font-sans leading-relaxed">
              {t.testimonialsDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {TESTIMONIALS.map((tc) => {
              const tcRole = lang === "ru" && tc.role_ru ? tc.role_ru : tc.role;
              const tcComment = lang === "ru" && tc.comment_ru ? tc.comment_ru : tc.comment;

              return (
                <div 
                  key={tc.id} 
                  className={`rounded-3xl p-6 border relative flex flex-col justify-between space-y-4 transition ${
                    darkMode ? "bg-slate-900 border-slate-850" : "bg-white border-stone-200"
                  }`}
                >
                  <span className="absolute top-4 right-6 text-slate-350 dark:text-slate-800 font-serif text-6xl select-none leading-none">“</span>

                  <p className="text-slate-600 dark:text-slate-300 text-xs md:text-sm italic leading-relaxed relative z-10 font-sans">
                    "{tcComment}"
                  </p>

                  <div className="flex items-center gap-3 pt-2">
                    <img 
                      src={tc.avatar} 
                      alt={tc.name} 
                      className="w-11 h-11 rounded-full object-cover border border-amber-300 referrer-hack"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="text-xs font-extrabold text-teal-900 dark:text-amber-500 font-sans">{tc.name}</h4>
                      <p className="text-[10px] text-slate-400 font-sans">{tcRole}</p>
                      <div className="flex items-center gap-0.5 text-amber-500 mt-1">
                        {[...Array(tc.rating)].map((_, idx) => (
                          <Star key={idx} className="w-3 h-3 fill-amber-500 text-amber-500" />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ACTIVE BOOKINGS STATS */}
        <section className="mt-20 border-t border-stone-200 dark:border-slate-800 pt-16 space-y-8" id="my-bookings-list text-left">
          <div className={`rounded-3xl p-6 md:p-8 border space-y-6 text-left ${
            darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-stone-200"
          }`}>
            
            <div className="flex items-center justify-between border-b pb-4 border-stone-150 dark:border-slate-800">
              <div className="flex items-center gap-2 text-teal-950 dark:text-white">
                <BookmarkCheck className="w-6 h-6 text-emerald-500" />
                <h3 className="text-lg md:text-xl font-serif font-extrabold">{t.activeBookingsHeader}</h3>
              </div>
              <span className="text-[10px] bg-emerald-500/15 text-emerald-500 dark:text-emerald-400 font-mono tracking-wider py-1 px-3 rounded-full">
                {userInquiries.length} {t.activeBookingsCount}
              </span>
            </div>

            {userInquiries.length > 0 ? (
              <div className="divide-y divide-stone-100 dark:divide-slate-800">
                {userInquiries.map((inq: any) => (
                  <div key={inq.id} className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 font-sans first:pt-0">
                    <div>
                      <h4 className="text-sm font-bold text-teal-950 dark:text-slate-100 flex items-center gap-2">
                        {inq.tourName}
                        <span className="inline-block px-2 py-0.5 rounded bg-amber-500/10 text-[10px] text-amber-500 font-bold border border-amber-500/20 uppercase tracking-widest font-mono">
                          {t.activeBookingsId} {inq.id.toUpperCase()}
                        </span>
                      </h4>
                      
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400 font-mono mt-1 pt-0.5">
                        <span>{t.activeBookingsDate} <strong>{inq.startDate}</strong></span>
                        <span>{t.activeBookingsGuests} <strong>{inq.guestsCount} ta</strong></span>
                        <span>{t.activeBookingsContact} <strong>{inq.fullName} ({inq.phone})</strong></span>
                      </div>

                      {inq.notes && (
                        <p className="text-xs text-slate-400 italic mt-1.5 bg-stone-50 dark:bg-slate-950 py-1.5 px-3 border-l-2 border-emerald-500">
                          {t.activeBookingsNote} {inq.notes}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-4 self-end md:self-center shrink-0">
                      <div className="text-right font-mono">
                        <p className="text-[10px] text-slate-400 dark:text-slate-400">{t.activeBookingsCostEst}</p>
                        <p className="text-sm font-extrabold text-teal-900 dark:text-amber-500">${inq.totalCost}</p>
                      </div>

                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/10 text-amber-500 text-xs font-semibold uppercase tracking-wider font-sans border border-amber-500/20">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                        {t.activeBookingsPending}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6 text-slate-405 dark:text-slate-400 font-sans text-xs">
                {t.activeBookingsNone}
              </div>
            )}

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-teal-950 text-white mt-24 border-t border-stone-800" id="turon-travel-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-12 gap-8 text-sm text-left">
          
          <div className="md:col-span-4 space-y-4">
            <TuronLogo size="md" withText={true} darkMode={true} />
            
            <p className="text-stone-405 text-xs leading-relaxed font-sans text-slate-300">
              {t.footerAbout}
            </p>

            <div className="pt-2 border-t border-stone-800/80">
              <p className="text-[10px] text-stone-500 font-mono">Yordam / Savollar:</p>
              <a href="mailto:info@turontravel.uz" className="text-xs hover:text-amber-400 text-stone-300 flex items-center gap-1 font-mono">
                <Mail className="w-3.5 h-3.5 text-amber-500" /> info@turontravel.uz
              </a>
            </div>
          </div>

          {/* Quick Sections linking */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-widest text-amber-400 font-mono">{t.footerSections}</h4>
            <div className="flex flex-col gap-2 font-sans font-medium text-stone-350">
              <button onClick={() => { setActiveNavTab("turlar"); }} className="hover:text-amber-400 transition text-left text-xs text-slate-300 cursor-pointer">🗺 {t.exclusiveTours}</button>
              <button onClick={() => { setActiveNavTab("planner"); }} className="hover:text-amber-400 transition text-left text-xs text-amber-300 cursor-pointer">🤖 {t.aiItinerary}</button>
              <button onClick={() => { setActiveNavTab("chat"); }} className="hover:text-amber-400 transition text-left text-xs text-slate-300 cursor-pointer">💬 {t.aiAdvisor}</button>
              <button onClick={() => { setActiveNavTab("benefits"); }} className="hover:text-amber-400 transition text-left text-xs text-slate-300 cursor-pointer">🏢 {t.familyCorporate}</button>
            </div>
          </div>

          {/* Destinations */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-widest text-amber-400 font-mono">{t.footerDestinations}</h4>
            <div className="flex flex-col gap-2 font-sans text-xs text-stone-400 text-slate-300">
              <span>● Samarqand va Buxoro</span>
              <span>● Shimbuloq va Amirsoy cho'qqilari</span>
              <span>● Issiqko'l sohillari, Semeynovka</span>
              <span>● Marg'uzor yetti ko'li safari</span>
              <span>● Mo'ynoq va Orol dengizi o'tovlari</span>
            </div>
          </div>

          {/* Address info */}
          <div className="md:col-span-2 space-y-3 font-sans">
            <h4 className="font-bold text-xs uppercase tracking-widest text-amber-400 font-mono">{t.footerAddressHeader}</h4>
            <p className="text-xs text-stone-400 leading-relaxed text-slate-300">
              {t.footerAddress}
            </p>
            <p className="text-[10px] text-stone-500 font-semibold">{t.footerAddressSub}</p>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 border-t border-stone-850 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 font-mono gap-2">
          <span>&copy; {new Date().getFullYear()} {t.footerCopyRight}</span>
          <span>{t.footerSlogan}</span>
        </div>
      </footer>


      {/* DETAIL MODAL FOR SELECTED TOUR */}
      {selectedTour && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className={`rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto border shadow-2xl relative ${
            darkMode ? "bg-slate-900 border-slate-800 text-slate-100" : "bg-white border-stone-250 text-slate-800"
          }`}>
            
            {/* Close */}
            <button
              onClick={() => setSelectedTour(null)}
              className="absolute top-4 right-4 z-15 p-2 bg-black/40 hover:bg-black/60 text-white rounded-full transition cursor-pointer"
              type="button"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header Image */}
            <div className="relative h-60">
              <img 
                src={selectedTour.image} 
                alt={lang === "ru" && selectedTour.name_ru ? selectedTour.name_ru : selectedTour.name} 
                className="w-full h-full object-cover referrer-hack"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute bottom-5 left-6 text-white text-left space-y-1">
                <span className="bg-amber-500 text-teal-950 font-bold text-[9px] uppercase tracking-widest px-2.5 py-0.5 rounded-full">
                  {(lang === "ru" && selectedTour.duration_ru ? selectedTour.duration_ru : selectedTour.duration)} • {selectedTour.tourType || "Barchasi uchun"}
                </span>
                <h3 className="text-xl md:text-2xl font-serif font-extrabold">{lang === "ru" && selectedTour.name_ru ? selectedTour.name_ru : selectedTour.name}</h3>
                <p className="text-xs text-stone-200 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-amber-500" /> {lang === "ru" && selectedTour.destination_ru ? selectedTour.destination_ru : selectedTour.destination}
                </p>
              </div>
            </div>

            {/* Contents */}
            <div className="p-6 md:p-8 space-y-6 text-left">
              
              {/* Description */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold font-mono uppercase tracking-wider text-teal-600 dark:text-teal-400 border-b pb-1.5 border-stone-150 dark:border-slate-800">{t.modalAboutHeader}</h4>
                <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                  {lang === "ru" && selectedTour.description_ru ? selectedTour.description_ru : selectedTour.description}
                </p>
              </div>

              {/* Day by Day itinerary list */}
              <div className="space-y-4">
                <h4 className="text-xs font-semibold font-mono uppercase tracking-wider text-teal-600 dark:text-teal-400 border-b pb-1.5 border-stone-150 dark:border-slate-800">{t.modalItineraryHeader}</h4>
                
                <div className="space-y-3.5 relative before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-stone-200 dark:before:bg-slate-850 pb-2">
                  {selectedTour.itinerary.map((item: any, idx: number) => {
                    const stepTitle = lang === "ru" && item.title_ru ? item.title_ru : item.title;
                    const stepDesc = lang === "ru" && item.description_ru ? item.description_ru : item.description;

                    return (
                      <div key={idx} className="flex gap-3 relative z-10 text-xs md:text-sm">
                        <div className="w-7 h-7 rounded-full bg-teal-850 text-white flex items-center justify-center font-bold text-xs shrink-0 bg-gradient-to-tr from-emerald-600 to-teal-800 shadow-md">
                          {item.day}
                        </div>
                        <div className={`p-3 rounded-xl border flex-1 space-y-1 ${
                          darkMode ? "bg-slate-950 border-slate-850" : "bg-stone-50 border-stone-150"
                        }`}>
                          <h5 className="font-bold text-teal-900 dark:text-amber-500 font-sans">{stepTitle}</h5>
                          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{stepDesc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Inclusions and exclusions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-3 border-t border-stone-150 dark:border-slate-800 text-left">
                <div className="space-y-1.5">
                  <p className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider">{t.modalIncludedHeader}</p>
                  {(lang === "ru" && selectedTour.included_ru ? selectedTour.included_ru : selectedTour.included).map((inc: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-sans font-medium">
                      <span className="text-emerald-500 shrink-0 font-bold">✓</span>
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-1.5">
                  <p className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider">{t.modalExcludedHeader}</p>
                  {(lang === "ru" && selectedTour.excluded_ru ? selectedTour.excluded_ru : selectedTour.excluded).map((exc: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-1.5 text-xs text-rose-500 dark:text-rose-450 font-sans">
                      <span className="text-rose-400 shrink-0 font-bold">✕</span>
                      <span>{exc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Modal CTA */}
              <div className="pt-5 border-t border-stone-150 dark:border-slate-850 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] text-slate-450 dark:text-slate-400 font-sans">{t.modalEstPrice}</p>
                  <p className="text-2xl font-serif font-black text-teal-900 dark:text-amber-500">${selectedTour.price}</p>
                </div>

                <div className="flex gap-2 w-full sm:w-auto">
                  <button
                    onClick={() => setSelectedTour(null)}
                    className={`flex-1 sm:flex-initial px-4 py-2.5 border rounded-xl text-xs font-bold transition cursor-pointer ${
                      darkMode 
                        ? "border-slate-850 text-slate-400 hover:bg-slate-850" 
                        : "border-stone-300 text-slate-600 hover:bg-stone-50"
                    }`}
                    type="button"
                  >
                    {t.modalClose}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const costEst = selectedTour.price * calcGuests;
                      setSelectedTour(null);
                      const preNotes = lang === "ru" 
                        ? "Заказ отправлен со страницы просмотра деталей."
                        : "Batafsil ma'lumotlar oynasidan yo'llandi.";
                      handleOpenBooking(selectedTour, preNotes, costEst);
                    }}
                    className="flex-1 sm:flex-initial bg-amber-500 hover:bg-amber-600 text-teal-950 font-extrabold px-6 py-2.5 rounded-xl text-xs shadow-md transition transform hover:-translate-y-0.5 cursor-pointer border border-amber-400"
                  >
                    {t.modalBookNow}
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}


      {/* FORM MODAL FOR SUBMITTING BOOKING / INQUIRY */}
      {bookingTour && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className={`rounded-3xl max-w-lg w-full overflow-hidden border shadow-2xl relative font-sans ${
            darkMode ? "bg-slate-900 border-slate-800 text-slate-100" : "bg-white border-stone-250 text-slate-800"
          }`}>
            
            <div className="bg-gradient-to-r from-teal-800 via-teal-950 to-emerald-950 p-5 text-white text-left relative">
              <button
                onClick={() => setBookingTour(null)}
                className="absolute top-4 right-4 text-white/75 hover:text-white p-1 rounded-full hover:bg-white/10 transition cursor-pointer"
                type="button"
              >
                <X className="w-5 h-5" />
              </button>

              <p className="text-[9px] text-amber-400 font-mono font-bold uppercase tracking-widest">{t.bookingHeader}</p>
              <h3 className="text-lg font-serif font-extrabold line-clamp-1">
                {lang === "ru" && bookingTour.name_ru ? bookingTour.name_ru : bookingTour.name}
              </h3>
              <p className="text-xs text-stone-300">{t.bookingFormSub}</p>
            </div>

            {bookingSuccess ? (
              <div className="p-8 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto text-2xl font-bold border border-emerald-500/25">
                  ✓
                </div>
                <div className="space-y-1">
                  <h4 className="text-lg font-extrabold text-teal-950 dark:text-white">{t.bookingSuccessHeader}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
                    {t.bookingSuccessDesc}
                  </p>
                </div>
                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3 text-xs text-emerald-400 font-mono">
                  {t.bookingSuccessEst} <strong>${bookingTour.estimatedCost || bookingTour.price} USD</strong>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => setBookingTour(null)}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl text-xs shadow-md transition cursor-pointer"
                    type="button"
                  >
                    {t.bookingSuccessClose}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="p-6 space-y-4 font-sans text-left">
                
                {formErrorMessage && (
                  <div className="p-3.5 bg-rose-500/15 border border-rose-500/25 rounded-xl text-xs text-rose-500 font-sans leading-relaxed">
                    ⚠️ {formErrorMessage}
                  </div>
                )}

                <div className="bg-amber-500/10 border border-amber-300 text-teal-950 dark:text-stone-200 p-3.5 rounded-xl space-y-1 text-xs">
                  <p>
                    {t.bookingDest} <strong>{lang === "ru" && bookingTour.name_ru ? bookingTour.name_ru : bookingTour.name}</strong>
                  </p>
                  <p className="font-mono">
                    {t.bookingEstTotal} <strong className="text-emerald-600 dark:text-emerald-400 text-sm font-black">${bookingTour.estimatedCost || (bookingTour.price * calcGuests)} USD</strong>
                  </p>
                </div>

                <div className="space-y-3.5">
                  
                  {/* Full Name */}
                  <div>
                    <label htmlFor="booking-name-field" className="block text-[11px] font-mono text-slate-500 uppercase tracking-wider mb-1">{t.bookingFormName}</label>
                    <input
                      id="booking-name-field"
                      type="text"
                      required
                      placeholder={t.bookingFormNamePlaceholder}
                      value={newInquiryName}
                      onChange={(e) => setNewInquiryName(e.target.value)}
                      className={`w-full border py-2.5 px-3 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all font-sans ${
                        darkMode ? "bg-slate-950 border-slate-800 text-white" : "bg-stone-50 text-slate-800 border-stone-300"
                      }`}
                    />
                  </div>

                  {/* Phone & Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label htmlFor="booking-phone-field" className="block text-[11px] font-mono text-slate-500 uppercase tracking-wider mb-1">{t.bookingFormPhone}</label>
                      <input
                        id="booking-phone-field"
                        type="tel"
                        required
                        placeholder={t.bookingFormPhonePlaceholder}
                        value={newInquiryPhone}
                        onChange={(e) => setNewInquiryPhone(e.target.value)}
                        className={`w-full border py-2.5 px-3 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all font-sans ${
                          darkMode ? "bg-slate-950 border-slate-800 text-white" : "bg-stone-50 text-slate-800 border-stone-300"
                        }`}
                      />
                    </div>

                    <div>
                      <label htmlFor="booking-email-field" className="block text-[11px] font-mono text-slate-500 uppercase tracking-wider mb-1">{t.bookingFormEmail}</label>
                      <input
                        id="booking-email-field"
                        type="email"
                        placeholder="example@mail.com"
                        value={newInquiryEmail}
                        onChange={(e) => setNewInquiryEmail(e.target.value)}
                        className={`w-full border py-2.5 px-3 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all font-sans ${
                          darkMode ? "bg-slate-950 border-slate-800 text-white" : "bg-stone-50 text-slate-800 border-stone-300"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Date & Guest Count Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label htmlFor="booking-date-field" className="block text-[11px] font-mono text-slate-500 uppercase tracking-wider mb-1">{t.bookingFormDate}</label>
                      <input
                        id="booking-date-field"
                        type="date"
                        required
                        value={newInquiryDate}
                        onChange={(e) => setNewInquiryDate(e.target.value)}
                        className={`w-full border py-2.5 px-3 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all font-sans ${
                          darkMode ? "bg-slate-950 border-slate-800 text-white" : "bg-stone-50 text-slate-800 border-stone-300"
                        }`}
                      />
                    </div>

                    <div>
                      <label htmlFor="booking-guests-field" className="block text-[11px] font-mono text-slate-500 uppercase tracking-wider mb-1">{t.bookingFormGuests}</label>
                      <input
                        id="booking-guests-field"
                        type="number"
                        min="1"
                        max="80"
                        value={calcGuests}
                        onChange={(e) => setCalcGuests(Math.max(1, Number(e.target.value)))}
                        className={`w-full border py-2.5 px-3 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all font-sans ${
                          darkMode ? "bg-slate-950 border-slate-800 text-white" : "bg-stone-50 text-slate-800 border-stone-300"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Booking notes requests */}
                  <div>
                    <label htmlFor="booking-notes-field" className="block text-[11px] font-mono text-slate-500 uppercase tracking-wider mb-1">{t.bookingFormNotes}</label>
                    <textarea
                      id="booking-notes-field"
                      rows={3}
                      placeholder={t.bookingFormNotesPlaceholder}
                      value={newInquiryNotes}
                      onChange={(e) => setNewInquiryNotes(e.target.value)}
                      className={`w-full border py-2.5 px-3 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all font-sans resize-none ${
                        darkMode ? "bg-slate-950 border-slate-800 text-white" : "bg-stone-50 text-slate-800 border-stone-300"
                      }`}
                    />
                  </div>

                </div>

                {/* Submits buttons */}
                <div className="pt-4 border-t border-stone-150 dark:border-slate-800 flex justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setBookingTour(null)}
                    className={`py-2.5 px-4 border rounded-xl text-xs font-bold transition cursor-pointer ${
                      darkMode ? "border-slate-800 text-slate-400 hover:bg-slate-800" : "border-stone-300 text-slate-600 hover:bg-stone-105"
                    }`}
                  >
                    {t.bookingFormCancel}
                  </button>
                  <button
                    type="submit"
                    disabled={submittingInquiry}
                    className="py-2.5 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {submittingInquiry ? t.bookingFormSubmitting : t.bookingFormSubmit}
                  </button>
                </div>

              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
