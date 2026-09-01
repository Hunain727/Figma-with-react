import React from "react";
import { AlertTriangle } from "lucide-react";

export default function DeleteModal({ isOpen, onClose, onConfirm }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-[#121418] border border-gray-800 w-full max-w-sm rounded-xl p-6 text-white text-center">
        <div className="w-12 h-12 bg-red-600/10 rounded-full flex items-center justify-center mx-auto mb-4 text-red-500">
          <AlertTriangle className="w-6 h-6" />
        </div>
        
        <h2 className="text-base font-bold mb-2">Delete Video?</h2>
        <p className="text-xs text-gray-400 mb-6">Are you sure you want to delete this video? This action cannot be undone.</p>

        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-xs font-semibold text-gray-300">
            Cancel
          </button>
          <button onClick={onConfirm} className="flex-1 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-xs font-semibold text-white">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}