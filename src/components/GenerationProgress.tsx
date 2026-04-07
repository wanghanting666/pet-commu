"use client";

import React from "react";

export type GenerationStep = "idle" | "analyzing" | "generating" | "done" | "error";

interface GenerationProgressProps {
    currentStep: GenerationStep;
    errorMessage?: string;
}

const steps = [
    {
        key: "analyzing",
        label: "分析宠物特征",
        description: "AI 正在识别品种、毛色、花纹...",
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
        ),
    },
    {
        key: "generating",
        label: "生成虚拟形象",
        description: "正在创建 2.5D 风格化头像...",
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
            </svg>
        ),
    },
    {
        key: "done",
        label: "生成完成",
        description: "你的宠物虚拟形象已就绪！",
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
    },
];

function getStepStatus(stepKey: string, currentStep: GenerationStep) {
    const stepOrder = ["analyzing", "generating", "done"];
    const currentIndex = stepOrder.indexOf(currentStep);
    const stepIndex = stepOrder.indexOf(stepKey);

    if (currentStep === "error") return "error";
    if (stepIndex < currentIndex) return "completed";
    if (stepIndex === currentIndex) return "active";
    return "pending";
}

export default function GenerationProgress({ currentStep, errorMessage }: GenerationProgressProps) {
    if (currentStep === "idle") return null;

    return (
        <div className="w-full max-w-md mx-auto">
            <div className="backdrop-blur-xl bg-white/[0.04] rounded-2xl border border-white/10 p-6 shadow-2xl">
                <div className="space-y-4">
                    {steps.map((step, index) => {
                        const status = getStepStatus(step.key, currentStep);

                        return (
                            <div key={step.key} className="relative">
                                {/* Connector line */}
                                {index < steps.length - 1 && (
                                    <div className="absolute left-[19px] top-11 w-0.5 h-6 -mb-2">
                                        <div
                                            className={`w-full h-full transition-all duration-500 ${status === "completed"
                                                    ? "bg-gradient-to-b from-green-400/60 to-green-400/20"
                                                    : "bg-white/10"
                                                }`}
                                        />
                                    </div>
                                )}

                                <div className="flex items-start gap-4">
                                    {/* Step icon */}
                                    <div
                                        className={`
                      w-10 h-10 rounded-xl flex items-center justify-center shrink-0
                      transition-all duration-500
                      ${status === "completed"
                                                ? "bg-green-500/20 text-green-400"
                                                : status === "active"
                                                    ? "bg-[#7DD3C7]/20 text-[#D6FFF6] animate-pulse"
                                                    : status === "error"
                                                        ? "bg-red-500/20 text-red-400"
                                                        : "bg-white/5 text-white/20"
                                            }
                    `}
                                    >
                                        {status === "completed" ? (
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                        ) : (
                                            step.icon
                                        )}
                                    </div>

                                    {/* Step text */}
                                    <div className="pt-1">
                                        <p
                                            className={`font-medium text-sm transition-colors duration-300 ${status === "completed"
                                                    ? "text-green-400/80"
                                                    : status === "active"
                                                        ? "text-white"
                                                        : status === "error"
                                                            ? "text-red-400"
                                                            : "text-white/30"
                                                }`}
                                        >
                                            {step.label}
                                        </p>
                                        <p
                                            className={`text-xs mt-0.5 transition-colors duration-300 ${status === "active"
                                                    ? "text-white/50"
                                                    : "text-white/20"
                                                }`}
                                        >
                                            {step.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Error message */}
                {currentStep === "error" && errorMessage && (
                    <div className="mt-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20">
                        <p className="text-red-300 text-sm">{errorMessage}</p>
                    </div>
                )}
            </div>
        </div>
    );
}
