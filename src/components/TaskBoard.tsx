"use client";

import type { TaskProgress } from "@/lib/types";

const tasks = [
  {
    key: "checkIn",
    label: "上传照片",
    description: "完成 AI 宠物形象生成",
    xp: 20,
  },
  {
    key: "publishPost",
    label: "发布动态",
    description: "把新宠名片发到社区里",
    xp: 30,
  },
  {
    key: "likePost",
    label: "点赞一次",
    description: "先和邻居们打个招呼",
    xp: 15,
  },
] as const;

interface TaskBoardProps {
  taskProgress: TaskProgress;
}

export default function TaskBoard({ taskProgress }: TaskBoardProps) {
  const completedCount = tasks.filter((task) => taskProgress[task.key]).length;

  return (
    <section className="rounded-[32px] border border-white/10 bg-[#0D1B2A]/80 p-6 shadow-[0_24px_80px_rgba(2,6,23,0.35)] backdrop-blur">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-[#7DD3C7]">
            Growth Loop
          </p>
          <h2 className="mt-3 text-2xl font-semibold text-[#FFF7E8]">
            今日轻量任务
          </h2>
          <p className="mt-2 max-w-sm text-sm leading-6 text-[#D6E4F0]/70">
            这版 MVP 先用最轻量的任务条，把“生成、发帖、互动”的社区节奏跑起来。
          </p>
        </div>

        <div className="min-w-[120px] rounded-[24px] border border-[#7DD3C7]/20 bg-[#12324C]/70 px-4 py-3 text-right">
          <p className="text-xs uppercase tracking-[0.3em] text-[#7DD3C7]/70">
            XP
          </p>
          <p className="mt-2 text-3xl font-semibold text-[#FFF7E8]">
            {taskProgress.xpTotal}
          </p>
          <p className="mt-1 text-xs text-[#D6E4F0]/60">{taskProgress.currentBadge}</p>
        </div>
      </div>

      <div className="mt-6 grid gap-3">
        {tasks.map((task, index) => {
          const completed = taskProgress[task.key];

          return (
            <div
              key={task.key}
              className={`rounded-[24px] border px-4 py-4 transition-colors ${
                completed
                  ? "border-[#7DD3C7]/30 bg-[#12324C]/85"
                  : "border-white/8 bg-white/4"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs ${
                        completed
                          ? "bg-[#7DD3C7] text-[#102A43]"
                          : "bg-white/10 text-[#FFF7E8]/55"
                      }`}
                    >
                      {completed ? "✓" : index + 1}
                    </span>
                    <p className="text-sm font-medium text-[#FFF7E8]">{task.label}</p>
                  </div>
                  <p className="mt-2 text-sm text-[#D6E4F0]/60">{task.description}</p>
                </div>
                <div className="rounded-full border border-[#F59E0B]/20 bg-[#F59E0B]/10 px-3 py-1 text-xs font-medium text-[#FBD38D]">
                  +{task.xp} XP
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-between rounded-[24px] border border-white/8 bg-white/4 px-4 py-3">
        <p className="text-sm text-[#D6E4F0]/65">
          当前进度 {completedCount}/{tasks.length}
        </p>
        <div className="h-2 w-28 overflow-hidden rounded-full bg-white/8">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#7DD3C7] to-[#F7B267]"
            style={{ width: `${(completedCount / tasks.length) * 100}%` }}
          />
        </div>
      </div>
    </section>
  );
}
