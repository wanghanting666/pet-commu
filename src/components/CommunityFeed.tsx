"use client";

import Image from "next/image";

import type { CommunityPost } from "@/lib/types";

interface CommunityFeedProps {
  posts: CommunityPost[];
  topics: string[];
  activeTopic: string;
  onTopicChange: (topic: string) => void;
  onLike: (postId: string) => void;
  onBookmark: (postId: string) => void;
}

function formatRelativeTime(isoDate: string) {
  const target = new Date(isoDate).getTime();
  const diffMinutes = Math.max(1, Math.round((Date.now() - target) / 60000));

  if (diffMinutes < 60) {
    return `${diffMinutes} 分钟前`;
  }

  const diffHours = Math.round(diffMinutes / 60);
  if (diffHours < 24) {
    return `${diffHours} 小时前`;
  }

  const diffDays = Math.round(diffHours / 24);
  return `${diffDays} 天前`;
}

export default function CommunityFeed({
  posts,
  topics,
  activeTopic,
  onTopicChange,
  onLike,
  onBookmark,
}: CommunityFeedProps) {
  const featuredPosts = posts.filter((post) => post.featured).slice(0, 2);

  return (
    <section className="rounded-[32px] border border-white/10 bg-[#0C1627]/86 p-6 shadow-[0_24px_80px_rgba(2,6,23,0.35)] backdrop-blur">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-[#7DD3C7]">
            Community Feed
          </p>
          <h2 className="mt-3 text-2xl font-semibold text-[#FFF7E8]">
            宠物社区动态广场
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#D6E4F0]/68">
            这版先做“动态流 + 话题筛选 + 点赞收藏”的轻互动模型，让 demo 能明显看出社区感。
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {topics.map((topic) => {
            const active = topic === activeTopic;

            return (
              <button
                key={topic}
                type="button"
                onClick={() => onTopicChange(topic)}
                className={`rounded-full border px-3 py-1.5 text-xs transition ${
                  active
                    ? "border-[#7DD3C7]/40 bg-[#7DD3C7]/16 text-[#D6FFF6]"
                    : "border-white/10 bg-white/5 text-[#D6E4F0]/60 hover:border-white/20 hover:text-[#FFF7E8]"
                }`}
              >
                #{topic}
              </button>
            );
          })}
        </div>
      </div>

      {featuredPosts.length > 0 ? (
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {featuredPosts.map((post) => (
            <div
              key={post.id}
              className="rounded-[28px] border border-[#7DD3C7]/15 bg-gradient-to-br from-[#12324C] to-[#18283E] p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="relative h-14 w-14 overflow-hidden rounded-2xl">
                    <Image
                      src={post.avatarDataUrl}
                      alt={post.petName}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#FFF7E8]">{post.petName}</p>
                    <p className="mt-1 text-xs text-[#D6E4F0]/55">
                      精选动态 · {formatRelativeTime(post.createdAt)}
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-[#F7B267]/30 bg-[#F7B267]/12 px-3 py-1 text-[11px] uppercase tracking-[0.25em] text-[#FBD38D]">
                  Pick
                </span>
              </div>

              <p className="mt-4 text-sm leading-7 text-[#FFF7E8]/84">{post.caption}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {post.topics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-[11px] text-[#D6E4F0]/70"
                  >
                    #{topic}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : null}

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {posts.length === 0 ? (
          <div className="rounded-[28px] border border-dashed border-white/10 bg-white/4 px-6 py-16 text-center text-sm text-[#D6E4F0]/55 lg:col-span-2">
            这个话题还没有动态，换个标签看看，或者先发布你的第一条宠物社区动态。
          </div>
        ) : null}

        {posts.map((post) => (
          <article
            key={post.id}
            className="rounded-[28px] border border-white/10 bg-white/4 p-5 transition hover:border-white/18 hover:bg-white/5"
          >
            <div className="flex items-start gap-3">
              <div className="relative h-14 w-14 overflow-hidden rounded-2xl">
                <Image
                  src={post.avatarDataUrl}
                  alt={post.petName}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-semibold text-[#FFF7E8]">{post.petName}</h3>
                    <p className="mt-1 text-xs text-[#D6E4F0]/55">
                      {formatRelativeTime(post.createdAt)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onBookmark(post.id)}
                      className={`rounded-full border px-3 py-1 text-xs transition ${
                        post.bookmarked
                          ? "border-[#F7B267]/35 bg-[#F7B267]/14 text-[#FBD38D]"
                          : "border-white/10 bg-white/5 text-[#D6E4F0]/60 hover:border-white/20 hover:text-[#FFF7E8]"
                      }`}
                    >
                      收藏
                    </button>
                    <button
                      type="button"
                      onClick={() => onLike(post.id)}
                      className={`rounded-full border px-3 py-1 text-xs transition ${
                        post.liked
                          ? "border-[#7DD3C7]/35 bg-[#7DD3C7]/14 text-[#D6FFF6]"
                          : "border-white/10 bg-white/5 text-[#D6E4F0]/60 hover:border-white/20 hover:text-[#FFF7E8]"
                      }`}
                    >
                      赞 {post.likeCount}
                    </button>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-7 text-[#FFF7E8]/82">{post.caption}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {post.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-[11px] text-[#D6E4F0]/70"
                    >
                      #{topic}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
