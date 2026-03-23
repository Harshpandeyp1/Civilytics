import React, { useState } from "react";
import { User, Mail, Lock, ArrowRight, BrainCircuit, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isLogin) {
      setMessage("Login Successful 🎉");
    } else {
      setMessage("Registration Successful 🚀");
    }

    setShowPopup(true);

    setTimeout(() => {
      setShowPopup(false);
      navigate("/dashboard");
    }, 2000);
  };

  return (
    <div className="relative min-h-screen bg-[#020617] flex items-center justify-center p-6 overflow-hidden">

      {/* Glow Background */}
      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[160px] z-0" />
      <div className="absolute bottom-[0%] right-[-5%] w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-[140px] z-0" />
      <div className="absolute top-[40%] left-[60%] w-[300px] h-[300px] bg-indigo-500/10 rounded-full blur-[100px] z-0" />

      {/* Sparkle Texture */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none z-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='40' cy='40' r='1' fill='%236366f1'/%3E%3C/svg%3E")`,
          backgroundSize: "160px",
        }}
      />

      <div className="relative z-10 flex flex-col md:flex-row items-center gap-16 max-w-6xl w-full">

        {/* FORM CARD */}
        <div className="relative w-full max-w-md bg-white/5 backdrop-blur-[30px] border border-white/10 rounded-[36px] p-10 shadow-2xl">

          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-indigo-400 to-transparent blur-[1px]" />

          {/* Logo */}
          <div className="flex justify-center mb-8">
            <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-[0_0_35px_rgba(79,70,229,0.7)] rotate-12 transition-transform duration-500 hover:rotate-0">
              <span className="font-extrabold text-2xl text-white">C</span>
            </div>
          </div>

          {/* Header */}
          <div className="text-center mb-10">
            <h2 className="text-4xl font-extrabold bg-gradient-to-br from-white via-slate-200 to-white bg-clip-text text-transparent">
              {isLogin ? "Welcome Back" : "Master UPSC"}
            </h2>
            <p className="text-indigo-300 text-sm mt-3 font-medium">
              Powered by <span className="text-indigo-400 font-bold">Civilytics AI</span>
            </p>
          </div>

          {/* FORM */}
          <form className="space-y-4" onSubmit={handleSubmit}>
            {!isLogin && (
              <Input icon={<User size={20} />} placeholder="Aspirant Name" />
            )}

            <Input icon={<Mail size={20} />} placeholder="UPSC Email Address" type="email" />
            <Input icon={<Lock size={20} />} placeholder="Password" type="password" />

            {!isLogin && (
              <Input icon={<Lock size={20} />} placeholder="Confirm Password" type="password" />
            )}

            <button
              type="submit"
              className="w-full bg-[#4f46e5] hover:bg-indigo-500 text-white font-extrabold py-4 rounded-2xl transition-all duration-300 flex items-center justify-center gap-3 mt-10 shadow-[0_12px_60px_-10px_rgba(79,70,229,0.8)] hover:-translate-y-1 active:scale-95"
            >
              {isLogin ? "Login to Platform" : "Create My Account"}
              <ArrowRight size={20} />
            </button>
          </form>

          {/* Toggle */}
          <div className="text-center mt-8">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              {isLogin ? "Need an account? " : "Have an account? "}
              <span className="text-indigo-400 font-semibold">
                {isLogin ? "Join Now" : "Sign In"}
              </span>
            </button>
          </div>
        </div>

        {/* AI Preview Card */}
        <div className="hidden lg:block relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-600 to-indigo-500 rounded-3xl blur-[15px] opacity-40 group-hover:opacity-70 transition duration-1000" />

          <div className="relative bg-[#0f172a]/90 backdrop-blur-2xl border border-white/10 p-7 rounded-2xl w-[320px] shadow-2xl transform hover:-translate-y-3 hover:rotate-2 transition-all duration-500 ease-out">

            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-indigo-500/20 rounded-xl border border-indigo-500/20">
                <BrainCircuit size={20} className="text-indigo-400" />
              </div>
              <span className="text-xs font-bold text-gray-200 uppercase tracking-widest bg-indigo-500/20 px-3 py-1 rounded-full border border-indigo-500/30">
                AI Insights
              </span>
            </div>

            <p className="text-[13px] text-gray-400 leading-relaxed mb-4">
              "CSAT score improved by 12%. History needs more revision before Mock 4."
            </p>

            <div className="flex justify-between text-xs text-gray-500 mb-2">
              <span>Avg. Improvement</span>
              <span className="text-indigo-400 font-bold">+18%</span>
            </div>

            <div className="h-2.5 w-full bg-white/5 rounded-full overflow-hidden">
              <div className="h-full w-[78%] bg-gradient-to-r from-indigo-600 to-indigo-400 rounded-full shadow-[0_0_15px_rgba(79,70,229,0.8)]"></div>
            </div>

            <Sparkles size={16} className="absolute bottom-4 right-4 text-indigo-700 opacity-50" />
          </div>
        </div>
      </div>

      {/* SUCCESS POPUP */}
      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/60 backdrop-blur-md">
          <div className="bg-[#0f172a] border border-white/10 px-10 py-8 rounded-3xl shadow-[0_0_60px_rgba(79,70,229,0.6)] text-center animate-scaleIn">
            <div className="w-16 h-16 mx-auto mb-5 bg-indigo-600 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(79,70,229,0.7)]">
              <ArrowRight size={28} className="text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">{message}</h3>
            <p className="text-gray-400 text-sm">Redirecting to dashboard...</p>
          </div>
        </div>
      )}
    </div>
  );
};

const Input = ({ icon, placeholder, type = "text" }) => (
  <div className="relative group">
    <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-indigo-400 transition-colors z-10">
      {icon}
    </div>
    <input
      type={type}
      placeholder={placeholder}
      className="w-full bg-[#0f172a]/70 border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-white placeholder:text-gray-600 focus:outline-none focus:border-indigo-500/60 focus:ring-4 focus:ring-indigo-500/10 transition-all text-sm"
    />
  </div>
);

export default Auth;