"use client";
import { useCallback } from "react";

export function Dropzone({ onFiles, accept = ".pdf" }: { onFiles: (files: File[]) => void; accept?: string }) {
  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    onFiles(Array.from(e.dataTransfer.files));
  }, [onFiles]);

  return (
    <label
      onDragOver={(e) => e.preventDefault()}
      onDrop={onDrop}
      className="block bg-[#b7c6c2] border-2 border-dashed border-black rounded-xl p-8 text-center cursor-pointer shadow-brutal"
    >
      <input
        type="file" accept={accept} multiple hidden
        onChange={(e) => onFiles(Array.from(e.target.files ?? []))}
      />
      <p className="font-display font-extrabold text-2xl">Drop files here</p>
      <p className="text-sm mt-1">or click to browse — files never leave this browser</p>
    </label>
  );
}
