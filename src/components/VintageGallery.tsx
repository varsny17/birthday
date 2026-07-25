import React, { useState } from "react";
import { PhotoMemory } from "../types";
import {
  Camera,
  Plus,
  Trash2,
  X,
  Image as ImageIcon,
  Calendar,
  MapPin,
  Sparkles,
  Database,
  CloudCheck,
  Upload,
} from "lucide-react";
import { addPhoto, removePhoto } from "../services/firebase";

interface VintageGalleryProps {
  photos: PhotoMemory[];
  onPhotosChange: (updatedPhotos: PhotoMemory[]) => void;
  isFirebaseConnected: boolean;
}

export const VintageGallery: React.FC<VintageGalleryProps> = ({
  photos,
  onPhotosChange,
  isFirebaseConnected,
}) => {
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoMemory | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  // Form states
  const [title, setTitle] = useState("");
  const [caption, setCaption] = useState("");
  const [url, setUrl] = useState("");
  const [date, setDate] = useState("July 2026");
  const [location, setLocation] = useState("Memory Vault");

  // Handle image file upload to base64 or URL
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === "string") {
          setUrl(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setIsUploading(true);
    try {
      const newPhoto = await addPhoto({
        title: title || "Anni's Memory",
        caption: caption || "A beautiful moment cherished forever.",
        url: url.trim(),
        date: date || "July 2026",
        location: location || "Memory Lane",
        rotation: (Math.random() - 0.5) * 4,
      });

      onPhotosChange([newPhoto, ...photos]);
      setShowAddModal(false);
      // Reset
      setTitle("");
      setCaption("");
      setUrl("");
    } catch (err) {
      console.error("Failed to save photo", err);
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm("Remove this photo memory from the gallery?")) {
      await removePhoto(id);
      onPhotosChange(photos.filter((p) => p.id !== id));
      if (selectedPhoto?.id === id) setSelectedPhoto(null);
    }
  };

  return (
    <section className="w-full max-w-6xl mx-auto my-12 px-4">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 pb-4 border-b border-[#3d2f21]">
        <div>
          <div className="flex items-center gap-2 text-xs font-cinzel text-[#C9A227] tracking-widest uppercase">
            <Camera className="w-4 h-4 text-[#B8860B]" />
            Polaroid Memory Collection
          </div>
          <h2 className="text-3xl sm:text-4xl font-display-vintage text-[#B8860B] mt-1">
            Anni&apos;s Memory Gallery
          </h2>
        </div>

        <div className="flex items-center gap-3">
          {/* Firebase Status Badge */}
          {/*   <div
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1f1812] border border-[#C9A227] rounded-full text-xs text-[#6B4C7A]"
            title={
              isFirebaseConnected
                ? "Photos synced with Firebase Storage"
                : "Photos saved in local storage"
            }
          >
            {<Database className="w-3.5 h-3  .5 text-[#C9A227]" />}
            {
              <span>
                {isFirebaseConnected ? "Firebase Synced" : "Local Archive"}
              </span>
            }
          </div>
 */}
          {/*   <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 bg-gradient-to-r from-[#6B3FA0] via-[#8A5BB5] to-[#4A2C6B] hover:from-[#8A5BB5] hover:to-[#6B3FA0] text-white font-cinzel text-xs sm:text-sm font-semibold rounded-lg border border-[#B8860B] shadow flex items-center gap-2 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4 text-[#B8860B]" />
            Add Memory Photo
          </button> */}
        </div>
      </div>

      {/* Polaroid Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 py-4">
        {photos.map((photo) => (
          <div
            key={photo.id}
            onClick={() => setSelectedPhoto(photo)}
            className="polaroid-frame cursor-pointer relative group"
            style={{ transform: `rotate(${photo.rotation || 0}deg)` }}
          >
            {/* Delete button on hover */}
            {/*    <button
              onClick={(e) => handleDelete(photo.id, e)}
              className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-red-950/90 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-700"
              title="Delete Photo"
            >
              <Trash2 className="w-4 h-4" />
            </button> */}

            {/* Photo Container */}
            <div className="w-full h-64 overflow-hidden rounded bg-[#1c1611] border border-[#d2b996] relative">
              <img
                src={photo.url}
                alt={photo.title}
                className="w-full h-full object-cover filter contrast-[1.05] sepia-[0.15] group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Handwritten Polaroid Caption */}
            <div className="mt-3 text-center">
              <h3 className="font-script text-2xl sm:text-3xl text-[#3d2f21] line-clamp-1">
                {photo.title}
              </h3>
              <p className="font-serif-vintage text-xs text-[#70563f] italic line-clamp-2 mt-0.5">
                {photo.caption}
              </p>
              <div className="mt-2 text-[10px] font-mono text-[#8c6f54] uppercase tracking-wider flex items-center justify-center gap-2">
                <span>{photo.date}</span>
                {photo.location && <span>• {photo.location}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* LIGHTBOX MODAL FOR ZOOMED PHOTO */}
      {selectedPhoto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-2xl bg-[#fdfbf7] p-6 sm:p-8 rounded-xl shadow-2xl border-2 border-[#C9A227] text-[#2c1f14]">
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 p-2 text-[#70563f] hover:text-[#8b0000] rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="w-full max-h-[60vh] overflow-hidden rounded border border-[#d2b996] mb-4">
              <img
                src={selectedPhoto.url}
                alt={selectedPhoto.title}
                className="w-full h-full object-contain max-h-[55vh] mx-auto"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="text-center space-y-2">
              <h3 className="font-script text-4xl text-[#7a1818]">
                {selectedPhoto.title}
              </h3>
              <p className="font-serif-vintage text-base text-[#4a3625] italic leading-relaxed max-w-lg mx-auto">
                &ldquo;{selectedPhoto.caption}&rdquo;
              </p>
              <div className="flex items-center justify-center gap-4 text-xs font-mono text-[#8c6f54] pt-2">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#C9A227]" />
                  {selectedPhoto.date}
                </span>
                {selectedPhoto.location && (
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#C9A227]" />
                    {selectedPhoto.location}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ADD PHOTO MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-md bg-[#1c1611] border-2 border-[#C9A227] rounded-xl p-6 shadow-2xl gold-border text-[#2F1B3A]">
            <button
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-4 text-[#a68a68] hover:text-[#B8860B]"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-xs font-cinzel text-[#B8860B] mb-1">
              <Plus className="w-4 h-4" />
              NEW MEMORY
            </div>
            <h3 className="text-2xl font-display-vintage text-[#B8860B] mb-4">
              Add Photo for Anni
            </h3>

            <form onSubmit={handleAddSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-cinzel text-[#C9A227] mb-1">
                  Photo Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Birthday Celebration"
                  className="w-full px-3 py-2 bg-[#F8F1FF] border border-[#C9A227] rounded text-sm text-[#2F1B3A] placeholder-[#7a6550] outline-none focus:border-[#B8860B]"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-cinzel text-[#C9A227] mb-1">
                  Image Source
                </label>
                <div className="space-y-2">
                  <input
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="Paste Image URL (https://...)"
                    className="w-full px-3 py-2 bg-[#F8F1FF] border border-[#C9A227] rounded text-sm text-[#2F1B3A] placeholder-[#7a6550] outline-none focus:border-[#B8860B]"
                  />
                  <div className="text-center text-xs text-[#8c6f54] font-serif-vintage italic">
                    - OR UPLOAD FILE -
                  </div>
                  <label className="flex items-center justify-center gap-2 px-3 py-2 bg-[#4A2C6B] hover:bg-[#3d2b1f] border border-[#C9A227] rounded text-xs text-[#C9A227] cursor-pointer transition-colors">
                    <Upload className="w-4 h-4" />
                    <span>Upload Image from Device</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {url && (
                <div className="w-full h-32 rounded overflow-hidden border border-[#C9A227]">
                  <img
                    src={url}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-cinzel text-[#C9A227] mb-1">
                  Caption / Message
                </label>
                <textarea
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="e.g. Cherished memories with sweet Anni..."
                  rows={2}
                  className="w-full px-3 py-2 bg-[#F8F1FF] border border-[#C9A227] rounded text-sm text-[#2F1B3A] placeholder-[#7a6550] outline-none focus:border-[#B8860B]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-cinzel text-[#C9A227] mb-1">
                    Date Tag
                  </label>
                  <input
                    type="text"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F8F1FF] border border-[#C9A227] rounded text-xs text-[#2F1B3A] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-cinzel text-[#C9A227] mb-1">
                    Location
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F8F1FF] border border-[#C9A227] rounded text-xs text-[#2F1B3A] outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isUploading || !url}
                className="w-full py-3 bg-[#8b0000] hover:bg-[#a81c1c] disabled:bg-gray-800 text-white font-cinzel text-sm rounded shadow transition-colors cursor-pointer"
              >
                {isUploading ? "Saving Memory..." : "Save to Gallery"}
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
