import React, { useState } from "react";
import { 
  Sparkles, Wand2, Link2, Download, 
  Plus, ChevronRight, Layout, Save, 
  Cpu, Zap, Loader2, Send
} from "lucide-react";
import Sidebar from "./Sidebar";
import { generateAI } from "./gemini";

const Smart = () => {
  const [activePaper, setActivePaper] = useState("GS-II");
  const [isDesigning, setIsDesigning] = useState(false);
  const [prompt, setPrompt] = useState("");
  
  // State for the AI-designed note
  const [currentNote, setCurrentNote] = useState({
    title: "AI Note Architect",
    paper: "GS-II",
    content: "Provide a topic above, and Civilytics AI will design a professional study note for you.",
    terms: [],
    links: "Enter a topic to scan database..."
  });

  const [archives, setArchives] = useState([
    { id: 1, title: "Basic Structure Doctrine", paper: "GS-II", date: "02 Mar 2026" },
    { id: 2, title: "Java Microservices Architecture", paper: "College", date: "01 Mar 2026" }
  ]);

  // --- AI DESIGN FUNCTION ---
  const handleDesignNote = async (e) => {
    e.preventDefault();
    if (!prompt) return;

    setIsDesigning(true);
    
    try {
      // Call the actual AI API
      const aiResponse = await generateAI(prompt);
      
      const designedNote = {
        title: prompt.charAt(0).toUpperCase() + prompt.slice(1),
        paper: prompt.toLowerCase().includes('java') || prompt.toLowerCase().includes('dsa') ? "College" : "GS-III",
        content: aiResponse || "No response from AI. Please try again.",
        terms: [],
        links: "AI generated content based on your prompt."
      };
      
      setCurrentNote(designedNote);
      setArchives([{ id: Date.now(), title: designedNote.title, paper: designedNote.paper, date: "Today" }, ...archives]);
      setPrompt("");
    } catch (err) {
      console.error("AI Design error:", err);
      setCurrentNote({
        ...currentNote,
        content: "Failed to get AI response. Please check your API key and try again."
      });
    } finally {
      setIsDesigning(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#020617] text-white flex overflow-hidden selection:bg-indigo-500/30 font-sans">
      <Sidebar />

      {/* 🌌 AMBIENT ARCHITECT GLOW */}
      <div className="fixed -top-40 left-1/4 w-[800px] h-[800px] bg-indigo-600/10 rounded-full blur-[220px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[0%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[160px] pointer-events-none" />

      <main className="flex-1 p-10 z-10 overflow-y-auto">
        
        {/* AI COMMAND HEADER */}
        <div className="mb-12">
          <h2 className="text-5xl font-black tracking-tighter bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent italic mb-8">
            Note Architect
          </h2>
          
          <form onSubmit={handleDesignNote} className="relative group max-w-4xl">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-3xl blur-[15px] opacity-20 group-focus-within:opacity-50 transition duration-1000"></div>
            <div className="relative bg-[#0f172a]/80 border border-white/10 rounded-3xl p-2 flex items-center backdrop-blur-xl">
              <div className="p-3 text-indigo-400"><Cpu size={24} className={isDesigning ? "animate-spin" : ""} /></div>
              <input 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Type a UPSC topic or paste a news link to design a note..."
                className="flex-1 bg-transparent outline-none px-4 text-lg font-medium placeholder:text-slate-600"
              />
              <button 
                type="submit"
                disabled={isDesigning}
                className="bg-indigo-600 hover:bg-indigo-500 px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-2 transition-all disabled:opacity-50"
              >
                {isDesigning ? <Loader2 className="animate-spin" size={18} /> : <><Wand2 size={18} /> Design</>}
              </button>
            </div>
          </form>
        </div>

        <div className="grid lg:grid-cols-4 gap-10">
          
          {/* --- LEFT: CATEGORY & ARCHIVE --- */}
          <aside className="lg:col-span-1 space-y-8 animate-in fade-in slide-in-from-left duration-700">
            <div className="bg-white/5 border border-white/10 rounded-[35px] p-6 backdrop-blur-3xl">
              <h4 className="text-[10px] font-black uppercase tracking-[2px] text-slate-500 mb-6 px-2">Syllabus Papers</h4>
              <div className="space-y-2">
                {["GS-I", "GS-II", "GS-III", "Essay", "College"].map(paper => (
                  <button 
                    key={paper}
                    onClick={() => setActivePaper(paper)}
                    className={`w-full flex justify-between items-center px-5 py-3 rounded-xl font-bold text-sm transition-all ${activePaper === paper ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:bg-white/5'}`}
                  >
                    {paper} <ChevronRight size={14} className={activePaper === paper ? "opacity-100" : "opacity-0"} />
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-[35px] p-6 backdrop-blur-3xl">
              <h4 className="text-[10px] font-black uppercase tracking-[2px] text-slate-500 mb-6 px-2">Recent Designs</h4>
              <div className="space-y-4">
                {archives.filter(n => n.paper === activePaper).map(note => (
                  <div key={note.id} className="p-3 bg-white/5 border border-white/5 rounded-2xl hover:border-indigo-500/30 cursor-pointer transition-all">
                    <p className="text-xs font-bold text-slate-200 group-hover:text-indigo-300">{note.title}</p>
                    <span className="text-[9px] text-slate-500 uppercase">{note.date}</span>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* --- RIGHT: AI DESIGNED CONTENT --- */}
          <section className="lg:col-span-3 space-y-8 animate-in fade-in slide-in-from-right duration-700">
            <div className="relative bg-[#0f172a]/60 border border-white/10 rounded-[45px] p-12 backdrop-blur-3xl shadow-2xl min-h-[600px] flex flex-col relative overflow-hidden">
              
              {/* Floating Status Icon */}
              <div className="absolute top-10 right-10 flex gap-4">
                <button className="p-3 bg-white/5 hover:bg-indigo-600 rounded-2xl transition-all text-indigo-400 hover:text-white border border-white/5"><Save size={20}/></button>
                <button className="p-3 bg-white/5 hover:bg-indigo-600 rounded-2xl transition-all text-indigo-400 hover:text-white border border-white/5"><Download size={20}/></button>
              </div>

              <div className="mb-10">
                <span className="px-4 py-1.5 bg-indigo-600/20 border border-indigo-500/30 rounded-xl text-[10px] font-black text-indigo-400 uppercase tracking-[2px] mb-4 inline-block">
                  {currentNote.paper} • AI Designed
                </span>
                <h1 className="text-4xl font-black italic tracking-tight text-white leading-tight underline decoration-indigo-500/30 underline-offset-8">
                  {currentNote.title}
                </h1>
              </div>

              <div className="flex-1 space-y-10">
                {/* AI CONTEXT BAR */}
                <div className="p-6 bg-indigo-600/5 border border-indigo-500/20 rounded-[30px] relative overflow-hidden group/ai shadow-inner">
                  <div className="flex items-start gap-4">
                    <Zap size={20} className="text-indigo-400 mt-1 animate-pulse" />
                    <div>
                      <h5 className="text-[10px] font-black uppercase tracking-[2px] text-indigo-400 mb-2">Dynamic Interlink</h5>
                      <p className="text-sm text-slate-300 leading-relaxed italic">"{currentNote.links}"</p>
                    </div>
                  </div>
                </div>

                {/* THE DESIGNED CONTENT */}
                <div className="text-slate-400 leading-relaxed space-y-6 font-serif italic text-xl">
                  <p>{currentNote.content}</p>
                  
                  {/* AI Suggested Keywords */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6">
                    {currentNote.terms.map(term => (
                      <div key={term} className="p-4 bg-white/5 border border-white/5 rounded-2xl text-center hover:border-indigo-500/30 transition-all">
                        <p className="text-[10px] font-black text-indigo-400 uppercase mb-1">Key Term</p>
                        <p className="text-sm font-bold text-slate-200">{term}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* AUTOMATED TAGS */}
              <div className="mt-12 pt-8 border-t border-white/5 flex flex-wrap gap-3">
                <span className="px-4 py-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-[9px] font-black text-indigo-300 uppercase tracking-widest flex items-center gap-2">
                  <Link2 size={12} /> #GS_Analytics
                </span>
                <span className="px-4 py-1.5 bg-purple-500/10 border border-purple-500/20 rounded-full text-[9px] font-black text-purple-300 uppercase tracking-widest flex items-center gap-2">
                   <Link2 size={12} /> #SyllabusMatched
                </span>
              </div>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
};

export default Smart;