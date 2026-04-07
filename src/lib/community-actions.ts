import type { CommunityPost, PetFeatures, PetProfile, TaskProgress } from "./types";

interface CreatePetProfileInput {
  name: string;
  tagline: string;
  topics: string[];
  avatarDataUrl: string;
  features: PetFeatures;
  taskProgress: TaskProgress;
}

interface CreateUserPostInput {
  profile: PetProfile;
  caption: string;
}

export function createPetProfile({
  name,
  tagline,
  topics,
  avatarDataUrl,
  features,
  taskProgress,
}: CreatePetProfileInput): PetProfile {
  return {
    id: crypto.randomUUID(),
    name,
    tagline,
    topics,
    avatarDataUrl,
    features,
    xp: taskProgress.xpTotal,
    badge: taskProgress.currentBadge,
  };
}

export function createUserPost({
  profile,
  caption,
}: CreateUserPostInput): CommunityPost {
  return {
    id: crypto.randomUUID(),
    petProfileId: profile.id,
    petName: profile.name,
    avatarDataUrl: profile.avatarDataUrl,
    caption,
    topics: profile.topics,
    createdAt: new Date().toISOString(),
    liked: false,
    bookmarked: false,
    likeCount: 0,
    featured: false,
  };
}

export function togglePostLikeState(post: CommunityPost): CommunityPost {
  const liked = !post.liked;

  return {
    ...post,
    liked,
    likeCount: liked ? post.likeCount + 1 : Math.max(0, post.likeCount - 1),
  };
}

export function togglePostCollectionState(post: CommunityPost): CommunityPost {
  return {
    ...post,
    bookmarked: !post.bookmarked,
  };
}
