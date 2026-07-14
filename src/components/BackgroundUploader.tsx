import React, { useState, useRef } from "react";
import { Upload, Image as ImageIcon, X, Check } from "lucide-react";

interface BackgroundUploaderProps {
  currentImage: string;
  onImageChange: (url: string) => void;
  presetImages: { name: string; url: string }[];
}

export default function BackgroundUploader({
  currentImage,
  onImageChange,
  presetImages,
}: BackgroundUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      setErrorMessage("이미지 파일(*.png, *.jpg, *.jpeg, *.webp 등)만 업로드할 수 있습니다.");
      return;
    }
    setErrorMessage("");

    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result && typeof e.target.result === "string") {
        onImageChange(e.target.result);
      }
    };
    reader.onerror = () => {
      setErrorMessage("파일을 읽는 중 에러가 발생했습니다.");
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFile(e.target.files[0]);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-4">
      {/* Upload Drag & Drop Area */}
      <div className="space-y-1.5">
        <label className="block text-[#a6813c] font-semibold text-xs">배경 이미지 파일 업로드</label>
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={triggerFileSelect}
          className={`relative border border-dashed rounded-lg p-5 flex flex-col items-center justify-center cursor-pointer transition-all ${
            isDragging
              ? "border-[#a6813c] bg-[#ebdcb9]/15 scale-[1.01]"
              : currentImage
              ? "border-[#a6813c]/40 bg-[#faf6ee] hover:bg-[#ebdcb9]/5"
              : "border-[#2b2620]/15 bg-white hover:bg-[#f9f8f5]"
          }`}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileInputChange}
            accept="image/*"
            className="hidden"
          />

          {currentImage ? (
            <div className="w-full flex flex-col items-center space-y-3">
              <div className="relative group w-24 h-16 rounded overflow-hidden border border-[#2b2620]/10 shadow-sm">
                <img
                  src={currentImage}
                  alt="Background preview"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-[10px] text-white font-medium">교체하기</span>
                </div>
              </div>
              <div className="text-center">
                <p className="text-[11px] text-[#2b2620] font-medium flex items-center justify-center gap-1">
                  <Check className="w-3.5 h-3.5 text-[#a6813c]" />
                  이미지 적용됨
                </p>
                <p className="text-[10px] text-[#8a8272] mt-0.5">
                  클릭하거나 드래그하여 다른 이미지로 교체할 수 있습니다.
                </p>
              </div>
            </div>
          ) : (
            <div className="text-center space-y-2">
              <div className="w-9 h-9 mx-auto rounded-full bg-[#ebdcb9]/30 flex items-center justify-center text-[#a6813c]">
                <Upload className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] text-[#2b2620] font-medium">
                  여기에 배경 이미지 파일을 드래그하여 놓거나 클릭하세요
                </p>
                <p className="text-[10px] text-[#8a8272] mt-0.5">
                  PNG, JPG, JPEG, WEBP 지원 (한 페이지 전체에 가득 차게 적용됩니다)
                </p>
              </div>
            </div>
          )}
        </div>
        {errorMessage && (
          <p className="text-[10px] text-red-600 font-medium mt-1">{errorMessage}</p>
        )}
      </div>

      {/* Recommended Presets */}
      <div className="space-y-1.5">
        <label className="block text-[#a6813c] font-semibold text-xs">추천 고품격 배경 이미지 프리셋</label>
        <div className="grid grid-cols-2 gap-2 mt-1">
          {presetImages.map((preset, idx) => {
            const isSelected = currentImage === preset.url;
            return (
              <button
                key={idx}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onImageChange(preset.url);
                }}
                className={`flex flex-col items-center p-2 rounded border text-center transition-all cursor-pointer ${
                  isSelected
                    ? "border-[#a6813c] bg-[#ebdcb9]/30 text-[#a6813c]"
                    : "border-[#2b2620]/10 bg-[#f4efe6]/30 text-[#5c564c] hover:bg-[#2b2620]/5"
                }`}
              >
                <img
                  src={preset.url}
                  alt={preset.name}
                  className="w-full h-12 object-cover rounded mb-1 border border-[#2b2620]/5 pointer-events-none"
                />
                <span className="text-[10px] truncate w-full font-medium pointer-events-none">{preset.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Direct URL input as alternative option */}
      <div className="space-y-1 pt-1" onClick={(e) => e.stopPropagation()}>
        <label className="block text-[#a6813c] font-semibold text-xs">또는 커스텀 이미지 웹 주소(URL)</label>
        <input
          type="text"
          placeholder="https://images.unsplash.com/..."
          value={currentImage.startsWith("data:") ? "" : currentImage}
          onChange={(e) => onImageChange(e.target.value)}
          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-xs text-[#2b2620] font-mono"
        />
        <p className="text-[10px] text-[#8a8272] leading-relaxed mt-0.5">
          파일 대신 웹에서 직접 따온 고화질 이미지 링크를 직접 입력할 수도 있습니다.
        </p>
      </div>
    </div>
  );
}
