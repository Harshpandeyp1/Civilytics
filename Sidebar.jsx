import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  BarChart3, 
  ClipboardList, 
  Calendar, 
  Settings, 
  LogOut, 
  Sparkles,
  BookOpen,
  FileText,
  ChevronRight
} from "lucide-react";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside className="w-72 bg-[#020617]/80 backdrop-blur-3xl border-r border-white/5 p-8 hidden md:flex flex-col justify-between z-20 relative overflow-hidden">
      
      {/* SUBTLE SIDEBAR GLOW (Matches the overall dashboard lighting) */}
      <div className="absolute -top-20 -left-20 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div>
        {/* LOGO SECTION */}
        <div className="flex items-center gap-3 mb-12 group cursor-pointer" onClick={() => navigate("/")}>
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(79,70,229,0.4)] group-hover:scale-110 transition-transform duration-300 rotate-3">
             <span className="font-black text-xl text-white -rotate-3">C</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white group-hover:text-indigo-400 transition-colors">
            Civilytics
          </h1>
        </div>

        {/* MAIN NAVIGATION */}
        <div className="space-y-1">
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-[2px] mb-4 ml-4">Main Menu</p>
          <nav className="space-y-2">
            <SidebarItem 
              icon={<LayoutDashboard size={20} />} 
              label="Dashboard"
              active={location.pathname === "/dashboard"}
              onClick={() => navigate("/dashboard")}
            />
            <SidebarItem 
              icon={<BarChart3 size={20} />} 
              label="Analytics"
              active={location.pathname === "/analytics"}
              onClick={() => navigate("/analytics")}
            />
            <SidebarItem 
              icon={<ClipboardList size={20} />} 
              label="Mock Tests"
              active={location.pathname === "/mocktest"}
              onClick={() => navigate("/mocktest")}
            />
            <SidebarItem 
              icon={<Calendar size={20} />} 
              label="Study Planner"
              active={location.pathname === "/study"}
              onClick={() => navigate("/study")}
            />
          </nav>
        </div>

        {/* AI TOOLS SECTION */}
        <div className="mt-12">
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-[2px] mb-4 ml-4">
            AI Ecosystem
          </p>
          <div className="space-y-2">
            <SidebarItem icon={<Sparkles size={18} className="text-indigo-400" />} label="Current Summarizer"
            active={location.pathname === "/Current"}
              onClick={() => navigate("/Current")} />
            <SidebarItem icon={<BookOpen size={18} className="text-purple-400" />} label="Daily News Hub"
            active={location.pathname === "/Daily"}
              onClick={() => navigate("/Daily")} />
            <SidebarItem icon={<FileText size={18} className="text-emerald-400" />} label="Smart Notes Gen"
            active={location.pathname === "/Smart"}
              onClick={() => navigate("/Smart")} />
            <SidebarItem icon={<FileText size={18} className="text-emerald-400" />} label="Answer analyzer"
            active={location.pathname === "/answer"}
              onClick={() => navigate("/answer")} />
          </div>
        </div>
      </div>

      {/* FOOTER / LOGOUT */}
      <div className="pt-8 border-t border-white/5">
        <button 
          onClick={() => navigate("/register")}
          className="flex items-center justify-between w-full p-4 rounded-2xl bg-white/5 hover:bg-red-500/10 hover:text-red-400 text-gray-400 transition-all duration-300 group"
        >
          <div className="flex items-center gap-3">
            <LogOut size={20} className="group-hover:rotate-12 transition-transform" />
            <span className="font-semibold text-sm">Logout</span>
          </div>
          <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
        </button>
      </div>
    </aside>
  );
};

/* ENHANCED SIDEBAR ITEM */
const SidebarItem = ({ icon, label, active, onClick }) => (
  <div
    onClick={onClick}
    className={`group relative flex items-center justify-between px-4 py-3.5 rounded-2xl cursor-pointer transition-all duration-300 ${
      active
        ? "bg-indigo-600/15 text-white shadow-[inset_0_0_20px_rgba(79,70,229,0.1)]"
        : "text-gray-500 hover:text-gray-200 hover:bg-white/5"
    }`}
  >
    <div className="flex items-center gap-4">
      <div className={`${active ? "text-indigo-400" : "text-gray-500 group-hover:text-gray-300"}`}>
        {icon}
      </div>
      <span className={`text-sm font-semibold tracking-wide transition-colors ${active ? "text-white" : ""}`}>
        {label}
      </span>
    </div>

    {/* ACTIVE INDICATOR GLOW */}
    {active && (
      <div className="absolute right-0 w-1 h-6 bg-indigo-500 rounded-l-full shadow-[0_0_15px_rgba(79,70,229,0.8)]" />
    )}
  </div>
);

export default Sidebar;