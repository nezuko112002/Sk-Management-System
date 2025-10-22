"use client";

import { useEffect, useState } from "react";
import { db } from "@/utils/firebase";
import { collection, getDocs } from "firebase/firestore";
import Sidebar from "@/app/components/sidebar/sidebar";
import { Plus } from "lucide-react";
import AddProjectModal from "./AddProjectModal";

// Define TypeScript interface for project data
interface Project {
  id: string;
  name: string;
  status: string;
  year: string;
  description: string;
  createdAt?: { seconds: number; nanoseconds: number };
}

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedYear, setSelectedYear] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fetch projects from Firestore
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "projects"));
        const projectsData: Project[] = querySnapshot.docs.map((doc) => {
          const data = doc.data();
          return {
            id: doc.id,
            name: data.name || "Unnamed Project",
            status: data.status || "Unknown",
            year: data.year || "Unknown",
            description: data.description || "No description provided",
            createdAt: data.createdAt || null,
          };
        });

        setProjects(projectsData);
      } catch (error) {
        console.error("Error fetching projects:", error);
        setError("Failed to load projects.");
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  // Handle adding a new project
  const handleProjectAdded = (newProject: Project) => {
    setProjects((prevProjects) => [...prevProjects, newProject]);
  };

  // Filter projects based on selected status and year
  const filteredProjects = projects.filter((project) => {
    return (
      (selectedStatus === "All" || project.status === selectedStatus) &&
      (selectedYear === "All" || project.year === selectedYear)
    );
  });

  return (
    <Sidebar>
      <div className="p-6 bg-gray-50 min-h-screen">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Projects</h1>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center bg-gray-800 text-white px-4 py-2 rounded-md shadow-md hover:bg-gray-500 transition"
          >
            <Plus size={20} className="mr-2" /> Add Project
          </button>
        </div>

        {/* Filters */}
        <div className="flex space-x-4 mb-4">
          <select
            className="p-2 border rounded-md"
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Planned">Planned</option>
            <option value="Ongoing">Ongoing</option>
            <option value="Completed">Completed</option>
          </select>

          <select
            className="p-2 border rounded-md"
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
          >
            <option value="All">All Years</option>
            <option value="2024">2024</option>
            <option value="2025">2025</option>
          </select>
        </div>

        {/* Error Message */}
        {error && <p className="text-red-500">{error}</p>}

        {/* Projects List */}
        {loading ? (
          <p className="text-gray-500">Loading projects...</p>
        ) : filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredProjects.map((project) => (
              <div key={project.id} className="bg-white p-4 rounded-lg shadow-md">
                <h2 className="text-xl font-bold">{project.name}</h2>
                <p className="text-gray-600">Status: {project.status}</p>
                <p className="text-gray-600">Year: {project.year}</p>
                <p className="text-gray-600">{project.description}</p>
                <p className="text-gray-500 text-sm">
                  Created At:{" "}
                  {project.createdAt
                    ? new Date(project.createdAt.seconds * 1000).toLocaleString()
                    : "Unknown"}
                </p>
                <button className="mt-2 text-blue-600 hover:underline">
                  View Details
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No projects found.</p>
        )}
      </div>

      {/* Add Project Modal */}
      <AddProjectModal
        isOpen={isModalOpen}
        closeModal={() => setIsModalOpen(false)}
        onProjectAdded={handleProjectAdded}
      />
    </Sidebar>
  );
}
