"use client";
import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { UploadCloud, AlertTriangle, CheckCircle, ShieldAlert, Ambulance, Flame, Siren, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export default function IncidentPage() {
    const router = useRouter();
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<any>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const f = e.target.files[0];
            setFile(f);
            setPreview(URL.createObjectURL(f));
            setResult(null);
        }
    };

    const handleAnalyze = async () => {
        if (!file) return;
        setLoading(true);

        const formData = new FormData();
        formData.append("file", file);

        try {
            const response = await axios.post("http://127.0.0.1:8000/analyze-incident", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            setResult(response.data);
        } catch (error) {
            console.error(error);
            alert("Analysis failed. Ensure backend is running.");
        }
        setLoading(false);
    };

    const currentSeverityColor = () => {
        if (!result) return "bg-gray-100";
        switch (result.severity) {
            case "Critical": return "bg-red-100 text-red-800 border-red-200";
            case "High": return "bg-orange-100 text-orange-800 border-orange-200";
            case "Medium": return "bg-yellow-100 text-yellow-800 border-yellow-200";
            case "Low": return "bg-green-100 text-green-800 border-green-200";
            default: return "bg-gray-100";
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-6">
            {/* Header */}
            <div className="max-w-4xl mx-auto mb-8 flex items-center gap-4">
                <button onClick={() => router.push("/dashboard")} className="p-2 hover:bg-slate-200 rounded-full transition">
                    <ArrowLeft className="w-6 h-6" />
                </button>
                <div>
                    <h1 className="text-3xl font-bold flex items-center gap-2">
                        <ShieldAlert className="text-red-600" /> Incident Awareness
                    </h1>
                    <p className="text-slate-500">AI-Powered Emergency Scene Analysis & Department Suggestions</p>
                </div>
            </div>

            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">

                {/* Upload Section */}
                <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="border-2 border-dashed border-slate-300 rounded-xl h-64 flex flex-col items-center justify-center p-4 bg-slate-50 hover:bg-blue-50 transition relative overflow-hidden">

                        {preview ? (
                            <img src={preview} alt="Preview" className="absolute inset-0 w-full h-full object-cover" />
                        ) : (
                            <>
                                <UploadCloud className="w-12 h-12 text-slate-400 mb-4" />
                                <p className="text-slate-500 font-medium">Click to Upload Image</p>
                                <p className="text-xs text-slate-400 mt-2">JPG, PNG supported</p>
                            </>
                        )}

                        <input type="file" onChange={handleFileChange} className="absolute inset-0 opacity-0 cursor-pointer" />
                    </div>

                    <button
                        onClick={handleAnalyze} disabled={!file || loading}
                        className="w-full mt-6 bg-slate-900 text-white py-3 rounded-lg font-bold hover:bg-slate-800 disabled:opacity-50 transition flex justify-center items-center gap-2"
                    >
                        {loading ? "Analyzing Scene..." : "Analyze Incident"}
                    </button>

                    <div className="mt-6 text-xs text-slate-400 text-center border-t pt-4">
                        <p>⚠️ PROTOTYPE: Do not rely on this for real emergencies.</p>
                        <p>Always call 911 / 112 directly.</p>
                    </div>
                </div>

                {/* Result Section */}
                <div className="space-y-6">
                    {loading && (
                        <div className="h-full flex flex-col items-center justify-center text-slate-400 animate-pulse">
                            <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
                            <p>Scanning for Hazards...</p>
                        </div>
                    )}

                    {!loading && !result && (
                        <div className="h-full flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-200 rounded-2xl p-8">
                            <ShieldAlert className="w-16 h-16 mb-4 opacity-20" />
                            <p>Waiting for analysis...</p>
                        </div>
                    )}

                    {/* ⚠️ ERROR HANDLING */}
                    {!loading && result && result.error && (
                        <div className="h-full flex flex-col items-center justify-center text-red-500 border-2 border-dashed border-red-200 rounded-2xl p-8 bg-red-50">
                            <AlertTriangle className="w-16 h-16 mb-4" />
                            <h3 className="font-bold text-lg">Analysis Failed</h3>
                            <p className="text-sm opacity-80 mt-2 text-center">{result.error}</p>
                            <p className="text-xs mt-4 bg-white px-3 py-1 rounded border border-red-100">Try uploading a valid JPG/PNG</p>
                        </div>
                    )}

                    {!loading && result && !result.error && (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">

                            {/* Main Verdict Card */}
                            <div className={`p-6 rounded-2xl border ${currentSeverityColor()}`}>
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <div className="uppercase text-xs font-bold opacity-70 tracking-wider">Detected Incident</div>
                                        <h2 className="text-3xl font-black">{result.incident_type}</h2>
                                    </div>
                                    <span className="px-3 py-1 bg-white/50 rounded-full text-xs font-bold border border-black/5">
                                        {result.severity.toUpperCase()} PRIORITY
                                    </span>
                                </div>
                                <div className="flex items-center gap-2 mt-4">
                                    <div className="flex-1 bg-black/10 h-2 rounded-full overflow-hidden">
                                        <div className="bg-current h-full" style={{ width: `${result.confidence}%` }}></div>
                                    </div>
                                    <span className="font-bold">{result.confidence}% Confidence</span>
                                </div>

                                {/* ⚠️ MANIPULATION WARNING */}
                                {result.manipulation_warning && (
                                    <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3 text-red-700 animate-pulse">
                                        <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                                        <div className="text-sm font-bold">
                                            Warning: Possible Editing Detected
                                            <div className="text-xs font-normal opacity-80">{result.manipulation_warning}</div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Suggestions */}
                            {!result.is_safe && (
                                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                                    <h3 className="font-bold text-slate-700 mb-4 flex items-center gap-2">
                                        <CheckCircle className="w-5 h-5 text-green-600" /> Recommended Action
                                    </h3>
                                    <div className="space-y-3">
                                        {result.suggestions.map((s: string, i: number) => (
                                            <div key={i} className="flex items-center gap-3 p-3 bg-blue-50 text-blue-800 rounded-lg border border-blue-100">
                                                {s.includes("Police") && <Siren className="w-5 h-5" />}
                                                {s.includes("Fire") && <Flame className="w-5 h-5" />}
                                                {s.includes("Ambulance") && <Ambulance className="w-5 h-5" />}
                                                <span className="font-medium">{s}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
}
