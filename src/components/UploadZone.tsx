"use client";

import React, { useCallback, useRef, useState } from "react";

interface UploadZoneProps {
    onImageSelected: (base64: string, file: File) => void;
    disabled?: boolean;
}

export default function UploadZone({
    onImageSelected,
    disabled = false,
}: UploadZoneProps) {
    const [isDragOver, setIsDragOver] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const processFile = useCallback(
        (file: File) => {
            if (!file.type.startsWith("image/")) {
                alert("请上传图片文件（JPG、PNG 等）");
                return;
            }
            if (file.size > 10 * 1024 * 1024) {
                alert("图片大小不能超过 10MB");
                return;
            }
            const reader = new FileReader();
            reader.onload = (e) => {
                const base64 = e.target?.result as string;
                onImageSelected(base64, file);
            };
            reader.readAsDataURL(file);
        },
        [onImageSelected]
    );

    const handleDragOver = useCallback(
        (e: React.DragEvent) => {
            e.preventDefault();
            if (!disabled) setIsDragOver(true);
        },
        [disabled]
    );

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(false);
    }, []);

    const handleDrop = useCallback(
        (e: React.DragEvent) => {
            e.preventDefault();
            setIsDragOver(false);
            if (disabled) return;
            const file = e.dataTransfer.files[0];
            if (file) processFile(file);
        },
        [disabled, processFile]
    );

    const handleClick = () => {
        if (!disabled) fileInputRef.current?.click();
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) processFile(file);
    };

    return (
        <div
            onClick={handleClick}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`
        relative group cursor-pointer rounded-2xl border-2 border-dashed p-12
        transition-all duration-300 ease-out
        ${disabled
                    ? "opacity-50 cursor-not-allowed border-white/10"
                    : isDragOver
                        ? "border-[#7DD3C7] bg-[#7DD3C7]/10 scale-[1.02] shadow-lg shadow-[#7DD3C7]/20"
                        : "border-white/20 hover:border-[#F7B267]/60 hover:bg-white/[0.03]"
                }
      `}
        >
            <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
                disabled={disabled}
            />

            <div className="flex flex-col items-center gap-5">
                {/* Icon */}
                <div
                    className={`
          w-20 h-20 rounded-2xl flex items-center justify-center
          transition-all duration-300
          ${isDragOver
                            ? "bg-[#7DD3C7]/20 rotate-6 scale-110"
                            : "bg-gradient-to-br from-[#7DD3C7]/10 to-[#F7B267]/10 group-hover:from-[#7DD3C7]/20 group-hover:to-[#F7B267]/20"
                        }
        `}
                >
                    <svg
                        className={`w-10 h-10 transition-all duration-300 ${isDragOver
                                ? "text-[#D6FFF6] -translate-y-1"
                                : "text-white/40 group-hover:text-[#FBD38D]"
                            }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                    </svg>
                </div>

                {/* Text */}
                <div className="text-center">
                    <p className="text-lg font-medium text-white/80 mb-1">
                        {isDragOver ? "松开以上传图片" : "拖拽图片到这里"}
                    </p>
                    <p className="text-sm text-white/40">
                        或者{" "}
                        <span className="text-[#F7B267] underline underline-offset-2">
                            点击选择文件
                        </span>
                    </p>
                </div>

                {/* Supported formats */}
                <div className="flex gap-2 mt-1">
                    {["JPG", "PNG", "WebP"].map((fmt) => (
                        <span
                            key={fmt}
                            className="text-[11px] px-2 py-0.5 rounded-full bg-white/5 text-white/30 font-mono"
                        >
                            {fmt}
                        </span>
                    ))}
                    <span className="text-[11px] px-2 py-0.5 text-white/20">
                        最大 10MB
                    </span>
                </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
                <div
                    className={`
          absolute -top-1/2 -left-1/2 w-full h-full rounded-full
          transition-opacity duration-500
          ${isDragOver ? "opacity-100" : "opacity-0"}
          bg-gradient-radial from-[#7DD3C7]/5 to-transparent
        `}
                />
            </div>
        </div>
    );
}
