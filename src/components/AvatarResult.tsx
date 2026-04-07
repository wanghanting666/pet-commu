"use client";

import React, { useState } from "react";
import Image from "next/image";

interface PetFeatures {
    animal_type: string;
    breed: string;
    fur_color: string;
    fur_pattern: string;
    eye_color: string;
    distinctive_features: string[];
    body_type: string;
    expression: string;
}

interface AvatarResultProps {
    originalImage: string;
    avatarUrl: string;
    features: PetFeatures;
    onReset: () => void;
    onRegenerate: () => void;
}

export default function AvatarResult({
    originalImage,
    avatarUrl,
    features,
    onReset,
    onRegenerate,
}: AvatarResultProps) {
    const [imageLoaded, setImageLoaded] = useState(false);

    const handleDownload = async () => {
        try {
            const response = await fetch(avatarUrl);
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `pet-avatar-${Date.now()}.png`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);
        } catch {
            window.open(avatarUrl, "_blank");
        }
    };

    return (
        <div className="w-full max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Feature Tags */}
            <div className="flex flex-wrap justify-center gap-2 mb-8">
                <span className="px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/20 text-purple-300 text-xs font-medium">
                    🐾 {features.animal_type === "cat" ? "猫咪" : "狗狗"} · {features.breed}
                </span>
                <span className="px-3 py-1 rounded-full bg-blue-500/15 border border-blue-500/20 text-blue-300 text-xs font-medium">
                    🎨 {features.fur_color} · {features.fur_pattern}
                </span>
                <span className="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/20 text-amber-300 text-xs font-medium">
                    👁️ {features.eye_color}
                </span>
                {features.distinctive_features?.slice(0, 2).map((f, i) => (
                    <span
                        key={i}
                        className="px-3 py-1 rounded-full bg-green-500/15 border border-green-500/20 text-green-300 text-xs font-medium"
                    >
                        ✨ {f}
                    </span>
                ))}
            </div>

            {/* Image Comparison */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Original Photo */}
                <div className="group backdrop-blur-xl bg-white/[0.04] rounded-2xl border border-white/10 p-4 hover:border-white/20 transition-all duration-300">
                    <div className="text-xs text-white/40 mb-3 uppercase tracking-wider font-medium flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-blue-400/60" />
                        原始照片
                    </div>
                    <div className="relative aspect-square rounded-xl overflow-hidden bg-white/5">
                        <Image
                            src={originalImage}
                            alt="原始宠物照片"
                            fill
                            className="object-cover"
                            unoptimized
                        />
                    </div>
                </div>

                {/* Generated Avatar */}
                <div className="group backdrop-blur-xl bg-white/[0.04] rounded-2xl border border-white/10 p-4 hover:border-purple-500/30 transition-all duration-300">
                    <div className="text-xs text-white/40 mb-3 uppercase tracking-wider font-medium flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-purple-400/60" />
                        2.5D 虚拟形象
                    </div>
                    <div className="relative aspect-square rounded-xl overflow-hidden bg-white/5">
                        {!imageLoaded && (
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-8 h-8 border-2 border-purple-400/30 border-t-purple-400 rounded-full animate-spin" />
                            </div>
                        )}
                        <Image
                            src={avatarUrl}
                            alt="生成的虚拟形象"
                            fill
                            className={`object-cover transition-opacity duration-500 ${imageLoaded ? "opacity-100" : "opacity-0"
                                }`}
                            onLoad={() => setImageLoaded(true)}
                            unoptimized
                        />
                    </div>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap justify-center gap-3 mt-8">
                <button
                    onClick={handleDownload}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 text-white font-medium text-sm
            hover:from-purple-400 hover:to-blue-400 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25
            flex items-center gap-2"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    下载形象
                </button>

                <button
                    onClick={onRegenerate}
                    className="px-6 py-3 rounded-xl bg-white/[0.06] border border-white/10 text-white/70 font-medium text-sm
            hover:bg-white/[0.1] hover:text-white hover:border-white/20 transition-all duration-300
            flex items-center gap-2"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    重新生成
                </button>

                <button
                    onClick={onReset}
                    className="px-6 py-3 rounded-xl bg-white/[0.06] border border-white/10 text-white/70 font-medium text-sm
            hover:bg-white/[0.1] hover:text-white hover:border-white/20 transition-all duration-300
            flex items-center gap-2"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                            d="M12 4v16m8-8H4" />
                    </svg>
                    上传新照片
                </button>
            </div>
        </div>
    );
}
