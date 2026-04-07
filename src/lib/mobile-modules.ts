export type MobileModuleKey = "generate" | "community" | "growth" | "profile";

export interface MobileModuleDefinition {
  key: MobileModuleKey;
  label: string;
  shortLabel: string;
  description: string;
  available: boolean;
}

interface GetVisibleModulesInput {
  hasGeneratedAvatar: boolean;
  hasPublishedPost: boolean;
}

export type MobileModuleEvent =
  | "generate_completed"
  | "post_published"
  | "manual_reset";

const MODULE_META: Record<
  MobileModuleKey,
  Pick<MobileModuleDefinition, "label" | "shortLabel" | "description">
> = {
  generate: {
    label: "头像工坊",
    shortLabel: "生成",
    description: "上传照片并生成社区头像",
  },
  community: {
    label: "社区广场",
    shortLabel: "社区",
    description: "浏览动态、点赞与收藏",
  },
  growth: {
    label: "成长任务",
    shortLabel: "成长",
    description: "查看 XP 任务和当前宠物状态",
  },
  profile: {
    label: "宠物名片",
    shortLabel: "名片",
    description: "完善资料并发布第一条动态",
  },
};

export function getVisibleModules({
  hasGeneratedAvatar,
  hasPublishedPost,
}: GetVisibleModulesInput): MobileModuleDefinition[] {
  return (["generate", "community", "growth", "profile"] as MobileModuleKey[]).map(
    (key) => ({
      key,
      ...MODULE_META[key],
      available: key === "profile" ? hasGeneratedAvatar || hasPublishedPost : true,
    })
  );
}

export function isModuleAvailable(
  key: MobileModuleKey,
  visibleModules: MobileModuleDefinition[]
) {
  return visibleModules.find((module) => module.key === key)?.available ?? false;
}

export function getNextModuleAfterEvent(
  event: MobileModuleEvent
): MobileModuleKey {
  if (event === "generate_completed") {
    return "profile";
  }

  if (event === "post_published") {
    return "community";
  }

  return "generate";
}
