import { describe, expect, it } from "vitest";

import {
  createPetProfile,
  createUserPost,
  togglePostCollectionState,
  togglePostLikeState,
} from "./community-actions";
import { buildTaskProgress } from "./demo-state";
import type { PetFeatures } from "./types";

const features: PetFeatures = {
  animalType: "dog",
  breed: "Corgi",
  furColor: "蜂蜜金",
  furPattern: "双色",
  eyeColor: "榛果棕",
  distinctiveFeatures: ["短腿", "飞机耳"],
  bodyType: "结实",
  expression: "开心吐舌",
};

describe("createPetProfile", () => {
  it("creates a profile with XP and badge derived from task progress", () => {
    const taskProgress = buildTaskProgress({
      checkIn: true,
      publishPost: true,
      likePost: false,
    });

    expect(
      createPetProfile({
        name: "Lucky",
        tagline: "楼下最会交朋友的小短腿",
        topics: ["新宠报到", "邻里遛宠"],
        avatarDataUrl: "data:image/png;base64,avatar",
        features,
        taskProgress,
      })
    ).toMatchObject({
      name: "Lucky",
      tagline: "楼下最会交朋友的小短腿",
      topics: ["新宠报到", "邻里遛宠"],
      xp: 50,
      badge: "社区新星",
    });
  });
});

describe("createUserPost", () => {
  it("uses the pet profile as the source of truth for a published post", () => {
    const profile = createPetProfile({
      name: "Lucky",
      tagline: "楼下最会交朋友的小短腿",
      topics: ["新宠报到", "邻里遛宠"],
      avatarDataUrl: "data:image/png;base64,avatar",
      features,
      taskProgress: buildTaskProgress({
        checkIn: true,
        publishPost: true,
        likePost: false,
      }),
    });

    expect(
      createUserPost({
        profile,
        caption: "第一次带 Lucky 来社区打卡，请多多关照。",
      })
    ).toMatchObject({
      petProfileId: profile.id,
      petName: "Lucky",
      caption: "第一次带 Lucky 来社区打卡，请多多关照。",
      topics: ["新宠报到", "邻里遛宠"],
      liked: false,
      bookmarked: false,
      likeCount: 0,
    });
  });
});

describe("toggle post reactions", () => {
  it("increments like count only when a like is newly applied", () => {
    const likedPost = togglePostLikeState({
      id: "post-1",
      petProfileId: "pet-1",
      petName: "Lucky",
      avatarDataUrl: "data:image/png;base64,avatar",
      caption: "今晚散步超级开心。",
      topics: ["遛宠日常"],
      createdAt: "2026-04-03T12:00:00.000Z",
      liked: false,
      bookmarked: false,
      likeCount: 8,
      featured: false,
    });

    expect(likedPost.likeCount).toBe(9);
    expect(likedPost.liked).toBe(true);
    expect(togglePostLikeState(likedPost).likeCount).toBe(8);
  });

  it("toggles bookmarked state without changing like count", () => {
    const collected = togglePostCollectionState({
      id: "post-1",
      petProfileId: "pet-1",
      petName: "Lucky",
      avatarDataUrl: "data:image/png;base64,avatar",
      caption: "今晚散步超级开心。",
      topics: ["遛宠日常"],
      createdAt: "2026-04-03T12:00:00.000Z",
      liked: false,
      bookmarked: false,
      likeCount: 8,
      featured: false,
    });

    expect(collected.bookmarked).toBe(true);
    expect(collected.likeCount).toBe(8);
  });
});
