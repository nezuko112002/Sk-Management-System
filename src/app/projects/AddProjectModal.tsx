"use client";

import { useState, Fragment } from "react";
import { db } from "@/utils/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { Dialog, Transition } from "@headlessui/react";
import { X } from "lucide-react";

interface AddProjectModalProps {
  isOpen: boolean;
  closeModalAction: () => void;
  onProjectAddedAction: (newProject: unknown) => void;
}

export default function AddProjectModal({ isOpen, closeModalAction, onProjectAddedAction }: AddProjectModalProps) {
  const [newProject, setNewProject] = useState({
    name: "",
    status: "Planned",
    year: "",
    description: "",
  });

  // Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setNewProject({ ...newProject, [e.target.name]: e.target.value });
  };

  // Add new project to Firestore
  const handleAddProject = async () => {
    if (!newProject.name || !newProject.year || !newProject.description) {
      alert("Please fill in all required fields.");
      return;
    }

    try {
      const docRef = await addDoc(collection(db, "projects"), {
        ...newProject,
        createdAt: serverTimestamp(),
      });

      onProjectAddedAction({ id: docRef.id, ...newProject, createdAt: { seconds: Date.now() / 1000, nanoseconds: 0 } });
      setNewProject({ name: "", status: "Planned", year: "", description: "" });
      closeModalAction();
    } catch (error) {
      console.error("Error adding project:", error);
    }
  };

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-10" onClose={closeModalAction}>
        <div className="fixed inset-0 bg-black bg-opacity-25" />

        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
            <div className="flex justify-between items-center">
              <Dialog.Title className="text-lg font-bold">Add Project</Dialog.Title>
              <button onClick={closeModalAction}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium">Project Name</label>
              <input type="text" name="name" value={newProject.name} onChange={handleChange} className="w-full p-2 border rounded mt-1" />

              <label className="block text-sm font-medium mt-3">Status</label>
              <select name="status" value={newProject.status} onChange={handleChange} className="w-full p-2 border rounded mt-1">
                <option value="Planned">Planned</option>
                <option value="Ongoing">Ongoing</option>
                <option value="Completed">Completed</option>
              </select>

              <label className="block text-sm font-medium mt-3">Year</label>
              <input type="text" name="year" value={newProject.year} onChange={handleChange} className="w-full p-2 border rounded mt-1" />

              <label className="block text-sm font-medium mt-3">Description</label>
              <textarea name="description" value={newProject.description} onChange={handleChange} className="w-full p-2 border rounded mt-1"></textarea>

              <button onClick={handleAddProject} className="w-full bg-blue-600 text-white p-2 rounded mt-4">
                Add Project
              </button>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </Transition>
  );
}
