import React, { useState } from "react";
import { 
  Upload, Sparkles, X, Zap, RefreshCw, 
  MessageSquareWarning, ArrowRight, ShieldCheck, BarChart3
} from "lucide-react";
import Sidebar from "./Sidebar";
import { generateAI } from "./gemini"; // ✅ frontend call to /api/ai

const Answer = () => {
  const [file, setFile] = useState(null);
  const [isAnalysing, setIsAnalysing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);

  // Convert File/Blob to Base64
  const fileToBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result.split(',')[1]);
      reader.onerror = (err) => reject(err);
    });

  const startAnalysis = async () => {
    if (!file) return;
    setIsAnalysing(true);

    try {
      // Convert file to Base64
      const response = await fetch(file);
      const blob = await response.blob();
      const base64Image = await fileToBase64(blob);

      // Prompt to send to AI
      const prompt = `
        Evaluate this UPSC Mains handwritten answer. 
        Provide the response STRICTLY as a JSON object. Do not include markdown formatting or extra text.
        Structure:
        {
          "score": "X/10",
          "quality": "Level Name",
          "corrections": [
            { "mistake": "specific quote", "fix": "administrative version", "reason": "logic" }
          ],
          "aiVerdict": "brief summary"
        }
      `;

      // ✅ Call AI
      const aiResponse = await generateAI(`${prompt}\nImage Base64: ${base64Image}`);
      if (!aiResponse) throw new Error("Empty AI response");

      // Extract JSON safely
      const jsonStart = aiResponse.indexOf('{');
      const jsonEnd = aiResponse.lastIndexOf('}') + 1;
      const jsonString = aiResponse.substring(jsonStart, jsonEnd);
      const result = JSON.parse(jsonString);

      setAnalysisResult(result);

    } catch (err) {
      console.error("Analysis Failed:", err);
      alert("AI Analysis Error: Check API key or image clarity.");
    } finally {
      setIsAnalysing(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#020617] text-white flex overflow-hidden selection:bg-indigo-500/30 font-sans">
      <Sidebar />

      {/* Background bloom effects */}
      <div className="fixed -top-20 left-1/4 w-[800px] h-[800px] bg-indigo-600/20 rounded-full blur-[200px] animate-pulse pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[160px] pointer-events-none" />

      <main className="flex-1 p-10 z-10 overflow-y-auto">
        {/* HEADER */}
        <div className="mb-12 animate-in fade-in slide-in-from-top-4 duration-700">
          <h2 className="text-7xl font-black tracking-tighter bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent italic drop-shadow-[0_0_35px_rgba(99,102,241,0.5)]">
            Answer Lab
          </h2>
          <p className="text-slate-400 mt-4 flex items-center gap-2 font-black uppercase tracking-[4px] text-[11px]">
            <Sparkles size={16} className="text-indigo-400 animate-pulse" />
            AI Multimodal Evaluation Engine
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* LEFT: UPLOAD ZONE */}
          <div className="space-y-8">
            <div className={`relative border-2 border-dashed rounded-[50px] p-12 transition-all duration-700 flex flex-col items-center justify-center min-h-[500px] backdrop-blur-3xl overflow-hidden
              ${file ? 'border-indigo-500/50 bg-indigo-500/10 shadow-[0_0_80px_rgba(79,70,229,0.3)]' : 'border-white/10 bg-white/5 hover:border-indigo-500/40 hover:shadow-[0_0_40px_rgba(79,70,229,0.15)]'}`}>
              
              {isAnalysing && (
                <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-indigo-400 to-transparent shadow-[0_0_20px_rgba(79,70,229,1)] animate-scan z-20" />
              )}

              {!file ? (
                 <label className="flex flex-col items-center cursor-pointer group">
                    <div className="relative p-8 bg-indigo-600/10 rounded-[30px] mb-8 border border-white/5 group-hover:border-indigo-500/50 transition-all">
                       <Upload size={48} className="text-indigo-400" />
                    </div>
                    <span className="text-3xl font-black mb-4 italic tracking-tight text-white">Digitize Answer</span>
                    <p className="text-slate-500 text-sm mb-12 text-center max-w-xs font-medium">Upload your handwritten GS response for neural correction.</p>
                    <input type="file" className="hidden" onChange={(e) => setFile(URL.createObjectURL(e.target.files[0]))} />
                    <div className="bg-indigo-600 px-12 py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-[0_15px_40px_-10px_rgba(79,70,229,0.8)] hover:scale-105 transition-all">Select Image</div>
                 </label>
              ) : (
                <div className="relative w-full rounded-[40px] overflow-hidden shadow-2xl border border-white/10 bg-black/40 p-3">
                  <img src={file} alt="Preview" className="w-full h-full object-contain max-h-[550px] rounded-[30px]" />
                  <button onClick={() => {setFile(null); setAnalysisResult(null);}} className="absolute top-8 right-8 p-3 bg-red-600/20 text-red-400 hover:bg-red-600 hover:text-white rounded-full transition-all border border-red-500/20 backdrop-blur-md"><X size={24} /></button>
                </div>
              )}
            </div>

            {file && !analysisResult && (
              <button onClick={startAnalysis} disabled={isAnalysing} className="w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 py-6 rounded-3xl font-black uppercase tracking-[5px] text-xs shadow-[0_25px_60px_-10px_rgba(79,70,229,0.8)] hover:shadow-[0_25px_80px_-10px_rgba(79,70,229,1)] transition-all flex items-center justify-center gap-4 active:scale-95">
                {isAnalysing ? <RefreshCw className="animate-spin" /> : <Zap size={20} className="fill-current" />}
                {isAnalysing ? "Reading Handwriting..." : "Run AI Correction Lab"}
              </button>
            )}
          </div>

          {/* RIGHT: REPORT */}
          <div className="space-y-10">
            {analysisResult ? (
              <div className="animate-in zoom-in-95 duration-700 space-y-10">
                <div className="relative bg-[#0f172a]/80 border border-white/10 rounded-[50px] p-10 backdrop-blur-3xl shadow-3xl flex justify-between items-center overflow-hidden">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-500/10 blur-[60px]" />
                  <div>
                    <span className="text-[11px] font-black uppercase tracking-[4px] text-indigo-400 mb-2 block">Evaluation Metric</span>
                    <h4 className="text-2xl font-black text-white italic tracking-tighter">Level: {analysisResult.quality}</h4>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] font-black text-slate-500 uppercase tracking-[4px] mb-2">Final Score</p>
                    <p className="text-7xl font-black text-white drop-shadow-[0_0_20px_rgba(79,70,229,1)] italic">{analysisResult.score}</p>
                  </div>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-[50px] p-12 backdrop-blur-xl shadow-2xl relative overflow-hidden">
                  <h4 className="flex items-center gap-3 text-2xl font-black mb-10 italic tracking-tight text-white">
                    <MessageSquareWarning size={28} className="text-amber-400 shadow-[0_0_15px_rgba(251,191,36,0.5)]" />
                    Correction Lab
                  </h4>

                  <div className="space-y-8">
                    {analysisResult.corrections.map((item, i) => (
                      <div key={i} className="bg-[#0f172a] p-8 rounded-[34px] border border-white/5 space-y-6">
                        <div className="flex items-start gap-4">
                          <X size={16} className="text-red-500 mt-1" />
                          <p className="text-sm text-slate-500 italic">"{item.mistake}"</p>
                        </div>
                        <div className="flex items-start gap-4 p-5 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl">
                          <ArrowRight size={16} className="text-emerald-400 mt-1" />
                          <p className="text-[15px] font-bold text-white leading-relaxed">{item.fix}</p>
                        </div>
                        <div className="pt-2 flex items-center gap-2">
                          <ShieldCheck size={14} className="text-indigo-400" />
                          <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">{item.reason}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full bg-white/5 border border-white/10 rounded-[50px] flex flex-col items-center justify-center p-16 text-center border-dashed backdrop-blur-2xl">
                <BarChart3 size={80} className="text-slate-900 mb-8" />
                <h4 className="text-xl font-black text-slate-600 uppercase tracking-[5px]">Model Ready</h4>
                <p className="text-sm text-slate-800 mt-4 max-w-[250px] font-medium leading-relaxed">Input your handwritten manuscript to trigger the neural evaluation pipeline.</p>
              </div>
            )}
          </div>
        </div>
      </main>

      <style>{`
        @keyframes scan { 0% { top: 0; opacity: 0; } 50% { opacity: 1; } 100% { top: 100%; opacity: 0; } }
        .animate-scan { position: absolute; animation: scan 2s linear infinite; }
      `}</style>
    </div>
  );
};

export default Answer;