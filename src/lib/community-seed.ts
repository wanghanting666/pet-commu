import type { CommunityPost } from "./types";

function createAvatarDataUrl(
  label: string,
  gradientStart: string,
  gradientEnd: string,
  accent: string
) {
  const safeLabel = label.slice(0, 2);
  const svg = `
    <svg width="512" height="512" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g" x1="48" y1="56" x2="452" y2="464" gradientUnits="userSpaceOnUse">
          <stop stop-color="${gradientStart}" />
          <stop offset="1" stop-color="${gradientEnd}" />
        </linearGradient>
      </defs>
      <rect width="512" height="512" rx="144" fill="url(#g)" />
      <circle cx="256" cy="220" r="112" fill="rgba(255,255,255,0.18)" />
      <path d="M150 358C182 294 222 262 256 262C290 262 330 294 362 358" fill="rgba(255,255,255,0.14)" />
      <circle cx="210" cy="214" r="14" fill="#14213D" />
      <circle cx="302" cy="214" r="14" fill="#14213D" />
      <path d="M224 264C236 278 250 284 256 284C262 284 276 278 288 264" stroke="#14213D" stroke-width="12" stroke-linecap="round" />
      <circle cx="124" cy="120" r="32" fill="${accent}" fill-opacity="0.95" />
      <rect x="96" y="376" width="320" height="72" rx="36" fill="rgba(255,255,255,0.18)" />
      <text x="256" y="424" text-anchor="middle" fill="#FFF7E8" font-size="44" font-family="Avenir Next, Trebuchet MS, sans-serif" font-weight="700">${safeLabel}</text>
    </svg>
  `.trim();

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export const COMMUNITY_TOPICS = [
  "全部",
  "新宠报到",
  "邻里遛宠",
  "穿搭灵感",
  "治愈日常",
  "训练打卡",
];

export const COMMUNITY_SEED_POSTS: CommunityPost[] = [
  {
    id: "seed-luna",
    petProfileId: "pet-luna",
    petName: "Luna",
    avatarDataUrl: createAvatarDataUrl("LU", "#0F766E", "#134E4A", "#FDE68A"),
    caption: "刚换上薄荷色的小围巾，晚上散步一路都在被夸乖巧。",
    topics: ["穿搭灵感", "邻里遛宠"],
    createdAt: "2026-04-03T09:10:00.000Z",
    liked: false,
    bookmarked: false,
    likeCount: 26,
    featured: true,
  },
  {
    id: "seed-nori",
    petProfileId: "pet-nori",
    petName: "Nori",
    avatarDataUrl: createAvatarDataUrl("NO", "#7C2D12", "#C2410C", "#FDE68A"),
    caption: "第一次学会等口令再开饭，今天必须来社区炫耀一下。",
    topics: ["训练打卡", "治愈日常"],
    createdAt: "2026-04-03T07:25:00.000Z",
    liked: false,
    bookmarked: false,
    likeCount: 18,
    featured: false,
  },
  {
    id: "seed-pebble",
    petProfileId: "pet-pebble",
    petName: "Pebble",
    avatarDataUrl: createAvatarDataUrl("PE", "#1D4ED8", "#312E81", "#93C5FD"),
    caption: "楼下新开了宠物友好咖啡店，Pebble 一坐下就开始营业微笑。",
    topics: ["新宠报到", "治愈日常"],
    createdAt: "2026-04-02T18:35:00.000Z",
    liked: false,
    bookmarked: false,
    likeCount: 33,
    featured: true,
  },
];
