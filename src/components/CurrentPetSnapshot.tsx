"use client";

import Image from "next/image";

import type { PetProfile, TaskProgress } from "@/lib/types";

interface CurrentPetSnapshotProps {
  petProfile: PetProfile | null;
  taskProgress: TaskProgress;
}

export default function CurrentPetSnapshot({
  petProfile,
  taskProgress,
}: CurrentPetSnapshotProps) {
  return (
    <section className="rounded-[32px] border border-white/10 bg-[#0C1627]/88 p-5 shadow-[0_24px_80px_rgba(2,6,23,0.35)] backdrop-blur">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-[#F7B267]">
            Companion
          </p>
          <h2 className="mt-3 text-2xl font-semibold text-[#FFF7E8]">
            当前宠物档案
          </h2>
        </div>
        <div className="rounded-full border border-[#7DD3C7]/20 bg-[#12324C]/70 px-3 py-2 text-right">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#7DD3C7]/70">
            Badge
          </p>
          <p className="mt-1 text-sm font-semibold text-[#FFF7E8]">
            {taskProgress.currentBadge}
          </p>
        </div>
      </div>

      {petProfile ? (
        <div className="mt-5">
          <div className="relative h-56 overflow-hidden rounded-[28px] border border-white/10 bg-[#12324C]/60">
            <Image
              src={petProfile.avatarDataUrl}
              alt={petProfile.name}
              fill
              className="object-cover"
              unoptimized
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06101C] via-[#06101C]/82 to-transparent p-4">
              <p className="text-2xl font-semibold text-[#FFF7E8]">
                {petProfile.name}
              </p>
              <p className="mt-2 text-sm leading-6 text-[#D6E4F0]/70">
                {petProfile.tagline}
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {petProfile.topics.map((topic) => (
              <span
                key={topic}
                className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs text-[#D6E4F0]/70"
              >
                #{topic}
              </span>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-[22px] border border-white/10 bg-white/4 px-4 py-3">
              <p className="text-[11px] uppercase tracking-[0.25em] text-[#D6E4F0]/45">
                XP
              </p>
              <p className="mt-2 text-2xl font-semibold text-[#FFF7E8]">
                {petProfile.xp}
              </p>
            </div>
            <div className="rounded-[22px] border border-white/10 bg-white/4 px-4 py-3">
              <p className="text-[11px] uppercase tracking-[0.25em] text-[#D6E4F0]/45">
                宠物类型
              </p>
              <p className="mt-2 text-sm font-semibold text-[#FFF7E8]">
                {petProfile.features.animalType === "cat" ? "猫咪" : "狗狗"} ·{" "}
                {petProfile.features.breed}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-5 rounded-[28px] border border-dashed border-white/10 bg-white/4 px-5 py-12 text-sm leading-7 text-[#D6E4F0]/56">
          还没有发布自己的宠物档案。先去“生成”模块做头像，再到“名片”模块把第一条动态发出去。
        </div>
      )}
    </section>
  );
}
