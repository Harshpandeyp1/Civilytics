import React, { useState, useEffect } from "react";
import { 
  Sparkles, 
  Search, 
  Bookmark, 
  ExternalLink, 
  Zap, 
  Clock,
  FileText
} from "lucide-react";
import Sidebar from "./Sidebar";

const Current = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [newsItems, setNewsItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const categories = ["All", "Polity", "Economy", "International", "Environment", "S&T"];

  const fetchCurrentAffairs = async () => {
    try {
      const prompt = `
Generate 5 most important current affairs for UPSC aspirants today.

Return STRICT JSON only:

[
  {
    "id": 1,
    "category": "Polity/Economy/International/Environment/S&T",
    "title": "short headline",
    "date": "e.g. 2 Hours Ago",
    "summary": "120-150 word analytical summary for UPSC",
    "tags": ["GS-II", "Keyword1", "Keyword2"],
    "important": true
  }
]

No markdown.
No explanation.
JSON only.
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
      const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

      if (!aiText) throw new Error("Empty AI response");

      const cleaned = aiText.replace(/```json|```/g, "").trim();
      const jsonMatch = cleaned.match(/\[[\s\S]*\]/);

      if (!jsonMatch) throw new Error("Invalid AI JSON");

      const parsed = JSON.parse(jsonMatch[0]);
      setNewsItems(parsed);
    } catch (error) {
      console.error("AI Current Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCurrentAffairs();
  }, []);

  return (
    <div className="relative min-h-screen bg-[#020617] text-white flex overflow-hidden selection:bg-indigo-500/30 font-sans">
      <Sidebar />

      <div className="fixed -top-32 left-1/3 w-[700px] h-[700px] bg-indigo-600/20 rounded-full blur-[200px] animate-pulse pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[5%] w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-[150px] pointer-events-none" />

      <main className="flex-1 p-10 z-10 overflow-y-auto">
        
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-6xl font-black tracking-tighter bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent italic">
              Current Affairs
            </h2>
            <p className="text-slate-400 mt-4 flex items-center gap-2 font-semibold uppercase tracking-[3px] text-[10px]">
              <Sparkles size={14} className="text-indigo-400" />
              AI Summarizing <span className="text-white">Top Sources</span>
            </p>
          </div>

          <div className="relative group w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search news or GS topics..." 
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10 transition-all"
            />
          </div>
        </div>

        <div className="flex gap-3 mb-10 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all border
                ${activeCategory === cat 
                  ? "bg-indigo-600 border-indigo-500 text-white" 
                  : "bg-white/5 border-white/5 text-slate-500 hover:text-white hover:border-white/20"}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          
          <div className="lg:col-span-2 space-y-6">
            {loading ? (
              <div className="text-slate-400 text-sm">Loading AI Curated Currents...</div>
            ) : (
              newsItems
                .filter(item => activeCategory === "All" || item.category === activeCategory)
                .map((item) => (
                  <NewsCard key={item.id} item={item} />
                ))
            )}
          </div>

          <div className="space-y-8">
            <div className="bg-[#0f172a]/80 border border-white/10 p-8 rounded-[40px]">
              <h4 className="flex items-center gap-3 text-xl font-bold mb-6 italic">
                <Zap size={22} className="text-indigo-400" /> AI Trends
              </h4>
              <p className="text-sm text-slate-400">
                AI dynamically selects high-yield topics based on UPSC relevance.
              </p>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

const NewsCard = ({ item }) => (
  <div className="group relative bg-[#0f172a]/60 border border-white/10 rounded-[40px] p-8 backdrop-blur-3xl shadow-2xl">
    <div className="flex justify-between items-start mb-6">
      <div className="flex items-center gap-4">
        <span className="px-4 py-1.5 bg-indigo-600/20 border border-indigo-500/30 rounded-xl text-[10px] font-black text-indigo-400 uppercase tracking-widest">
          {item.category}
        </span>
        <span className="flex items-center gap-1.5 text-slate-500 text-[10px] font-bold uppercase tracking-wider">
          <Clock size={12} /> {item.date}
        </span>
      </div>
      {item.important && (
        <span className="flex items-center gap-1.5 text-amber-400 text-[10px] font-black uppercase tracking-widest bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
          <Zap size={12} /> High Yield
        </span>
      )}
    </div>

    <h3 className="text-2xl font-bold mb-4 italic">
      {item.title}
    </h3>
    
    <p className="text-slate-400 text-sm leading-relaxed mb-8">
      {item.summary}
    </p>

    <div className="flex items-center justify-between pt-6 border-t border-white/5">
      <div className="flex gap-2">
        {item.tags?.map(tag => (
          <span key={tag} className="text-[9px] font-black text-slate-500 bg-white/5 px-3 py-1 rounded-lg border border-white/5 uppercase">
            {tag}
          </span>
        ))}
      </div>
      
      <div className="flex gap-4">
        <button className="p-2 text-slate-500 hover:text-indigo-400 transition-colors">
          <FileText size={20} />
        </button>
        <button className="p-2 text-slate-500 hover:text-white transition-colors">
          <ExternalLink size={20} />
        </button>
      </div>
    </div>
  </div>
);

export default Current;