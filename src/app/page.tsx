"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

import AppModuleNav from "@/components/AppModuleNav";
import CommunityFeed from "@/components/CommunityFeed";
import CurrentPetSnapshot from "@/components/CurrentPetSnapshot";
import GenerationProgress, {
  type GenerationStep,
} from "@/components/GenerationProgress";
import PetProfileComposer, {
  type ComposerDraft,
} from "@/components/PetProfileComposer";
import TaskBoard from "@/components/TaskBoard";
import UploadZone from "@/components/UploadZone";
import { createFallbackCommunityAvatar } from "@/lib/avatar-fallback";
import {
  createPetProfile,
  createUserPost,
  togglePostCollectionState,
  togglePostLikeState,
} from "@/lib/community-actions";
import { COMMUNITY_SEED_POSTS, COMMUNITY_TOPICS } from "@/lib/community-seed";
import {
  buildTaskProgress,
  createDefaultDemoState,
  mergeCommunityFeed,
} from "@/lib/demo-state";
import {
  getNextModuleAfterEvent,
  getVisibleModules,
  isModuleAvailable,
  type MobileModuleKey,
} from "@/lib/mobile-modules";
import { loadDemoState, saveDemoState } from "@/lib/storage";
import type { CommunityPost, DemoState, PetFeatures, PetProfile } from "@/lib/types";

type BannerTone = "info" | "success" | "warning";

interface BannerState {
  tone: BannerTone;
  text: string;
}

function createDraftFromFeatures(features: PetFeatures): ComposerDraft {
  const starterName = features.animalType === "cat" ? "奶糕" : "Lucky";
  const visualHook =
    features.distinctiveFeatures[0] || `${features.furColor}${features.furPattern}`;

  return {
    name: starterName,
    tagline: `${visualHook}担当，今天正式入驻社区`,
    caption: `带着新头像来社区报到啦。我是 ${starterName}，擅长用 ${visualHook} 收割邻居们的夸夸。`,
    topics:
      features.animalType === "cat"
        ? ["新宠报到", "治愈日常"]
        : ["新宠报到", "邻里遛宠"],
  };
}

function createDraftFromProfile(
  profile: PetProfile,
  userPost: CommunityPost | null
): ComposerDraft {
  return {
    name: profile.name,
    tagline: profile.tagline,
    caption: userPost?.caption ?? "",
    topics: profile.topics,
  };
}

function syncProfileProgress(
  state: DemoState,
  nextTaskProgress: DemoState["taskProgress"]
) {
  return {
    ...state,
    taskProgress: nextTaskProgress,
    petProfile: state.petProfile
      ? {
          ...state.petProfile,
          xp: nextTaskProgress.xpTotal,
          badge: nextTaskProgress.currentBadge,
        }
      : state.petProfile,
  };
}

function applyStoredEngagement(post: CommunityPost, state: DemoState) {
  const engagement = state.postEngagement[post.id];

  return engagement
    ? {
        ...post,
        ...engagement,
      }
    : post;
}

function getBannerStyles(tone: BannerTone) {
  if (tone === "success") {
    return "border-[#7DD3C7]/25 bg-[#7DD3C7]/10 text-[#D6FFF6]";
  }

  if (tone === "warning") {
    return "border-[#F7B267]/25 bg-[#F7B267]/10 text-[#FEEBC8]";
  }

  return "border-[#93C5FD]/25 bg-[#93C5FD]/10 text-[#DBEAFE]";
}

function ModuleShell({
  title,
  description,
  badge,
  children,
}: {
  title: string;
  description: string;
  badge: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-[34px] border border-white/10 bg-[#091424]/86 p-5 shadow-[0_24px_80px_rgba(2,6,23,0.35)] backdrop-blur sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-[#7DD3C7]">{badge}</p>
          <h2 className="mt-3 text-2xl font-semibold text-[#FFF7E8]">{title}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#D6E4F0]/68">
            {description}
          </p>
        </div>
      </div>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default function Home() {
  const [demoState, setDemoState] = useState<DemoState>(createDefaultDemoState());
  const [hasHydrated, setHasHydrated] = useState(false);

  const [activeModule, setActiveModule] = useState<MobileModuleKey>("generate");
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [step, setStep] = useState<GenerationStep>("idle");
  const [generationError, setGenerationError] = useState("");
  const [banner, setBanner] = useState<BannerState | null>(null);
  const [generatedAvatar, setGeneratedAvatar] = useState<string | null>(null);
  const [petFeatures, setPetFeatures] = useState<PetFeatures | null>(null);
  const [composerDraft, setComposerDraft] = useState<ComposerDraft>({
    name: "",
    tagline: "",
    caption: "",
    topics: [],
  });
  const [composerFeedback, setComposerFeedback] = useState<BannerState | null>(null);
  const [activeTopic, setActiveTopic] = useState("全部");

  useEffect(() => {
    const storedState = loadDemoState();
    setDemoState(storedState);

    if (storedState.petProfile) {
      setGeneratedAvatar(storedState.petProfile.avatarDataUrl);
      setPetFeatures(storedState.petProfile.features);
      setComposerDraft(
        createDraftFromProfile(storedState.petProfile, storedState.userPost)
      );
      setActiveModule(storedState.userPost ? "community" : "profile");
    }

    setHasHydrated(true);
  }, []);

  useEffect(() => {
    if (!hasHydrated) {
      return;
    }

    saveDemoState(demoState);
  }, [demoState, hasHydrated]);

  const currentAvatar = generatedAvatar ?? demoState.petProfile?.avatarDataUrl ?? null;
  const currentFeatures = petFeatures ?? demoState.petProfile?.features ?? null;

  const moduleList = useMemo(
    () =>
      getVisibleModules({
        hasGeneratedAvatar: Boolean(currentAvatar),
        hasPublishedPost: Boolean(demoState.userPost),
      }),
    [currentAvatar, demoState.userPost]
  );

  const activeModuleMeta = moduleList.find((module) => module.key === activeModule);

  const communityFeed = useMemo(() => {
    return mergeCommunityFeed(COMMUNITY_SEED_POSTS, demoState.userPost).map((post) =>
      applyStoredEngagement(post, demoState)
    );
  }, [demoState]);

  const filteredFeed = useMemo(() => {
    if (activeTopic === "全部") {
      return communityFeed;
    }

    return communityFeed.filter((post) => post.topics.includes(activeTopic));
  }, [activeTopic, communityFeed]);

  function goToModule(nextModule: MobileModuleKey) {
    if (!isModuleAvailable(nextModule, moduleList)) {
      return;
    }

    setActiveModule(nextModule);
  }

  function handleDraftChange(nextDraft: ComposerDraft) {
    setComposerDraft(nextDraft);
    if (composerFeedback?.tone === "warning") {
      setComposerFeedback(null);
    }
  }

  async function handleGenerate(imageBase64: string) {
    setStep("analyzing");
    setGenerationError("");
    setComposerFeedback(null);
    setBanner(null);
    setGeneratedAvatar(null);
    setPetFeatures(null);

    try {
      const analyzeRes = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64 }),
      });

      const analyzeData = await analyzeRes.json();
      if (!analyzeRes.ok) {
        throw new Error(analyzeData.error || "宠物分析失败");
      }

      const features = analyzeData.features as PetFeatures;
      const analyzeFallbackUsed = Boolean(analyzeData.fallbackUsed);
      const draft = createDraftFromFeatures(features);
      setPetFeatures(features);
      setComposerDraft(draft);
      setStep("generating");

      setDemoState((current) =>
        syncProfileProgress(
          {
            ...current,
            hasUploadedPhoto: true,
          },
          buildTaskProgress({
            checkIn: true,
            publishPost: current.taskProgress.publishPost,
            likePost: current.taskProgress.likePost,
          })
        )
      );

      let avatarDataUrl: string;

      try {
        const generateRes = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ features, style: "pet-community-2_5d" }),
        });

        let generateData: { error?: string; imageDataUrl?: string } = {};
        try {
          generateData = (await generateRes.json()) as {
            error?: string;
            imageDataUrl?: string;
          };
        } catch {
          generateData = {};
        }

        if (!generateRes.ok || !generateData.imageDataUrl) {
          throw new Error(generateData.error || "形象生成失败");
        }

        avatarDataUrl = generateData.imageDataUrl;
        setBanner({
          tone: analyzeFallbackUsed ? "info" : "success",
          text: analyzeFallbackUsed
            ? "图片分析接口暂时不可用，已用通用宠物特征继续生成社区头像，接下来可以直接完善名片并发帖。"
            : "AI 社区头像已生成，已经帮你切到“名片”模块，继续完成发帖就可以了。",
        });
      } catch {
        avatarDataUrl = createFallbackCommunityAvatar({
          sourceImage: imageBase64,
          petName: draft.name,
        });
        setBanner({
          tone: "info",
          text: "AI 头像接口暂时不可用，已自动使用上传照片生成社区头像兜底，发帖流程可以继续。",
        });
      }

      setGeneratedAvatar(avatarDataUrl);
      setStep("done");
      setActiveModule(getNextModuleAfterEvent("generate_completed"));
    } catch (error) {
      setStep("error");
      setGenerationError(
        error instanceof Error ? error.message : "发生未知错误，请稍后重试"
      );
    }
  }

  function handleImageSelected(imageBase64: string) {
    setUploadedImage(imageBase64);
    setActiveModule("generate");
    void handleGenerate(imageBase64);
  }

  function handleResetGenerator() {
    setUploadedImage(null);
    setGeneratedAvatar(demoState.petProfile?.avatarDataUrl ?? null);
    setPetFeatures(demoState.petProfile?.features ?? null);
    setComposerDraft(
      demoState.petProfile
        ? createDraftFromProfile(demoState.petProfile, demoState.userPost)
        : {
            name: "",
            tagline: "",
            caption: "",
            topics: [],
          }
    );
    setStep("idle");
    setGenerationError("");
    setComposerFeedback(null);
    setBanner(null);
    setActiveModule(getNextModuleAfterEvent("manual_reset"));
  }

  function handlePublishPost() {
    if (!currentAvatar || !currentFeatures) {
      return;
    }

    const name = composerDraft.name.trim();
    const tagline = composerDraft.tagline.trim();
    const caption = composerDraft.caption.trim();

    if (!name || !tagline || !caption || composerDraft.topics.length === 0) {
      setComposerFeedback({
        tone: "warning",
        text: "请完善宠物昵称、介绍、动态文案和至少一个话题标签，再发布到社区。",
      });
      return;
    }

    setComposerFeedback(null);
    setGenerationError("");

    setDemoState((current) => {
      const nextTaskProgress = buildTaskProgress({
        checkIn: current.taskProgress.checkIn || Boolean(uploadedImage),
        publishPost: true,
        likePost: current.taskProgress.likePost,
      });

      const profile = createPetProfile({
        name,
        tagline,
        topics: composerDraft.topics,
        avatarDataUrl: currentAvatar,
        features: currentFeatures,
        taskProgress: nextTaskProgress,
      });
      const userPost = createUserPost({
        profile,
        caption,
      });

      return {
        ...current,
        hasUploadedPhoto: true,
        petProfile: profile,
        userPost,
        taskProgress: nextTaskProgress,
        postEngagement: {
          ...current.postEngagement,
          [userPost.id]: {
            liked: false,
            bookmarked: false,
            likeCount: 0,
          },
        },
      };
    });

    setBanner({
      tone: "success",
      text: `已为 ${name} 发布第一条社区动态，现在可以去“社区”模块查看置顶效果。`,
    });
    setActiveTopic("全部");
    setActiveModule(getNextModuleAfterEvent("post_published"));
  }

  function handleToggleLike(postId: string) {
    setDemoState((current) => {
      const targetPost = mergeCommunityFeed(COMMUNITY_SEED_POSTS, current.userPost)
        .map((post) => applyStoredEngagement(post, current))
        .find((post) => post.id === postId);

      if (!targetPost) {
        return current;
      }

      const nextPost = togglePostLikeState(targetPost);
      const nextState = {
        ...current,
        postEngagement: {
          ...current.postEngagement,
          [postId]: {
            liked: nextPost.liked,
            bookmarked: nextPost.bookmarked,
            likeCount: nextPost.likeCount,
          },
        },
      };

      if (current.taskProgress.likePost || !nextPost.liked) {
        return nextState;
      }

      return syncProfileProgress(
        nextState,
        buildTaskProgress({
          checkIn: current.taskProgress.checkIn,
          publishPost: current.taskProgress.publishPost,
          likePost: true,
        })
      );
    });
  }

  function handleToggleBookmark(postId: string) {
    setDemoState((current) => {
      const targetPost = mergeCommunityFeed(COMMUNITY_SEED_POSTS, current.userPost)
        .map((post) => applyStoredEngagement(post, current))
        .find((post) => post.id === postId);

      if (!targetPost) {
        return current;
      }

      const nextPost = togglePostCollectionState(targetPost);
      return {
        ...current,
        postEngagement: {
          ...current.postEngagement,
          [postId]: {
            liked: nextPost.liked,
            bookmarked: nextPost.bookmarked,
            likeCount: nextPost.likeCount,
          },
        },
      };
    });
  }

  const canPublish =
    Boolean(currentAvatar && currentFeatures) &&
    composerDraft.name.trim().length > 0 &&
    composerDraft.tagline.trim().length > 0 &&
    composerDraft.caption.trim().length > 0 &&
    composerDraft.topics.length > 0;

  return (
    <main className="min-h-screen pb-28 lg:pb-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 py-5 sm:px-6 lg:gap-6 lg:px-8 lg:py-8">
        <header className="overflow-hidden rounded-[36px] border border-white/10 bg-[linear-gradient(140deg,rgba(8,18,30,0.94),rgba(16,35,58,0.96),rgba(247,178,103,0.16))] p-5 shadow-[0_40px_120px_rgba(2,6,23,0.38)] sm:p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#7DD3C7]/25 bg-[#7DD3C7]/10 px-4 py-2 text-[11px] uppercase tracking-[0.32em] text-[#D6FFF6]">
                Pet Commu Mobile MVP
              </div>
              <h1 className="mt-5 text-3xl font-semibold leading-tight text-[#FFF7E8] sm:text-4xl lg:text-5xl">
                用移动端模块流，
                <span className="block bg-gradient-to-r from-[#7DD3C7] via-[#C4F1BE] to-[#F7B267] bg-clip-text text-transparent">
                  跑通宠物社区的生成到发帖闭环
                </span>
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#D6E4F0]/72 sm:text-base">
                现在不再把所有内容堆在同一个长页面里，而是改成更接近移动端产品的独立模块切换。头像工坊失败时，也会自动用上传原图生成社区头像兜底。
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 lg:min-w-[360px]">
              {[
                {
                  label: "当前模块",
                  value: activeModuleMeta?.label ?? "头像工坊",
                },
                {
                  label: "头像状态",
                  value: currentAvatar ? "已就绪" : "未生成",
                },
                {
                  label: "发帖状态",
                  value: demoState.userPost ? "已发布" : "待完成",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-[22px] border border-white/10 bg-white/5 px-4 py-3"
                >
                  <p className="text-[11px] uppercase tracking-[0.25em] text-[#D6E4F0]/45">
                    {item.label}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-[#FFF7E8]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </header>

        <AppModuleNav
          modules={moduleList}
          activeModule={activeModule}
          onChange={goToModule}
        />

        {banner ? (
          <div
            className={`rounded-[24px] border px-4 py-4 text-sm ${getBannerStyles(
              banner.tone
            )}`}
          >
            {banner.text}
          </div>
        ) : null}

        {activeModule === "generate" ? (
          <div className="grid gap-5 xl:grid-cols-[1.05fr_0.95fr]">
            <ModuleShell
              badge="Module 01"
              title="头像工坊"
              description="上传照片后先走 AI 识别，再尝试生成社区头像。若生成服务失败，会自动切换成本地兜底头像，保证后续模块不被卡住。"
            >
              {step === "idle" ? (
                <div className="space-y-5">
                  <UploadZone onImageSelected={handleImageSelected} />
                  <div className="rounded-[24px] border border-white/10 bg-white/4 px-4 py-4 text-sm leading-6 text-[#D6E4F0]/62">
                    建议上传主体清晰、背景干净的猫狗照片。生成成功后会自动切到“名片”模块。
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  {uploadedImage ? (
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="rounded-[28px] border border-white/10 bg-white/4 p-4">
                        <p className="text-xs uppercase tracking-[0.25em] text-[#D6E4F0]/45">
                          上传照片
                        </p>
                        <div className="relative mt-4 aspect-square overflow-hidden rounded-[24px]">
                          <Image
                            src={uploadedImage}
                            alt="上传的宠物照片"
                            fill
                            className="object-cover"
                            unoptimized
                          />
                        </div>
                      </div>

                      <div className="rounded-[28px] border border-[#7DD3C7]/15 bg-[#12324C]/55 p-4">
                        <p className="text-xs uppercase tracking-[0.25em] text-[#7DD3C7]/60">
                          社区头像
                        </p>
                        <div className="relative mt-4 aspect-square overflow-hidden rounded-[24px] bg-[#10233A]">
                          {currentAvatar ? (
                            <Image
                              src={currentAvatar}
                              alt="社区头像预览"
                              fill
                              className="object-cover"
                              unoptimized
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center text-sm text-[#D6E4F0]/45">
                              头像生成中...
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ) : null}

                  <GenerationProgress
                    currentStep={step}
                    errorMessage={generationError}
                  />

                  <div className="flex flex-wrap gap-3">
                    {step === "error" ? (
                      <button
                        type="button"
                        onClick={() => uploadedImage && void handleGenerate(uploadedImage)}
                        className="rounded-2xl bg-gradient-to-r from-[#7DD3C7] to-[#5EC2C3] px-5 py-3 text-sm font-semibold text-[#102A43]"
                      >
                        再试一次
                      </button>
                    ) : null}
                    <button
                      type="button"
                      onClick={handleResetGenerator}
                      className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm text-[#D6E4F0]/65"
                    >
                      重新开始
                    </button>
                  </div>
                </div>
              )}
            </ModuleShell>

            <CurrentPetSnapshot
              petProfile={demoState.petProfile}
              taskProgress={demoState.taskProgress}
            />
          </div>
        ) : null}

        {activeModule === "profile" ? (
          <PetProfileComposer
            originalImage={uploadedImage}
            avatarDataUrl={currentAvatar}
            features={currentFeatures}
            draft={composerDraft}
            availableTopics={COMMUNITY_TOPICS.filter((topic) => topic !== "全部")}
            onDraftChange={handleDraftChange}
            onPublish={handlePublishPost}
            canPublish={canPublish}
            message={composerFeedback?.text}
            messageTone={composerFeedback?.tone === "success" ? "success" : "warning"}
          />
        ) : null}

        {activeModule === "community" ? (
          <CommunityFeed
            posts={filteredFeed}
            topics={COMMUNITY_TOPICS}
            activeTopic={activeTopic}
            onTopicChange={setActiveTopic}
            onLike={handleToggleLike}
            onBookmark={handleToggleBookmark}
          />
        ) : null}

        {activeModule === "growth" ? (
          <div className="grid gap-5 xl:grid-cols-[0.92fr_1.08fr]">
            <TaskBoard taskProgress={demoState.taskProgress} />
            <CurrentPetSnapshot
              petProfile={demoState.petProfile}
              taskProgress={demoState.taskProgress}
            />
          </div>
        ) : null}
      </div>
    </main>
  );
}
