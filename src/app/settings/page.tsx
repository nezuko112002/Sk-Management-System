"use client";

import Sidebar from "@/app/components/sidebar/sidebar";

export default function SettingsPage() {
  return (
    <Sidebar>
      <div className="flex-1 p-6">
        <h1 className="text-2xl font-semibold mb-4">Settings</h1>

        {/* Tabs (Profile, System, Security) */}
        <div className="bg-white shadow-md rounded-lg p-4">
          <h2 className="text-lg font-semibold mb-3">Profile Settings</h2>
          <p className="text-sm text-gray-600">Manage your personal information.</p>
        </div>

        <div className="bg-white shadow-md rounded-lg p-4 mt-4">
          <h2 className="text-lg font-semibold mb-3">System Preferences</h2>
          <p className="text-sm text-gray-600">Customize system settings.</p>
        </div>

        <div className="bg-white shadow-md rounded-lg p-4 mt-4">
          <h2 className="text-lg font-semibold mb-3">Security</h2>
          <p className="text-sm text-gray-600">Update passwords and enable security features.</p>
        </div>
      </div>
    </Sidebar>
  );
}
