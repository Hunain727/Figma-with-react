import React, { useRef, useState } from "react";
import { Camera, Save, CheckCircle2, Link, ImagePlus } from "lucide-react";

export default function Settings({ onOpenCropModal, theme, onThemeChange }) {
  const [bannerUrl, setBannerUrl] = useState(() => localStorage.getItem("music-ki-duniya-banner") || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop");
  const [isSaved, setIsSaved] = useState(false);
  const bannerInputRef = useRef(null);

  const handleSave = () => {
    localStorage.setItem("music-ki-duniya-banner", bannerUrl);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const selectBannerImage = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setBannerUrl(reader.result);
    reader.readAsDataURL(file);
  };

  const updateTheme = (key, value) => onThemeChange({ ...theme, [key]: value });
  const themePresets = [
    { name: "Ocean", primary: "#0ea5e9", background: "#0b0c0e" },
    { name: "Violet", primary: "#8b5cf6", background: "#130f1e" },
    { name: "Rose", primary: "#e11d48", background: "#1a0b10" },
    { name: "Emerald", primary: "#10b981", background: "#071611" },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 text-white space-y-8">
      <div>
        <h1 className="text-xl font-bold">Account Settings</h1>
        <p className="text-xs text-gray-400 mt-1">Manage your channel banner and account preferences.</p>
      </div>

      <div className="bg-[#121418] border border-gray-800 rounded-xl p-6 space-y-5">
        <div><h2 className="text-sm font-semibold text-gray-200">Channel & Site Theme</h2><p className="text-xs text-gray-400 mt-0.5">Update your channel accent and the overall site background. Changes preview immediately.</p></div>
        <div className="grid sm:grid-cols-2 gap-4">
          <label className="bg-[#1a1d24] border border-gray-800 rounded-lg p-4 flex items-center justify-between"><span><span className="block text-sm font-medium">Channel accent color</span><span className="block text-xs text-gray-500 mt-1">Buttons, highlights, and active states</span></span><input aria-label="Channel accent color" type="color" value={theme.primary} onChange={(event) => updateTheme("primary", event.target.value)} className="w-10 h-10 bg-transparent cursor-pointer" /></label>
          <label className="bg-[#1a1d24] border border-gray-800 rounded-lg p-4 flex items-center justify-between"><span><span className="block text-sm font-medium">Site background color</span><span className="block text-xs text-gray-500 mt-1">Applies across the full site</span></span><input aria-label="Site background color" type="color" value={theme.background} onChange={(event) => updateTheme("background", event.target.value)} className="w-10 h-10 bg-transparent cursor-pointer" /></label>
        </div>
        <div><p className="text-xs text-gray-400 mb-2">Quick themes</p><div className="flex flex-wrap gap-2">{themePresets.map((preset) => <button key={preset.name} onClick={() => onThemeChange({ primary: preset.primary, background: preset.background })} className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-700 hover:border-gray-500 text-xs"><span className="w-4 h-4 rounded-full" style={{ backgroundColor: preset.primary }} />{preset.name}</button>)}</div></div>
      </div>

      {/* Header Banner Section */}
      <div className="bg-[#121418] border border-gray-800 rounded-xl p-6 space-y-4">
        <div>
          <h2 className="text-sm font-semibold text-gray-200">Header Banner Settings</h2>
          <p className="text-xs text-gray-400 mt-0.5">Customize how your banner looks at the top of your channel.</p>
        </div>

        {/* Current Banner Preview */}
        <div className="relative w-full h-40 bg-gray-900 rounded-lg overflow-hidden border border-gray-800 group">
          <img src={bannerUrl} alt="Header Banner" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition">
            <button
              onClick={() => bannerInputRef.current?.click()}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2 rounded-lg transition"
            >
              <Camera className="w-4 h-4" />
              Change Header Banner
            </button>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex items-center gap-3 pt-2">
          <button
            onClick={() => bannerInputRef.current?.click()}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium px-4 py-2 rounded-lg transition"
          >
            <Camera className="w-4 h-4" />
            Change Header Banner
          </button>
          <input ref={bannerInputRef} type="file" accept="image/*" onChange={selectBannerImage} className="hidden" />
        </div>
        <div className="pt-1">
          <label className="text-xs text-gray-400 flex items-center gap-1.5 mb-1.5"><Link className="w-3.5 h-3.5" /> Banner image URL</label>
          <input type="url" value={bannerUrl.startsWith("data:") ? "" : bannerUrl} onChange={(event) => setBannerUrl(event.target.value)} placeholder="https://example.com/banner.jpg" className="w-full bg-[#1a1d24] border border-gray-800 rounded-lg px-3 py-2 text-xs outline-none focus:border-blue-600" />
          <p className="text-[11px] text-gray-500 mt-2 flex items-center gap-1"><ImagePlus className="w-3.5 h-3.5" /> Choose an image from your device or paste an image URL, then select Save Changes.</p>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-800">
        {isSaved && (
          <span className="text-xs text-green-400 flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4" /> Changes saved successfully!
          </span>
        )}
        <button
          onClick={handleSave}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium px-5 py-2 rounded-lg transition"
        >
          <Save className="w-4 h-4" /> Save Changes
        </button>
      </div>
    </div>
  );
}
