"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { auth } from "../../lib/firebase"; 
import { signInWithEmailAndPassword } from "firebase/auth";
import { Eye, EyeOff, Loader2, Lock, Mail } from "lucide-react";

export default function LoginPage() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false); // Button එක disable කරන්න
  const [status, setStatus] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus("Authenticating...");

    try {
      await signInWithEmailAndPassword(auth, formData.email, formData.password);
      setStatus("Success! Redirecting...");
      
      setTimeout(() => {
        router.push("/"); 
      }, 1500);

    } catch (error: any) {
      setIsLoading(false);
      console.error("Login Error:", error.code);
      
      if (
        error.code === "auth/user-not-found" || 
        error.code === "auth/wrong-password" || 
        error.code === "auth/invalid-credential"
      ) {
        setStatus("Invalid email or password.");
      } else if (error.code === "auth/too-many-requests") {
        setStatus("Access blocked due to many failed attempts.");
      } else {
        setStatus("Something went wrong. Try again.");
      }
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6 text-white font-sans">
      <div className="w-full max-w-md bg-[#050505] border border-white/10 p-10 rounded-3xl shadow-2xl relative overflow-hidden">
        {/* Decorative Top Glow */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-600/50 to-transparent"></div>
        
        <h2 className="text-3xl font-jaini text-center mb-10 uppercase tracking-[0.2em]">Login</h2>
        
        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email Field */}
          <div className="relative">
            <Mail className="absolute left-4 top-4 text-gray-600" size={18} />
            <input 
              type="email" 
              placeholder="Email Address" 
              required
              className="w-full bg-black border border-white/5 p-4 pl-12 rounded-xl outline-none focus:border-red-600 transition-all text-sm"
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>
          
          {/* Password Field */}
          <div className="relative">
            <Lock className="absolute left-4 top-4 text-gray-600" size={18} />
            <input 
              type={showPassword ? "text" : "password"} 
              placeholder="Password" 
              required
              className="w-full bg-black border border-white/5 p-4 pl-12 rounded-xl outline-none focus:border-red-600 transition-all text-sm"
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
            <button 
              type="button" 
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-4 text-gray-600 hover:text-white transition-colors"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {/* Forgot Password Link - Right Aligned */}
          <div className="flex justify-end">
            <Link href="/forgot-password" className="text-[10px] text-gray-500 hover:text-red-600 transition-colors uppercase tracking-widest">
              Forgot Password?
            </Link>
          </div>

          <button 
            type="submit"
            disabled={isLoading}
            className="w-full bg-red-600 py-4 rounded-xl font-bold uppercase text-[10px] tracking-[0.3em] hover:bg-red-700 transition-all shadow-lg shadow-red-900/20 flex items-center justify-center gap-2"
          >
            {isLoading ? <Loader2 className="animate-spin" size={16} /> : "Sign In"}
          </button>
          
          {status && (
            <p className={`text-center text-[10px] mt-2 uppercase tracking-widest ${status.includes("Success") ? "text-green-500" : "text-red-500"}`}>
              {status}
            </p>
          )}
        </form>
        
        <div className="mt-10 text-center border-t border-white/5 pt-6">
          <p className="text-[10px] text-gray-500 uppercase tracking-widest">
            New to the studio? <Link href="/register" className="text-red-600 hover:text-red-500 font-bold ml-1">Create Account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}