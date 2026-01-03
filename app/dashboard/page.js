"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShieldCheck, Globe, Clock, LogOut, User, ChevronRight, TrendingUp } from "lucide-react";
import { useRouter } from "next/navigation";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebaseConfig";

export default function Dashboard() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [dailyFeed, setDailyFeed] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedNews, setSelectedNews] = useState(null);
  const [user, setUser] = useState(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // ⚡ Countdown State
  const [countdown, setCountdown] = useState(30);

  const router = useRouter();
  const profileRef = useRef(null);

  const fetchData = useCallback(async () => {
    try {
      const feedRes = await axios.get("http://127.0.0.1:8000/daily-feed");
      if (feedRes.data) {
        setDailyFeed(feedRes.data);
      }
    } catch (err) {
      console.warn("Backend not reachable yet. Retrying...");
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) setUser(currentUser);
      else router.push("/");
    });

    // 1. Initial Load
    fetchData();

    // 2. Live Countdown Timer
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          fetchData(); // Trigger update
          return 30;   // Reset
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      unsubscribe();
      clearInterval(timer);
    };
  }, [router, fetchData]);

  const analyzeNews = async () => {
    if (!input) return;
    setLoading(true);
    try {
      const response = await axios.post("http://127.0.0.1:8000/analyze", { text: input });
      setResult(response.data);
    } catch (error) { alert("Backend offline? Make sure main.py is running."); }
    setLoading(false);
  };

  const handleLogout = async () => { await signOut(auth); router.push("/"); };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-40 px-6 py-3 flex justify-between items-center shadow-sm">
        <h1 className="font-bold text-xl tracking-tight">Truth<span className="text-blue-600">Lens</span></h1>
        <div className="relative" ref={profileRef}>
          <button onClick={() => setIsProfileOpen(!isProfileOpen)} className="flex items-center gap-2">
            <span className="text-sm font-bold">{user?.displayName || "Analyst"}</span>
            <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center"><User size={16} /></div>
          </button>
          {isProfileOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white border rounded shadow-lg p-2">
              <button onClick={handleLogout} className="w-full text-left text-red-600 text-sm p-2 hover:bg-red-50">Log Out</button>
            </div>
          )}
        </div>
      </nav>

      <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Verification Section */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><ShieldCheck className="text-blue-600" /> Verify Claim</h2>
            <div className="relative">
              <input
                value={input} onChange={(e) => setInput(e.target.value)}
                placeholder="Paste rumor here..."
                className="w-full p-4 border rounded-lg bg-slate-50 focus:ring-2 ring-blue-500 outline-none"
              />
              <button onClick={analyzeNews} className="absolute right-2 top-2 bg-slate-900 text-white px-6 py-2 rounded font-bold">
                {loading ? "..." : "Verify"}
              </button>
            </div>

            {result && (
              <div className="mt-6 p-4 bg-slate-50 border rounded-lg animate-in fade-in slide-in-from-bottom-4">
                <div className="flex gap-4 items-center">
                  <div className="text-center p-4 bg-white rounded border">
                    <div className="text-sm text-slate-500 uppercase">Verdict</div>
                    <div className={`text-xl font-black ${result.confidence_score > 70 ? "text-green-600" : "text-red-600"}`}>{result.verdict}</div>
                    <div className="text-3xl font-bold">{result.confidence_score}%</div>
                  </div>
                  <div className="flex-1">
                    <div className="font-bold mb-1">Source Match</div>
                    <div className="text-sm text-blue-700 bg-blue-50 p-2 rounded">{result.matched_source}</div>
                    {result.top_sources?.length > 0 && (
                      <div className="mt-2 flex gap-2 flex-wrap">
                        {result.top_sources.map((s, i) => (
                          <span key={i} className="text-xs bg-white border px-2 py-1 rounded shadow-sm">{s.source}: {s.match_percent}%</span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Live Feed */}
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><Globe className="text-slate-400" /> Live Wire</h3>
            <div className="grid gap-4">
              {dailyFeed.map((news, i) => (
                <div key={i} className="bg-white p-4 rounded border hover:border-blue-400 cursor-pointer transition" onClick={() => setSelectedNews(news)}>
                  <div className="flex justify-between text-xs text-slate-500 mb-1">
                    <span className="font-bold text-blue-600 uppercase">{news.source}</span>
                    <span>{new Date(news.time).toLocaleTimeString()}</span>
                  </div>
                  <h4 className="font-bold">{news.title}</h4>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Analytics Sidebar */}
        <div className="lg:col-span-4">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm sticky top-24">
            <h3 className="font-bold mb-4 flex items-center gap-2"><TrendingUp /> System Status</h3>
            <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 p-2 rounded border border-green-100 mb-4">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Live Monitoring Active
            </div>

            {/* ⚡ SMALLER LIVE UPDATE TEXT */}
            <p className="text-xs text-slate-500">
              Scanning 20+ global networks.
              <br />
              <span className="font-bold text-blue-600">Auto-refreshing in {countdown}s...</span>
            </p>
          </div>
          {/* New Module Promo */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6 rounded-xl shadow-lg mt-6">
            <h3 className="font-bold text-lg mb-2">🔥 Incident Awareness</h3>
            <p className="text-slate-300 text-sm mb-4">Analyze emergency photos with AI.</p>
            <button onClick={() => router.push("/incident")} className="w-full bg-white text-slate-900 py-2 rounded font-bold hover:bg-slate-100 transition">
              Launch Module
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {selectedNews && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50" onClick={() => setSelectedNews(null)}>
          <div className="bg-white max-w-lg w-full p-6 rounded-xl shadow-2xl" onClick={e => e.stopPropagation()}>
            <h2 className="text-xl font-bold mb-4">{selectedNews.title}</h2>
            <p className="text-slate-600 mb-6">{selectedNews.summary}</p>
            <div className="flex justify-end gap-2">
              <a href={selectedNews.link} target="_blank" className="bg-blue-600 text-white px-4 py-2 rounded">Read</a>
              <button onClick={() => setSelectedNews(null)} className="bg-slate-200 px-4 py-2 rounded">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}