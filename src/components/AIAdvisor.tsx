import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Send, Bot, User, RefreshCw, MessageSquare } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { TRANSLATIONS } from "../translations";

interface Message {
  sender: "user" | "ai";
  content: string;
}

interface AIAdvisorProps {
  lang: "uz" | "ru";
  darkMode: boolean;
}

export default function AIAdvisor({ lang, darkMode }: AIAdvisorProps) {
  const t = TRANSLATIONS[lang];

  const PRESETS = lang === "ru" 
    ? [
        "Порекомендуйте двухдневный семейный тур в Самарканд",
        "Какие зарубежные направления сейчас самые недорогие?",
        "Что взять с собой в поход в горы Тянь-Шаня?",
        "Какие самые известные национальные блюда в Бухаре?"
      ]
    : [
        "Samarqandda 2 kunda nimalarni ko'rish tavsiya etiladi?",
        "Xorijga sayohat qilish uchun qaysi davlatlar eng hamyonbop?",
        "Tog' sayohatiga chiqayotganda o'zim bilan nimalar olishim kerak?",
        "Buxoroning eng mashhur milliy taomlari qaysilar?"
      ];

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize and update the welcome message dynamically when language changes
  useEffect(() => {
    // If messages are empty or only contains the welcome message, update it to matched language
    if (messages.length <= 1) {
      setMessages([
        {
          sender: "ai",
          content: t.chatDefaultWelcome
        }
      ]);
    }
  }, [lang]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsg: Message = { sender: "user", content: textToSend };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((msg) => ({
            role: msg.sender === "user" ? "user" : "model",
            content: msg.content
          })),
          lang: lang
        })
      });

      if (!response.ok) {
        throw new Error(t.chatErrorResponse);
      }

      const data = await response.json();
      setMessages((prev) => [...prev, { sender: "ai", content: data.reply }]);
    } catch (error) {
      console.error(error);
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          content: t.chatErrorResponse
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handlePresetClick = (preset: string) => {
    handleSendMessage(preset);
  };

  const clearChat = () => {
    setMessages([
      {
        sender: "ai",
        content: t.chatClearedWelcome
      }
    ]);
  };

  // Styling properties
  const containerStyle = darkMode 
    ? "bg-slate-900 border-slate-850 text-slate-100 shadow-2xl overflow-hidden flex flex-col h-[580px]"
    : "bg-white border-emerald-100 shadow-xl overflow-hidden flex flex-col h-[580px]";

  const chatContainerBg = darkMode 
    ? "bg-slate-950" 
    : "bg-slate-50/50";

  const messageAiBg = darkMode 
    ? "bg-slate-900 border-slate-800 text-slate-100" 
    : "bg-white border-slate-100 text-slate-800";

  const presetContainerBg = darkMode 
    ? "border-slate-850 bg-slate-950/80" 
    : "border-slate-100 bg-slate-50";

  const presetBtnStyle = darkMode 
    ? "text-slate-300 bg-slate-900 border-slate-800 hover:border-emerald-600 hover:text-emerald-400" 
    : "text-slate-700 bg-white border-slate-200 hover:border-emerald-500 hover:text-emerald-700 hover:bg-emerald-50/50";

  const inputPanelBg = darkMode 
    ? "bg-slate-900 border-slate-850" 
    : "bg-white border-slate-100";

  const inputFieldStyle = darkMode 
    ? "bg-slate-950 text-slate-100 border-slate-850 focus:border-emerald-500" 
    : "bg-slate-100 text-slate-800 border-transparent focus:bg-white";

  return (
    <div className={`rounded-3xl border ${containerStyle}`} id="ai-advisor-widget">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-700 to-emerald-800 p-4 text-white flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald-500/20 backdrop-blur-md flex items-center justify-center border border-emerald-400/30">
            <Bot className="w-5 h-5 text-emerald-300 animate-pulse" />
          </div>
          <div className="text-left">
            <h3 className="font-semibold text-base leading-tight flex items-center gap-1.5">
              {t.chatAiHeading}
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            </h3>
            <p className="text-xs text-emerald-100 font-sans">{t.chatAiSub}</p>
          </div>
        </div>
        <button
          onClick={clearChat}
          className="p-2 rounded-xl text-emerald-100 hover:text-white hover:bg-emerald-500/20 transition-all cursor-pointer"
          title="Clear Chat"
          type="button"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {/* Messages Sandbox */}
      <div className={`flex-1 overflow-y-auto p-5 space-y-4 ${chatContainerBg}`}>
        <AnimatePresence initial={false}>
          {messages.map((msg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className={`flex gap-3 max-w-[85%] text-left ${msg.sender === "user" ? "ml-auto flex-row-reverse" : "mr-auto"}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm ${
                msg.sender === "user" ? "bg-emerald-100 text-emerald-700" : "bg-teal-600 text-white"
              }`}>
                {msg.sender === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div className={`rounded-2xl p-3.5 text-sm leading-relaxed shadow-xs ${
                msg.sender === "user"
                  ? "bg-emerald-600 text-white rounded-tr-none font-sans"
                  : `rounded-tl-none border font-sans ${messageAiBg}`
              }`}>
                {msg.sender === "ai" ? (
                  <div className={`markdown-body prose ${darkMode ? "prose-invert text-slate-300" : "prose-slate text-slate-700"} max-w-none`}>
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                  </div>
                ) : (
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {loading && (
          <div className="flex gap-3 max-w-[80%] mr-auto items-center">
            <div className="w-8 h-8 rounded-full bg-teal-600 text-white flex items-center justify-center shadow-sm">
              <Bot className="w-4 h-4" />
            </div>
            <div className={`rounded-2xl rounded-tl-none p-3.5 shadow-sm text-xs border font-sans flex items-center gap-2 ${messageAiBg}`}>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce delay-75" />
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce delay-150" />
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce delay-300" />
              <span className="text-slate-400 font-mono">{t.chatBubbleAiWriting}</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestion Presets */}
      {messages.length === 1 && (
        <div className={`px-5 py-3 border-t flex flex-col gap-1.5 shrink-0 text-left ${presetContainerBg}`}>
          <p className="text-[11px] font-semibold text-slate-400 tracking-wider flex items-center gap-1">
            <MessageSquare className="w-3.5 h-3.5 text-emerald-500" /> {t.chatPresetLabel}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {PRESETS.map((preset, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handlePresetClick(preset)}
                className={`text-[11px] py-1 px-2.5 rounded-full transition duration-150 text-left truncate max-w-full cursor-pointer border ${presetBtnStyle}`}
              >
                {preset}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(input);
        }}
        className={`p-3 border-t flex gap-2 items-center shrink-0 ${inputPanelBg}`}
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.chatInputPlaceholder}
          className={`flex-1 border text-sm py-2 px-4 rounded-xl focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all font-sans ${inputFieldStyle}`}
          disabled={loading}
        />
        <button
          type="submit"
          disabled={!input.trim() || loading}
          className="p-2 bg-emerald-600 text-white rounded-xl shadow-md cursor-pointer hover:bg-emerald-700 transition disabled:opacity-45 disabled:cursor-not-allowed shrink-0 flex items-center justify-center w-9 h-9"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
