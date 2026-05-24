"use client";

import { useState, useCallback } from "react";
import { Upload, X, FileText, ImageIcon } from "lucide-react";

export default function FileDropzone({
  label,
  accept = ".pdf,.jpg,.jpeg,.png",
  maxSize = 10, // MB
  onFileSelect,
  className = "",
}) {
  const [dragActive, setDragActive] = useState(false);
  const [files, setFiles] = useState([]);
  const [error, setError] = useState("");

  const handleFiles = useCallback(
    (newFiles) => {
      setError("");
      const validFiles = [];

      for (const file of newFiles) {
        if (file.size > maxSize * 1024 * 1024) {
          setError(`File "${file.name}" melebihi batas ${maxSize}MB`);
          continue;
        }
        validFiles.push(file);
      }

      const updated = [...files, ...validFiles];
      setFiles(updated);
      onFileSelect?.(updated);
    },
    [files, maxSize, onFileSelect]
  );

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      setDragActive(false);
      handleFiles(Array.from(e.dataTransfer.files));
    },
    [handleFiles]
  );

  const handleChange = useCallback(
    (e) => {
      handleFiles(Array.from(e.target.files));
    },
    [handleFiles]
  );

  const removeFile = useCallback(
    (index) => {
      const updated = files.filter((_, i) => i !== index);
      setFiles(updated);
      onFileSelect?.(updated);
    },
    [files, onFileSelect]
  );

  const getFileIcon = (file) => {
    if (file.type.startsWith("image/")) return ImageIcon;
    return FileText;
  };

  const formatSize = (bytes) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-gray-700">{label}</label>
      )}

      {/* Drop zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={handleDrop}
        className={`
          relative flex flex-col items-center justify-center
          rounded-xl border-2 border-dashed p-8
          transition-all duration-200 cursor-pointer
          ${
            dragActive
              ? "border-navy-400 bg-navy-50"
              : "border-gray-200 bg-gray-50 hover:border-gray-300 hover:bg-white"
          }
        `}
      >
        <input
          type="file"
          accept={accept}
          multiple
          onChange={handleChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3
          ${dragActive ? "bg-navy-100" : "bg-gray-100"}`}
        >
          <Upload
            className={`w-5 h-5 ${
              dragActive ? "text-navy-600" : "text-gray-400"
            }`}
          />
        </div>
        <p className="text-sm font-medium text-gray-700 mb-1">
          {dragActive
            ? "Lepaskan file di sini"
            : "Seret & lepas file di sini"}
        </p>
        <p className="text-xs text-gray-400">
          atau{" "}
          <span className="text-navy-600 font-medium">klik untuk memilih</span>
        </p>
        <p className="text-xs text-gray-400 mt-1">
          PDF, JPG, PNG • Maks. {maxSize}MB
        </p>
      </div>

      {/* Error */}
      {error && <p className="text-xs text-danger-500">{error}</p>}

      {/* File list */}
      {files.length > 0 && (
        <div className="flex flex-col gap-2 mt-1">
          {files.map((file, i) => {
            const Icon = getFileIcon(file);
            return (
              <div
                key={i}
                className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-100 animate-scale-in"
              >
                <div className="w-9 h-9 rounded-lg bg-navy-50 flex items-center justify-center shrink-0">
                  <Icon className="w-4.5 h-4.5 text-navy-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-navy-950 truncate">
                    {file.name}
                  </p>
                  <p className="text-xs text-gray-400">
                    {formatSize(file.size)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => removeFile(i)}
                  className="p-1 rounded-md hover:bg-danger-100 text-gray-400 hover:text-danger-500 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
