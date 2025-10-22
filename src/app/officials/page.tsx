"use client";
import Sidebar from "@/app/components/sidebar/sidebar";
import { useEffect, useState } from "react";
import { PlusCircle, Pencil, Trash2, X } from "lucide-react";
import { db } from "@/utils/firebase";
import {
  collection,
  getDocs,
  addDoc,
  doc,
  deleteDoc,
  updateDoc,
} from "firebase/firestore";

type Official = {
  id?: string;
  name: string;
  position: string;
  contact: string;
};

export default function Officials() {
  const [officials, setOfficials] = useState<Official[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedOfficial, setSelectedOfficial] = useState<Official | null>(
    null
  );
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false); // Delete modal state
  const [officialToDelete, setOfficialToDelete] = useState<Official | null>(
    null
  ); // Official to delete
  const [officialData, setOfficialData] = useState<Official>({
    name: "",
    position: "",
    contact: "",
  });

  // Fetch officials from Firestore
  useEffect(() => {
    const fetchOfficials = async () => {
      const officialsCollection = collection(db, "officials");
      const officialsSnapshot = await getDocs(officialsCollection);
      const officialsList = officialsSnapshot.docs.map((doc) => {
        const data = doc.data() as Official;
        return {
          id: doc.id,
          name: data.name,
          position: data.position,
          contact: data.contact,
        };
      });
      setOfficials(officialsList);
    };

    fetchOfficials();
  }, []);

  // Open modal for adding or editing
  const openModal = (official: Official | null = null) => {
    if (official) {
      setIsEditMode(true);
      setSelectedOfficial(official);
      setOfficialData({
        name: official.name,
        position: official.position,
        contact: official.contact,
      });
    } else {
      setIsEditMode(false);
      setSelectedOfficial(null);
      setOfficialData({ name: "", position: "", contact: "" });
    }
    setIsModalOpen(true);
  };

  // Open delete confirmation modal
  const openDeleteModal = (official: Official) => {
    setOfficialToDelete(official);
    setIsDeleteModalOpen(true);
  };

  // Add or edit official in Firestore
  const handleSaveOfficial = async () => {
    if (!officialData.name || !officialData.position || !officialData.contact)
      return;

    try {
      if (
        isEditMode &&
        selectedOfficial &&
        typeof selectedOfficial.id === "string"
      ) {
        const officialRef = doc(db, "officials", selectedOfficial.id);
        await updateDoc(officialRef, officialData);
        setOfficials(
          officials.map((official) =>
            official.id === selectedOfficial.id
              ? { ...official, ...officialData }
              : official
          )
        );
      } else {
        const docRef = await addDoc(collection(db, "officials"), officialData);
        setOfficials([...officials, { id: docRef.id, ...officialData }]);
      }

      setIsModalOpen(false);
      setOfficialData({ name: "", position: "", contact: "" });
    } catch (error) {
      console.error("Error saving official:", error);
    }
  };

  // Delete official from Firestore
  const handleDeleteOfficial = async () => {
    if (!officialToDelete) return;

    try {
      if (typeof officialToDelete.id === "string") {
        await deleteDoc(doc(db, "officials", officialToDelete.id));
        setOfficials(
          officials.filter((official) => official.id !== officialToDelete.id)
        );
      } else {
        throw new Error("Invalid official id");
      }
      setIsDeleteModalOpen(false);
    } catch (error) {
      console.error("Error deleting official:", error);
    }
  };

  return (
    <Sidebar>
      <div className="p-6 bg-gray-50 min-h-screen">
        {/* Header Section */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-700">Officials</h1>
          <button
            className="bg-gray-800 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-500"
            onClick={() => openModal()}
          >
            <PlusCircle size={20} /> Add Official
          </button>
        </div>

        {/* Officials List */}
        <div className="bg-white rounded-xl shadow-md p-4">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="p-2 border">Name</th>
                <th className="p-2 border">Position</th>
                <th className="p-2 border">Contact</th>
                <th className="p-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {officials.map((official) => (
                <tr
                  key={official.id}
                  className="hover:bg-gray-200 transition-colors"
                >
                  <td className="p-2 border">{official.name}</td>
                  <td className="p-2 border">{official.position}</td>
                  <td className="p-2 border">{official.contact}</td>
                  <td className="p-2 border flex gap-2">
                    <button
                      className="text-blue-600 hover:text-blue-800"
                      onClick={() => openModal(official)}
                    >
                      <Pencil size={18} />
                    </button>
                    <button
                      className="text-red-600 hover:text-red-800"
                      onClick={() => openDeleteModal(official)}
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Modal for Adding/Editing Official */}
        {isModalOpen && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
            <div className="bg-white p-6 rounded-lg shadow-lg w-96">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">
                  {isEditMode ? "Edit Official" : "Add Official"}
                </h2>
                <button onClick={() => setIsModalOpen(false)}>
                  <X size={20} className="text-gray-600 hover:text-gray-800" />
                </button>
              </div>
              <input
                type="text"
                placeholder="Name"
                value={officialData.name}
                onChange={(e) =>
                  setOfficialData({ ...officialData, name: e.target.value })
                }
                className="w-full p-2 border rounded mb-2"
              />
              <input
                type="text"
                placeholder="Position"
                value={officialData.position}
                onChange={(e) =>
                  setOfficialData({ ...officialData, position: e.target.value })
                }
                className="w-full p-2 border rounded mb-2"
              />
              <input
                type="text"
                placeholder="Contact"
                value={officialData.contact}
                onChange={(e) =>
                  setOfficialData({ ...officialData, contact: e.target.value })
                }
                className="w-full p-2 border rounded mb-2"
              />
              <button
                className="bg-gray-600 text-white px-4 py-2 rounded w-full mt-2 hover:bg-gray-500"
                onClick={handleSaveOfficial}
              >
                {isEditMode ? "Save Changes" : "Add Official"}
              </button>
            </div>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {isDeleteModalOpen && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
            <div className="bg-white p-6 rounded-lg shadow-lg w-96">
              <h2 className="text-xl font-bold mb-4">Confirm Delete</h2>
              <p>
                Are you sure you want to delete <b>{officialToDelete?.name}</b>?
              </p>
              <div className="flex justify-end mt-4 gap-2">
                <button
                  className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
                  onClick={() => setIsDeleteModalOpen(false)}
                >
                  Cancel
                </button>
                <button
                  className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                  onClick={handleDeleteOfficial}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Sidebar>
  );
}
