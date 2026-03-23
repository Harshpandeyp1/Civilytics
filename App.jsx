import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./components/Landing";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";
import Analytics from "./components/Analytics";
import Mocktest from "./components/Mocktest";
import Study from "./components/Study";
import Current from "./components/Current";
import Daily from "./components/Daily"; 
import Smart from "./components/Smart";
import Answer from "./components/Answer";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        
        
        <Route path="/" element={<Landing />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/mocktest" element={<Mocktest />} />
        <Route path="/study" element={<Study />} />
        <Route path="/Current" element={<Current />} />
        <Route path="/Daily" element={<Daily />} />
        <Route path="/Smart" element={<Smart/>} />
        <Route path="/answer" element={<Answer/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;