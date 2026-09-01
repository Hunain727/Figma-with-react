import React from "react";

export default function CompleteProfileModal({ isOpen, onClose }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 text-white">
      <div className="bg-[#121418] p-6 rounded-xl border border-gray-800">
        <h2 className="text-lg font-bold mb-4">Complete Profile Modal</h2>
        <button onClick={onClose} className="bg-blue-600 px-4 py-1.5 rounded text-xs">Close</button>
      </div>
    </div>
  );
}