"use client";

import { useRouter } from "next/navigation";
import { auth } from "@/utils/firebase";
import { signOut } from "firebase/auth";
import { useState } from "react";

export default function useLogout() {
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const confirmLogout = () => setShowConfirm(true);
  const cancelLogout = () => setShowConfirm(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    setError(null);
    try {
      await signOut(auth);
      setShowConfirm(false);
      setIsLoggingOut(false);
      // No need to redirect, just ensure they are logged out
    } catch (err) {
      console.error("Logout failed:", err);
      setError("Logout failed. Please try again.");
      setIsLoggingOut(false);
    }
  };

  return { handleLogout, confirmLogout, cancelLogout, isLoggingOut, showConfirm, error };
}
