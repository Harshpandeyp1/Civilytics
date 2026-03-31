import React, { useState, useEffect } from "react";
import {
  ChevronRight, Brain, BookOpen, Trophy, ArrowLeft, Clock, Sparkles, 
  Flag, ChevronLeft, LayoutGrid, Zap, Calculator, Loader2 
} from "lucide-react";
import Sidebar from "./Sidebar";

const MockTest = () => {
  const [mode, setMode] = useState(null); 
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [flagged, setFlagged] = useState([]);
  const [finished, setFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(3600);
  const [isLoading, setIsLoading] = useState(false);

  const pyqYears = Array.from({ length: 2026 - 1995 + 1 }, (_, i) => (2026 - i).toString());
  
const startTest = (categoryName) => {
  setSelectedCategory(categoryName);
  setQuestions([]);
  setCurrent(0);
  fetchNextQuestion(); // load first question
};
  const subjects = [
    { name: "Indian Polity", icon: "⚖️" },
    { name: "Modern History", icon: "📜" },
    { name: "Geography", icon: "🌍" },
    { name: "Economics", icon: "📈" },
    { name: "Environment", icon: "🌱" },
    { name: "Science & Tech", icon: "🚀" },
    { name: "Current Affairs", icon: "📰" },
  ];

  const csatModules = [
    { name: "Quantitative Aptitude", icon: "🔢" },
    { name: "Logical Reasoning", icon: "🧠" },
    { name: "Reading Comprehension", icon: "📖" },
    { name: "Data Interpretation", icon: "📊" },
  ];

  // --- AI API LOGIC ---
 const fetchNextQuestion = async () => {
  setIsLoading(true);

  try {
    const prompt = `
Generate ONE high-quality UPSC level multiple choice question 
for ${mode} on the topic of ${selectedCategory}.

Return ONLY strict JSON:

{
  "question": "string",
  "options": ["A", "B", "C", "D"],
  "answer": 0
}

No markdown.
No explanation.
Strict JSON only.
`;

    const response = await fetch("http://localhost:5000/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });

    if (!response.ok) {
      throw new Error(await response.text());
    }

    const data = await response.json();
    const aiText =
      data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!aiText) throw new Error("Empty AI response");

    const cleaned = aiText.replace(/```json|```/g, "").trim();
    const jsonMatch = cleaned.match(/\{[\s\S]*\}/);

    if (!jsonMatch) throw new Error("Invalid JSON");

    const parsed = JSON.parse(jsonMatch[0]);

    setQuestions((prev) => [
      ...prev,
      {
        id: prev.length,
        ...parsed,
      },
    ]);

  } catch (error) {
    console.error("AI Fetch Error:", error);
  } finally {
    setIsLoading(false);
  }
};
  const calculateScore = () => {
    let score = 0;
    questions.forEach((q, index) => {
      if (userAnswers[index] === q.answer) score++;
    });
    return score;
  };

  useEffect(() => {
    let timer;
    if (selectedCategory && !finished && !isLoading && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    } else if (timeLeft === 0 && selectedCategory) {
      setFinished(true);
    }
    return () => clearInterval(timer);
  }, [selectedCategory, finished, timeLeft, isLoading]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const resetAll = () => {
    setMode(null);
    setSelectedCategory(null);
    setQuestions([]);
    setCurrent(0);
    setUserAnswers({});
    setFinished(false);
    setFlagged([]);
  };

  const AmbientGlow = () => (
    <>
      <div className="fixed top-[-15%] left-[15%] w-[800px] h-[800px] bg-indigo-600/25 rounded-full blur-[250px] pointer-events-none animate-pulse" />
      <div className="fixed bottom-[-15%] right-[0%] w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[200px] pointer-events-none animate-pulse" />
    </>
  );

  // --- RENDERING LOGIC ---

  if (isLoading) return (
    <div className="relative min-h-screen bg-[#020617] text-white flex items-center justify-center overflow-hidden">
      <AmbientGlow />
      <div className="text-center z-10 p-10">
        <div className="relative inline-block mb-8">
            <Loader2 size={80} className="text-indigo-500 animate-spin" />
            <Sparkles className="absolute top-0 right-0 text-purple-400 animate-bounce" />
        </div>
        <h2 className="text-4xl font-black italic tracking-tighter bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent mb-4">
          AI Generating 50 Questions
        </h2>
        <p className="text-slate-500 uppercase tracking-[4px] text-xs font-bold">Curating for {selectedCategory}...</p>
      </div>
    </div>
  );

  if (!mode) return (
    <div className="relative min-h-screen bg-[#020617] text-white flex overflow-hidden">
      <Sidebar />
      <AmbientGlow />
      <main className="flex-1 p-10 z-10">
        <h2 className="text-5xl font-black mb-12 italic tracking-tighter bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">Test Center</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl">
          <ModeCard title="PYQ Vault" desc="1995 - 2026 Archive" icon={<BookOpen size={36} />} onClick={() => setMode("pyq")} />
          <ModeCard title="GS Mock" desc="Subject Simulations" icon={<Brain size={36} />} onClick={() => setMode("mock")} />
          <ModeCard title="CSAT Simulator" desc="Math & Logic Training" icon={<Calculator size={36} />} onClick={() => setMode("csat")} />
        </div>
      </main>
    </div>
  );

  if (mode && !selectedCategory) return (
    <div className="relative min-h-screen bg-[#020617] text-white flex overflow-hidden">
      <Sidebar />
      <AmbientGlow />
      <main className="flex-1 p-10 z-10 overflow-y-auto">
        <button onClick={resetAll} className="mb-8 text-indigo-400 font-bold flex items-center gap-2 hover:text-white transition-all">
          <ArrowLeft size={18} /> Back to Center
        </button>
        <h3 className="text-3xl font-bold mb-8 uppercase tracking-widest text-slate-200">
          Select {mode === "csat" ? "CSAT Module" : mode === "pyq" ? "Year" : "Subject"}
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {(mode === "pyq" ? pyqYears : mode === "csat" ? csatModules : subjects).map((item) => (
            <SelectionTile 
              key={typeof item === "string" ? item : item.name} 
              label={typeof item === "string" ? item : item.name} 
              icon={typeof item === "string" ? "📅" : item.icon} 
             onClick={() => startTest(typeof item === "string" ? item : item.name)}
            />
          ))}
        </div>
      </main>
    </div>
  );

  return (
    <div className="relative min-h-screen bg-[#020617] text-white flex overflow-hidden">
      <Sidebar />
      <AmbientGlow />

      <main className="flex-1 z-10 p-8 overflow-y-auto">
        {!finished ? (
          <div className="flex flex-col lg:flex-row gap-8 max-w-7xl mx-auto">
            <div className="flex-1 space-y-6">
              <div className="flex justify-between items-center bg-white/5 border border-white/10 p-5 rounded-3xl backdrop-blur-2xl shadow-[0_0_40px_rgba(79,70,229,0.2)]">
                <div className="flex items-center gap-6 text-xs font-black uppercase text-indigo-400">
                  <span className="shadow-[0_0_10px_rgba(79,70,229,0.5)]">Question {current + 1} / {questions.length}</span>
                  <div className="flex items-center gap-2 bg-indigo-500/10 px-4 py-1.5 rounded-full border border-indigo-500/30">
                    <Clock size={16} className="text-indigo-400 shadow-[0_0_10px_rgba(79,70,229,0.5)]" />
                    <span className="font-mono font-bold text-indigo-300">{formatTime(timeLeft)}</span>
                  </div>
                </div>
                <button onClick={() => setFinished(true)} className="bg-red-500/10 hover:bg-red-500/30 text-red-500 border border-red-500/20 px-6 py-2 rounded-xl text-[10px] font-black uppercase transition-all shadow-lg shadow-red-500/10">Terminate Test</button>
              </div>

              {questions.length > 0 && (
                <div className="bg-[#0f172a]/60 border border-indigo-500/20 rounded-[45px] p-12 backdrop-blur-3xl shadow-[0_0_60px_rgba(79,70,229,0.4)]">
                  <h3 className="text-2xl font-semibold mb-10 leading-relaxed text-slate-100">{questions[current].question}</h3>
                  <div className="space-y-4">
                    {questions[current].options.map((opt, idx) => (
                      <OptionButton key={idx} label={String.fromCharCode(65 + idx)} text={opt} active={userAnswers[current] === idx} onClick={() => setUserAnswers({...userAnswers, [current]: idx})} />
                    ))}
                  </div>
                  <div className="flex justify-between mt-12 pt-8 border-t border-white/5">
                    <button disabled={current === 0} onClick={() => setCurrent(current - 1)} className="flex items-center gap-2 text-slate-500 hover:text-white disabled:opacity-10 font-bold transition-all"><ChevronLeft size={20} /> Prev</button>
                    <div className="flex gap-4">
                      <button onClick={() => setFlagged(prev => prev.includes(current) ? prev.filter(i => i !== current) : [...prev, current])} className={`px-6 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all ${flagged.includes(current) ? 'bg-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.6)] text-white' : 'bg-white/5 text-amber-500 border border-amber-500/20'}`}><Flag size={18} /> {flagged.includes(current) ? "Reviewing" : "Review Later"}</button>
                     <button 
  onClick={async () => {
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      await fetchNextQuestion();  // fetch ONE new question
      setCurrent(prev => prev + 1);
    }
  }} 
  className="bg-indigo-600 hover:bg-indigo-500 px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center gap-2 shadow-[0_10px_40px_-10px_rgba(79,70,229,0.8)] transition-all active:scale-95"
>
  Save & Next
  <ChevronRight size={20} />
</button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:w-80 space-y-6">
              <div className="bg-white/5 border border-white/10 rounded-[35px] p-7 backdrop-blur-2xl shadow-[0_0_40px_rgba(0,0,0,0.5)]">
                <h4 className="text-[10px] font-black uppercase tracking-[3px] text-slate-500 mb-8 flex items-center gap-2"><LayoutGrid size={14} /> Tracking Palette</h4>
                <div className="grid grid-cols-5 gap-3">
                  {questions.map((_, i) => (
                    <button key={i} onClick={() => setCurrent(i)} className={`h-10 w-10 rounded-xl text-[10px] font-bold border transition-all duration-300 ${current === i ? 'bg-indigo-600 border-indigo-400 shadow-[0_0_15px_rgba(79,70,229,0.9)] scale-110' : flagged.includes(i) ? 'bg-amber-500 border-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.5)]' : userAnswers[i] !== undefined ? 'bg-emerald-500 border-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.4)]' : 'bg-white/5 border-white/10 text-slate-600'}`}>{i + 1}</button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto py-10 animate-in zoom-in-95 duration-700">
            <div className="bg-[#0f172a]/80 border border-indigo-500/30 rounded-[70px] p-20 text-center backdrop-blur-3xl shadow-[0_0_120px_rgba(79,70,229,0.3)] relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent shadow-[0_0_25px_rgba(79,70,229,1)]" />
              <Trophy size={120} className="mx-auto text-amber-400 mb-10 drop-shadow-[0_0_35px_rgba(251,191,36,0.6)]" />
              <h2 className="text-6xl font-black mb-6 italic bg-gradient-to-r from-white via-indigo-200 to-white bg-clip-text text-transparent">Evaluation Ready</h2>
              <div className="grid grid-cols-3 gap-8 my-16">
                <ResultMetric label="Points" value={`${calculateScore()}/${questions.length}`} glow="shadow-indigo-500/30" />
                <ResultMetric label="Accuracy" value={`${Math.round((calculateScore() / questions.length) * 100)}%`} glow="shadow-emerald-500/30" />
                <ResultMetric label="Completed" value={Object.keys(userAnswers).length} glow="shadow-purple-500/30" />
              </div>
              <button onClick={resetAll} className="bg-indigo-600 hover:bg-indigo-500 px-16 py-5 rounded-[30px] font-black uppercase tracking-[3px] text-xs shadow-[0_20px_60px_-10px_rgba(79,70,229,1)] transition-all hover:-translate-y-1">Dashboard</button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

// ... (KEEP ALL YOUR STYLED COMPONENTS AT THE BOTTOM EXACTLY AS THEY WERE)
const ModeCard = ({ title, desc, icon, onClick }) => (
    <div onClick={onClick} className="group cursor-pointer p-[1px] rounded-[45px] bg-white/10 hover:bg-gradient-to-tr from-indigo-500 via-purple-500 to-indigo-500 transition-all duration-700 shadow-[0_0_40px_rgba(0,0,0,0.5)]">
      <div className="bg-[#0b1224] p-12 rounded-[44px] h-full text-center relative overflow-hidden">
        <div className="mb-8 text-indigo-400 group-hover:text-white group-hover:scale-110 transition-all duration-500 drop-shadow-[0_0_20px_rgba(79,70,229,0.6)]">{icon}</div>
        <h3 className="text-3xl font-black mb-4 tracking-tighter">{title}</h3>
        <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
      </div>
    </div>
  );
  
  const SelectionTile = ({ label, icon, onClick }) => (
    <button onClick={onClick} className="group p-8 rounded-[35px] bg-white/5 border border-white/5 hover:border-indigo-500/50 hover:shadow-[0_0_30px_rgba(79,70,229,0.5)] transition-all backdrop-blur-xl flex flex-col items-center gap-4">
      <div className="text-3xl transition-transform group-hover:scale-125 duration-500 drop-shadow-[0_0_10px_rgba(79,70,229,0.3)]">{icon}</div>
      <span className="text-[10px] font-black text-slate-500 group-hover:text-indigo-300 uppercase tracking-widest">{label}</span>
    </button>
  );
  
  const OptionButton = ({ label, text, active, onClick }) => (
    <button onClick={onClick} className={`w-full flex items-center gap-6 p-6 rounded-[28px] border transition-all duration-300 group ${active ? "bg-indigo-600/20 border-indigo-500 shadow-[0_0_35px_rgba(79,70,229,0.5)]" : "bg-white/5 border-white/5 hover:border-white/20"}`}>
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black transition-all ${active ? "bg-indigo-600 text-white shadow-[0_0_20px_rgba(79,70,229,0.9)]" : "bg-white/5 text-slate-500 group-hover:text-slate-300"}`}>{label}</div>
      <span className={`text-lg text-left transition-colors ${active ? 'text-white font-bold' : 'text-slate-400 group-hover:text-slate-200'}`}>{text}</span>
    </button>
  );
  
  const ResultMetric = ({ label, value, glow }) => (
    <div className={`bg-white/5 p-8 rounded-[35px] border border-white/5 shadow-2xl ${glow}`}>
      <p className="text-[10px] uppercase font-black text-slate-500 mb-3 tracking-widest">{label}</p>
      <p className="text-4xl font-black italic text-white tracking-tighter drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">{value}</p>
    </div>
  );
  
  const LegendItem = ({ color, label }) => (
    <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[1px] text-slate-500">
      <div className={`w-3 h-3 rounded-full ${color}`} /> {label}
    </div>
  );

export default MockTest;