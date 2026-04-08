"use client";
import { useAuth } from "../context/AuthContext";
import LoadingScreen from "./components/Loadingscreen"; 

export default function RootContent({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();

  // Firebase එකෙන් Auth state එක load වෙනකම් පමණක් Loading Screen එක පෙන්වයි
  if (!user) {
    return <LoadingScreen />;
  }

  return <>{children}</>;
}