"use client";
import Sidebar from "@/app/components/sidebar/sidebar";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Users, ClipboardList, Calendar } from "lucide-react";
import { useEffect, useState } from "react";
import { db } from "@/utils/firebase";
import { collection, getDocs } from "firebase/firestore";

interface Project {
  id: string;
  name: string;
  status: string;
  createdAt: string;
}

export default function Dashboard() {
  const [selectedMonth] = useState("All");
  const [totalOfficials, setTotalOfficials] = useState(0);
  const [totalProjects, setTotalProjects] = useState(0);
  const [recentProjects, setRecentProjects] = useState<Project[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch Officials Count
        const officialsSnapshot = await getDocs(collection(db, "officials"));
        setTotalOfficials(officialsSnapshot.size);

        // Fetch Projects Count
        const projectsSnapshot = await getDocs(collection(db, "projects"));
        setTotalProjects(projectsSnapshot.size);

        // Fetch Recent Projects
        const projectsData: Project[] = projectsSnapshot.docs.map((doc) => {
          const data = doc.data();
          return {
            id: doc.id,
            name: data.name || "Unnamed Project",
            status: data.status || "Unknown",
            createdAt: data.createdAt
              ? new Date(data.createdAt.seconds * 1000).toLocaleDateString()
              : "Unknown",
          };
        });

        setRecentProjects(projectsData.slice(0, 5)); // Show only the latest 5 projects
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      }
    };

    fetchData();
  }, []);

  const barData = [
    { name: "Jan", projects: 2, events: 3 },
    { name: "Feb", projects: 4, events: 6 },
    { name: "Mar", projects: 3, events: 4 },
    { name: "Apr", projects: 6, events: 2 },
  ];

  const pieData = [
    { name: "Completed", value: 60 },
    { name: "Ongoing", value: 40 },
  ];

  const COLORS = ["#2D6A4F", "#D9ED92"];

  const filteredData =
    selectedMonth === "All"
      ? barData
      : barData.filter((item) => item.name === selectedMonth);

  return (
    <Sidebar>
      <div className="h-screen overflow-hidden flex flex-col p-4 bg-gray-50">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="bg-white rounded-lg shadow-md p-3 flex items-center">
            <Users size={24} className="text-gray-600" />
            <div className="ml-2">
              <h2 className="text-sm font-semibold">Total Officials</h2>
              <p className="text-lg">{totalOfficials}</p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-3 flex items-center">
            <ClipboardList size={24} className="text-gray-600" />
            <div className="ml-2">
              <h2 className="text-sm font-semibold">Total Projects</h2>
              <p className="text-lg">{totalProjects}</p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-3 flex items-center">
            <Calendar size={24} className="text-gray-600" />
            <div className="ml-2">
              <h2 className="text-sm font-semibold">Total Events</h2>
              <p className="text-lg">15</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-grow">
          <div className="bg-white rounded-lg shadow-md p-3 h-60">
            <h2 className="text-sm font-semibold mb-6">Projects & Events Over Time</h2>
            <ResponsiveContainer width="100%" height={150}>
              <BarChart data={filteredData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="projects" fill="black" />
                <Bar dataKey="events" fill="gray" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-lg shadow-md p-3 h-60">
            <h2 className="text-sm font-semibold mb-6">Project Completion Status</h2>
            <ResponsiveContainer width="100%" height={150}>
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={40} label>
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4 flex-grow overflow-auto">
          <h2 className="text-sm font-semibold mb-2">Recent Projects</h2>
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr className="bg-gray-300 text-left">
                <th className="p-2 border">Date</th>
                <th className="p-2 border">Project Name</th>
                <th className="p-2 border">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentProjects.length > 0 ? (
                recentProjects.map((project) => (
                  <tr key={project.id} className="hover:bg-gray-100 transition-colors">
                    <td className="p-2 border">{project.createdAt}</td>
                    <td className="p-2 border">{project.name}</td>
                    <td className="p-2 border">{project.status}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={3} className="p-2 border text-center">No recent projects</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </Sidebar>
  );
}
