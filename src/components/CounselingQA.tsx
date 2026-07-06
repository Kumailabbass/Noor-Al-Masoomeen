import { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, Sparkles, AlertCircle, HelpCircle, ChevronDown, ChevronUp, RefreshCw, UserCheck } from 'lucide-react';
import { ChatMessage } from '../types';

export default function CounselingQA() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
      role: 'model',
      content: "As-salamu alaykum. Welcome to the Shia Jafari Spiritual & Counseling center of Noor Al Masoomeen. I am an AI Scholar trained in mainstream Shia rulings, specifically matching contemporary Maraji' like Grand Ayatollah Sayyid Ali al-Sistani. \n\nYou may ask me general questions about Fiqh (jurisprudence), family counseling, spiritual support, or Islamic ethics. How can I assist you on your spiritual path today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [userInput, setUserInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Q&A Accordion state
  const [openAccordionIdx, setOpenAccordionIdx] = useState<number | null>(0);

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Scroll chat to bottom on new messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSendMessage = async (textToSend?: string) => {
    const messageText = textToSend || userInput;
    if (!messageText.trim() || loading) return;

    setErrorMsg('');
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}-user`,
      role: 'user',
      content: messageText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setUserInput('');
    setLoading(true);

    try {
      // Proxy call to server-side Gemini API
      const response = await fetch('/api/counseling', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: messageText,
          history: messages.map(msg => ({
            role: msg.role,
            content: msg.content
          }))
        })
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      const aiMsg: ChatMessage = {
        id: `msg-${Date.now()}-model`,
        role: 'model',
        content: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (error: any) {
      console.error('Chat error:', error);
      setErrorMsg(error.message || 'Apologies, a connection error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: 'welcome-msg',
        role: 'model',
        content: "As-salamu alaykum. Chat reset. I am here to provide Shia Jafari jurisprudential answers, counseling, and spiritual comfort. Please ask your questions.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
    setErrorMsg('');
  };

  const sampleQuestions = [
    "How is Khums calculated on savings under Ayatollah Sistani's rulings?",
    "What is the spiritual significance of Du'a Kumayl?",
    "How can I deal with grief or anxiety from an Islamic perspective?",
    "Why are Dhuhr/Asr combined in Shia prayers?"
  ];

  const staticFAQ = [
    {
      q: "Who qualifies as a Marja' al-Taqlid, and why is Taqlid necessary?",
      a: "A Marja' al-Taqlid (source of emulation) is a highly skilled Shia jurist (Mujtahid) who has achieved the status of Ijtihad—the ability to derive religious rulings from the primary sources (the Quran, Sunnah, Ahadith of Ahlul Bayt, and intellect). Since most laypeople are not experts in the complex methodology of Islamic law, Taqlid (emulation) in practical branch matters (Furoo-e-Deen) is logically necessary to ensure our actions align with divine laws, similar to seeking counsel from a leading medical specialist for complex treatments."
    },
    {
      q: "What are the core types of Khums, and who receives it?",
      a: "Khums is a 20% tax on annual surplus savings after living expenses (annual profit). It is a wajib (obligatory) pillar in Shia Fiqh, split into two equal parts: \n1. Sehm-e-Imam (Share of the Imam): Used for the propagation of Islam, schools, libraries, and humanitarian causes (currently administered by your Marja' or his authorized agents).\n2. Sehm-e-Sadat (Share of the Sayyids): Allocated for needy, orphan, or stranded descendants of the Holy Prophet (S) who are Sayyid."
    },
    {
      q: "Why do Shia Muslims combine Dhuhr & Asr (and Maghrib & Isha) prayers?",
      a: "Shia Jafari Fiqh permits praying Dhuhr and Asr together (jointly) and Maghrib and Isha together as a mercy and ease for believers, based on established traditions from both Shia and Sunni canonical sources. The Prophet Muhammad (S) combined prayers during travels and on clear days in Medina without any rain or fear, specifically stating that he did so so that his Ummah (community) would not be put into hardship or difficulty."
    },
    {
      q: "What are the criteria for Halaal animal earnings & seafood in Jafari jurisprudence?",
      a: "In Shia jurisprudence, terrestrial animals must be slaughtered according to specific Islamic rites (Dhabihah), including reciting the name of Allah, cutting the four neck veins with a sharp steel knife, and facing the Qiblah. For aquatic life, only fish that possess scales (such as salmon, tuna, trout) and shrimp/prawns are halal. Other sea creatures (crabs, lobsters, octopuses) are non-permissible."
    }
  ];

  return (
    <section id="services" className="py-20 bg-stone-550/5 border-t border-stone-200 scroll-mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-700 font-serif font-bold text-sm tracking-widest uppercase">
            Spiritual Services & Guidance
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-stone-900 mt-2">
            Religious Q&A
          </h2>
          <p className="mt-4 text-stone-600 font-sans">
            Connect directly with our Shia Jafari theological engine for instant, compassionate answers to complex questions, or read our curated library of rulings.
          </p>
        </div>

        {/* Column layout: Chat on left, curated FAQ on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* AI Scholar Bot (Col span 7) */}
          {/* <div id="ai-scholar-box" className="lg:col-span-7 bg-white border border-stone-200 rounded-3xl p-6 md:p-8 shadow-sm flex flex-col justify-between h-[650px]">
             */}
            {/* Chat header */}
            {/* <div className="flex items-center justify-between pb-4 border-b border-stone-100 flex-shrink-0">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-800 text-amber-300 flex items-center justify-center font-bold">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-serif font-bold text-stone-950 flex items-center">
                    Shia Jafari AI Counselor
                    <span className="ml-2 w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  </h4>
                  <p className="text-[10px] text-stone-400 font-sans tracking-wider uppercase font-medium">
                    Ayatollah Sistani Rulings Base
                  </p>
                </div>
              </div>
              <button
                id="clear-chat-btn"
                onClick={clearChat}
                className="p-2 border border-stone-200 hover:border-stone-300 rounded-xl text-stone-500 hover:text-stone-800 transition flex items-center space-x-1.5 text-xs font-bold"
                title="Reset Chat history"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div> */}

            {/* Chat Messages Log */}
            {/* <div className="flex-1 overflow-y-auto my-4 pr-2 space-y-4 scrollbar-thin text-left">
              {messages.map((msg) => {
                const isModel = msg.role === 'model';
                return (
                  <div
                    key={msg.id}
                    className={`flex ${isModel ? 'justify-start' : 'justify-end'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl p-4 text-sm leading-relaxed ${
                        isModel
                          ? 'bg-stone-50 border border-stone-200/60 text-stone-800 rounded-tl-none'
                          : 'bg-gradient-to-br from-emerald-600 to-emerald-800 text-white rounded-tr-none shadow-md shadow-emerald-700/5'
                      }`}
                    >
                      <p className="whitespace-pre-line">{msg.content}</p>
                      <div className="mt-2 flex items-center justify-end">
                        <span className={`text-[9px] font-sans ${isModel ? 'text-stone-400' : 'text-emerald-100'}`}>
                          {msg.timestamp}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}

              {loading && (
                <div className="flex justify-start">
                  <div className="bg-stone-50 border border-stone-150 rounded-2xl p-4 text-sm text-stone-500 rounded-tl-none flex items-center space-x-2">
                    <span className="w-2 h-2 bg-emerald-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-2 h-2 bg-emerald-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-2 h-2 bg-emerald-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                    <span className="font-sans text-xs italic ml-1">AI Scholar researching rulings...</span>
                  </div>
                </div>
              )}

              {errorMsg && (
                <div className="p-4 border border-rose-100 bg-rose-50 rounded-2xl text-rose-800 text-xs flex items-center space-x-2">
                  <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div ref={chatEndRef}></div>
            </div> */}

            {/* Predefined prompt helpers */}
            {/* {messages.length === 1 && (
              <div className="flex flex-col space-y-2 mb-4">
                <h5 className="text-[10px] font-sans font-bold text-stone-400 uppercase tracking-widest text-left">
                  Or select a common inquiry:
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-left">
                  {sampleQuestions.map((q, idx) => (
                    <button
                      key={idx}
                      id={`chat-helper-${idx}`}
                      onClick={() => handleSendMessage(q)}
                      className="text-left px-3 py-2 bg-stone-50 hover:bg-emerald-50 border border-stone-200 hover:border-emerald-300 text-stone-700 hover:text-emerald-800 rounded-xl text-xs font-semibold transition truncate"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )} */}

            {/* Input Form Bar */}
            {/* <div id="chat-input-wrapper" className="flex items-center space-x-2 flex-shrink-0">
              <input
                id="chat-user-input"
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSendMessage();
                }}
                disabled={loading}
                placeholder="Ask about Shia Jafari Fiqh, Du'as, or general counseling..."
                className="flex-1 bg-stone-50 border border-stone-200 text-stone-900 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600 transition-all text-sm disabled:opacity-50"
              />
              <button
                id="chat-send-btn"
                onClick={() => handleSendMessage()}
                disabled={loading || !userInput.trim()}
                className="p-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-stone-200 text-white disabled:text-stone-400 rounded-xl shadow-md transition-all active:scale-95 flex items-center justify-center"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>

            {/* AI Warning Disclaimers */}
            {/* <div className="mt-3 text-[10px] text-stone-400 font-sans text-center leading-relaxed">
              *Disclaimer: This is an AI-assisted tool meant for theological orientation & general spiritual counseling. For official and final rulings (Fatwas), always consult your qualified Marja directly.
            </div>

          </div>  */}

          {/* Curated Q&A Accordion (Col span 5) */}
          <div className="lg:col-span-5 bg-white border border-stone-200 rounded-3xl p-6 md:p-8 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 mb-6 pb-4 border-b border-stone-100">
                <HelpCircle className="w-5 h-5 text-emerald-700" />
                <h4 className="text-base font-serif font-bold text-stone-950">
                  Curated Shia Fiqh Repository
                </h4>
              </div>

              {/* Accordion List */}
              <div id="fiqh-accordion" className="space-y-4 text-left">
                {staticFAQ.map((item, idx) => {
                  const isOpen = openAccordionIdx === idx;
                  return (
                    <div
                      key={idx}
                      id={`accordion-item-${idx}`}
                      className="border border-stone-100 hover:border-stone-200 rounded-2xl bg-stone-50/50 hover:bg-white transition-all overflow-hidden"
                    >
                      <button
                        id={`accordion-toggle-${idx}`}
                        onClick={() => setOpenAccordionIdx(isOpen ? null : idx)}
                        className="w-full flex items-center justify-between p-4 font-serif font-black text-xs md:text-sm text-stone-900 focus:outline-none text-left"
                      >
                        <span className="pr-4 leading-snug">{item.q}</span>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-emerald-700 flex-shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-stone-400 flex-shrink-0" />
                        )}
                      </button>

                      {isOpen && (
                        <div className="p-4 pt-0 border-t border-stone-100/50 font-sans text-xs md:text-sm text-stone-600 leading-relaxed whitespace-pre-line">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Support Widget */}
            <div className="mt-8 bg-emerald-50 border border-emerald-100 rounded-2xl p-4 flex items-center space-x-3 text-left">
              <UserCheck className="w-5 h-5 text-emerald-700 flex-shrink-0" />
              <div>
                <h5 className="text-xs font-sans font-bold text-emerald-900 uppercase tracking-wide">
                  Need a Human Scholar Consultation?
                </h5>
                <p className="text-[11px] text-emerald-700 mt-1">
                  Our resident Shia Resident Alim is available for detailed marital, personal, and heritage heritage consulting. Schedule an appointment.
                </p>
                <button
                  onClick={() => {
                    const el = document.getElementById('contact');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="mt-2 text-xs font-bold text-emerald-800 hover:text-emerald-950 underline flex items-center"
                >
                  Contact Resident Alim Office →
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
