"use client";
import { useState, useEffect } from "react";
import { Dialog } from "@headlessui/react";
import { db } from "@/utils/firebase";
import { doc, updateDoc } from "firebase/firestore";

// Define the type for an official
interface Official {
  id: string;
  name: string;
  position: string;
  contact: string;
}

// Define the type for component props
interface EditOfficialModalProps {
  official: Official | null;
  isOpen: boolean;
  onCloseAction: () => void; // Renamed from onClose
}

export default function EditOfficialModal({ official, isOpen, onCloseAction }: EditOfficialModalProps) {
  const [formData, setFormData] = useState<Official>({
    id: "",
    name: "",
    position: "",
    contact: "",
  });

  useEffect(() => {
    if (official) {
      setFormData({
        id: official.id,
        name: official.name || "",
        position: official.position || "",
        contact: official.contact || "",
      });
    }
  }, [official]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!official || !official.id) return;

    try {
      const officialRef = doc(db, "officials", official.id);
      await updateDoc(officialRef, {
        name: formData.name,
        position: formData.position,
        contact: formData.contact,
      });
      onCloseAction(); // Updated function name
    } catch (error) {
      console.error("Error updating official:", error);
    }
  };

  return (
    <Dialog open={isOpen} onClose={onCloseAction} className="relative z-50">
      {/* Overlay */}
      <div className="fixed inset-0 bg-black bg-opacity-50" />

      {/* Modal Panel */}
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="bg-white p-6 rounded-lg shadow-lg w-96">
          <Dialog.Title className="text-xl font-bold mb-4">Edit Official</Dialog.Title>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Name"
              className="w-full border p-2 rounded"
            />
            <input
              type="text"
              name="position"
              value={formData.position}
              onChange={handleChange}
              placeholder="Position"
              className="w-full border p-2 rounded"
            />
            <input
              type="text"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              placeholder="Contact"
              className="w-full border p-2 rounded"
            />
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded w-full">
              Update
            </button>
          </form>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}
