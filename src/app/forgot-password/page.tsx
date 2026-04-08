"use client";
import { useState } from "react";
import { auth } from "../../lib/firebase"; // ඔයාගේ firebase path එක නිවැරදිද බලන්න
import { sendPasswordResetEmail } from "firebase/auth";
import { Mail, Loader2, ArrowLeft, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: "", text: "" });

    try {
      await sendPasswordResetEmail(auth, email);
      setMessage({ 
        type: "success", 
        text: "Reset link sent! Please check your email inbox." 
      });
      setEmail(""); // සාර්ථක වුණාම input එක හිස් කරන්න
    } catch (error: any) {
      console.error("Reset Error:", error.code);
      let errorText = "Something went wrong. Please try again.";
      
      if (error.code === "auth/user-not-found") {
        errorText = "No user found with this email address.";
      } else if (error.code === "auth/invalid-email") {
        errorText = "Please enter a valid email address.";
      }
      
      setMessage({ type: "error", text: errorText });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-6 font-sans">
      <div className="max-w-md w-full bg-[#050505] border border-white/10 p-10 rounded-3xl shadow-2xl relative overflow-hidden">
        {/* Subtle Background Decoration */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-red-600/10 blur-[60px] rounded-full"></div>
        
        <div className="relative z-10">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-red-600/10 rounded-2xl flex items-center justify-center border border-red-600/20">
              <ShieldCheck className="text-red-600" size={32} />
            </div>
          </div>

          <h2 className="text-3xl font-jaini uppercase tracking-[0.2em] text-center mb-2">Forgot Password</h2>
          <p className="text-[10px] text-gray-500 text-center uppercase tracking-[0.2em] mb-8 leading-relaxed">
            Enter your registered email and we'll send you a link to reset your password.
          </p>

          <form onSubmit={handleReset} className="space-y-6">
            <div className="relative">
              <label className="text-[10px] text-gray-500 uppercase tracking-widest ml-1 flex items-center gap-2 mb-2">
                <Mail size={12} /> Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-black border border-white/5 p-4 rounded-xl outline-none focus:border-red-600 transition-all text-sm text-white"
                placeholder="name@example.com"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-red-600 hover:bg-red-700 py-4 rounded-xl font-bold uppercase text-[10px] tracking-[0.3em] flex items-center justify-center gap-2 transition-all shadow-lg shadow-red-900/20 disabled:opacity-50"
            >
              {loading ? (
                <><Loader2 className="animate-spin" size={16} /> SENDING LINK...</>
              ) : (
                "SEND RESET LINK"
              )}
            </button>

            {message.text && (
              <div className={`p-4 rounded-xl border text-[10px] uppercase tracking-widest text-center ${
                message.type === "success" 
                  ? "bg-green-500/5 border-green-500/20 text-green-500" 
                  : "bg-red-500/5 border-red-500/20 text-red-500"
              }`}>
                {message.text}
              </div>
            )}

            <div className="text-center pt-4">
              <Link href="/login" className="text-[10px] text-gray-500 hover:text-white flex items-center justify-center gap-2 transition-all uppercase tracking-widest">
                <ArrowLeft size={14} /> Back to Login
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}