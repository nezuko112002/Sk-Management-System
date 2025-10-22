"use client";

import Sidebar from "@/app/components/sidebar/sidebar";
import { useState } from "react";

type ReportType = "activities" | "attendance" | "financials";

const reportsData: Record<ReportType, unknown[]> = {
  activities: [
    { date: "2025-03-01", title: "Tree Planting", status: "Completed" },
    { date: "2025-03-05", title: "Youth Leadership Seminar", status: "Ongoing" },
  ],
  attendance: [
    { date: "2025-03-01", event: "Tree Planting", attendees: 50 },
    { date: "2025-03-05", event: "Youth Leadership Seminar", attendees: 30 },
  ],
  financials: [
    { date: "2025-03-01", description: "Budget Allocation", amount: "$500" },
    { date: "2025-03-05", description: "Event Expenses", amount: "$200" },
  ],
};

export default function ReportsPage() {
  const [selectedTab, setSelectedTab] = useState<ReportType>("activities");

  const data = reportsData[selectedTab];

  return (
    <Sidebar>
      <div className="p-6 bg-gray-100 w-full">
        <h1 className="text-2xl font-semibold mb-4">Reports</h1>

        {/* Tabs */}
        <div className="flex space-x-4 mb-4">
          {(["activities", "attendance", "financials"] as ReportType[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setSelectedTab(tab)}
              className={`px-4 py-2 rounded-md ${
                selectedTab === tab ? "bg-blue-600 text-white" : "bg-gray-200"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg shadow-md p-4">
          <h2 className="text-lg font-semibold mb-3">
            {selectedTab.charAt(0).toUpperCase() + selectedTab.slice(1)} Reports
          </h2>
          <table className="w-full border-collapse border text-sm">
            <thead>
              <tr className="bg-gray-300">
                {Object.keys(data[0] || {}).map((key) => (
                  <th key={key} className="p-2 border capitalize">
                    {key.replace(/([A-Z])/g, " $1")}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.length > 0 ? (
                data.map((item, index) => (
                  <tr key={index} className="hover:bg-gray-100">
                    {Object.values(item as Record<string, unknown>).map((value, i) => (
                      <td key={i} className="p-2 border">
                        {String(value)}
                      </td>
                    ))}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={Object.keys(reportsData[selectedTab][0] || {}).length} className="text-center p-4">
                    No data available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Export Button */}
        <div className="mt-4">
          <button className="px-4 py-2 bg-green-600 text-white rounded-md">
            Export Report
          </button>
        </div>
      </div>
    </Sidebar>
  );
}
