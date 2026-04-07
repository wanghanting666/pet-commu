export interface PetFeatures {
  animalType: string;
  breed: string;
  furColor: string;
  furPattern: string;
  eyeColor: string;
  distinctiveFeatures: string[];
  bodyType: string;
  expression: string;
}

export interface PetProfile {
  id: string;
  name: string;
  avatarDataUrl: string;
  features: PetFeatures;
  tagline: string;
  topics: string[];
  xp: number;
  badge: string;
}

export interface CommunityPost {
  id: string;
  petProfileId: string;
  petName: string;
  avatarDataUrl: string;
  caption: string;
  topics: string[];
  createdAt: string;
  liked: boolean;
  bookmarked: boolean;
  likeCount: number;
  featured: boolean;
}

export interface TaskProgress {
  checkIn: boolean;
  publishPost: boolean;
  likePost: boolean;
  xpTotal: number;
  currentBadge: string;
}

export interface PostEngagementState {
  liked: boolean;
  bookmarked: boolean;
  likeCount: number;
}

export interface DemoState {
  hasUploadedPhoto: boolean;
  petProfile: PetProfile | null;
  userPost: CommunityPost | null;
  taskProgress: TaskProgress;
  postEngagement: Record<string, PostEngagementState>;
}
