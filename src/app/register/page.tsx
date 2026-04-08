"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { auth, db } from "../../lib/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { Eye, EyeOff } from "lucide-react"; // lucide-react පාවිච්චි කරමු icons සඳහා

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    countryCode: "+94",
    mobile: ""
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState("");
  const router = useRouter();

  // Name එක Auto Capitalize කිරීමට
  const handleNameChange = (val: string) => {
    const formattedName = val.replace(/\b\w/g, (char) => char.toUpperCase());
    setFormData({ ...formData, name: formattedName });
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    // Password දෙක සමානදැයි බැලීම
    if (formData.password !== formData.confirmPassword) {
      setStatus("Passwords do not match!");
      return;
    }

    setStatus("Registering...");

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );
      const user = userCredential.user;

      // Firestore එකේ සියලුම විස්තර save කිරීම
      await setDoc(doc(db, "users", user.uid), {
        name: formData.name,
        email: formData.email,
        mobile: `${formData.countryCode}${formData.mobile}`,
        uid: user.uid,
        role: "user",
        createdAt: new Date(),
      });

      setStatus("Success! Redirecting...");
      setTimeout(() => router.push("/login"), 1500);
    } catch (error: any) {
      setStatus(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6 text-white font-sans">
      <div className="w-full max-w-md bg-[#050505] border border-white/10 p-8 rounded-2xl shadow-2xl">
        <h2 className="text-3xl font-jaini text-center mb-8 uppercase tracking-widest">Register</h2>
        
        <form onSubmit={handleRegister} className="space-y-4">
          {/* Full Name */}
          <input 
            type="text" value={formData.name} placeholder="Full Name" required
            className="w-full bg-black border border-white/5 p-4 rounded-xl outline-none focus:border-red-600"
            onChange={(e) => handleNameChange(e.target.value)}
          />

          {/* Email with Datalist Suggestions */}
          <input 
            type="email" list="email-options" placeholder="Email Address" required
            className="w-full bg-black border border-white/5 p-4 rounded-xl outline-none focus:border-red-600"
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
          <datalist id="email-options">
            <option value={`${formData.email.split('@')[0]}@gmail.com`} />
            <option value={`${formData.email.split('@')[0]}@yahoo.com`} />
            <option value={`${formData.email.split('@')[0]}@outlook.com`} />
          </datalist>

          {/* Mobile with Country Code */}
          <div className="flex gap-2">
            <select 
              className="bg-black border border-white/5 p-4 rounded-xl outline-none focus:border-red-600 text-sm"
              onChange={(e) => setFormData({...formData, countryCode: e.target.value})}
            >
              <option value="+94">LK 🇱🇰</option>
              <option value="+1">US 🇺🇸</option>
              <option value="+44">UK 🇬🇧</option>
              <option value="+61">AU 🇦🇺</option>
            </select>
            <input 
              type="tel" placeholder="712345678" required
              className="flex-1 bg-black border border-white/5 p-4 rounded-xl outline-none focus:border-red-600"
              onChange={(e) => setFormData({...formData, mobile: e.target.value})}
            />
          </div>

          {/* Password with Show/Hide */}
          <div className="relative">
            <input 
              type={showPassword ? "text" : "password"} placeholder="Password" required
              className="w-full bg-black border border-white/5 p-4 rounded-xl outline-none focus:border-red-600"
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
            <button 
              type="button" onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-4 text-gray-500 hover:text-white"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          {/* Confirm Password */}
          <input 
            type="password" placeholder="Confirm Password" required
            className="w-full bg-black border border-white/5 p-4 rounded-xl outline-none focus:border-red-600"
            onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
          />
          
          <button className="w-full bg-red-600 py-4 rounded-xl font-bold uppercase text-xs tracking-widest hover:bg-red-700 transition-all">
            Create Account
          </button>
          
          {status && <p className="text-center text-xs text-red-500 mt-2">{status}</p>}
        </form>
      </div>
    </div>
  );
}