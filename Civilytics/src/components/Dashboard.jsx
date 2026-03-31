import React, { useState, useEffect } from "react";
import {
  TrendingUp,
  BrainCircuit,
  Sparkles,
  Search,
  Bell,
  ChevronRight
} from "lucide-react";
import Sidebar from "./Sidebar";
import { generateAI } from "./gemini"; // ✅ correct

const Dashboard = () => {
  // --- AI STATE MANAGEMENT ---
  const [aiInsight, setAiInsight] = useState("Analyzing preparation data...");
  const [aiStrength, setAiStrength] = useState("Scanning performance...");
  const [isSyncing, setIsSyncing] = useState(false);

  const fetchAIStrategy = async () => {
    setIsSyncing(true);
    const prompt = `
      You are an advanced UPSC AI strategist.
      Current Student Metrics:
      - History accuracy dropped 6%
      - CSAT Logic accuracy 92%
      - Overall score 78%
      - Syllabus coverage 65%

      Task: Provide two short, professional paragraphs. 
      First paragraph: A critical insight on the History drop.
      Second paragraph: A strong point insight on CSAT.
      Do not use bold markers like **.
    `;

    try {
      const response = await generateAI(prompt);
      // Splitting the response into two parts based on new lines
      const parts = response.split("\n").filter(p => p.trim().length > 10);
      setAiInsight(parts[0] || "Revise Modern History focus areas immediately.");
      setAiStrength(parts[1] || "Maintain current CSAT logic practice levels.");
    } catch (err) {
      setAiInsight("Strategy sync failed. Check API key.");
    } finally {
      setIsSyncing(false);
    }
  };

  useEffect(() => {
    fetchAIStrategy();
  }, []);

  return (
    <div className="relative min-h-screen bg-[#020617] text-white flex overflow-hidden selection:bg-indigo-500/30 before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_30%_30%,rgba(99,102,241,0.15),transparent_40%),radial-gradient(circle_at_70%_70%,rgba(168,85,247,0.15),transparent_40%)] before:animate-pulse before:pointer-events-none">
      <Sidebar />

      {/* 🌌 GLASS BLOBS */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-indigo-600/30 rounded-full blur-[150px]" />
      <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-purple-600/30 rounded-full blur-[150px]" />

      {/* ✨ CINEMATIC LIGHT */}
      <div className="fixed top-[-10%] left-[20%] w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="fixed bottom-[10%] right-[-5%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* MAIN CONTENT */}
      <main className="flex-1 p-10 z-10 overflow-y-auto">
        {/* TOP NAV */}
        <div className="flex justify-between items-center mb-12">
          {/* Search */}
          <div className="relative group w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-indigo-400 transition-colors" size={18} />
            <input
              type="text"
              placeholder="Search analytics, tests, resources..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10 transition-all"
            />
          </div>

          {/* Profile */}
          <div className="flex items-center gap-6">
            <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
              <Bell size={22} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-500 rounded-full border-2 border-[#020617]" />
            </button>

            <div className="flex items-center gap-3 bg-white/5 backdrop-blur-xl border border-white/10 px-4 py-2 rounded-2xl">
              <div className="text-right hidden md:block">
                <p className="text-xs font-bold text-white">Harsh Pandey</p>
                <p className="text-[10px] text-indigo-400 font-medium">Pro Aspirant</p>
              </div>
              <img
                src="https://i.pravatar.cc/100"
                alt="profile"
                className="w-10 h-10 rounded-xl object-cover border border-white/20"
              />
            </div>
          </div>
        </div>

        {/* HERO */}
        <div className="mb-12">
          <h2 className="text-4xl font-extrabold tracking-tight">
            UPSC Analytics Dashboard
          </h2>
          <p className="text-gray-400 mt-3 flex items-center gap-2">
            <Sparkles size={16} className="text-indigo-400" />
            Your preparation is{" "}
            <span className="text-white font-bold">18% more efficient</span>{" "}
            than last week.
          </p>
        </div>

        {/* STATS */}
        <div className="grid md:grid-cols-3 gap-8 mb-12 float-slow">
          <StatCard title="Overall Prep Score" value="78%" trend="+4.2%" desc="Top 5% of aspirants" />
          <StatCard title="Syllabus Coverage" value="65%" desc="History & Polity completed" progress={65} />
          <StatCard title="Mock Test Avg" value="124" trend="+12 pts" desc="Recent: Prelims Test 7" />
        </div>

        {/* MAIN GRID */}
        <div className="grid lg:grid-cols-3 gap-10">
          {/* SUBJECT PROGRESS */}
          <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-[32px] p-8 backdrop-blur-3xl">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold flex items-center gap-3">
                <TrendingUp size={22} className="text-indigo-400" />
                Subject Proficiency
              </h3>
              <button className="text-sm text-indigo-400 font-semibold flex items-center gap-1 hover:text-indigo-300 transition-colors">
                View Details <ChevronRight size={16} />
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
              <ProgressBar label="Indian Polity" value={85} color="from-indigo-600 to-blue-400" />
              <ProgressBar label="Modern History" value={68} color="from-purple-600 to-pink-400" />
              <ProgressBar label="Geography" value={74} color="from-emerald-600 to-teal-400" />
              <ProgressBar label="Economics" value={88} color="from-orange-600 to-amber-400" />
            </div>
          </div>

          {/* AI STRATEGY */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-600 to-indigo-500 rounded-[32px] blur-[25px] opacity-30 group-hover:opacity-60 transition duration-1000"></div>

            <div className="relative bg-[#0f172a]/80 backdrop-blur-3xl border border-white/10 p-8 rounded-[32px] shadow-2xl flex flex-col">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-indigo-500/20 rounded-2xl">
                  <BrainCircuit size={24} className={`text-indigo-400 ${isSyncing ? 'animate-pulse' : ''}`} />
                </div>
                <h3 className="text-xl font-bold">AI Strategy</h3>
              </div>

              <div className="flex-1 space-y-6">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                  <p className="text-sm text-indigo-300 font-bold mb-1">Critical Insight</p>
                  <p className="text-gray-400 text-sm">{aiInsight}</p>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/10">
                  <p className="text-sm text-emerald-400 font-bold mb-1">Strong Point</p>
                  <p className="text-gray-400 text-sm">{aiStrength}</p>
                </div>
              </div>

              <button 
                onClick={fetchAIStrategy}
                className="mt-8 w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 rounded-2xl transition-all shadow-[0_10px_30px_-10px_rgba(79,70,229,0.5)] active:scale-95"
              >
                {isSyncing ? "Syncing..." : "Optimize Schedule"}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

/* COMPONENTS - NO UI CHANGES */

const StatCard = ({ title, value, trend, desc, progress }) => (
  <div className="relative bg-white/5 border border-white/10 rounded-[28px] p-7 backdrop-blur-2xl transition-all duration-500 hover:bg-white/10 hover:shadow-[0_0_40px_rgba(99,102,241,0.4)] hover:-translate-y-2">
    <div className="flex justify-between items-start mb-4">
      <p className="text-gray-400 text-sm font-medium">{title}</p>
      {trend && (
        <span className="text-xs font-bold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-lg">
          {trend}
        </span>
      )}
    </div>
    <h4 className="text-4xl font-extrabold text-white mb-2">{value}</h4>
    <p className="text-xs text-gray-500 mb-4">{desc}</p>
    {progress && (
      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
        <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${progress}%` }}></div>
      </div>
    )}
  </div>
);

const ProgressBar = ({ label, value, color }) => (
  <div>
    <div className="flex justify-between text-sm mb-3 ">
      <span className="text-gray-300 font-medium">{label}</span>
      <span className="text-indigo-400 font-bold">{value}%</span>
    </div>
    <div className="h-3 w-full bg-white/5 rounded-full p-[2px] border border-white/5">
      <div
        className={`h-full bg-gradient-to-r ${color} rounded-full shadow-[0_0_25px_rgba(99,102,241,0.7),0_0_50px_rgba(168,85,247,0.4)]`}
        style={{ width: `${value}%` }}
      ></div>
    </div>
  </div>
);

export default Dashboard;