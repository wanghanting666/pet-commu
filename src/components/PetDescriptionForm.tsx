"use client";

import React from "react";

interface PetDescriptionFormProps {
    onSubmit: (description: string) => void;
    disabled?: boolean;
}

const presets = {
    cat: [
        { label: "橘猫", desc: "一只橘色的中华田园猫，橘色虎斑花纹，圆脸大眼" },
        { label: "英短蓝猫", desc: "一只英国短毛猫，蓝灰色短毛，圆脸铜色大眼睛，体型偏胖" },
        { label: "布偶猫", desc: "一只布偶猫，白色长毛带灰色重点色，蓝色眼睛，蓬松的尾巴" },
        { label: "三花猫", desc: "一只三花猫，白色+橘色+黑色的花纹，绿色眼睛" },
        { label: "黑猫", desc: "一只全身纯黑色的猫，金色眼睛，短毛，体型修长" },
        { label: "白色波斯猫", desc: "一只白色波斯猫，长毛蓬松，蓝色眼睛，扁脸" },
    ],
    dog: [
        { label: "金毛", desc: "一只金毛寻回犬，金色长毛，大眼睛，友善的表情" },
        { label: "柯基", desc: "一只柯基犬，棕白色短腿，大耳朵，开心的笑脸" },
        { label: "柴犬", desc: "一只柴犬，棕黄色短毛，卷尾巴，标志性的微笑" },
        { label: "哈士奇", desc: "一只哈士奇，黑白色毛发，蓝色眼睛，表情搞怪" },
        { label: "泰迪", desc: "一只泰迪贵宾犬，棕红色卷毛，圆圆的大眼睛，小巧可爱" },
        { label: "拉布拉多", desc: "一只黑色拉布拉多犬，短毛光滑，棕色眼睛，忠诚的表情" },
    ],
};

export default function PetDescriptionForm({ onSubmit, disabled }: PetDescriptionFormProps) {
    const [animalType, setAnimalType] = React.useState<"cat" | "dog">("cat");
    const [description, setDescription] = React.useState("");

    const handlePresetClick = (desc: string) => {
        setDescription(desc);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (description.trim()) {
            onSubmit(description.trim());
        }
    };

    return (
        <form onSubmit={handleSubmit} className="w-full space-y-5">
            {/* Animal type toggle */}
            <div className="flex justify-center">
                <div className="inline-flex rounded-xl bg-white/[0.04] border border-white/10 p-1">
                    <button
                        type="button"
                        onClick={() => setAnimalType("cat")}
                        className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${animalType === "cat"
                                ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg"
                                : "text-white/40 hover:text-white/60"
                            }`}
                    >
                        🐱 猫咪
                    </button>
                    <button
                        type="button"
                        onClick={() => setAnimalType("dog")}
                        className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${animalType === "dog"
                                ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg"
                                : "text-white/40 hover:text-white/60"
                            }`}
                    >
                        🐶 狗狗
                    </button>
                </div>
            </div>

            {/* Quick presets */}
            <div>
                <p className="text-xs text-white/30 mb-2 text-center">快速选择品种：</p>
                <div className="flex flex-wrap justify-center gap-2">
                    {presets[animalType].map((preset) => (
                        <button
                            type="button"
                            key={preset.label}
                            onClick={() => handlePresetClick(preset.desc)}
                            className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-white/50 text-xs
                hover:bg-white/[0.08] hover:text-white/70 hover:border-white/20 transition-all duration-200"
                        >
                            {preset.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Description textarea */}
            <div>
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="描述你的宠物外观特征，例如：一只橘色的虎斑猫，圆脸大眼睛，毛茸茸的尾巴..."
                    rows={3}
                    disabled={disabled}
                    className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3 text-sm text-white/80
            placeholder:text-white/20 resize-none
            focus:outline-none focus:border-purple-500/50 focus:bg-white/[0.06]
            transition-all duration-300 disabled:opacity-50"
                />
            </div>

            {/* Submit button */}
            <button
                type="submit"
                disabled={disabled || !description.trim()}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 text-white font-medium text-sm
          hover:from-purple-400 hover:to-blue-400 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/25
          disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-none
          flex items-center justify-center gap-2"
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
                </svg>
                生成 2.5D 虚拟形象
            </button>
        </form>
    );
}
