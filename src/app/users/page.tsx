"use client";

import Sidebar from "@/app/components/sidebar/sidebar";
import { useState } from "react";

const usersData = [
  { name: "Juan Dela Cruz", email: "juan@email.com", role: "Admin", status: "Active" },
  { name: "Maria Santos", email: "maria@email.com", role: "SK Official", status: "Active" },
  { name: "Pedro Reyes", email: "pedro@email.com", role: "Youth Member", status: "Inactive" },
];

export default function UsersPage() {
  const [users] = useState(usersData);

  return (
    <Sidebar>
      <div className="flex-1 p-6">
        <h1 className="text-2xl font-semibold mb-4">Users</h1>

        {/* Users Table */}
        <div className="bg-white shadow-md rounded-lg p-4">
          <table className="w-full border-collapse border text-sm">
            <thead>
              <tr className="bg-gray-300">
                <th className="p-2 border">Name</th>
                <th className="p-2 border">Email</th>
                <th className="p-2 border">Role</th>
                <th className="p-2 border">Status</th>
              </tr>
            </thead>
            <tbody>
              {users.length > 0 ? (
                users.map((user, index) => (
                  <tr key={index} className="hover:bg-gray-100">
                    <td className="p-2 border">{user.name}</td>
                    <td className="p-2 border">{user.email}</td>
                    <td className="p-2 border">{user.role}</td>
                    <td className="p-2 border">{user.status}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="text-center p-4">
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </Sidebar>
  );
}
