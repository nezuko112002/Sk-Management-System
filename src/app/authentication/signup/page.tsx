"use client";

import { useState } from "react";
import { auth, db, storage } from "@/utils/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { useRouter } from "next/navigation";

export default function Signup() {
  const [firstName, setFirstName] = useState("");
  const [surname, setSurname] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [profilePic, setProfilePic] = useState<File | null>(null);
  const [role, setRole] = useState("admin");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (profilePic && profilePic.size > 2 * 1024 * 1024) {
        throw new Error("Profile picture must be under 2MB.");
      }

      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      let profilePicURL = "";
      if (profilePic) {
        const storageRef = ref(storage, `profile_pictures/${user.uid}`);
        await uploadBytes(storageRef, profilePic);
        profilePicURL = await getDownloadURL(storageRef);
      }

      await setDoc(doc(db, "admins", user.uid), {
        firstName,
        surname,
        middleName,
        email,
        profilePicURL,
        role,
      });

      router.replace("/dashboard");
    } catch (err: any) {
      setError(err.message || "Failed to create account. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <div className="bg-gray-600 shadow-lg rounded-lg p-10 max-w-2xl w-full text-black">
        <h2 className="text-3xl font-bold mb-6 text-center">Admin Sign Up</h2>
        {error && <div className="mb-4 text-red-500 text-sm text-center">{error}</div>}
        <form onSubmit={handleSignup}>
          <div className="flex gap-6">
            <input type="text" placeholder="First Name" className="w-1/2 input-field p-4 rounded-xl bg-gray-400 placeholder-gray-700" value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
            <input type="text" placeholder="Surname" className="w-1/2 input-field p-4 rounded-xl bg-gray-400 placeholder-gray-700" value={surname} onChange={(e) => setSurname(e.target.value)} required />
          </div>
          
          <input type="text" placeholder="Middle Name" className="input-field mt-4 p-4 rounded-xl bg-gray-400 placeholder-gray-700 w-full" value={middleName} onChange={(e) => setMiddleName(e.target.value)} />
          
          <div className="flex gap-6 mt-4">
            <input type="email" placeholder="Email" className="w-1/2 input-field p-4 rounded-xl bg-gray-400 placeholder-gray-700" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <input type="password" placeholder="Password" className="w-1/2 input-field p-4 rounded-xl bg-gray-400 placeholder-gray-700" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          
          <input type="file" accept="image/*" className="input-field mt-4 p-4 rounded-xl bg-gray-400 placeholder-gray-700 w-full" onChange={(e) => setProfilePic(e.target.files?.[0] || null)} />
          
          <select className="input-field mt-4 p-4 rounded-xl bg-gray-400 placeholder-gray-700 w-full" value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="admin">Admin</option>
            <option value="sk_official">SK Official</option>
            <option value="youth_member">Youth Member</option>
          </select>
          
          <button type="submit" className="w-full bg-blue-500 text-white p-4 rounded-xl mt-6 hover:bg-blue-600 transition" disabled={loading}>
            {loading ? "Signing Up..." : "Sign Up"}
          </button>
        </form>
        <p className="mt-4 text-sm text-gray-400 text-center">
          Already have an account?
          <a href="/authentication/login" className="text-blue-400 hover:underline ml-1">Login</a>
        </p>
      </div>
    </div>
  );
}