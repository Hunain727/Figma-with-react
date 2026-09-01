import React, { useState } from "react";
import AuthModal from "./AuthModal"; // Ensure AuthModal same components folder me ho

export default function Header() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  return (
    <header className="flex justify-between items-center px-6 py-3 bg-[#121418] border-b border-gray-800 text-white">
      {/* Logo */}
      <div className="font-bold text-lg tracking-wider text-blue-500">PLAY</div>

      {/* Auth Actions */}
      <div className="flex items-center gap-3">
        <button 
          onClick={() => setIsAuthOpen(true)}
          className="px-4 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
        >
          Login / Sign Up
        </button>
      </div>

      {/* Auth Modal Popup */}
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </header>
  );
}