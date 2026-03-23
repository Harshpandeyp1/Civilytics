import React from "react";
import {
  TrendingUp,
  BarChart3,
  PieChart,
  Trophy,
  Target,
  Zap,
  BookOpen
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis
} from "recharts";

import Sidebar from "./Sidebar";

/* ---------------- DATA ---------------- */

const trendData = [
  { name: "Jan", score: 62 },
  { name: "Feb", score: 68 },
  { name: "Mar", score: 65 },
  { name: "Apr", score: 78 },
  { name: "May", score: 82 },
  { name: "Jun", score: 88 }
];

const subjectData = [
  { subject: "Polity", A: 85, fullMark: 100 },
  { subject: "History", A: 68, fullMark: 100 },
  { subject: "Geography", A: 74, fullMark: 100 },
  { subject: "Economics", A: 80, fullMark: 100 },
  { subject: "CSAT", A: 92, fullMark: 100 }
];

/* ---------------- MAIN ---------------- */

const Analytics = () => {
  return (
    <div className="relative min-h-screen bg-[#020617] text-white flex overflow-hidden">

      {/* 🌌 BACKGROUND GLOW BLOBS */}
      <div className="fixed -top-40 -left-40 w-[600px] h-[600px] bg-indigo-600/30 rounded-full blur-[180px] animate-pulse" />
      <div className="fixed -bottom-40 -right-40 w-[600px] h-[600px] bg-purple-600/30 rounded-full blur-[180px] animate-pulse" />

      <Sidebar />

      <main className="flex-1 p-10 z-10 overflow-y-auto">

        {/* HEADER */}
        <div className="mb-12">
          <h2 className="text-5xl font-black tracking-tight bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(99,102,241,0.6)]">
            Performance Analytics
          </h2>

          <p className="text-gray-400 mt-4 flex items-center gap-2">
            <Zap size={16} className="text-indigo-400 animate-pulse" />
            Polity accuracy increased by 15% this month.
          </p>
        </div>

        {/* METRIC CARDS */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-14">

          <GlowCard>
            <Metric
              label="Best Subject"
              value="CSAT"
              subValue="92% Accuracy"
              icon={<Target size={22} className="text-indigo-400 drop-shadow-[0_0_10px_rgba(99,102,241,0.9)]" />}
            />
          </GlowCard>

          <GlowCard color="purple">
            <Metric
              label="Focus Required"
              value="History"
              subValue="68% Accuracy"
              icon={<BookOpen size={22} className="text-purple-400 drop-shadow-[0_0_10px_rgba(168,85,247,0.9)]" />}
            />
          </GlowCard>

          <GlowCard color="emerald">
            <Metric
              label="Improvement"
              value="+18.4%"
              subValue="vs last month"
              highlight
              icon={<TrendingUp size={22} className="text-emerald-400 drop-shadow-[0_0_10px_rgba(16,185,129,0.9)]" />}
            />
          </GlowCard>

          <GlowCard>
            <Metric
              label="Total Tests"
              value="42"
              subValue="12 this month"
              icon={<Trophy size={22} className="text-amber-400 drop-shadow-[0_0_10px_rgba(251,191,36,0.9)]" />}
            />
          </GlowCard>

        </div>

        {/* CHARTS */}
        <div className="grid lg:grid-cols-3 gap-10">

          {/* AREA CHART */}
          <GlowPanel className="lg:col-span-2">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
              <TrendingUp size={22} className="text-indigo-400" />
              Score Trend
            </h3>

            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData}>
                  <defs>
                    <linearGradient id="glowScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.6}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>

                  <CartesianGrid stroke="#ffffff10" vertical={false} />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0f172a",
                      borderRadius: "20px",
                      border: "1px solid rgba(255,255,255,0.1)"
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="score"
                    stroke="#818cf8"
                    strokeWidth={4}
                    fill="url(#glowScore)"
                    style={{
                      filter: "drop-shadow(0px 0px 12px rgba(99,102,241,0.7))"
                    }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlowPanel>

          {/* RADAR CHART */}
          <GlowPanel>
            <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
              <BarChart3 size={22} className="text-indigo-400" />
              Subject Radar
            </h3>

            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={subjectData}>
                  <PolarGrid stroke="#ffffff10" />
                  <PolarAngleAxis dataKey="subject" />
                  <Radar
                    dataKey="A"
                    stroke="#a855f7"
                    fill="#a855f7"
                    fillOpacity={0.5}
                    style={{
                      filter: "drop-shadow(0px 0px 15px rgba(168,85,247,0.7))"
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </GlowPanel>

        </div>
      </main>
    </div>
  );
};

/* ---------------- GLOW COMPONENTS ---------------- */

const GlowCard = ({ children, color = "indigo" }) => {
  const glow = {
    indigo: "from-indigo-500/40 to-purple-500/40",
    purple: "from-purple-500/40 to-pink-500/40",
    emerald: "from-emerald-500/40 to-teal-500/40"
  };

  return (
    <div className="relative group">
      <div className={`absolute -inset-1 bg-gradient-to-r ${glow[color]} rounded-3xl blur-xl opacity-40 group-hover:opacity-70 transition duration-1000`} />
      <div className="relative bg-[#0f172a]/80 backdrop-blur-3xl border border-white/10 rounded-3xl p-6 shadow-2xl">
        {children}
      </div>
    </div>
  );
};

const GlowPanel = ({ children, className }) => (
  <div className={`relative group ${className}`}>
    <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500/30 via-purple-500/30 to-indigo-500/30 rounded-[32px] blur-2xl opacity-40 group-hover:opacity-70 transition duration-1000"></div>
    <div className="relative bg-[#0f172a]/80 backdrop-blur-3xl border border-white/10 rounded-[32px] p-8 shadow-2xl">
      {children}
    </div>
  </div>
);

const Metric = ({ label, value, subValue, highlight, icon }) => (
  <div>
    <div className="flex justify-between items-center mb-3">
      <span className="text-xs text-gray-400 uppercase tracking-widest">{label}</span>
      {icon}
    </div>
    <h4 className={`text-4xl font-black ${highlight ? "text-emerald-400 drop-shadow-[0_0_15px_rgba(16,185,129,0.7)]" : "text-white"}`}>
      {value}
    </h4>
    <p className="text-xs text-gray-500 mt-2 uppercase tracking-wider">{subValue}</p>
  </div>
);

export default Analytics;