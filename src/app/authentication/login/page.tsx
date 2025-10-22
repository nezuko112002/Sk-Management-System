"use client";

import { useState } from "react";
import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "@/utils/firebase";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image"; // Import Image for better optimization

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.replace("/dashboard");
    } catch (err: any) {
      setError("Invalid email or password.");
    }
  };

  const handleGoogleSignIn = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      router.replace("/dashboard");
    } catch (err) {
      setError("Google Sign-In failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0F172A]">
      <div className="bg-[#1E293B] text-white shadow-lg rounded-lg p-8 max-w-md w-full">
        
        {/* Logo Section */}
        <div className="flex justify-center mb-4">
          <Image src="/sk.png" alt="Logo" width={80} height={80} />
        </div>

        <h2 className="text-2xl font-bold mb-6 text-center">Login to your account</h2>
        
        {error && <div className="mb-4 text-red-500 text-sm text-center">{error}</div>}
        
        <form onSubmit={handleLogin}>
          <div className="mb-4">
            <label className="block text-gray-300">Email address</label>
            <input
              type="email"
              className="w-full p-3 border border-gray-600 bg-gray-800 text-white rounded mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <div className="mb-6">
            <label className="block text-gray-300">Password</label>
            <input
              type="password"
              className="w-full p-3 border border-gray-600 bg-gray-800 text-white rounded mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition duration-300"
          >
            Login
          </button>
        </form>

        {/* Google Sign-In Button */}
        <div className="mt-4">
          <button
            onClick={handleGoogleSignIn}
            className="w-full bg-red-600 text-white p-3 rounded-lg flex items-center justify-center gap-2 hover:bg-red-700 transition duration-300"
          >
            <svg className="w-5 h-5 fill-white" viewBox="0 0 48 48">
              <path d="M44.5 20H24v8.5h11.9C34 33.4 30.6 36 24 36c-7.7 0-14-6.3-14-14s6.3-14 14-14c3.4 0 6.5 1.2 9 3.2l5.9-5.9C34.6 2.1 29.6 0 24 0 10.7 0 0 10.7 0 24s10.7 24 24 24c12 0 22-8.6 22-22 0-1.3-.1-2.7-.5-4z"/>
            </svg>
            Sign in with Google
          </button>
        </div>

        <p className="mt-4 text-sm text-center text-gray-400">
          Don't have an account? 
          <Link href="/authentication/signup" className="text-blue-400 hover:underline ml-1">
               SignUp
          </Link>
        </p>
      </div>
    </div>
  );
}
