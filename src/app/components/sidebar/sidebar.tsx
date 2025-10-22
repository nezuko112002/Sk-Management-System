"use client";

import React, { ReactNode, useEffect, useState } from "react";
import {
  Home,
  Users,
  ClipboardList,
  Calendar,
  Settings,
  LogOut,
} from "lucide-react";
import { useRouter, usePathname } from "next/navigation";
import { auth } from "@/utils/firebase";
import { signOut } from "firebase/auth";
import Image from "next/image";

interface SidebarProps {
  children: ReactNode;
}

export default function Sidebar({ children }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState<boolean | undefined>(undefined);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();
  const pathname = usePathname(); // Get current page path

  useEffect(() => {
    const storedState = localStorage.getItem("sidebarCollapsed");
    if (storedState !== null) {
      setIsCollapsed(JSON.parse(storedState));
    } else {
      setIsCollapsed(false);
    }
  }, []);

  const toggleSidebar = () => {
    setIsCollapsed((prev) => {
      const newState = !prev;
      localStorage.setItem("sidebarCollapsed", JSON.stringify(newState));
      return newState;
    });
  };

  const confirmLogout = () => {
    setShowConfirm(true);
  };

  const cancelLogout = () => {
    setShowConfirm(false);
  };

  const handleLogout = async () => {
    setIsLoggingOut(true);
    setError(null);

    try {
      await signOut(auth);
      router.replace("/authentication/login");
    } catch (error) {
      console.error("Logout failed:", error);
      setError("Failed to log out. Please try again.");
    } finally {
      setIsLoggingOut(false);
      setShowConfirm(false);
    }
  };

  if (isCollapsed === undefined) {
    return null;
  }

  // Map paths to page titles
  const pageTitles: { [key: string]: string } = {
    "/dashboard": "Dashboard",
    "/officials": "SK Officials",
    "/projects": "Projects",
    "/reports": "Reports",
    "/users": "Users",
    "/settings": "Settings",
  };

  const currentPage = pageTitles[pathname] || "Dashboard"; // Default to "Dashboard"

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside
        className={`bg-white shadow-lg transition-all duration-300 flex flex-col fixed h-full ${
          isCollapsed ? "w-20" : "w-64"
        }`}
      >
        {/* Logo + Welcome Text */}
        <div
          className="flex items-center p-3 cursor-pointer hover:opacity-80 transition-opacity"
          onClick={toggleSidebar} // Click to toggle sidebar
        >
          <Image
            src="/sk.png"
            alt="SK Logo"
            width={45}
            height={35}
            style={{ width: "auto", height: "auto" }}
            className="transition-transform duration-300"
          />
          {!isCollapsed && (
            <span className="ml-3 text-sm font-semibold text-gray-700">
              WELCOME ADMIN!
            </span>
          )}
        </div>

        {/* Sidebar Menu */}
        <ul className="flex-1 mt-4">
          {[
            { href: "/dashboard", icon: Home, label: "Dashboard" },
            { href: "/officials", icon: Users, label: "SK Officials" },
            { href: "/projects", icon: ClipboardList, label: "Projects" },
            { href: "/reports", icon: Calendar, label: "Reports" },
          ].map(({ href, icon: Icon, label }, index) => (
            <React.Fragment key={label}>
              <li>
                <a
                  href={href}
                  className={`flex items-center p-2 rounded-none hover:bg-gray-300 transition-all ${
                    pathname === href ? "bg-gray-400" : ""
                  }`}
                >
                  <Icon size={20} className="shrink-0" />
                  <span
                    className={`ml-3 transition-opacity duration-300 text-sm ${
                      isCollapsed ? "hidden" : "block"
                    }`}
                  >
                    {label}
                  </span>
                </a>
              </li>
              {index < 3 && <hr className="border-gray-200 my-2" />}
            </React.Fragment>
          ))}

          {/* Separator */}
          <hr className="border-gray-300 my-2" />

          {[
            { href: "/users", icon: Users, label: "Users" },
            { href: "/settings", icon: Settings, label: "Settings" },
          ].map(({ href, icon: Icon, label }, index) => (
            <React.Fragment key={label}>
              <li>
                <a
                  href={href}
                  className={`flex items-center p-2 rounded-lg hover:bg-gray-100 transition-all ${
                    pathname === href ? "bg-gray-200" : ""
                  }`}
                >
                  <Icon size={20} className="shrink-0" />
                  <span
                    className={`ml-3 transition-opacity duration-300 text-sm ${
                      isCollapsed ? "hidden" : "block"
                    }`}
                  >
                    {label}
                  </span>
                </a>
              </li>
              {index < 1 && <hr className="border-gray-200 my-2" />}
            </React.Fragment>
          ))}
        </ul>

        {/* Logout Button */}
        <div className="mt-auto p-3">
          <hr className="border-gray-300 my-2" />
          <button
            onClick={confirmLogout}
            className="w-full flex items-center p-2 rounded-lg hover:bg-red-100 transition-all"
            disabled={isLoggingOut}
          >
            <LogOut size={20} className="shrink-0 text-red-600" />
            <span
              className={`ml-3 transition-opacity duration-300 text-sm ${
                isCollapsed ? "hidden" : "block"
              }`}
            >
              {isLoggingOut ? "Logging out..." : "Logout"}
            </span>
          </button>
        </div>
      </aside>

      {/* Logout Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <p className="mb-4 text-gray-700">Are you sure you want to log out?</p>
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <div className="flex justify-center space-x-4">
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                disabled={isLoggingOut}
              >
                {isLoggingOut ? "Logging out..." : "Yes, Logout"}
              </button>
              <button
                onClick={cancelLogout}
                className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
                disabled={isLoggingOut}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className={`flex-1 transition-all duration-300 ${isCollapsed ? "ml-20" : "ml-64"}`}>
        {/* Sticky Header */}
        <header className="sticky top-0 left-0 right-0 bg-white shadow-md px-4 py-2 flex justify-between items-center z-50">
          <h1 className="text-2xl font-semibold text-gray-700">{currentPage}</h1>
          <div className="flex items-center">
            {/* Admin Profile Picture */}
            <Image
              src="/profile.jpg"
              alt="Admin Profile"
              width={30}
              height={30}
              className="rounded-full border border-gray-300 shadow-sm"
            />
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4">{children}</main>
      </div>
    </div>
  );
}
