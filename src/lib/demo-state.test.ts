import { describe, expect, it } from "vitest";

import {
  buildTaskProgress,
  mergeCommunityFeed,
  parseStoredDemoState,
} from "./demo-state";
import type { CommunityPost } from "./types";

describe("buildTaskProgress", () => {
  it("calculates XP and badge from completed demo tasks", () => {
    expect(
      buildTaskProgress({
        checkIn: true,
        publishPost: true,
        likePost: false,
      })
    ).toEqual({
      checkIn: true,
      publishPost: true,
      likePost: false,
      xpTotal: 50,
      currentBadge: "社区新星",
    });
  });

  it("does not award duplicate XP for unfinished tasks", () => {
    expect(
      buildTaskProgress({
        checkIn: false,
        publishPost: false,
        likePost: true,
      })
    ).toEqual({
      checkIn: false,
      publishPost: false,
      likePost: true,
      xpTotal: 15,
      currentBadge: "刚刚入驻",
    });
  });
});

describe("mergeCommunityFeed", () => {
  it("puts the user post first and removes duplicate IDs", () => {
    const firstSeed: CommunityPost = {
      id: "seed-1",
      petProfileId: "pet-1",
      petName: "Mochi",
      avatarDataUrl: "data:image/png;base64,seed",
      caption: "晒晒今天的新领结。",
      topics: ["穿搭"],
      createdAt: "2026-04-02T10:00:00.000Z",
      liked: false,
      bookmarked: false,
      likeCount: 12,
      featured: true,
    };

    const userPost: CommunityPost = {
      ...firstSeed,
      id: "user-post",
      petProfileId: "pet-user",
      petName: "Lucky",
      caption: "第一次带 Lucky 来社区报到！",
      featured: false,
    };

    expect(mergeCommunityFeed([firstSeed, { ...userPost }], userPost)).toEqual([
      userPost,
      firstSeed,
    ]);
  });
});

describe("parseStoredDemoState", () => {
  it("falls back to defaults when storage is empty or invalid", () => {
    expect(parseStoredDemoState(null).taskProgress.currentBadge).toBe("刚刚入驻");
    expect(parseStoredDemoState("{bad json").taskProgress.xpTotal).toBe(0);
  });
});
