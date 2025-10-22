import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-r from-gray-500 to-black text-white">
      <div className="text-center space-y-6">
        {/* Header */}
        <h1 className="text-4xl font-bold">Welcome to SK Management System</h1>
        <p className="text-lg">
          Manage projects, events, and community engagement with ease.
        </p>

        {/* CTA Button */}
        <Link
          href="/authentication/login" // Redirects to login page
          className="bg-white text-blue-600 px-6 py-3 rounded-full shadow-lg hover:bg-gray-400 transition"
          style={{ marginTop: "2rem", display: "inline-block" }}
        >
          Get Started
        </Link>
      </div>
    </main>
  );
}
