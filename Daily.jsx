import React, { useState, useEffect } from "react";
import { 
  Globe, Zap, Search, Clock, ChevronRight, Bookmark, 
  Share2, Newspaper, CheckCircle, X, Maximize2, ExternalLink,
  Sparkles, BrainCircuit, Loader2
} from "lucide-react";
import Sidebar from "./Sidebar";
import { generateAI } from "./gemini"; // Using your existing utility

const Daily = () => {
  const [activeTab, setActiveTab] = useState("Live Feed");
  const [readingArticle, setReadingArticle] = useState(null);
  
  // --- AI STATES ---
  const [aiSummary, setAiSummary] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [dailyBrief, setDailyBrief] = useState("Fetching AI briefing...");

  // --- REAL-TIME NEWS DATA ---
  const newsDatabase = [
    {
      id: 1,
      time: "21:45",
      title: "Imperial War: The Hindu Editorial on Iran-Israel Conflict",
      content: "As oil prices surge by 8% following U.S.-Israeli strikes on Tehran, global energy security hangs in the balance. The closure of the Strait of Hormuz, which handles 20% of global oil, has triggered a massive supply shock. India has called for de-escalation to protect its 9 million-strong diaspora and maritime interests.",
      type: "Editorial",
      glow: "red",
      source: "The Hindu",
      gsPaper: "GS-II: International Relations"
    },
    {
      id: 2,
      time: "18:30",
      title: "16th Finance Commission: The Horizontal Devolution Gap",
      content: "The 16th Finance Commission has retained the state's share at 41% but introduced 'Contribution to GDP' (10% weightage). This significantly rewards southern states like Karnataka and Tamil Nadu but leads to losses for Uttar Pradesh and Bihar. The abolition of Revenue Deficit Grants (RDGs) remains a major friction point in fiscal federalism.",
      type: "Analysis",
      glow: "indigo",
      source: "Indian Express",
      gsPaper: "GS-II: Indian Polity"
    },
    {
      id: 3,
      time: "12:54",
      title: "BEE at 25: Powering India's 'First Fuel'",
      content: "Bureau of Energy Efficiency (BEE) launched the RCO Portal and the BEE Star Label App. India has successfully reduced GDP emission intensity by 36% from 2005 levels. The shift from PAT to the Carbon Credit Trading Scheme (CCTS) marks a new era in energy conservation.",
      type: "PIB",
      glow: "emerald",
      source: "PIB Delhi",
      gsPaper: "GS-III: Environment & Economy"
    }
  ];

  // --- AI: GENERATE DAILY BRIEFING ---
  useEffect(() => {
    const fetchBrief = async () => {
      const prompt = `Provide a 1-sentence UPSC alert based on these headlines: ${newsDatabase.map(n => n.title).join(", ")}. Focus on GS relevance.`;
      const response = await generateAI(prompt);
      setDailyBrief(response || "Global energy shift detected due to West Asia conflict.");
    };
    fetchBrief();
  }, []);

  // --- AI: GENERATE ARTICLE SUMMARY ---
  const handleAISummary = async (article) => {
    setIsGenerating(true);
    setAiSummary("");
    const prompt = `Analyze this news for UPSC: "${article.title}. ${article.content}". 
    Format: 
    1. Prelims Fact (1 line) 
    2. Mains Point (1 line) 
    3. Critical Keyword. 
    Keep it strictly professional.`;
    
    try {
      const response = await generateAI(prompt);
      setAiSummary(response);
    } catch (err) {
      setAiSummary("Failed to reach AI strategist.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#020617] text-white flex overflow-hidden selection:bg-indigo-500/30 font-sans">
      <Sidebar />

      <div className="fixed -top-32 left-1/3 w-[700px] h-[700px] bg-indigo-600/20 rounded-full blur-[200px] animate-pulse pointer-events-none" />
      
      <main className="flex-1 p-10 z-10 overflow-y-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-6xl font-black tracking-tighter bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent italic drop-shadow-[0_0_25px_rgba(99,102,241,0.3)]">
              Daily Pulse
            </h2>
            <div className="flex items-center gap-3 mt-4 text-indigo-400 bg-indigo-500/10 px-4 py-2 rounded-2xl border border-indigo-500/20 w-fit">
               <Sparkles size={14} className="animate-pulse" />
               <p className="text-[10px] font-black uppercase tracking-[2px]">{dailyBrief}</p>
            </div>
          </div>
          <SearchBar />
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-6 mb-8 border-b border-white/5 pb-4">
              {["Live Feed", "Editorials", "Must Read"].map(t => (
                <button key={t} onClick={() => setActiveTab(t)} className={`text-xs font-black uppercase tracking-widest transition-all ${activeTab === t ? 'text-indigo-400 border-b-2 border-indigo-400 pb-4 -mb-[18px]' : 'text-slate-500 hover:text-slate-300'}`}>{t}</button>
              ))}
            </div>

            {newsDatabase.map((article) => (
              <LiveCard key={article.id} article={article} onRead={() => { setReadingArticle(article); setAiSummary(""); }} />
            ))}
          </div>

          <aside className="space-y-8">
            <MorningChecklist onRead={(id) => { setReadingArticle(newsDatabase.find(n => n.id === id)); setAiSummary(""); }} />
          </aside>
        </div>
      </main>

      {/* --- THE NEWS READER MODAL --- */}
      {readingArticle && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-xl p-6 animate-in fade-in duration-300">
          <div className="relative w-full max-w-4xl bg-[#0f172a] border border-white/10 rounded-[50px] p-12 shadow-[0_0_100px_rgba(79,70,229,0.3)] max-h-[90vh] overflow-y-auto">
            
            <button onClick={() => setReadingArticle(null)} className="absolute top-8 right-8 text-slate-500 hover:text-white transition-colors bg-white/5 p-2 rounded-full"><X size={24}/></button>
            
            <div className="flex items-center gap-4 mb-8">
              <span className="px-4 py-1.5 bg-indigo-600/20 border border-indigo-500/30 rounded-xl text-[10px] font-black text-indigo-400 uppercase tracking-widest">{readingArticle.source}</span>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2"><Clock size={12}/> {readingArticle.time}</span>
            </div>

            <h1 className="text-4xl font-black mb-6 italic tracking-tight text-white leading-tight">{readingArticle.title}</h1>
            
            <div className="flex gap-4 mb-10">
                <div className="flex-1 p-4 bg-indigo-500/10 rounded-2xl border border-indigo-500/20">
                    <p className="text-[10px] font-black text-indigo-400 uppercase tracking-[2px] mb-1">Context</p>
                    <p className="text-sm font-bold text-white">{readingArticle.gsPaper}</p>
                </div>
                <button 
                  onClick={() => handleAISummary(readingArticle)}
                  className="px-6 bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl flex items-center gap-3 font-black uppercase text-[10px] tracking-widest hover:scale-105 transition-all shadow-lg"
                >
                  {isGenerating ? <Loader2 size={16} className="animate-spin" /> : <BrainCircuit size={16} />}
                  AI Analysis
                </button>
            </div>

            <div className="grid lg:grid-cols-5 gap-10">
               <div className="lg:col-span-3 text-slate-300 text-lg leading-relaxed space-y-6 border-r border-white/5 pr-10 font-serif italic">
                  <p>{readingArticle.content}</p>
               </div>
               
               <div className="lg:col-span-2">
                  <h5 className="text-[10px] font-black uppercase tracking-[3px] text-slate-500 mb-4">Strategic Breakdown</h5>
                  {aiSummary ? (
                    <div className="bg-indigo-600/5 border border-indigo-500/20 p-6 rounded-[30px] animate-in slide-in-from-right-4 duration-500">
                       <p className="text-sm text-slate-200 leading-relaxed whitespace-pre-line">{aiSummary}</p>
                    </div>
                  ) : (
                    <div className="border border-dashed border-white/10 rounded-[30px] p-8 text-center">
                       <p className="text-xs text-slate-600 italic">Click AI Analysis to extract exam-relevant pointers.</p>
                    </div>
                  )}
               </div>
            </div>

            <div className="mt-12 pt-8 border-t border-white/5 flex gap-4">
               <button className="bg-indigo-600 hover:bg-indigo-500 px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-lg shadow-indigo-600/40">Add to GS Notes</button>
               <button className="bg-white/5 hover:bg-white/10 px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest flex items-center gap-2 transition-all">Original Source <ExternalLink size={14}/></button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* --- MINI COMPONENTS --- */

const LiveCard = ({ article, onRead }) => {
  const glowMap = { red: "border-red-500/20 shadow-[0_0_20px_rgba(239,68,68,0.05)]", indigo: "border-indigo-500/20 shadow-[0_0_20px_rgba(99,102,241,0.05)]", emerald: "border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.05)]" };
  return (
    <div className={`p-8 bg-white/5 backdrop-blur-3xl border rounded-[35px] transition-all hover:bg-white/10 ${glowMap[article.glow]} group`}>
      <div className="flex justify-between mb-4">
        <span className="text-xs font-black text-indigo-400 uppercase tracking-widest">{article.type} • {article.time}</span>
        <button onClick={onRead} className="text-slate-600 group-hover:text-indigo-400 transition-colors"><Maximize2 size={18}/></button>
      </div>
      <h3 className="text-xl font-bold mb-4 italic cursor-pointer hover:text-indigo-300 transition-colors" onClick={onRead}>{article.title}</h3>
      <p className="text-sm text-slate-400 line-clamp-2 leading-relaxed">{article.content}</p>
    </div>
  );
};

const MorningChecklist = ({ onRead }) => (
  <div className="relative group">
    <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-[40px] blur-[20px] opacity-20 group-hover:opacity-40 transition duration-1000"></div>
    <div className="relative bg-[#0f172a]/80 border border-white/10 p-8 rounded-[40px] shadow-2xl">
      <h4 className="flex items-center gap-3 text-lg font-bold mb-6 italic"><Newspaper size={20} className="text-indigo-400" /> Morning Reader</h4>
      <div className="space-y-4">
        <CheckItem label="The Hindu: Iran Conflict" onClick={() => onRead(1)} />
        <CheckItem label="IE: Finance Comm Analysis" onClick={() => onRead(2)} />
        <CheckItem label="PIB: BEE 25th Year Brief" onClick={() => onRead(3)} />
      </div>
    </div>
  </div>
);

const CheckItem = ({ label, onClick }) => (
  <div onClick={onClick} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-indigo-500/30 cursor-pointer group">
    <span className="text-xs font-bold text-slate-400 group-hover:text-white">{label}</span>
    <CheckCircle size={16} className="text-slate-700 group-hover:text-emerald-500" />
  </div>
);

const SearchBar = () => (
  <div className="relative group w-80">
    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors" size={16} />
    <input type="text" placeholder="Explore today's news..." className="w-full bg-white/5 border border-white/10 rounded-2xl py-2.5 pl-11 pr-4 text-xs outline-none" />
  </div>
);

export default Daily;