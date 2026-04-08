"use client";
import { useState, useEffect } from "react";
import { Star, Quote, Send, Loader2, Globe } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { db } from "../../lib/firebase";
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp } from "firebase/firestore";

// ලෝකයේ ප්‍රසිද්ධම රටවල් 100 - Emoji Flags සමඟ
const countries = [
  { name: "Afghanistan", flag: "🇦🇫" }, { name: "Albania", flag: "🇦🇱" }, { name: "Algeria", flag: "🇩🇿" },
  { name: "Argentina", flag: "🇦🇷" }, { name: "Armenia", flag: "🇦🇲" }, { name: "Australia", flag: "🇦🇺" },
  { name: "Austria", flag: "🇦🇹" }, { name: "Azerbaijan", flag: "🇦🇿" }, { name: "Bahamas", flag: "🇧🇸" },
  { name: "Bahrain", flag: "🇧🇭" }, { name: "Bangladesh", flag: "🇧🇩" }, { name: "Belarus", flag: "🇧🇾" },
  { name: "Belgium", flag: "🇧🇪" }, { name: "Bhutan", flag: "🇧🇹" }, { name: "Bolivia", flag: "🇧🇴" },
  { name: "Brazil", flag: "🇧🇷" }, { name: "Bulgaria", flag: "🇧🇬" }, { name: "Cambodia", flag: "🇰🇭" },
  { name: "Cameroon", flag: "🇨🇲" }, { name: "Canada", flag: "🇨🇦" }, { name: "Chile", flag: "🇨🇱" },
  { name: "China", flag: "🇨🇳" }, { name: "Colombia", flag: "🇨🇴" }, { name: "Costa Rica", flag: "🇨🇷" },
  { name: "Croatia", flag: "🇭🇷" }, { name: "Cuba", flag: "🇨🇺" }, { name: "Cyprus", flag: "🇨🇾" },
  { name: "Czech Republic", flag: "🇨🇿" }, { name: "Denmark", flag: "🇩🇰" }, { name: "Dominican Republic", flag: "🇩🇴" },
  { name: "Ecuador", flag: "🇪🇨" }, { name: "Egypt", flag: "🇪🇬" }, { name: "Estonia", flag: "🇪🇪" },
  { name: "Ethiopia", flag: "🇪🇹" }, { name: "Fiji", flag: "🇫🇯" }, { name: "Finland", flag: "🇫🇮" },
  { name: "France", flag: "🇫🇷" }, { name: "Georgia", flag: "🇬🇪" }, { name: "Germany", flag: "🇩🇪" },
  { name: "Ghana", flag: "🇬🇭" }, { name: "Greece", flag: "🇬🇷" }, { name: "Guatemala", flag: "🇬🇹" },
  { name: "Honduras", flag: "🇭🇳" }, { name: "Hungary", flag: "🇭🇺" }, { name: "Iceland", flag: "🇮🇸" },
  { name: "India", flag: "🇮🇳" }, { name: "Indonesia", flag: "🇮🇩" }, { name: "Iran", flag: "🇮🇷" },
  { name: "Iraq", flag: "🇮🇶" }, { name: "Ireland", flag: "🇮🇪" }, { name: "Israel", flag: "🇮🇱" },
  { name: "Italy", flag: "🇮🇹" }, { name: "Jamaica", flag: "🇯🇲" }, { name: "Japan", flag: "🇯🇵" },
  { name: "Jordan", flag: "🇯🇴" }, { name: "Kazakhstan", flag: "🇰🇿" }, { name: "Kenya", flag: "🇰🇪" },
  { name: "Kuwait", flag: "🇰🇼" }, { name: "Lebanon", flag: "🇱🇧" }, { name: "Luxembourg", flag: "🇱🇺" },
  { name: "Malaysia", flag: "🇲🇾" }, { name: "Maldives", flag: "🇲🇻" }, { name: "Malta", flag: "🇲🇹" },
  { name: "Mexico", flag: "🇲🇽" }, { name: "Monaco", flag: "🇲🇨" }, { name: "Mongolia", flag: "🇲🇳" },
  { name: "Morocco", flag: "🇲🇦" }, { name: "Myanmar", flag: "🇲🇲" }, { name: "Nepal", flag: "🇳🇵" },
  { name: "Netherlands", flag: "🇳🇱" }, { name: "New Zealand", flag: "🇳🇿" }, { name: "Nigeria", flag: "🇳🇬" },
  { name: "Norway", flag: "🇳🇴" }, { name: "Oman", flag: "🇴🇲" }, { name: "Pakistan", flag: "🇵🇰" },
  { name: "Panama", flag: "🇵🇦" }, { name: "Peru", flag: "🇵🇪" }, { name: "Philippines", flag: "🇵🇭" },
  { name: "Poland", flag: "🇵🇱" }, { name: "Portugal", flag: "🇵🇹" }, { name: "Qatar", flag: "🇶🇦" },
  { name: "Romania", flag: "🇷🇴" }, { name: "Russia", flag: "🇷🇺" }, { name: "Saudi Arabia", flag: "🇸🇦" },
  { name: "Singapore", flag: "🇸🇬" }, { name: "South Africa", flag: "🇿🇦" }, { name: "South Korea", flag: "🇰🇷" },
  { name: "Spain", flag: "🇪🇸" }, { name: "Sri Lanka", flag: "🇱🇰" }, { name: "Sweden", flag: "🇸🇪" },
  { name: "Switzerland", flag: "🇨🇭" }, { name: "Taiwan", flag: "🇹🇼" }, { name: "Thailand", flag: "🇹🇭" },
  { name: "Turkey", flag: "🇹🇷" }, { name: "Ukraine", flag: "🇺🇦" }, { name: "UAE", flag: "🇦🇪" },
  { name: "United Kingdom", flag: "🇬🇧" }, { name: "USA", flag: "🇺🇸" }, { name: "Uruguay", flag: "🇺🇾" },
  { name: "Uzbekistan", flag: "🇺🇿" }, { name: "Vietnam", flag: "🇻🇳" }
];

interface Review {
  id: string;
  name: string;
  country: string;
  flag: string;
  text: string;
  rating: number;
  createdAt: any;
}

export default function Reviews() {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [newReview, setNewReview] = useState("");
  const [customName, setCustomName] = useState("");
  
  // Sri Lanka default එක විදියට තබා ගැනීමට
  const [selectedCountry, setSelectedCountry] = useState(
    countries.find(c => c.name === "Sri Lanka") || countries[0]
  );
  
  const [rating, setRating] = useState(5);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const q = query(collection(db, "reviews"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const reviewsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Review[];
      setReviews(reviewsData);
    });
    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !newReview.trim()) return;

    setIsSubmitting(true);
    try {
      await addDoc(collection(db, "reviews"), {
        uid: user.uid,
        name: customName || user.displayName || "Valued Client",
        country: selectedCountry.name,
        flag: selectedCountry.flag,
        text: newReview,
        rating: rating,
        createdAt: serverTimestamp(),
      });
      setNewReview("");
      setCustomName("");
      setRating(5);
    } catch (error) {
      console.error("Error adding review:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="reviews" className="py-12 bg-black relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-jaini uppercase tracking-[0.2em] text-white">Client Stories</h2>
          <div className="h-0.5 w-16 bg-red-600 mx-auto mt-2 opacity-50"></div>
        </div>

        {user ? (
          <div className="max-w-2xl mx-auto mb-12 bg-[#050505] border border-white/5 p-6 rounded-2xl shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[9px] text-gray-500 uppercase tracking-widest ml-1">Display Name</label>
                  <input 
                    type="text"
                    placeholder={user.displayName || "Your Name"}
                    value={customName}
                    onChange={(e) => setCustomName(e.target.value)}
                    className="w-full bg-black border border-white/5 p-3 rounded-xl outline-none focus:border-red-600 transition-all text-xs text-white"
                  />
                </div>
                <div>
                  <label className="text-[9px] text-gray-500 uppercase tracking-widest ml-1">Country</label>
                  <select 
                    value={selectedCountry.name}
                    onChange={(e) => {
                      const c = countries.find(x => x.name === e.target.value);
                      if (c) setSelectedCountry(c);
                    }}
                    className="w-full bg-black border border-white/5 p-3 rounded-xl outline-none focus:border-red-600 transition-all text-xs text-white appearance-none cursor-pointer"
                  >
                    {countries.map(c => (
                      <option key={c.name} value={c.name} className="bg-black">
                        {c.flag} {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex gap-1 py-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button key={star} type="button" onClick={() => setRating(star)}>
                    <Star size={18} className={`${star <= rating ? "fill-red-600 text-red-600" : "text-gray-800"}`} />
                  </button>
                ))}
              </div>

              <textarea
                value={newReview}
                onChange={(e) => setNewReview(e.target.value)}
                placeholder="Share your tattoo journey..."
                className="w-full bg-black border border-white/5 p-4 rounded-xl outline-none focus:border-red-600 transition-all text-xs min-h-[100px] text-white"
                required
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-xl text-[10px] font-bold tracking-[0.3em] flex items-center justify-center gap-2 transition-all shadow-lg"
              >
                {isSubmitting ? <Loader2 className="animate-spin" size={14} /> : <Send size={14} />}
                PUBLISH REVIEW
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center mb-12 py-8 border border-white/5 rounded-2xl bg-[#050505]/30">
            <p className="text-gray-500 text-[10px] tracking-[0.2em] uppercase mb-3 italic">"Art is best shared."</p>
            <a href="/login" className="text-red-600 font-bold text-[10px] tracking-[0.3em] hover:text-red-500 border border-red-600/30 px-6 py-2 rounded-full transition-all">
              LOGIN TO REVIEW
            </a>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div key={review.id} className="bg-[#050505] border border-white/5 p-6 rounded-xl relative group hover:border-red-600/20 transition-all duration-300">
              <Quote className="absolute top-4 right-6 text-white/5" size={24} />
              
              <div className="flex justify-between items-start mb-4">
                <div className="flex gap-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={10} className="fill-red-600 text-red-600" />
                  ))}
                </div>
                <span className="text-base">{review.flag}</span>
              </div>

              <p className="text-gray-400 text-[12px] leading-relaxed mb-6 font-light">"{review.text}"</p>
              
              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold tracking-widest text-white uppercase block">{review.name}</span>
                  <span className="text-[9px] text-gray-600 uppercase tracking-widest">{review.country}</span>
                </div>
                <Globe size={12} className="text-white/5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}