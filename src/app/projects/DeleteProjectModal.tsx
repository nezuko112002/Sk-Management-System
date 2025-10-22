"use client";

import { db } from "@/utils/firebase";
import { doc, deleteDoc } from "firebase/firestore";
import { Dialog, Transition } from "@headlessui/react";
import { Fragment, useState } from "react";
import { X } from "lucide-react";

interface DeleteProjectModalProps {
  isOpen: boolean;
  closeModalAction: () => void;
  projectId: string;
  onProjectDeletedAction: (deletedProjectId: string) => void;
}

export default function DeleteProjectModal({
  isOpen,
  closeModalAction,
  projectId,
  onProjectDeletedAction,
}: DeleteProjectModalProps) {
  const [loading, setLoading] = useState(false);

  // Delete project from Firestore
  const handleDeleteProject = async () => {
    if (!projectId) return;

    setLoading(true);
    try {
      await deleteDoc(doc(db, "projects", projectId));
      onProjectDeletedAction(projectId);
      closeModalAction();
    } catch (error) {
      console.error("Error deleting project:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-10" onClose={closeModalAction}>
        <div className="fixed inset-0 bg-black bg-opacity-25" />

        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
            <div className="flex justify-between items-center">
              <Dialog.Title className="text-lg font-bold text-red-600">Confirm Deletion</Dialog.Title>
              <button onClick={closeModalAction}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="mt-4 text-sm text-gray-600">
              Are you sure you want to delete this project? This action cannot be undone.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button onClick={closeModalAction} className="px-4 py-2 border rounded text-gray-700">
                Cancel
              </button>
              <button
                onClick={handleDeleteProject}
                className="px-4 py-2 bg-red-600 text-white rounded"
                disabled={loading}
              >
                {loading ? "Deleting..." : "Delete"}
              </button>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </Transition>
  );
}
