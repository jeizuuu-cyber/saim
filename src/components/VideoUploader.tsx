import React, { useState, useRef } from "react";
import { Upload, Video, X, Check, Film, Play, RotateCcw } from "lucide-react";

interface VideoUploaderProps {
  currentVideo: string;
  onVideoChange: (url: string) => void;
  presetVideos: { name: string; url: string }[];
}

export default function VideoUploader({
  currentVideo,
  onVideoChange,
  presetVideos,
}: VideoUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [dragProgress, setDragProgress] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [customUrl, setCustomUrl] = useState("");

  const handleFile = (file: File) => {
    if (!file.type.startsWith("video/")) {
      setErrorMessage("비디오 파일(*.mp4, *.webm, *.mov 등)만 업로드할 수 있습니다.");
      return;
    }
    setErrorMessage("");
    setDragProgress(true);

    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result && typeof e.target.result === "string") {
        onVideoChange(e.target.result);
      }
      setDragProgress(false);
    };
    reader.onerror = () => {
      setErrorMessage("파일을 읽는 중 에러가 발생했습니다.");
      setDragProgress(false);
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

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customUrl.trim()) return;
    onVideoChange(customUrl.trim());
    setCustomUrl("");
  };

  return (
    <div className="space-y-4">
      {/* Drag & Drop Area */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative aspect-video rounded border-2 border-dashed flex flex-col items-center justify-center p-6 text-center cursor-pointer transition-all duration-300 ${
          isDragging
            ? "border-[#6b2737] bg-[#6b2737]/5 scale-[0.99]"
            : "border-[#2b2620]/20 bg-[#faf6ee] hover:border-[#a6813c] hover:bg-[#ebdcb9]/10"
        }`}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileInputChange}
          accept="video/*"
          className="hidden"
        />

        {dragProgress ? (
          <div className="flex flex-col items-center space-y-2">
            <div className="w-8 h-8 border-2 border-[#6b2737] border-t-transparent rounded-full animate-spin"></div>
            <p className="text-xs text-[#5c564c] font-medium font-serif-kr">영상을 처리하는 중입니다...</p>
          </div>
        ) : currentVideo ? (
          <div className="absolute inset-0 w-full h-full flex flex-col items-center justify-center p-4 bg-[#2b2620]/90 text-white group">
            <video
              src={currentVideo}
              muted
              playsInline
              loop
              autoPlay
              className="absolute inset-0 w-full h-full object-cover opacity-40 rounded"
            />
            <div className="relative z-10 flex flex-col items-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                <Check className="w-6 h-6" />
              </div>
              <p className="text-xs font-serif-kr font-medium text-white/90">새로운 영상이 성공적으로 설정되었습니다</p>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onVideoChange("");
                }}
                className="px-3 py-1 bg-red-600/90 hover:bg-red-700 text-white rounded text-[10px] font-semibold flex items-center gap-1 transition-colors pointer-events-auto"
              >
                <X className="w-3 h-3" />
                영상 삭제하기
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center space-y-2 text-[#8a8272]">
            <Film className="w-8 h-8 opacity-60 text-[#2b2620]" />
            <p className="text-xs font-serif-kr text-[#2b2620] font-medium">
              이곳에 비디오 파일을 드래그하여 놓거나 클릭하여 선택하세요
            </p>
            <p className="text-[10px] text-[#8a8272] font-sans">
              MP4, WebM, MOV 파일 지원 (브라우저 플레이어 지원 코덱 권장)
            </p>
          </div>
        )}
      </div>

      {errorMessage && (
        <p className="text-xs text-red-600 font-serif-kr mt-1 bg-red-50 p-2 rounded border border-red-100">{errorMessage}</p>
      )}

      {/* URL Input */}
      <form onSubmit={handleUrlSubmit} className="space-y-1.5">
        <label className="block text-[#a6813c] font-semibold text-[10px]">비디오 파일 주소(URL) 직접 입력</label>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="예: https://example.com/video.mp4"
            value={customUrl}
            onChange={(e) => setCustomUrl(e.target.value)}
            className="flex-1 px-3 py-1.5 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-xs"
          />
          <button
            type="submit"
            className="px-3 py-1.5 bg-[#2b2620] text-white hover:bg-[#6b2737] rounded text-xs font-medium transition-colors cursor-pointer"
          >
            적용
          </button>
        </div>
      </form>

      {/* Presets Grid */}
      <div className="space-y-2">
        <span className="block text-[#a6813c] font-semibold text-[10px]">사임 추천 에스테틱 영상 프리셋</span>
        <div className="grid grid-cols-3 gap-2">
          {presetVideos.map((video) => (
            <button
              key={video.name}
              type="button"
              onClick={() => onVideoChange(video.url)}
              className={`p-2 border rounded text-left transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
                currentVideo === video.url
                  ? "border-[#6b2737] bg-[#6b2737]/5 font-semibold text-[#6b2737]"
                  : "border-[#2b2620]/10 bg-[#faf6ee] hover:border-[#a6813c] text-[#2b2620]"
              }`}
            >
              <span className="text-[10px] font-serif-kr line-clamp-1">{video.name}</span>
              <span className="text-[9px] text-[#8a8272] mt-1 font-sans flex items-center gap-0.5">
                {currentVideo === video.url ? (
                  <span className="flex items-center gap-1 text-[#6b2737] text-[9px] font-semibold">
                    <Check className="w-2.5 h-2.5" /> 선택됨
                  </span>
                ) : (
                  "프리셋 적용"
                )}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
