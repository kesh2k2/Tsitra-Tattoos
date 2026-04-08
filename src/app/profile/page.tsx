"use client";
import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { db } from "../../lib/firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";
import { Loader2, User, Phone, ArrowLeft } from "lucide-react";

export default function ProfilePage() {
  const { user } = useAuth();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [userData, setUserData] = useState({ name: "", mobile: "" });
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchUserData = async () => {
      if (user) {
        try {
          const docRef = doc(db, "users", user.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setUserData({ 
              name: docSnap.data().name || "", 
              mobile: docSnap.data().mobile || "" 
            });
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
        } finally {
          setLoading(false);
        }
      }
    };
    fetchUserData();
  }, [user]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setUpdating(true);
    
    try {
      const userRef = doc(db, "users", user.uid);
      await updateDoc(userRef, {
        name: userData.name,
        mobile: userData.mobile,
      });

      setMessage("Profile updated successfully!");
      
      // තත්පර 1.5කින් Dashboard එකට redirect කිරීම
      setTimeout(() => {
        router.push("/");
      }, 1500);

    } catch (error) {
      console.error("Update Error:", error);
      setMessage("Error updating profile. Please try again.");
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center font-sans">
      <Loader2 className="animate-spin text-red-600" size={32} />
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-white p-6 flex flex-col items-center justify-center">
      {/* Back Button */}
      <button 
        onClick={() => router.push("/")}
        className="absolute top-10 left-10 text-gray-500 hover:text-white flex items-center gap-2 text-xs tracking-widest transition-all"
      >
        <ArrowLeft size={16} /> BACK TO HOME
      </button>

      <div className="max-w-md w-full bg-[#050505] p-10 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden">
        {/* Subtle Decorative element */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/5 blur-[80px] rounded-full"></div>
        
        <h1 className="text-3xl mb-8 font-jaini text-center uppercase tracking-[0.2em]">Profile Settings</h1>
        
        <form onSubmit={handleUpdate} className="space-y-6 relative z-10">
          <div>
            <label className="text-[10px] text-gray-500 uppercase tracking-[0.2em] ml-1 flex items-center gap-2">
              <User size={12} /> Full Name
            </label>
            <input 
              type="text" 
              value={userData.name} 
              required
              placeholder="Your Name"
              className="w-full bg-black border border-white/5 p-4 rounded-xl outline-none focus:border-red-600 transition-all mt-2 text-sm"
              onChange={(e) => setUserData({...userData, name: e.target.value})}
            />
          </div>

          <div>
            <label className="text-[10px] text-gray-500 uppercase tracking-[0.2em] ml-1 flex items-center gap-2">
              <Phone size={12} /> Mobile Number
            </label>
            <input 
              type="text" 
              value={userData.mobile} 
              required
              placeholder="07X XXX XXXX"
              className="w-full bg-black border border-white/5 p-4 rounded-xl outline-none focus:border-red-600 transition-all mt-2 text-sm"
              onChange={(e) => setUserData({...userData, mobile: e.target.value})}
            />
          </div>

          <button 
            disabled={updating}
            className={`w-full py-4 rounded-xl font-bold uppercase text-[10px] tracking-[0.3em] transition-all flex items-center justify-center gap-2 shadow-lg ${
              updating ? 'bg-neutral-800 text-gray-500' : 'bg-red-600 hover:bg-red-700 shadow-red-900/20'
            }`}
          >
            {updating ? <><Loader2 size={16} className="animate-spin" /> Saving...</> : "Update Profile"}
          </button>

          {message && (
            <p className={`text-center text-[10px] mt-2 uppercase tracking-widest ${message.includes("Error") ? "text-red-500" : "text-green-500"}`}>
              {message}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}