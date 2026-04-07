"use client";

import Image from "next/image";

import type { PetFeatures } from "@/lib/types";

export interface ComposerDraft {
  name: string;
  tagline: string;
  caption: string;
  topics: string[];
}

interface PetProfileComposerProps {
  originalImage: string | null;
  avatarDataUrl: string | null;
  features: PetFeatures | null;
  draft: ComposerDraft;
  availableTopics: string[];
  onDraftChange: (nextDraft: ComposerDraft) => void;
  onPublish: () => void;
  canPublish: boolean;
  message?: string;
  messageTone?: "warning" | "success";
}

function toggleTopic(topics: string[], nextTopic: string) {
  if (topics.includes(nextTopic)) {
    return topics.filter((topic) => topic !== nextTopic);
  }

  return [...topics, nextTopic].slice(0, 3);
}

export default function PetProfileComposer({
  originalImage,
  avatarDataUrl,
  features,
  draft,
  availableTopics,
  onDraftChange,
  onPublish,
  canPublish,
  message,
  messageTone = "warning",
}: PetProfileComposerProps) {
  const ready = Boolean(avatarDataUrl && features);

  return (
    <section className="rounded-[32px] border border-white/10 bg-[#131F33]/85 p-6 shadow-[0_24px_80px_rgba(2,6,23,0.35)] backdrop-blur">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-[#F7B267]">
            Publish Flow
          </p>
          <h2 className="mt-3 text-2xl font-semibold text-[#FFF7E8]">
            生成后完善宠物名片
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#D6E4F0]/68">
            先把 AI 形象变成一张可发布的宠物社区名片，再带着第一条动态去和社区打招呼。
          </p>
        </div>
        <div className="rounded-full border border-white/10 px-4 py-2 text-xs text-[#D6E4F0]/55">
          最多可选 3 个话题标签
        </div>
      </div>

      {!ready ? (
        <div className="mt-6 rounded-[28px] border border-dashed border-white/10 bg-white/4 px-6 py-12 text-center text-sm text-[#D6E4F0]/55">
          先完成左侧的 AI 宠物形象生成，这里会自动解锁宠物名片和发帖表单。
        </div>
      ) : (
        <div className="mt-6 grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.28em] text-[#D6E4F0]/50">
                原始照片
              </p>
              {originalImage ? (
                <div className="relative mt-4 aspect-square overflow-hidden rounded-[24px]">
                  <Image
                    src={originalImage}
                    alt="原始宠物照片"
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
              ) : null}
            </div>

            <div className="rounded-[28px] border border-[#7DD3C7]/20 bg-[#12324C]/60 p-4">
              <p className="text-xs uppercase tracking-[0.28em] text-[#7DD3C7]/65">
                AI 社区头像
              </p>
              {avatarDataUrl ? (
                <div className="relative mt-4 aspect-square overflow-hidden rounded-[24px]">
                  <Image
                    src={avatarDataUrl}
                    alt="AI 生成的宠物头像"
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
              ) : null}
            </div>

            <div className="md:col-span-2 rounded-[28px] border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.28em] text-[#D6E4F0]/50">
                AI 识别到的宠物特征
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  `${features?.animalType === "cat" ? "猫咪" : "狗狗"} · ${features?.breed}`,
                  `${features?.furColor} ${features?.furPattern}`,
                  `${features?.eyeColor} 眼睛`,
                  ...(features?.distinctiveFeatures ?? []),
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs text-[#FFF7E8]/78"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-[#091120]/75 p-5">
            <div className="grid gap-4">
              <label className="grid gap-2">
                <span className="text-sm font-medium text-[#FFF7E8]">宠物昵称</span>
                <input
                  value={draft.name}
                  onChange={(event) =>
                    onDraftChange({ ...draft, name: event.target.value })
                  }
                  placeholder="例如 Lucky / 奶糕 / 皮皮"
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-[#FFF7E8] outline-none transition focus:border-[#7DD3C7]/50 focus:bg-white/8"
                />
              </label>

              <label className="grid gap-2">
                <span className="text-sm font-medium text-[#FFF7E8]">一句话介绍</span>
                <input
                  value={draft.tagline}
                  onChange={(event) =>
                    onDraftChange({ ...draft, tagline: event.target.value })
                  }
                  placeholder="让别人一眼记住它"
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-[#FFF7E8] outline-none transition focus:border-[#7DD3C7]/50 focus:bg-white/8"
                />
              </label>

              <div className="grid gap-2">
                <span className="text-sm font-medium text-[#FFF7E8]">选择话题</span>
                <div className="flex flex-wrap gap-2">
                  {availableTopics.map((topic) => {
                    const selected = draft.topics.includes(topic);

                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() =>
                          onDraftChange({
                            ...draft,
                            topics: toggleTopic(draft.topics, topic),
                          })
                        }
                        className={`rounded-full border px-3 py-1.5 text-xs transition ${
                          selected
                            ? "border-[#F7B267]/40 bg-[#F7B267]/18 text-[#FEEBC8]"
                            : "border-white/10 bg-white/5 text-[#D6E4F0]/60 hover:border-white/20 hover:text-[#FFF7E8]"
                        }`}
                      >
                        #{topic}
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="grid gap-2">
                <span className="text-sm font-medium text-[#FFF7E8]">首条社区动态</span>
                <textarea
                  value={draft.caption}
                  onChange={(event) =>
                    onDraftChange({ ...draft, caption: event.target.value })
                  }
                  rows={5}
                  placeholder="讲讲它今天第一次来到社区时发生了什么。"
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm leading-6 text-[#FFF7E8] outline-none transition focus:border-[#7DD3C7]/50 focus:bg-white/8"
                />
              </label>

              {message ? (
                <div
                  className={`rounded-2xl border px-4 py-3 text-sm ${
                    messageTone === "success"
                      ? "border-[#7DD3C7]/25 bg-[#7DD3C7]/10 text-[#D6FFF6]"
                      : "border-[#F7B267]/25 bg-[#F7B267]/10 text-[#FEEBC8]"
                  }`}
                >
                  {message}
                </div>
              ) : null}

              <button
                type="button"
                onClick={onPublish}
                disabled={!canPublish}
                className="mt-2 inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-[#7DD3C7] via-[#5EC2C3] to-[#F7B267] px-5 py-3 text-sm font-semibold text-[#102A43] transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-40"
              >
                发布到宠物社区
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
