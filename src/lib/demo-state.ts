import type { CommunityPost, DemoState, TaskProgress } from "./types";

const TASK_XP = {
  checkIn: 20,
  publishPost: 30,
  likePost: 15,
} as const;

function getBadgeFromXp(xpTotal: number): string {
  if (xpTotal >= 80) {
    return "超人气宠主";
  }

  if (xpTotal >= 50) {
    return "社区新星";
  }

  return "刚刚入驻";
}

export function buildTaskProgress(
  taskFlags: Pick<TaskProgress, "checkIn" | "publishPost" | "likePost">
): TaskProgress {
  const xpTotal =
    (taskFlags.checkIn ? TASK_XP.checkIn : 0) +
    (taskFlags.publishPost ? TASK_XP.publishPost : 0) +
    (taskFlags.likePost ? TASK_XP.likePost : 0);

  return {
    ...taskFlags,
    xpTotal,
    currentBadge: getBadgeFromXp(xpTotal),
  };
}

export function createDefaultDemoState(): DemoState {
  return {
    hasUploadedPhoto: false,
    petProfile: null,
    userPost: null,
    taskProgress: buildTaskProgress({
      checkIn: false,
      publishPost: false,
      likePost: false,
    }),
    postEngagement: {},
  };
}

export function parseStoredDemoState(rawState: string | null): DemoState {
  if (!rawState) {
    return createDefaultDemoState();
  }

  try {
    const parsed = JSON.parse(rawState) as Partial<DemoState> & {
      taskProgress?: Partial<TaskProgress>;
    };
    const baseState = createDefaultDemoState();
    const taskProgress = buildTaskProgress({
      checkIn: parsed.taskProgress?.checkIn ?? false,
      publishPost: parsed.taskProgress?.publishPost ?? false,
      likePost: parsed.taskProgress?.likePost ?? false,
    });

    return {
      hasUploadedPhoto: parsed.hasUploadedPhoto ?? baseState.hasUploadedPhoto,
      petProfile: parsed.petProfile ?? baseState.petProfile,
      userPost: parsed.userPost ?? baseState.userPost,
      taskProgress,
      postEngagement:
        parsed.postEngagement && typeof parsed.postEngagement === "object"
          ? parsed.postEngagement
          : baseState.postEngagement,
    };
  } catch {
    return createDefaultDemoState();
  }
}

export function mergeCommunityFeed(
  seedPosts: CommunityPost[],
  userPost: CommunityPost | null
): CommunityPost[] {
  if (!userPost) {
    return seedPosts;
  }

  return [userPost, ...seedPosts.filter((post) => post.id !== userPost.id)];
}
