import React, { useState, useEffect } from "react";
import { 
  Calendar as CalendarIcon, Clock, Plus, ChevronLeft, ChevronRight, 
  Zap, Target, BookOpen, BrainCircuit, X, Trash2, CheckCircle, BarChart, Loader2
} from "lucide-react";
import Sidebar from "./Sidebar";
import { generateAI } from "./gemini"; 

const fetchAIInsight = async () => {
  console.log("Button Clicked: Starting AI Analysis..."); // Check if this shows up
  setIsGenerating(true);
  
  try {
    const insight = await generateAI(prompt);
    console.log("Setting State with:", insight); // Check if this shows up
    setAiInsight(insight);
  } catch (err) {
    setAiInsight("Error occurred during fetch.");
  } finally {
    setIsGenerating(false);
  }
};
const Study = () => {
  const [sessions, setSessions] = useState(() => {
    const saved = localStorage.getItem("civilytics_sessions");
    return saved ? JSON.parse(saved) : [
      { id: 1, day: 15, title: "Polity: Art. 12-35", type: "upsc", color: "indigo", completed: false },
      { id: 2, day: 16, title: "DSA: Graphs", type: "college", color: "emerald", completed: true },
    ];
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newSession, setNewSession] = useState({ day: new Date().getDate(), title: "", type: "upsc" });
  const [view, setView] = useState("calendar"); 
  
  // --- AI ANALYTICS STATE ---
  const [aiInsight, setAiInsight] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    localStorage.setItem("civilytics_sessions", JSON.stringify(sessions));
  }, [sessions]);

  // --- 🔥 FIXED AI INSIGHT GENERATOR ---
  const fetchAIInsight = async () => {
    setIsGenerating(true);
    
    // Create a data summary for the AI
    const completedTasks = sessions.filter(s => s.completed).map(s => s.title);
    const pendingTasks = sessions.filter(s => !s.completed).map(s => s.title);

    const prompt = `
      Context: UPSC Aspirant & CSE Student named Harsh.
      Completed Tasks: ${completedTasks.join(", ") || "None"}
      Pending Tasks: ${pendingTasks.join(", ") || "None"}
      
      Task: Provide a 3-sentence performance strategy. 
      Focus on balancing UPSC preparation with CSE college work.
      Keep the tone professional. Do not use any bold markdown (**).
    `;

    try {
      console.log("Civilytics: Requesting AI Strategy...");
      const insight = await generateAI(prompt);
      
      console.log("Civilytics: AI Response Received:", insight);
      setAiInsight(insight);
    } catch (err) {
      console.error("Civilytics: AI Error:", err);
      setAiInsight("AI Engine offline. Please verify your VITE_AI_API_KEY in .env");
    } finally {
      setIsGenerating(false);
    }
  };

  // Trigger AI whenever user switches to Analytics view
  useEffect(() => {
    if (view === "analytics") {
      fetchAIInsight();
    }
  }, [view]);

  const handleCreateSession = (e) => {
    e.preventDefault();
    if (!newSession.title) return;
    const sessionToAdd = {
      id: Date.now(),
      day: parseInt(newSession.day),
      title: newSession.title,
      type: newSession.type,
      color: newSession.type === "upsc" ? "indigo" : "emerald",
      completed: false
    };
    setSessions([...sessions, sessionToAdd]);
    setIsModalOpen(false);
    setNewSession({ day: new Date().getDate(), title: "", type: "upsc" });
  };

  const toggleComplete = (id) => {
    setSessions(sessions.map(s => s.id === id ? { ...s, completed: !s.completed } : s));
  };

  const deleteSession = (id) => {
    setSessions(sessions.filter(s => s.id !== id));
  };

  const completionRate = Math.round((sessions.filter(s => s.completed).length / sessions.length) * 100) || 0;

  return (
    <div className="relative min-h-screen bg-[#020617] text-white flex overflow-hidden selection:bg-indigo-500/30 font-sans">
      <Sidebar />

      <div className="fixed -top-32 left-1/3 w-[700px] h-[700px] bg-indigo-600/20 rounded-full blur-[180px] animate-pulse pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[5%] w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-[150px] pointer-events-none" />

      <main className="flex-1 p-10 z-10 overflow-y-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-6xl font-black tracking-tighter bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent italic drop-shadow-[0_0_25px_rgba(99,102,241,0.3)]">
              Study Hub
            </h2>
            <div className="flex gap-4 mt-4">
              <button onClick={() => setView("calendar")} className={`text-[10px] font-bold uppercase tracking-[2px] px-4 py-2 rounded-full border ${view === 'calendar' ? 'bg-indigo-600 border-indigo-500' : 'border-white/10 text-slate-500 hover:text-white'}`}>Planner</button>
              <button onClick={() => setView("analytics")} className={`text-[10px] font-bold uppercase tracking-[2px] px-4 py-2 rounded-full border ${view === 'analytics' ? 'bg-indigo-600 border-indigo-500 shadow-[0_0_15px_rgba(79,70,229,0.4)]' : 'border-white/10 text-slate-500 hover:text-white'}`}>AI Analytics</button>
            </div>
          </div>
          
          <button onClick={() => setIsModalOpen(true)} className="bg-indigo-600 px-8 py-4 rounded-2xl font-bold flex items-center gap-2 shadow-[0_20px_50px_-10px_rgba(79,70,229,0.7)] hover:scale-105 transition-all"><Plus size={20} /> Create Session</button>
        </div>

        {view === "calendar" ? (
          <div className="grid lg:grid-cols-3 gap-10 animate-in fade-in duration-500">
            <div className="lg:col-span-2 relative group">
              <div className="bg-[#0f172a]/70 border border-white/10 rounded-[45px] p-10 backdrop-blur-3xl shadow-2xl">
                <div className="grid grid-cols-7 gap-4">
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
                    <div key={day} className="text-center text-[10px] font-black text-slate-600 uppercase tracking-widest mb-4">{day}</div>
                  ))}
                  {Array.from({ length: 35 }, (_, i) => {
                    const day = i - 3; 
                    const daySessions = sessions.filter(s => s.day === day);
                    return (
                      <div key={i} className={`min-h-[120px] p-3 rounded-2xl border transition-all duration-300 ${day > 0 && day <= 31 ? 'bg-white/5 border-white/5 hover:border-indigo-500/40' : 'opacity-0'}`}>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-xs font-bold text-slate-500">{day > 0 ? day : ""}</span>
                        </div>
                        <div className="space-y-1">
                          {daySessions.map(s => (
                            <div key={s.id} onClick={() => toggleComplete(s.id)} className={`p-2 rounded-lg text-[9px] font-bold cursor-pointer transition-all hover:scale-105 border ${s.completed ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 'bg-indigo-600/20 text-indigo-300 border-indigo-500/30'}`}>
                              {s.completed && "✓ "}{s.title}
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-white/5 border border-white/10 p-8 rounded-[40px] backdrop-blur-xl shadow-2xl">
                <h4 className="text-xl font-bold flex items-center gap-3 italic mb-6"><Clock className="text-indigo-400" /> Pending Today</h4>
                <div className="space-y-4">
                  {sessions.filter(s => s.day === new Date().getDate() && !s.completed).length > 0 ? (
                    sessions.filter(s => s.day === new Date().getDate() && !s.completed).map(s => (
                      <div key={s.id} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                        <span className="text-sm font-medium">{s.title}</span>
                        <button onClick={() => deleteSession(s.id)} className="text-slate-600 hover:text-red-400 transition-colors"><Trash2 size={16}/></button>
                      </div>
                    ))
                  ) : <p className="text-sm text-slate-500 italic">No tasks pending for today.</p>}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-10 animate-in zoom-in-95 duration-500">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-[45px] blur-[20px] opacity-25" />
              <div className="relative bg-[#0f172a]/80 border border-indigo-500/30 p-10 rounded-[40px] backdrop-blur-3xl min-h-[400px]">
                <h4 className="text-2xl font-bold mb-6 italic flex items-center gap-3"><BrainCircuit className="text-indigo-400"/> AI Efficiency Protocol</h4>
                
                {isGenerating ? (
                  <div className="flex flex-col items-center justify-center h-48 space-y-4">
                    <Loader2 className="animate-spin text-indigo-400" size={32} />
                    <p className="text-[10px] font-black text-slate-500 tracking-widest uppercase">Consulting AI Strategist...</p>
                  </div>
                ) : (
                  <p className="text-slate-200 leading-relaxed mb-8 italic text-lg font-serif">
                    {aiInsight || "Analyzing your session data to provide a custom strategy..."}
                  </p>
                )}

                <div className="space-y-6 pt-6 border-t border-white/5">
                  <div>
                    <div className="flex justify-between text-[10px] font-black uppercase mb-3 tracking-widest text-slate-500"><span>Productivity Level</span><span className="text-indigo-400">{completionRate}%</span></div>
                    <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden border border-white/10 p-[2px]">
                      <div className="h-full bg-indigo-500 rounded-full shadow-[0_0_20px_rgba(79,70,229,0.8)] transition-all duration-1000" style={{ width: `${completionRate}%` }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

        
      {/* MODAL PRESERVED */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-md p-6">
          <div className="relative w-full max-w-md bg-[#0f172a] border border-white/10 rounded-[40px] p-10 shadow-3xl">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-8 right-8 text-slate-500 hover:text-white"><X size={24}/></button>
            <h3 className="text-3xl font-black mb-8 italic">New Session</h3>
            <form onSubmit={handleCreateSession} className="space-y-6">
              <input className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-indigo-500 transition-all" placeholder="Task Title" value={newSession.title} onChange={(e) => setNewSession({...newSession, title: e.target.value})} />
              <div className="grid grid-cols-2 gap-4">
                <input type="number" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-indigo-500" placeholder="Day" value={newSession.day} onChange={(e) => setNewSession({...newSession, day: e.target.value})} />
                <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-4 outline-none focus:border-indigo-500" value={newSession.type} onChange={(e) => setNewSession({...newSession, type: e.target.value})}>
                  <option value="upsc">UPSC</option>
                  <option value="college">College</option>
                </select>
              </div>
              <button className="w-full bg-indigo-600 py-5 rounded-2xl font-black uppercase tracking-widest shadow-2xl shadow-indigo-600/50">Add to Schedule</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Study;