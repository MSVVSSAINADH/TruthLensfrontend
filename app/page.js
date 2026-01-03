"use client";
import { useEffect } from "react";
import { signInWithPopup, GoogleAuthProvider, onAuthStateChanged } from "firebase/auth";
// 👇 FIXED PATH: One dot because we are in the root 'app' folder
import { auth } from "./firebaseConfig"; 
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ShieldCheck, Globe, Zap, BarChart3, Search, ArrowRight, CheckCircle2 } from "lucide-react";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) router.push("/dashboard");
    });
    return () => unsubscribe();
  }, [router]);

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      router.push("/dashboard");
    } catch (error) {
      console.error("Login Error:", error);
    }
  };

  const features = [
    {
      icon: <ShieldCheck className="w-8 h-8 text-blue-600" />,
      title: "AI Rumor Verification",
      desc: "Instantly cross-reference claims against global news sources. Our AI assigns a confidence score to every headline."
    },
    {
      icon: <Globe className="w-8 h-8 text-blue-600" />,
      title: "Real-Time News Feed",
      desc: "Aggregated live feeds from top-tier certified networks like BBC, CNN, and NDTV, filtered for authenticity."
    },
    {
      icon: <BarChart3 className="w-8 h-8 text-blue-600" />,
      title: "Sentiment Analytics",
      desc: "Visualize the emotional tone of global news. Track positive, negative, and neutral trends as they happen."
    },
    {
      icon: <Zap className="w-8 h-8 text-blue-600" />,
      title: "Source Triangulation",
      desc: "We don't just guess. We verify facts by checking how many independent, credible sources are reporting the same event."
    }
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-100">
      
      {/* 1. NAVBAR */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-100 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-slate-900 text-white p-1.5 rounded font-serif font-black text-xl tracking-tighter">TL.</div>
            <span className="font-serif text-2xl font-bold tracking-tight">Truth<span className="text-blue-600">Lens</span></span>
          </div>
          <button 
            onClick={handleLogin}
            className="hidden md:flex bg-slate-900 text-white px-6 py-2.5 rounded-full font-bold hover:bg-slate-800 transition shadow-lg shadow-slate-200"
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-blue-50 rounded-full blur-3xl -z-10 opacity-50"></div>
        
        <div className="max-w-4xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-bold mb-8 border border-blue-100"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Live AI Disinformation Detection System
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-serif font-bold text-slate-900 leading-[1.1] mb-8"
          >
            Clarity in the Age of <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Misinformation.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-slate-500 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            TruthLens uses advanced Natural Language Processing to analyze news, verify rumors, and track global sentiment in real-time.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <button 
              onClick={handleLogin}
              className="group bg-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-700 transition shadow-xl shadow-blue-200 flex items-center justify-center gap-2"
            >
              Launch Dashboard <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform"/>
            </button>
            <a href="#features" className="px-8 py-4 rounded-full font-bold text-slate-600 hover:bg-slate-50 transition border border-slate-200">
              Learn How It Works
            </a>
          </motion.div>
        </div>
      </section>

      {/* 3. FEATURES GRID */}
      <section id="features" className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif font-bold text-slate-900 mb-4">Core Intelligence Modules</h2>
            <p className="text-slate-500">Powerful tools designed for journalists, analysts, and conscious readers.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition group"
              >
                <div className="mb-6 bg-blue-50 w-16 h-16 rounded-xl flex items-center justify-center group-hover:scale-110 transition duration-300">
                  {f.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{f.title}</h3>
                <p className="text-slate-500 leading-relaxed text-sm">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS (Steps) */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
               <h2 className="text-4xl font-serif font-bold text-slate-900 mb-6">Built for Accuracy. <br/> Powered by Truth.</h2>
               <div className="space-y-8">
                 <div className="flex gap-4">
                   <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">1</div>
                   <div>
                     <h4 className="text-lg font-bold text-slate-900">Input Data</h4>
                     <p className="text-slate-500">Paste any URL, headline, or social media rumor into the scanner.</p>
                   </div>
                 </div>
                 <div className="flex gap-4">
                   <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">2</div>
                   <div>
                     <h4 className="text-lg font-bold text-slate-900">AI Deep Scan</h4>
                     <p className="text-slate-500">Our engine cross-references the claim against 50+ verified global news networks.</p>
                   </div>
                 </div>
                 <div className="flex gap-4">
                   <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">3</div>
                   <div>
                     <h4 className="text-lg font-bold text-slate-900">Get the Verdict</h4>
                     <p className="text-slate-500">Receive an instant Truth Score, source links, and sentiment breakdown.</p>
                   </div>
                 </div>
               </div>
            </div>
            {/* Visual Abstract Representation of Dashboard */}
            <div className="relative bg-slate-900 rounded-2xl p-6 shadow-2xl rotate-2 hover:rotate-0 transition duration-500">
              <div className="absolute inset-0 bg-blue-600/20 blur-3xl -z-10"></div>
              <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-4">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="space-y-4">
                <div className="h-32 bg-white/5 rounded-lg border border-white/10 p-4 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-green-400 mb-1">98%</div>
                    <div className="text-xs text-slate-400 uppercase tracking-widest">Confidence Score</div>
                  </div>
                </div>
                <div className="h-4 bg-white/10 rounded w-3/4"></div>
                <div className="h-4 bg-white/10 rounded w-1/2"></div>
                <div className="flex gap-2 mt-4">
                  <div className="h-20 flex-1 bg-white/5 rounded border border-white/10"></div>
                  <div className="h-20 flex-1 bg-white/5 rounded border border-white/10"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FOOTER */}
      <footer className="bg-white border-t border-slate-200 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
           <div className="flex items-center gap-2">
             <div className="bg-slate-900 text-white p-1 rounded font-serif font-black text-sm">TL.</div>
             <span className="font-serif font-bold text-slate-900">TruthLens</span>
           </div>
           <p className="text-slate-400 text-sm">© 2024 TruthLens AI. All rights reserved.</p>
           <div className="flex gap-6 text-sm font-medium text-slate-600">
             <a href="#" className="hover:text-blue-600">Privacy</a>
             <a href="#" className="hover:text-blue-600">Terms</a>
             <a href="#" className="hover:text-blue-600">Contact</a>
           </div>
        </div>
      </footer>
    </div>
  );
}